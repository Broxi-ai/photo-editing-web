var e=Object.create,t=Object.defineProperty,n=Object.getOwnPropertyDescriptor,r=Object.getOwnPropertyNames,i=Object.getPrototypeOf,a=Object.prototype.hasOwnProperty,o=(e,t)=>()=>(t||(e((t={exports:{}}).exports,t),e=null),t.exports),s=(e,i,o,s)=>{if(i&&typeof i==`object`||typeof i==`function`)for(var c=r(i),l=0,u=c.length,d;l<u;l++)d=c[l],!a.call(e,d)&&d!==o&&t(e,d,{get:(e=>i[e]).bind(null,d),enumerable:!(s=n(i,d))||s.enumerable});return e},c=(n,r,a)=>(a=n==null?{}:e(i(n)),s(r||!n||!n.__esModule?t(a,`default`,{value:n,enumerable:!0}):a,n));(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),e.crossOrigin===`use-credentials`?t.credentials=`include`:e.crossOrigin===`anonymous`?t.credentials=`omit`:t.credentials=`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var l=o((e=>{var t=Symbol.for(`react.transitional.element`),n=Symbol.for(`react.portal`),r=Symbol.for(`react.fragment`),i=Symbol.for(`react.strict_mode`),a=Symbol.for(`react.profiler`),o=Symbol.for(`react.consumer`),s=Symbol.for(`react.context`),c=Symbol.for(`react.forward_ref`),l=Symbol.for(`react.suspense`),u=Symbol.for(`react.memo`),d=Symbol.for(`react.lazy`),f=Symbol.for(`react.activity`),p=Symbol.iterator;function m(e){return typeof e!=`object`||!e?null:(e=p&&e[p]||e[`@@iterator`],typeof e==`function`?e:null)}var h={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},g=Object.assign,_={};function v(e,t,n){this.props=e,this.context=t,this.refs=_,this.updater=n||h}v.prototype.isReactComponent={},v.prototype.setState=function(e,t){if(typeof e!=`object`&&typeof e!=`function`&&e!=null)throw Error(`takes an object of state variables to update or a function which returns an object of state variables.`);this.updater.enqueueSetState(this,e,t,`setState`)},v.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,`forceUpdate`)};function y(){}y.prototype=v.prototype;function b(e,t,n){this.props=e,this.context=t,this.refs=_,this.updater=n||h}var x=b.prototype=new y;x.constructor=b,g(x,v.prototype),x.isPureReactComponent=!0;var ee=Array.isArray;function S(){}var C={H:null,A:null,T:null,S:null},w=Object.prototype.hasOwnProperty;function T(e,n,r){var i=r.ref;return{$$typeof:t,type:e,key:n,ref:i===void 0?null:i,props:r}}function te(e,t){return T(e.type,t,e.props)}function E(e){return typeof e==`object`&&!!e&&e.$$typeof===t}function ne(e){var t={"=":`=0`,":":`=2`};return`$`+e.replace(/[=:]/g,function(e){return t[e]})}var re=/\/+/g;function ie(e,t){return typeof e==`object`&&e&&e.key!=null?ne(``+e.key):t.toString(36)}function ae(e){switch(e.status){case`fulfilled`:return e.value;case`rejected`:throw e.reason;default:switch(typeof e.status==`string`?e.then(S,S):(e.status=`pending`,e.then(function(t){e.status===`pending`&&(e.status=`fulfilled`,e.value=t)},function(t){e.status===`pending`&&(e.status=`rejected`,e.reason=t)})),e.status){case`fulfilled`:return e.value;case`rejected`:throw e.reason}}throw e}function oe(e,r,i,a,o){var s=typeof e;(s===`undefined`||s===`boolean`)&&(e=null);var c=!1;if(e===null)c=!0;else switch(s){case`bigint`:case`string`:case`number`:c=!0;break;case`object`:switch(e.$$typeof){case t:case n:c=!0;break;case d:return c=e._init,oe(c(e._payload),r,i,a,o)}}if(c)return o=o(e),c=a===``?`.`+ie(e,0):a,ee(o)?(i=``,c!=null&&(i=c.replace(re,`$&/`)+`/`),oe(o,r,i,``,function(e){return e})):o!=null&&(E(o)&&(o=te(o,i+(o.key==null||e&&e.key===o.key?``:(``+o.key).replace(re,`$&/`)+`/`)+c)),r.push(o)),1;c=0;var l=a===``?`.`:a+`:`;if(ee(e))for(var u=0;u<e.length;u++)a=e[u],s=l+ie(a,u),c+=oe(a,r,i,s,o);else if(u=m(e),typeof u==`function`)for(e=u.call(e),u=0;!(a=e.next()).done;)a=a.value,s=l+ie(a,u++),c+=oe(a,r,i,s,o);else if(s===`object`){if(typeof e.then==`function`)return oe(ae(e),r,i,a,o);throw r=String(e),Error(`Objects are not valid as a React child (found: `+(r===`[object Object]`?`object with keys {`+Object.keys(e).join(`, `)+`}`:r)+`). If you meant to render a collection of children, use an array instead.`)}return c}function se(e,t,n){if(e==null)return e;var r=[],i=0;return oe(e,r,``,``,function(e){return t.call(n,e,i++)}),r}function ce(e){if(e._status===-1){var t=e._result;t=t(),t.then(function(t){(e._status===0||e._status===-1)&&(e._status=1,e._result=t)},function(t){(e._status===0||e._status===-1)&&(e._status=2,e._result=t)}),e._status===-1&&(e._status=0,e._result=t)}if(e._status===1)return e._result.default;throw e._result}var D=typeof reportError==`function`?reportError:function(e){if(typeof window==`object`&&typeof window.ErrorEvent==`function`){var t=new window.ErrorEvent(`error`,{bubbles:!0,cancelable:!0,message:typeof e==`object`&&e&&typeof e.message==`string`?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process==`object`&&typeof process.emit==`function`){process.emit(`uncaughtException`,e);return}console.error(e)},O={map:se,forEach:function(e,t,n){se(e,function(){t.apply(this,arguments)},n)},count:function(e){var t=0;return se(e,function(){t++}),t},toArray:function(e){return se(e,function(e){return e})||[]},only:function(e){if(!E(e))throw Error(`React.Children.only expected to receive a single React element child.`);return e}};e.Activity=f,e.Children=O,e.Component=v,e.Fragment=r,e.Profiler=a,e.PureComponent=b,e.StrictMode=i,e.Suspense=l,e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=C,e.__COMPILER_RUNTIME={__proto__:null,c:function(e){return C.H.useMemoCache(e)}},e.cache=function(e){return function(){return e.apply(null,arguments)}},e.cacheSignal=function(){return null},e.cloneElement=function(e,t,n){if(e==null)throw Error(`The argument must be a React element, but you passed `+e+`.`);var r=g({},e.props),i=e.key;if(t!=null)for(a in t.key!==void 0&&(i=``+t.key),t)!w.call(t,a)||a===`key`||a===`__self`||a===`__source`||a===`ref`&&t.ref===void 0||(r[a]=t[a]);var a=arguments.length-2;if(a===1)r.children=n;else if(1<a){for(var o=Array(a),s=0;s<a;s++)o[s]=arguments[s+2];r.children=o}return T(e.type,i,r)},e.createContext=function(e){return e={$$typeof:s,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null},e.Provider=e,e.Consumer={$$typeof:o,_context:e},e},e.createElement=function(e,t,n){var r,i={},a=null;if(t!=null)for(r in t.key!==void 0&&(a=``+t.key),t)w.call(t,r)&&r!==`key`&&r!==`__self`&&r!==`__source`&&(i[r]=t[r]);var o=arguments.length-2;if(o===1)i.children=n;else if(1<o){for(var s=Array(o),c=0;c<o;c++)s[c]=arguments[c+2];i.children=s}if(e&&e.defaultProps)for(r in o=e.defaultProps,o)i[r]===void 0&&(i[r]=o[r]);return T(e,a,i)},e.createRef=function(){return{current:null}},e.forwardRef=function(e){return{$$typeof:c,render:e}},e.isValidElement=E,e.lazy=function(e){return{$$typeof:d,_payload:{_status:-1,_result:e},_init:ce}},e.memo=function(e,t){return{$$typeof:u,type:e,compare:t===void 0?null:t}},e.startTransition=function(e){var t=C.T,n={};C.T=n;try{var r=e(),i=C.S;i!==null&&i(n,r),typeof r==`object`&&r&&typeof r.then==`function`&&r.then(S,D)}catch(e){D(e)}finally{t!==null&&n.types!==null&&(t.types=n.types),C.T=t}},e.unstable_useCacheRefresh=function(){return C.H.useCacheRefresh()},e.use=function(e){return C.H.use(e)},e.useActionState=function(e,t,n){return C.H.useActionState(e,t,n)},e.useCallback=function(e,t){return C.H.useCallback(e,t)},e.useContext=function(e){return C.H.useContext(e)},e.useDebugValue=function(){},e.useDeferredValue=function(e,t){return C.H.useDeferredValue(e,t)},e.useEffect=function(e,t){return C.H.useEffect(e,t)},e.useEffectEvent=function(e){return C.H.useEffectEvent(e)},e.useId=function(){return C.H.useId()},e.useImperativeHandle=function(e,t,n){return C.H.useImperativeHandle(e,t,n)},e.useInsertionEffect=function(e,t){return C.H.useInsertionEffect(e,t)},e.useLayoutEffect=function(e,t){return C.H.useLayoutEffect(e,t)},e.useMemo=function(e,t){return C.H.useMemo(e,t)},e.useOptimistic=function(e,t){return C.H.useOptimistic(e,t)},e.useReducer=function(e,t,n){return C.H.useReducer(e,t,n)},e.useRef=function(e){return C.H.useRef(e)},e.useState=function(e){return C.H.useState(e)},e.useSyncExternalStore=function(e,t,n){return C.H.useSyncExternalStore(e,t,n)},e.useTransition=function(){return C.H.useTransition()},e.version=`19.2.5`})),u=o(((e,t)=>{t.exports=l()})),d=o((e=>{function t(e,t){var n=e.length;e.push(t);a:for(;0<n;){var r=n-1>>>1,a=e[r];if(0<i(a,t))e[r]=t,e[n]=a,n=r;else break a}}function n(e){return e.length===0?null:e[0]}function r(e){if(e.length===0)return null;var t=e[0],n=e.pop();if(n!==t){e[0]=n;a:for(var r=0,a=e.length,o=a>>>1;r<o;){var s=2*(r+1)-1,c=e[s],l=s+1,u=e[l];if(0>i(c,n))l<a&&0>i(u,c)?(e[r]=u,e[l]=n,r=l):(e[r]=c,e[s]=n,r=s);else if(l<a&&0>i(u,n))e[r]=u,e[l]=n,r=l;else break a}}return t}function i(e,t){var n=e.sortIndex-t.sortIndex;return n===0?e.id-t.id:n}if(e.unstable_now=void 0,typeof performance==`object`&&typeof performance.now==`function`){var a=performance;e.unstable_now=function(){return a.now()}}else{var o=Date,s=o.now();e.unstable_now=function(){return o.now()-s}}var c=[],l=[],u=1,d=null,f=3,p=!1,m=!1,h=!1,g=!1,_=typeof setTimeout==`function`?setTimeout:null,v=typeof clearTimeout==`function`?clearTimeout:null,y=typeof setImmediate<`u`?setImmediate:null;function b(e){for(var i=n(l);i!==null;){if(i.callback===null)r(l);else if(i.startTime<=e)r(l),i.sortIndex=i.expirationTime,t(c,i);else break;i=n(l)}}function x(e){if(h=!1,b(e),!m)if(n(c)!==null)m=!0,ee||(ee=!0,E());else{var t=n(l);t!==null&&ie(x,t.startTime-e)}}var ee=!1,S=-1,C=5,w=-1;function T(){return g?!0:!(e.unstable_now()-w<C)}function te(){if(g=!1,ee){var t=e.unstable_now();w=t;var i=!0;try{a:{m=!1,h&&(h=!1,v(S),S=-1),p=!0;var a=f;try{b:{for(b(t),d=n(c);d!==null&&!(d.expirationTime>t&&T());){var o=d.callback;if(typeof o==`function`){d.callback=null,f=d.priorityLevel;var s=o(d.expirationTime<=t);if(t=e.unstable_now(),typeof s==`function`){d.callback=s,b(t),i=!0;break b}d===n(c)&&r(c),b(t)}else r(c);d=n(c)}if(d!==null)i=!0;else{var u=n(l);u!==null&&ie(x,u.startTime-t),i=!1}}break a}finally{d=null,f=a,p=!1}i=void 0}}finally{i?E():ee=!1}}}var E;if(typeof y==`function`)E=function(){y(te)};else if(typeof MessageChannel<`u`){var ne=new MessageChannel,re=ne.port2;ne.port1.onmessage=te,E=function(){re.postMessage(null)}}else E=function(){_(te,0)};function ie(t,n){S=_(function(){t(e.unstable_now())},n)}e.unstable_IdlePriority=5,e.unstable_ImmediatePriority=1,e.unstable_LowPriority=4,e.unstable_NormalPriority=3,e.unstable_Profiling=null,e.unstable_UserBlockingPriority=2,e.unstable_cancelCallback=function(e){e.callback=null},e.unstable_forceFrameRate=function(e){0>e||125<e?console.error(`forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported`):C=0<e?Math.floor(1e3/e):5},e.unstable_getCurrentPriorityLevel=function(){return f},e.unstable_next=function(e){switch(f){case 1:case 2:case 3:var t=3;break;default:t=f}var n=f;f=t;try{return e()}finally{f=n}},e.unstable_requestPaint=function(){g=!0},e.unstable_runWithPriority=function(e,t){switch(e){case 1:case 2:case 3:case 4:case 5:break;default:e=3}var n=f;f=e;try{return t()}finally{f=n}},e.unstable_scheduleCallback=function(r,i,a){var o=e.unstable_now();switch(typeof a==`object`&&a?(a=a.delay,a=typeof a==`number`&&0<a?o+a:o):a=o,r){case 1:var s=-1;break;case 2:s=250;break;case 5:s=1073741823;break;case 4:s=1e4;break;default:s=5e3}return s=a+s,r={id:u++,callback:i,priorityLevel:r,startTime:a,expirationTime:s,sortIndex:-1},a>o?(r.sortIndex=a,t(l,r),n(c)===null&&r===n(l)&&(h?(v(S),S=-1):h=!0,ie(x,a-o))):(r.sortIndex=s,t(c,r),m||p||(m=!0,ee||(ee=!0,E()))),r},e.unstable_shouldYield=T,e.unstable_wrapCallback=function(e){var t=f;return function(){var n=f;f=t;try{return e.apply(this,arguments)}finally{f=n}}}})),f=o(((e,t)=>{t.exports=d()})),p=o((e=>{var t=u();function n(e){var t=`https://react.dev/errors/`+e;if(1<arguments.length){t+=`?args[]=`+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+=`&args[]=`+encodeURIComponent(arguments[n])}return`Minified React error #`+e+`; visit `+t+` for the full message or use the non-minified dev environment for full errors and additional helpful warnings.`}function r(){}var i={d:{f:r,r:function(){throw Error(n(522))},D:r,C:r,L:r,m:r,X:r,S:r,M:r},p:0,findDOMNode:null},a=Symbol.for(`react.portal`);function o(e,t,n){var r=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:a,key:r==null?null:``+r,children:e,containerInfo:t,implementation:n}}var s=t.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function c(e,t){if(e===`font`)return``;if(typeof t==`string`)return t===`use-credentials`?t:``}e.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=i,e.createPortal=function(e,t){var r=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)throw Error(n(299));return o(e,t,null,r)},e.flushSync=function(e){var t=s.T,n=i.p;try{if(s.T=null,i.p=2,e)return e()}finally{s.T=t,i.p=n,i.d.f()}},e.preconnect=function(e,t){typeof e==`string`&&(t?(t=t.crossOrigin,t=typeof t==`string`?t===`use-credentials`?t:``:void 0):t=null,i.d.C(e,t))},e.prefetchDNS=function(e){typeof e==`string`&&i.d.D(e)},e.preinit=function(e,t){if(typeof e==`string`&&t&&typeof t.as==`string`){var n=t.as,r=c(n,t.crossOrigin),a=typeof t.integrity==`string`?t.integrity:void 0,o=typeof t.fetchPriority==`string`?t.fetchPriority:void 0;n===`style`?i.d.S(e,typeof t.precedence==`string`?t.precedence:void 0,{crossOrigin:r,integrity:a,fetchPriority:o}):n===`script`&&i.d.X(e,{crossOrigin:r,integrity:a,fetchPriority:o,nonce:typeof t.nonce==`string`?t.nonce:void 0})}},e.preinitModule=function(e,t){if(typeof e==`string`)if(typeof t==`object`&&t){if(t.as==null||t.as===`script`){var n=c(t.as,t.crossOrigin);i.d.M(e,{crossOrigin:n,integrity:typeof t.integrity==`string`?t.integrity:void 0,nonce:typeof t.nonce==`string`?t.nonce:void 0})}}else t??i.d.M(e)},e.preload=function(e,t){if(typeof e==`string`&&typeof t==`object`&&t&&typeof t.as==`string`){var n=t.as,r=c(n,t.crossOrigin);i.d.L(e,n,{crossOrigin:r,integrity:typeof t.integrity==`string`?t.integrity:void 0,nonce:typeof t.nonce==`string`?t.nonce:void 0,type:typeof t.type==`string`?t.type:void 0,fetchPriority:typeof t.fetchPriority==`string`?t.fetchPriority:void 0,referrerPolicy:typeof t.referrerPolicy==`string`?t.referrerPolicy:void 0,imageSrcSet:typeof t.imageSrcSet==`string`?t.imageSrcSet:void 0,imageSizes:typeof t.imageSizes==`string`?t.imageSizes:void 0,media:typeof t.media==`string`?t.media:void 0})}},e.preloadModule=function(e,t){if(typeof e==`string`)if(t){var n=c(t.as,t.crossOrigin);i.d.m(e,{as:typeof t.as==`string`&&t.as!==`script`?t.as:void 0,crossOrigin:n,integrity:typeof t.integrity==`string`?t.integrity:void 0})}else i.d.m(e)},e.requestFormReset=function(e){i.d.r(e)},e.unstable_batchedUpdates=function(e,t){return e(t)},e.useFormState=function(e,t,n){return s.H.useFormState(e,t,n)},e.useFormStatus=function(){return s.H.useHostTransitionStatus()},e.version=`19.2.5`})),m=o(((e,t)=>{function n(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>`u`||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!=`function`))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n)}catch(e){console.error(e)}}n(),t.exports=p()})),h=o((e=>{var t=f(),n=u(),r=m();function i(e){var t=`https://react.dev/errors/`+e;if(1<arguments.length){t+=`?args[]=`+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+=`&args[]=`+encodeURIComponent(arguments[n])}return`Minified React error #`+e+`; visit `+t+` for the full message or use the non-minified dev environment for full errors and additional helpful warnings.`}function a(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function o(e){var t=e,n=e;if(e.alternate)for(;t.return;)t=t.return;else{e=t;do t=e,t.flags&4098&&(n=t.return),e=t.return;while(e)}return t.tag===3?n:null}function s(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function c(e){if(e.tag===31){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function l(e){if(o(e)!==e)throw Error(i(188))}function d(e){var t=e.alternate;if(!t){if(t=o(e),t===null)throw Error(i(188));return t===e?e:null}for(var n=e,r=t;;){var a=n.return;if(a===null)break;var s=a.alternate;if(s===null){if(r=a.return,r!==null){n=r;continue}break}if(a.child===s.child){for(s=a.child;s;){if(s===n)return l(a),e;if(s===r)return l(a),t;s=s.sibling}throw Error(i(188))}if(n.return!==r.return)n=a,r=s;else{for(var c=!1,u=a.child;u;){if(u===n){c=!0,n=a,r=s;break}if(u===r){c=!0,r=a,n=s;break}u=u.sibling}if(!c){for(u=s.child;u;){if(u===n){c=!0,n=s,r=a;break}if(u===r){c=!0,r=s,n=a;break}u=u.sibling}if(!c)throw Error(i(189))}}if(n.alternate!==r)throw Error(i(190))}if(n.tag!==3)throw Error(i(188));return n.stateNode.current===n?e:t}function p(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e;for(e=e.child;e!==null;){if(t=p(e),t!==null)return t;e=e.sibling}return null}var h=Object.assign,g=Symbol.for(`react.element`),_=Symbol.for(`react.transitional.element`),v=Symbol.for(`react.portal`),y=Symbol.for(`react.fragment`),b=Symbol.for(`react.strict_mode`),x=Symbol.for(`react.profiler`),ee=Symbol.for(`react.consumer`),S=Symbol.for(`react.context`),C=Symbol.for(`react.forward_ref`),w=Symbol.for(`react.suspense`),T=Symbol.for(`react.suspense_list`),te=Symbol.for(`react.memo`),E=Symbol.for(`react.lazy`),ne=Symbol.for(`react.activity`),re=Symbol.for(`react.memo_cache_sentinel`),ie=Symbol.iterator;function ae(e){return typeof e!=`object`||!e?null:(e=ie&&e[ie]||e[`@@iterator`],typeof e==`function`?e:null)}var oe=Symbol.for(`react.client.reference`);function se(e){if(e==null)return null;if(typeof e==`function`)return e.$$typeof===oe?null:e.displayName||e.name||null;if(typeof e==`string`)return e;switch(e){case y:return`Fragment`;case x:return`Profiler`;case b:return`StrictMode`;case w:return`Suspense`;case T:return`SuspenseList`;case ne:return`Activity`}if(typeof e==`object`)switch(e.$$typeof){case v:return`Portal`;case S:return e.displayName||`Context`;case ee:return(e._context.displayName||`Context`)+`.Consumer`;case C:var t=e.render;return e=e.displayName,e||=(e=t.displayName||t.name||``,e===``?`ForwardRef`:`ForwardRef(`+e+`)`),e;case te:return t=e.displayName||null,t===null?se(e.type)||`Memo`:t;case E:t=e._payload,e=e._init;try{return se(e(t))}catch{}}return null}var ce=Array.isArray,D=n.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,O=r.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,le={pending:!1,data:null,method:null,action:null},ue=[],de=-1;function fe(e){return{current:e}}function pe(e){0>de||(e.current=ue[de],ue[de]=null,de--)}function k(e,t){de++,ue[de]=e.current,e.current=t}var me=fe(null),he=fe(null),ge=fe(null),_e=fe(null);function ve(e,t){switch(k(ge,t),k(he,e),k(me,null),t.nodeType){case 9:case 11:e=(e=t.documentElement)&&(e=e.namespaceURI)?Vd(e):0;break;default:if(e=t.tagName,t=t.namespaceURI)t=Vd(t),e=Hd(t,e);else switch(e){case`svg`:e=1;break;case`math`:e=2;break;default:e=0}}pe(me),k(me,e)}function ye(){pe(me),pe(he),pe(ge)}function be(e){e.memoizedState!==null&&k(_e,e);var t=me.current,n=Hd(t,e.type);t!==n&&(k(he,e),k(me,n))}function xe(e){he.current===e&&(pe(me),pe(he)),_e.current===e&&(pe(_e),Qf._currentValue=le)}var Se,Ce;function we(e){if(Se===void 0)try{throw Error()}catch(e){var t=e.stack.trim().match(/\n( *(at )?)/);Se=t&&t[1]||``,Ce=-1<e.stack.indexOf(`
    at`)?` (<anonymous>)`:-1<e.stack.indexOf(`@`)?`@unknown:0:0`:``}return`
`+Se+e+Ce}var Te=!1;function Ee(e,t){if(!e||Te)return``;Te=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var r={DetermineComponentFrameRoot:function(){try{if(t){var n=function(){throw Error()};if(Object.defineProperty(n.prototype,`props`,{set:function(){throw Error()}}),typeof Reflect==`object`&&Reflect.construct){try{Reflect.construct(n,[])}catch(e){var r=e}Reflect.construct(e,[],n)}else{try{n.call()}catch(e){r=e}e.call(n.prototype)}}else{try{throw Error()}catch(e){r=e}(n=e())&&typeof n.catch==`function`&&n.catch(function(){})}}catch(e){if(e&&r&&typeof e.stack==`string`)return[e.stack,r.stack]}return[null,null]}};r.DetermineComponentFrameRoot.displayName=`DetermineComponentFrameRoot`;var i=Object.getOwnPropertyDescriptor(r.DetermineComponentFrameRoot,`name`);i&&i.configurable&&Object.defineProperty(r.DetermineComponentFrameRoot,`name`,{value:`DetermineComponentFrameRoot`});var a=r.DetermineComponentFrameRoot(),o=a[0],s=a[1];if(o&&s){var c=o.split(`
`),l=s.split(`
`);for(i=r=0;r<c.length&&!c[r].includes(`DetermineComponentFrameRoot`);)r++;for(;i<l.length&&!l[i].includes(`DetermineComponentFrameRoot`);)i++;if(r===c.length||i===l.length)for(r=c.length-1,i=l.length-1;1<=r&&0<=i&&c[r]!==l[i];)i--;for(;1<=r&&0<=i;r--,i--)if(c[r]!==l[i]){if(r!==1||i!==1)do if(r--,i--,0>i||c[r]!==l[i]){var u=`
`+c[r].replace(` at new `,` at `);return e.displayName&&u.includes(`<anonymous>`)&&(u=u.replace(`<anonymous>`,e.displayName)),u}while(1<=r&&0<=i);break}}}finally{Te=!1,Error.prepareStackTrace=n}return(n=e?e.displayName||e.name:``)?we(n):``}function De(e,t){switch(e.tag){case 26:case 27:case 5:return we(e.type);case 16:return we(`Lazy`);case 13:return e.child!==t&&t!==null?we(`Suspense Fallback`):we(`Suspense`);case 19:return we(`SuspenseList`);case 0:case 15:return Ee(e.type,!1);case 11:return Ee(e.type.render,!1);case 1:return Ee(e.type,!0);case 31:return we(`Activity`);default:return``}}function Oe(e){try{var t=``,n=null;do t+=De(e,n),n=e,e=e.return;while(e);return t}catch(e){return`
Error generating stack: `+e.message+`
`+e.stack}}var ke=Object.prototype.hasOwnProperty,Ae=t.unstable_scheduleCallback,je=t.unstable_cancelCallback,Me=t.unstable_shouldYield,Ne=t.unstable_requestPaint,Pe=t.unstable_now,Fe=t.unstable_getCurrentPriorityLevel,Ie=t.unstable_ImmediatePriority,Le=t.unstable_UserBlockingPriority,Re=t.unstable_NormalPriority,ze=t.unstable_LowPriority,Be=t.unstable_IdlePriority,Ve=t.log,He=t.unstable_setDisableYieldValue,Ue=null,We=null;function Ge(e){if(typeof Ve==`function`&&He(e),We&&typeof We.setStrictMode==`function`)try{We.setStrictMode(Ue,e)}catch{}}var Ke=Math.clz32?Math.clz32:Ye,qe=Math.log,Je=Math.LN2;function Ye(e){return e>>>=0,e===0?32:31-(qe(e)/Je|0)|0}var Xe=256,Ze=262144,Qe=4194304;function $e(e){var t=e&42;if(t!==0)return t;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&261888;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function et(e,t,n){var r=e.pendingLanes;if(r===0)return 0;var i=0,a=e.suspendedLanes,o=e.pingedLanes;e=e.warmLanes;var s=r&134217727;return s===0?(s=r&~a,s===0?o===0?n||(n=r&~e,n!==0&&(i=$e(n))):i=$e(o):i=$e(s)):(r=s&~a,r===0?(o&=s,o===0?n||(n=s&~e,n!==0&&(i=$e(n))):i=$e(o)):i=$e(r)),i===0?0:t!==0&&t!==i&&(t&a)===0&&(a=i&-i,n=t&-t,a>=n||a===32&&n&4194048)?t:i}function tt(e,t){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&t)===0}function nt(e,t){switch(e){case 1:case 2:case 4:case 8:case 64:return t+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function rt(){var e=Qe;return Qe<<=1,!(Qe&62914560)&&(Qe=4194304),e}function it(e){for(var t=[],n=0;31>n;n++)t.push(e);return t}function at(e,t){e.pendingLanes|=t,t!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function ot(e,t,n,r,i,a){var o=e.pendingLanes;e.pendingLanes=n,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=n,e.entangledLanes&=n,e.errorRecoveryDisabledLanes&=n,e.shellSuspendCounter=0;var s=e.entanglements,c=e.expirationTimes,l=e.hiddenUpdates;for(n=o&~n;0<n;){var u=31-Ke(n),d=1<<u;s[u]=0,c[u]=-1;var f=l[u];if(f!==null)for(l[u]=null,u=0;u<f.length;u++){var p=f[u];p!==null&&(p.lane&=-536870913)}n&=~d}r!==0&&st(e,r,0),a!==0&&i===0&&e.tag!==0&&(e.suspendedLanes|=a&~(o&~t))}function st(e,t,n){e.pendingLanes|=t,e.suspendedLanes&=~t;var r=31-Ke(t);e.entangledLanes|=t,e.entanglements[r]=e.entanglements[r]|1073741824|n&261930}function ct(e,t){var n=e.entangledLanes|=t;for(e=e.entanglements;n;){var r=31-Ke(n),i=1<<r;i&t|e[r]&t&&(e[r]|=t),n&=~i}}function lt(e,t){var n=t&-t;return n=n&42?1:ut(n),(n&(e.suspendedLanes|t))===0?n:0}function ut(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function dt(e){return e&=-e,2<e?8<e?e&134217727?32:268435456:8:2}function ft(){var e=O.p;return e===0?(e=window.event,e===void 0?32:mp(e.type)):e}function pt(e,t){var n=O.p;try{return O.p=e,t()}finally{O.p=n}}var mt=Math.random().toString(36).slice(2),ht=`__reactFiber$`+mt,gt=`__reactProps$`+mt,_t=`__reactContainer$`+mt,vt=`__reactEvents$`+mt,yt=`__reactListeners$`+mt,bt=`__reactHandles$`+mt,xt=`__reactResources$`+mt,St=`__reactMarker$`+mt;function Ct(e){delete e[ht],delete e[gt],delete e[vt],delete e[yt],delete e[bt]}function wt(e){var t=e[ht];if(t)return t;for(var n=e.parentNode;n;){if(t=n[_t]||n[ht]){if(n=t.alternate,t.child!==null||n!==null&&n.child!==null)for(e=df(e);e!==null;){if(n=e[ht])return n;e=df(e)}return t}e=n,n=e.parentNode}return null}function Tt(e){if(e=e[ht]||e[_t]){var t=e.tag;if(t===5||t===6||t===13||t===31||t===26||t===27||t===3)return e}return null}function Et(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e.stateNode;throw Error(i(33))}function Dt(e){var t=e[xt];return t||=e[xt]={hoistableStyles:new Map,hoistableScripts:new Map},t}function A(e){e[St]=!0}var Ot=new Set,kt={};function At(e,t){jt(e,t),jt(e+`Capture`,t)}function jt(e,t){for(kt[e]=t,e=0;e<t.length;e++)Ot.add(t[e])}var Mt=RegExp(`^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$`),Nt={},Pt={};function Ft(e){return ke.call(Pt,e)?!0:ke.call(Nt,e)?!1:Mt.test(e)?Pt[e]=!0:(Nt[e]=!0,!1)}function It(e,t,n){if(Ft(t))if(n===null)e.removeAttribute(t);else{switch(typeof n){case`undefined`:case`function`:case`symbol`:e.removeAttribute(t);return;case`boolean`:var r=t.toLowerCase().slice(0,5);if(r!==`data-`&&r!==`aria-`){e.removeAttribute(t);return}}e.setAttribute(t,``+n)}}function Lt(e,t,n){if(n===null)e.removeAttribute(t);else{switch(typeof n){case`undefined`:case`function`:case`symbol`:case`boolean`:e.removeAttribute(t);return}e.setAttribute(t,``+n)}}function Rt(e,t,n,r){if(r===null)e.removeAttribute(n);else{switch(typeof r){case`undefined`:case`function`:case`symbol`:case`boolean`:e.removeAttribute(n);return}e.setAttributeNS(t,n,``+r)}}function zt(e){switch(typeof e){case`bigint`:case`boolean`:case`number`:case`string`:case`undefined`:return e;case`object`:return e;default:return``}}function Bt(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()===`input`&&(t===`checkbox`||t===`radio`)}function Vt(e,t,n){var r=Object.getOwnPropertyDescriptor(e.constructor.prototype,t);if(!e.hasOwnProperty(t)&&r!==void 0&&typeof r.get==`function`&&typeof r.set==`function`){var i=r.get,a=r.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return i.call(this)},set:function(e){n=``+e,a.call(this,e)}}),Object.defineProperty(e,t,{enumerable:r.enumerable}),{getValue:function(){return n},setValue:function(e){n=``+e},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function Ht(e){if(!e._valueTracker){var t=Bt(e)?`checked`:`value`;e._valueTracker=Vt(e,t,``+e[t])}}function Ut(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var n=t.getValue(),r=``;return e&&(r=Bt(e)?e.checked?`true`:`false`:e.value),e=r,e===n?!1:(t.setValue(e),!0)}function Wt(e){if(e||=typeof document<`u`?document:void 0,e===void 0)return null;try{return e.activeElement||e.body}catch{return e.body}}var Gt=/[\n"\\]/g;function Kt(e){return e.replace(Gt,function(e){return`\\`+e.charCodeAt(0).toString(16)+` `})}function qt(e,t,n,r,i,a,o,s){e.name=``,o!=null&&typeof o!=`function`&&typeof o!=`symbol`&&typeof o!=`boolean`?e.type=o:e.removeAttribute(`type`),t==null?o!==`submit`&&o!==`reset`||e.removeAttribute(`value`):o===`number`?(t===0&&e.value===``||e.value!=t)&&(e.value=``+zt(t)):e.value!==``+zt(t)&&(e.value=``+zt(t)),t==null?n==null?r!=null&&e.removeAttribute(`value`):Yt(e,o,zt(n)):Yt(e,o,zt(t)),i==null&&a!=null&&(e.defaultChecked=!!a),i!=null&&(e.checked=i&&typeof i!=`function`&&typeof i!=`symbol`),s!=null&&typeof s!=`function`&&typeof s!=`symbol`&&typeof s!=`boolean`?e.name=``+zt(s):e.removeAttribute(`name`)}function Jt(e,t,n,r,i,a,o,s){if(a!=null&&typeof a!=`function`&&typeof a!=`symbol`&&typeof a!=`boolean`&&(e.type=a),t!=null||n!=null){if(!(a!==`submit`&&a!==`reset`||t!=null)){Ht(e);return}n=n==null?``:``+zt(n),t=t==null?n:``+zt(t),s||t===e.value||(e.value=t),e.defaultValue=t}r??=i,r=typeof r!=`function`&&typeof r!=`symbol`&&!!r,e.checked=s?e.checked:!!r,e.defaultChecked=!!r,o!=null&&typeof o!=`function`&&typeof o!=`symbol`&&typeof o!=`boolean`&&(e.name=o),Ht(e)}function Yt(e,t,n){t===`number`&&Wt(e.ownerDocument)===e||e.defaultValue===``+n||(e.defaultValue=``+n)}function Xt(e,t,n,r){if(e=e.options,t){t={};for(var i=0;i<n.length;i++)t[`$`+n[i]]=!0;for(n=0;n<e.length;n++)i=t.hasOwnProperty(`$`+e[n].value),e[n].selected!==i&&(e[n].selected=i),i&&r&&(e[n].defaultSelected=!0)}else{for(n=``+zt(n),t=null,i=0;i<e.length;i++){if(e[i].value===n){e[i].selected=!0,r&&(e[i].defaultSelected=!0);return}t!==null||e[i].disabled||(t=e[i])}t!==null&&(t.selected=!0)}}function Zt(e,t,n){if(t!=null&&(t=``+zt(t),t!==e.value&&(e.value=t),n==null)){e.defaultValue!==t&&(e.defaultValue=t);return}e.defaultValue=n==null?``:``+zt(n)}function Qt(e,t,n,r){if(t==null){if(r!=null){if(n!=null)throw Error(i(92));if(ce(r)){if(1<r.length)throw Error(i(93));r=r[0]}n=r}n??=``,t=n}n=zt(t),e.defaultValue=n,r=e.textContent,r===n&&r!==``&&r!==null&&(e.value=r),Ht(e)}function $t(e,t){if(t){var n=e.firstChild;if(n&&n===e.lastChild&&n.nodeType===3){n.nodeValue=t;return}}e.textContent=t}var en=new Set(`animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp`.split(` `));function tn(e,t,n){var r=t.indexOf(`--`)===0;n==null||typeof n==`boolean`||n===``?r?e.setProperty(t,``):t===`float`?e.cssFloat=``:e[t]=``:r?e.setProperty(t,n):typeof n!=`number`||n===0||en.has(t)?t===`float`?e.cssFloat=n:e[t]=(``+n).trim():e[t]=n+`px`}function nn(e,t,n){if(t!=null&&typeof t!=`object`)throw Error(i(62));if(e=e.style,n!=null){for(var r in n)!n.hasOwnProperty(r)||t!=null&&t.hasOwnProperty(r)||(r.indexOf(`--`)===0?e.setProperty(r,``):r===`float`?e.cssFloat=``:e[r]=``);for(var a in t)r=t[a],t.hasOwnProperty(a)&&n[a]!==r&&tn(e,a,r)}else for(var o in t)t.hasOwnProperty(o)&&tn(e,o,t[o])}function rn(e){if(e.indexOf(`-`)===-1)return!1;switch(e){case`annotation-xml`:case`color-profile`:case`font-face`:case`font-face-src`:case`font-face-uri`:case`font-face-format`:case`font-face-name`:case`missing-glyph`:return!1;default:return!0}}var an=new Map([[`acceptCharset`,`accept-charset`],[`htmlFor`,`for`],[`httpEquiv`,`http-equiv`],[`crossOrigin`,`crossorigin`],[`accentHeight`,`accent-height`],[`alignmentBaseline`,`alignment-baseline`],[`arabicForm`,`arabic-form`],[`baselineShift`,`baseline-shift`],[`capHeight`,`cap-height`],[`clipPath`,`clip-path`],[`clipRule`,`clip-rule`],[`colorInterpolation`,`color-interpolation`],[`colorInterpolationFilters`,`color-interpolation-filters`],[`colorProfile`,`color-profile`],[`colorRendering`,`color-rendering`],[`dominantBaseline`,`dominant-baseline`],[`enableBackground`,`enable-background`],[`fillOpacity`,`fill-opacity`],[`fillRule`,`fill-rule`],[`floodColor`,`flood-color`],[`floodOpacity`,`flood-opacity`],[`fontFamily`,`font-family`],[`fontSize`,`font-size`],[`fontSizeAdjust`,`font-size-adjust`],[`fontStretch`,`font-stretch`],[`fontStyle`,`font-style`],[`fontVariant`,`font-variant`],[`fontWeight`,`font-weight`],[`glyphName`,`glyph-name`],[`glyphOrientationHorizontal`,`glyph-orientation-horizontal`],[`glyphOrientationVertical`,`glyph-orientation-vertical`],[`horizAdvX`,`horiz-adv-x`],[`horizOriginX`,`horiz-origin-x`],[`imageRendering`,`image-rendering`],[`letterSpacing`,`letter-spacing`],[`lightingColor`,`lighting-color`],[`markerEnd`,`marker-end`],[`markerMid`,`marker-mid`],[`markerStart`,`marker-start`],[`overlinePosition`,`overline-position`],[`overlineThickness`,`overline-thickness`],[`paintOrder`,`paint-order`],[`panose-1`,`panose-1`],[`pointerEvents`,`pointer-events`],[`renderingIntent`,`rendering-intent`],[`shapeRendering`,`shape-rendering`],[`stopColor`,`stop-color`],[`stopOpacity`,`stop-opacity`],[`strikethroughPosition`,`strikethrough-position`],[`strikethroughThickness`,`strikethrough-thickness`],[`strokeDasharray`,`stroke-dasharray`],[`strokeDashoffset`,`stroke-dashoffset`],[`strokeLinecap`,`stroke-linecap`],[`strokeLinejoin`,`stroke-linejoin`],[`strokeMiterlimit`,`stroke-miterlimit`],[`strokeOpacity`,`stroke-opacity`],[`strokeWidth`,`stroke-width`],[`textAnchor`,`text-anchor`],[`textDecoration`,`text-decoration`],[`textRendering`,`text-rendering`],[`transformOrigin`,`transform-origin`],[`underlinePosition`,`underline-position`],[`underlineThickness`,`underline-thickness`],[`unicodeBidi`,`unicode-bidi`],[`unicodeRange`,`unicode-range`],[`unitsPerEm`,`units-per-em`],[`vAlphabetic`,`v-alphabetic`],[`vHanging`,`v-hanging`],[`vIdeographic`,`v-ideographic`],[`vMathematical`,`v-mathematical`],[`vectorEffect`,`vector-effect`],[`vertAdvY`,`vert-adv-y`],[`vertOriginX`,`vert-origin-x`],[`vertOriginY`,`vert-origin-y`],[`wordSpacing`,`word-spacing`],[`writingMode`,`writing-mode`],[`xmlnsXlink`,`xmlns:xlink`],[`xHeight`,`x-height`]]),on=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function sn(e){return on.test(``+e)?`javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')`:e}function cn(){}var ln=null;function un(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var dn=null,fn=null;function pn(e){var t=Tt(e);if(t&&(e=t.stateNode)){var n=e[gt]||null;a:switch(e=t.stateNode,t.type){case`input`:if(qt(e,n.value,n.defaultValue,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name),t=n.name,n.type===`radio`&&t!=null){for(n=e;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll(`input[name="`+Kt(``+t)+`"][type="radio"]`),t=0;t<n.length;t++){var r=n[t];if(r!==e&&r.form===e.form){var a=r[gt]||null;if(!a)throw Error(i(90));qt(r,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name)}}for(t=0;t<n.length;t++)r=n[t],r.form===e.form&&Ut(r)}break a;case`textarea`:Zt(e,n.value,n.defaultValue);break a;case`select`:t=n.value,t!=null&&Xt(e,!!n.multiple,t,!1)}}}var mn=!1;function hn(e,t,n){if(mn)return e(t,n);mn=!0;try{return e(t)}finally{if(mn=!1,(dn!==null||fn!==null)&&(bu(),dn&&(t=dn,e=fn,fn=dn=null,pn(t),e)))for(t=0;t<e.length;t++)pn(e[t])}}function gn(e,t){var n=e.stateNode;if(n===null)return null;var r=n[gt]||null;if(r===null)return null;n=r[t];a:switch(t){case`onClick`:case`onClickCapture`:case`onDoubleClick`:case`onDoubleClickCapture`:case`onMouseDown`:case`onMouseDownCapture`:case`onMouseMove`:case`onMouseMoveCapture`:case`onMouseUp`:case`onMouseUpCapture`:case`onMouseEnter`:(r=!r.disabled)||(e=e.type,r=!(e===`button`||e===`input`||e===`select`||e===`textarea`)),e=!r;break a;default:e=!1}if(e)return null;if(n&&typeof n!=`function`)throw Error(i(231,t,typeof n));return n}var _n=!(typeof window>`u`||window.document===void 0||window.document.createElement===void 0),vn=!1;if(_n)try{var yn={};Object.defineProperty(yn,`passive`,{get:function(){vn=!0}}),window.addEventListener(`test`,yn,yn),window.removeEventListener(`test`,yn,yn)}catch{vn=!1}var bn=null,xn=null,Sn=null;function Cn(){if(Sn)return Sn;var e,t=xn,n=t.length,r,i=`value`in bn?bn.value:bn.textContent,a=i.length;for(e=0;e<n&&t[e]===i[e];e++);var o=n-e;for(r=1;r<=o&&t[n-r]===i[a-r];r++);return Sn=i.slice(e,1<r?1-r:void 0)}function wn(e){var t=e.keyCode;return`charCode`in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function Tn(){return!0}function En(){return!1}function Dn(e){function t(t,n,r,i,a){for(var o in this._reactName=t,this._targetInst=r,this.type=n,this.nativeEvent=i,this.target=a,this.currentTarget=null,e)e.hasOwnProperty(o)&&(t=e[o],this[o]=t?t(i):i[o]);return this.isDefaultPrevented=(i.defaultPrevented==null?!1===i.returnValue:i.defaultPrevented)?Tn:En,this.isPropagationStopped=En,this}return h(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var e=this.nativeEvent;e&&(e.preventDefault?e.preventDefault():typeof e.returnValue!=`unknown`&&(e.returnValue=!1),this.isDefaultPrevented=Tn)},stopPropagation:function(){var e=this.nativeEvent;e&&(e.stopPropagation?e.stopPropagation():typeof e.cancelBubble!=`unknown`&&(e.cancelBubble=!0),this.isPropagationStopped=Tn)},persist:function(){},isPersistent:Tn}),t}var On={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},kn=Dn(On),j=h({},On,{view:0,detail:0}),An=Dn(j),jn,Mn,Nn,Pn=h({},j,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Gn,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return`movementX`in e?e.movementX:(e!==Nn&&(Nn&&e.type===`mousemove`?(jn=e.screenX-Nn.screenX,Mn=e.screenY-Nn.screenY):Mn=jn=0,Nn=e),jn)},movementY:function(e){return`movementY`in e?e.movementY:Mn}}),Fn=Dn(Pn),In=Dn(h({},Pn,{dataTransfer:0})),Ln=Dn(h({},j,{relatedTarget:0})),Rn=Dn(h({},On,{animationName:0,elapsedTime:0,pseudoElement:0})),zn=Dn(h({},On,{clipboardData:function(e){return`clipboardData`in e?e.clipboardData:window.clipboardData}})),Bn=Dn(h({},On,{data:0})),Vn={Esc:`Escape`,Spacebar:` `,Left:`ArrowLeft`,Up:`ArrowUp`,Right:`ArrowRight`,Down:`ArrowDown`,Del:`Delete`,Win:`OS`,Menu:`ContextMenu`,Apps:`ContextMenu`,Scroll:`ScrollLock`,MozPrintableKey:`Unidentified`},Hn={8:`Backspace`,9:`Tab`,12:`Clear`,13:`Enter`,16:`Shift`,17:`Control`,18:`Alt`,19:`Pause`,20:`CapsLock`,27:`Escape`,32:` `,33:`PageUp`,34:`PageDown`,35:`End`,36:`Home`,37:`ArrowLeft`,38:`ArrowUp`,39:`ArrowRight`,40:`ArrowDown`,45:`Insert`,46:`Delete`,112:`F1`,113:`F2`,114:`F3`,115:`F4`,116:`F5`,117:`F6`,118:`F7`,119:`F8`,120:`F9`,121:`F10`,122:`F11`,123:`F12`,144:`NumLock`,145:`ScrollLock`,224:`Meta`},Un={Alt:`altKey`,Control:`ctrlKey`,Meta:`metaKey`,Shift:`shiftKey`};function Wn(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=Un[e])?!!t[e]:!1}function Gn(){return Wn}var Kn=Dn(h({},j,{key:function(e){if(e.key){var t=Vn[e.key]||e.key;if(t!==`Unidentified`)return t}return e.type===`keypress`?(e=wn(e),e===13?`Enter`:String.fromCharCode(e)):e.type===`keydown`||e.type===`keyup`?Hn[e.keyCode]||`Unidentified`:``},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Gn,charCode:function(e){return e.type===`keypress`?wn(e):0},keyCode:function(e){return e.type===`keydown`||e.type===`keyup`?e.keyCode:0},which:function(e){return e.type===`keypress`?wn(e):e.type===`keydown`||e.type===`keyup`?e.keyCode:0}})),qn=Dn(h({},Pn,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0})),Jn=Dn(h({},j,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Gn})),Yn=Dn(h({},On,{propertyName:0,elapsedTime:0,pseudoElement:0})),Xn=Dn(h({},Pn,{deltaX:function(e){return`deltaX`in e?e.deltaX:`wheelDeltaX`in e?-e.wheelDeltaX:0},deltaY:function(e){return`deltaY`in e?e.deltaY:`wheelDeltaY`in e?-e.wheelDeltaY:`wheelDelta`in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0})),M=Dn(h({},On,{newState:0,oldState:0})),Zn=[9,13,27,32],Qn=_n&&`CompositionEvent`in window,$n=null;_n&&`documentMode`in document&&($n=document.documentMode);var er=_n&&`TextEvent`in window&&!$n,tr=_n&&(!Qn||$n&&8<$n&&11>=$n),nr=` `,rr=!1;function ir(e,t){switch(e){case`keyup`:return Zn.indexOf(t.keyCode)!==-1;case`keydown`:return t.keyCode!==229;case`keypress`:case`mousedown`:case`focusout`:return!0;default:return!1}}function ar(e){return e=e.detail,typeof e==`object`&&`data`in e?e.data:null}var or=!1;function sr(e,t){switch(e){case`compositionend`:return ar(t);case`keypress`:return t.which===32?(rr=!0,nr):null;case`textInput`:return e=t.data,e===nr&&rr?null:e;default:return null}}function cr(e,t){if(or)return e===`compositionend`||!Qn&&ir(e,t)?(e=Cn(),Sn=xn=bn=null,or=!1,e):null;switch(e){case`paste`:return null;case`keypress`:if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case`compositionend`:return tr&&t.locale!==`ko`?null:t.data;default:return null}}var lr={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function ur(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t===`input`?!!lr[e.type]:t===`textarea`}function dr(e,t,n,r){dn?fn?fn.push(r):fn=[r]:dn=r,t=Ed(t,`onChange`),0<t.length&&(n=new kn(`onChange`,`change`,null,n,r),e.push({event:n,listeners:t}))}var fr=null,pr=null;function mr(e){yd(e,0)}function hr(e){if(Ut(Et(e)))return e}function gr(e,t){if(e===`change`)return t}var _r=!1;if(_n){var vr;if(_n){var yr=`oninput`in document;if(!yr){var br=document.createElement(`div`);br.setAttribute(`oninput`,`return;`),yr=typeof br.oninput==`function`}vr=yr}else vr=!1;_r=vr&&(!document.documentMode||9<document.documentMode)}function xr(){fr&&(fr.detachEvent(`onpropertychange`,Sr),pr=fr=null)}function Sr(e){if(e.propertyName===`value`&&hr(pr)){var t=[];dr(t,pr,e,un(e)),hn(mr,t)}}function Cr(e,t,n){e===`focusin`?(xr(),fr=t,pr=n,fr.attachEvent(`onpropertychange`,Sr)):e===`focusout`&&xr()}function wr(e){if(e===`selectionchange`||e===`keyup`||e===`keydown`)return hr(pr)}function Tr(e,t){if(e===`click`)return hr(t)}function Er(e,t){if(e===`input`||e===`change`)return hr(t)}function Dr(e,t){return e===t&&(e!==0||1/e==1/t)||e!==e&&t!==t}var Or=typeof Object.is==`function`?Object.is:Dr;function kr(e,t){if(Or(e,t))return!0;if(typeof e!=`object`||!e||typeof t!=`object`||!t)return!1;var n=Object.keys(e),r=Object.keys(t);if(n.length!==r.length)return!1;for(r=0;r<n.length;r++){var i=n[r];if(!ke.call(t,i)||!Or(e[i],t[i]))return!1}return!0}function Ar(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function jr(e,t){var n=Ar(e);e=0;for(var r;n;){if(n.nodeType===3){if(r=e+n.textContent.length,e<=t&&r>=t)return{node:n,offset:t-e};e=r}a:{for(;n;){if(n.nextSibling){n=n.nextSibling;break a}n=n.parentNode}n=void 0}n=Ar(n)}}function Mr(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?Mr(e,t.parentNode):`contains`in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function Nr(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var t=Wt(e.document);t instanceof e.HTMLIFrameElement;){try{var n=typeof t.contentWindow.location.href==`string`}catch{n=!1}if(n)e=t.contentWindow;else break;t=Wt(e.document)}return t}function Pr(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t===`input`&&(e.type===`text`||e.type===`search`||e.type===`tel`||e.type===`url`||e.type===`password`)||t===`textarea`||e.contentEditable===`true`)}var Fr=_n&&`documentMode`in document&&11>=document.documentMode,Ir=null,Lr=null,Rr=null,zr=!1;function Br(e,t,n){var r=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;zr||Ir==null||Ir!==Wt(r)||(r=Ir,`selectionStart`in r&&Pr(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),Rr&&kr(Rr,r)||(Rr=r,r=Ed(Lr,`onSelect`),0<r.length&&(t=new kn(`onSelect`,`select`,null,t,n),e.push({event:t,listeners:r}),t.target=Ir)))}function Vr(e,t){var n={};return n[e.toLowerCase()]=t.toLowerCase(),n[`Webkit`+e]=`webkit`+t,n[`Moz`+e]=`moz`+t,n}var Hr={animationend:Vr(`Animation`,`AnimationEnd`),animationiteration:Vr(`Animation`,`AnimationIteration`),animationstart:Vr(`Animation`,`AnimationStart`),transitionrun:Vr(`Transition`,`TransitionRun`),transitionstart:Vr(`Transition`,`TransitionStart`),transitioncancel:Vr(`Transition`,`TransitionCancel`),transitionend:Vr(`Transition`,`TransitionEnd`)},Ur={},Wr={};_n&&(Wr=document.createElement(`div`).style,`AnimationEvent`in window||(delete Hr.animationend.animation,delete Hr.animationiteration.animation,delete Hr.animationstart.animation),`TransitionEvent`in window||delete Hr.transitionend.transition);function Gr(e){if(Ur[e])return Ur[e];if(!Hr[e])return e;var t=Hr[e],n;for(n in t)if(t.hasOwnProperty(n)&&n in Wr)return Ur[e]=t[n];return e}var Kr=Gr(`animationend`),qr=Gr(`animationiteration`),Jr=Gr(`animationstart`),Yr=Gr(`transitionrun`),Xr=Gr(`transitionstart`),Zr=Gr(`transitioncancel`),Qr=Gr(`transitionend`),$r=new Map,ei=`abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel`.split(` `);ei.push(`scrollEnd`);function ti(e,t){$r.set(e,t),At(t,[e])}var ni=typeof reportError==`function`?reportError:function(e){if(typeof window==`object`&&typeof window.ErrorEvent==`function`){var t=new window.ErrorEvent(`error`,{bubbles:!0,cancelable:!0,message:typeof e==`object`&&e&&typeof e.message==`string`?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process==`object`&&typeof process.emit==`function`){process.emit(`uncaughtException`,e);return}console.error(e)},ri=[],ii=0,ai=0;function oi(){for(var e=ii,t=ai=ii=0;t<e;){var n=ri[t];ri[t++]=null;var r=ri[t];ri[t++]=null;var i=ri[t];ri[t++]=null;var a=ri[t];if(ri[t++]=null,r!==null&&i!==null){var o=r.pending;o===null?i.next=i:(i.next=o.next,o.next=i),r.pending=i}a!==0&&ui(n,i,a)}}function si(e,t,n,r){ri[ii++]=e,ri[ii++]=t,ri[ii++]=n,ri[ii++]=r,ai|=r,e.lanes|=r,e=e.alternate,e!==null&&(e.lanes|=r)}function ci(e,t,n,r){return si(e,t,n,r),di(e)}function li(e,t){return si(e,null,null,t),di(e)}function ui(e,t,n){e.lanes|=n;var r=e.alternate;r!==null&&(r.lanes|=n);for(var i=!1,a=e.return;a!==null;)a.childLanes|=n,r=a.alternate,r!==null&&(r.childLanes|=n),a.tag===22&&(e=a.stateNode,e===null||e._visibility&1||(i=!0)),e=a,a=a.return;return e.tag===3?(a=e.stateNode,i&&t!==null&&(i=31-Ke(n),e=a.hiddenUpdates,r=e[i],r===null?e[i]=[t]:r.push(t),t.lane=n|536870912),a):null}function di(e){if(50<du)throw du=0,fu=null,Error(i(185));for(var t=e.return;t!==null;)e=t,t=e.return;return e.tag===3?e.stateNode:null}var fi={};function pi(e,t,n,r){this.tag=e,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function mi(e,t,n,r){return new pi(e,t,n,r)}function hi(e){return e=e.prototype,!(!e||!e.isReactComponent)}function gi(e,t){var n=e.alternate;return n===null?(n=mi(e.tag,t,e.key,e.mode),n.elementType=e.elementType,n.type=e.type,n.stateNode=e.stateNode,n.alternate=e,e.alternate=n):(n.pendingProps=t,n.type=e.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=e.flags&65011712,n.childLanes=e.childLanes,n.lanes=e.lanes,n.child=e.child,n.memoizedProps=e.memoizedProps,n.memoizedState=e.memoizedState,n.updateQueue=e.updateQueue,t=e.dependencies,n.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},n.sibling=e.sibling,n.index=e.index,n.ref=e.ref,n.refCleanup=e.refCleanup,n}function _i(e,t){e.flags&=65011714;var n=e.alternate;return n===null?(e.childLanes=0,e.lanes=t,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=n.childLanes,e.lanes=n.lanes,e.child=n.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=n.memoizedProps,e.memoizedState=n.memoizedState,e.updateQueue=n.updateQueue,e.type=n.type,t=n.dependencies,e.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),e}function vi(e,t,n,r,a,o){var s=0;if(r=e,typeof e==`function`)hi(e)&&(s=1);else if(typeof e==`string`)s=Uf(e,n,me.current)?26:e===`html`||e===`head`||e===`body`?27:5;else a:switch(e){case ne:return e=mi(31,n,t,a),e.elementType=ne,e.lanes=o,e;case y:return yi(n.children,a,o,t);case b:s=8,a|=24;break;case x:return e=mi(12,n,t,a|2),e.elementType=x,e.lanes=o,e;case w:return e=mi(13,n,t,a),e.elementType=w,e.lanes=o,e;case T:return e=mi(19,n,t,a),e.elementType=T,e.lanes=o,e;default:if(typeof e==`object`&&e)switch(e.$$typeof){case S:s=10;break a;case ee:s=9;break a;case C:s=11;break a;case te:s=14;break a;case E:s=16,r=null;break a}s=29,n=Error(i(130,e===null?`null`:typeof e,``)),r=null}return t=mi(s,n,t,a),t.elementType=e,t.type=r,t.lanes=o,t}function yi(e,t,n,r){return e=mi(7,e,r,t),e.lanes=n,e}function bi(e,t,n){return e=mi(6,e,null,t),e.lanes=n,e}function xi(e){var t=mi(18,null,null,0);return t.stateNode=e,t}function Si(e,t,n){return t=mi(4,e.children===null?[]:e.children,e.key,t),t.lanes=n,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}var Ci=new WeakMap;function wi(e,t){if(typeof e==`object`&&e){var n=Ci.get(e);return n===void 0?(t={value:e,source:t,stack:Oe(t)},Ci.set(e,t),t):n}return{value:e,source:t,stack:Oe(t)}}var Ti=[],Ei=0,Di=null,Oi=0,ki=[],Ai=0,ji=null,Mi=1,Ni=``;function Pi(e,t){Ti[Ei++]=Oi,Ti[Ei++]=Di,Di=e,Oi=t}function Fi(e,t,n){ki[Ai++]=Mi,ki[Ai++]=Ni,ki[Ai++]=ji,ji=e;var r=Mi;e=Ni;var i=32-Ke(r)-1;r&=~(1<<i),n+=1;var a=32-Ke(t)+i;if(30<a){var o=i-i%5;a=(r&(1<<o)-1).toString(32),r>>=o,i-=o,Mi=1<<32-Ke(t)+i|n<<i|r,Ni=a+e}else Mi=1<<a|n<<i|r,Ni=e}function Ii(e){e.return!==null&&(Pi(e,1),Fi(e,1,0))}function Li(e){for(;e===Di;)Di=Ti[--Ei],Ti[Ei]=null,Oi=Ti[--Ei],Ti[Ei]=null;for(;e===ji;)ji=ki[--Ai],ki[Ai]=null,Ni=ki[--Ai],ki[Ai]=null,Mi=ki[--Ai],ki[Ai]=null}function Ri(e,t){ki[Ai++]=Mi,ki[Ai++]=Ni,ki[Ai++]=ji,Mi=t.id,Ni=t.overflow,ji=e}var zi=null,N=null,P=!1,Bi=null,Vi=!1,Hi=Error(i(519));function Ui(e){throw Yi(wi(Error(i(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?`text`:`HTML`,``)),e)),Hi}function Wi(e){var t=e.stateNode,n=e.type,r=e.memoizedProps;switch(t[ht]=e,t[gt]=r,n){case`dialog`:Q(`cancel`,t),Q(`close`,t);break;case`iframe`:case`object`:case`embed`:Q(`load`,t);break;case`video`:case`audio`:for(n=0;n<_d.length;n++)Q(_d[n],t);break;case`source`:Q(`error`,t);break;case`img`:case`image`:case`link`:Q(`error`,t),Q(`load`,t);break;case`details`:Q(`toggle`,t);break;case`input`:Q(`invalid`,t),Jt(t,r.value,r.defaultValue,r.checked,r.defaultChecked,r.type,r.name,!0);break;case`select`:Q(`invalid`,t);break;case`textarea`:Q(`invalid`,t),Qt(t,r.value,r.defaultValue,r.children)}n=r.children,typeof n!=`string`&&typeof n!=`number`&&typeof n!=`bigint`||t.textContent===``+n||!0===r.suppressHydrationWarning||Md(t.textContent,n)?(r.popover!=null&&(Q(`beforetoggle`,t),Q(`toggle`,t)),r.onScroll!=null&&Q(`scroll`,t),r.onScrollEnd!=null&&Q(`scrollend`,t),r.onClick!=null&&(t.onclick=cn),t=!0):t=!1,t||Ui(e,!0)}function Gi(e){for(zi=e.return;zi;)switch(zi.tag){case 5:case 31:case 13:Vi=!1;return;case 27:case 3:Vi=!0;return;default:zi=zi.return}}function Ki(e){if(e!==zi)return!1;if(!P)return Gi(e),P=!0,!1;var t=e.tag,n;if((n=t!==3&&t!==27)&&((n=t===5)&&(n=e.type,n=!(n!==`form`&&n!==`button`)||Ud(e.type,e.memoizedProps)),n=!n),n&&N&&Ui(e),Gi(e),t===13){if(e=e.memoizedState,e=e===null?null:e.dehydrated,!e)throw Error(i(317));N=uf(e)}else if(t===31){if(e=e.memoizedState,e=e===null?null:e.dehydrated,!e)throw Error(i(317));N=uf(e)}else t===27?(t=N,Zd(e.type)?(e=lf,lf=null,N=e):N=t):N=zi?cf(e.stateNode.nextSibling):null;return!0}function qi(){N=zi=null,P=!1}function Ji(){var e=Bi;return e!==null&&(Zl===null?Zl=e:Zl.push.apply(Zl,e),Bi=null),e}function Yi(e){Bi===null?Bi=[e]:Bi.push(e)}var Xi=fe(null),Zi=null,Qi=null;function $i(e,t,n){k(Xi,t._currentValue),t._currentValue=n}function ea(e){e._currentValue=Xi.current,pe(Xi)}function ta(e,t,n){for(;e!==null;){var r=e.alternate;if((e.childLanes&t)===t?r!==null&&(r.childLanes&t)!==t&&(r.childLanes|=t):(e.childLanes|=t,r!==null&&(r.childLanes|=t)),e===n)break;e=e.return}}function na(e,t,n,r){var a=e.child;for(a!==null&&(a.return=e);a!==null;){var o=a.dependencies;if(o!==null){var s=a.child;o=o.firstContext;a:for(;o!==null;){var c=o;o=a;for(var l=0;l<t.length;l++)if(c.context===t[l]){o.lanes|=n,c=o.alternate,c!==null&&(c.lanes|=n),ta(o.return,n,e),r||(s=null);break a}o=c.next}}else if(a.tag===18){if(s=a.return,s===null)throw Error(i(341));s.lanes|=n,o=s.alternate,o!==null&&(o.lanes|=n),ta(s,n,e),s=null}else s=a.child;if(s!==null)s.return=a;else for(s=a;s!==null;){if(s===e){s=null;break}if(a=s.sibling,a!==null){a.return=s.return,s=a;break}s=s.return}a=s}}function ra(e,t,n,r){e=null;for(var a=t,o=!1;a!==null;){if(!o){if(a.flags&524288)o=!0;else if(a.flags&262144)break}if(a.tag===10){var s=a.alternate;if(s===null)throw Error(i(387));if(s=s.memoizedProps,s!==null){var c=a.type;Or(a.pendingProps.value,s.value)||(e===null?e=[c]:e.push(c))}}else if(a===_e.current){if(s=a.alternate,s===null)throw Error(i(387));s.memoizedState.memoizedState!==a.memoizedState.memoizedState&&(e===null?e=[Qf]:e.push(Qf))}a=a.return}e!==null&&na(t,e,n,r),t.flags|=262144}function ia(e){for(e=e.firstContext;e!==null;){if(!Or(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function aa(e){Zi=e,Qi=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function oa(e){return ca(Zi,e)}function sa(e,t){return Zi===null&&aa(e),ca(e,t)}function ca(e,t){var n=t._currentValue;if(t={context:t,memoizedValue:n,next:null},Qi===null){if(e===null)throw Error(i(308));Qi=t,e.dependencies={lanes:0,firstContext:t},e.flags|=524288}else Qi=Qi.next=t;return n}var la=typeof AbortController<`u`?AbortController:function(){var e=[],t=this.signal={aborted:!1,addEventListener:function(t,n){e.push(n)}};this.abort=function(){t.aborted=!0,e.forEach(function(e){return e()})}},ua=t.unstable_scheduleCallback,da=t.unstable_NormalPriority,F={$$typeof:S,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function fa(){return{controller:new la,data:new Map,refCount:0}}function pa(e){e.refCount--,e.refCount===0&&ua(da,function(){e.controller.abort()})}var ma=null,ha=0,ga=0,_a=null;function va(e,t){if(ma===null){var n=ma=[];ha=0,ga=dd(),_a={status:`pending`,value:void 0,then:function(e){n.push(e)}}}return ha++,t.then(ya,ya),t}function ya(){if(--ha===0&&ma!==null){_a!==null&&(_a.status=`fulfilled`);var e=ma;ma=null,ga=0,_a=null;for(var t=0;t<e.length;t++)(0,e[t])()}}function ba(e,t){var n=[],r={status:`pending`,value:null,reason:null,then:function(e){n.push(e)}};return e.then(function(){r.status=`fulfilled`,r.value=t;for(var e=0;e<n.length;e++)(0,n[e])(t)},function(e){for(r.status=`rejected`,r.reason=e,e=0;e<n.length;e++)(0,n[e])(void 0)}),r}var xa=D.S;D.S=function(e,t){eu=Pe(),typeof t==`object`&&t&&typeof t.then==`function`&&va(e,t),xa!==null&&xa(e,t)};var Sa=fe(null);function Ca(){var e=Sa.current;return e===null?K.pooledCache:e}function wa(e,t){t===null?k(Sa,Sa.current):k(Sa,t.pool)}function Ta(){var e=Ca();return e===null?null:{parent:F._currentValue,pool:e}}var Ea=Error(i(460)),Da=Error(i(474)),Oa=Error(i(542)),ka={then:function(){}};function Aa(e){return e=e.status,e===`fulfilled`||e===`rejected`}function ja(e,t,n){switch(n=e[n],n===void 0?e.push(t):n!==t&&(t.then(cn,cn),t=n),t.status){case`fulfilled`:return t.value;case`rejected`:throw e=t.reason,Fa(e),e;default:if(typeof t.status==`string`)t.then(cn,cn);else{if(e=K,e!==null&&100<e.shellSuspendCounter)throw Error(i(482));e=t,e.status=`pending`,e.then(function(e){if(t.status===`pending`){var n=t;n.status=`fulfilled`,n.value=e}},function(e){if(t.status===`pending`){var n=t;n.status=`rejected`,n.reason=e}})}switch(t.status){case`fulfilled`:return t.value;case`rejected`:throw e=t.reason,Fa(e),e}throw Na=t,Ea}}function Ma(e){try{var t=e._init;return t(e._payload)}catch(e){throw typeof e==`object`&&e&&typeof e.then==`function`?(Na=e,Ea):e}}var Na=null;function Pa(){if(Na===null)throw Error(i(459));var e=Na;return Na=null,e}function Fa(e){if(e===Ea||e===Oa)throw Error(i(483))}var Ia=null,La=0;function Ra(e){var t=La;return La+=1,Ia===null&&(Ia=[]),ja(Ia,e,t)}function za(e,t){t=t.props.ref,e.ref=t===void 0?null:t}function Ba(e,t){throw t.$$typeof===g?Error(i(525)):(e=Object.prototype.toString.call(t),Error(i(31,e===`[object Object]`?`object with keys {`+Object.keys(t).join(`, `)+`}`:e)))}function Va(e){function t(t,n){if(e){var r=t.deletions;r===null?(t.deletions=[n],t.flags|=16):r.push(n)}}function n(n,r){if(!e)return null;for(;r!==null;)t(n,r),r=r.sibling;return null}function r(e){for(var t=new Map;e!==null;)e.key===null?t.set(e.index,e):t.set(e.key,e),e=e.sibling;return t}function a(e,t){return e=gi(e,t),e.index=0,e.sibling=null,e}function o(t,n,r){return t.index=r,e?(r=t.alternate,r===null?(t.flags|=67108866,n):(r=r.index,r<n?(t.flags|=67108866,n):r)):(t.flags|=1048576,n)}function s(t){return e&&t.alternate===null&&(t.flags|=67108866),t}function c(e,t,n,r){return t===null||t.tag!==6?(t=bi(n,e.mode,r),t.return=e,t):(t=a(t,n),t.return=e,t)}function l(e,t,n,r){var i=n.type;return i===y?d(e,t,n.props.children,r,n.key):t!==null&&(t.elementType===i||typeof i==`object`&&i&&i.$$typeof===E&&Ma(i)===t.type)?(t=a(t,n.props),za(t,n),t.return=e,t):(t=vi(n.type,n.key,n.props,null,e.mode,r),za(t,n),t.return=e,t)}function u(e,t,n,r){return t===null||t.tag!==4||t.stateNode.containerInfo!==n.containerInfo||t.stateNode.implementation!==n.implementation?(t=Si(n,e.mode,r),t.return=e,t):(t=a(t,n.children||[]),t.return=e,t)}function d(e,t,n,r,i){return t===null||t.tag!==7?(t=yi(n,e.mode,r,i),t.return=e,t):(t=a(t,n),t.return=e,t)}function f(e,t,n){if(typeof t==`string`&&t!==``||typeof t==`number`||typeof t==`bigint`)return t=bi(``+t,e.mode,n),t.return=e,t;if(typeof t==`object`&&t){switch(t.$$typeof){case _:return n=vi(t.type,t.key,t.props,null,e.mode,n),za(n,t),n.return=e,n;case v:return t=Si(t,e.mode,n),t.return=e,t;case E:return t=Ma(t),f(e,t,n)}if(ce(t)||ae(t))return t=yi(t,e.mode,n,null),t.return=e,t;if(typeof t.then==`function`)return f(e,Ra(t),n);if(t.$$typeof===S)return f(e,sa(e,t),n);Ba(e,t)}return null}function p(e,t,n,r){var i=t===null?null:t.key;if(typeof n==`string`&&n!==``||typeof n==`number`||typeof n==`bigint`)return i===null?c(e,t,``+n,r):null;if(typeof n==`object`&&n){switch(n.$$typeof){case _:return n.key===i?l(e,t,n,r):null;case v:return n.key===i?u(e,t,n,r):null;case E:return n=Ma(n),p(e,t,n,r)}if(ce(n)||ae(n))return i===null?d(e,t,n,r,null):null;if(typeof n.then==`function`)return p(e,t,Ra(n),r);if(n.$$typeof===S)return p(e,t,sa(e,n),r);Ba(e,n)}return null}function m(e,t,n,r,i){if(typeof r==`string`&&r!==``||typeof r==`number`||typeof r==`bigint`)return e=e.get(n)||null,c(t,e,``+r,i);if(typeof r==`object`&&r){switch(r.$$typeof){case _:return e=e.get(r.key===null?n:r.key)||null,l(t,e,r,i);case v:return e=e.get(r.key===null?n:r.key)||null,u(t,e,r,i);case E:return r=Ma(r),m(e,t,n,r,i)}if(ce(r)||ae(r))return e=e.get(n)||null,d(t,e,r,i,null);if(typeof r.then==`function`)return m(e,t,n,Ra(r),i);if(r.$$typeof===S)return m(e,t,n,sa(t,r),i);Ba(t,r)}return null}function h(i,a,s,c){for(var l=null,u=null,d=a,h=a=0,g=null;d!==null&&h<s.length;h++){d.index>h?(g=d,d=null):g=d.sibling;var _=p(i,d,s[h],c);if(_===null){d===null&&(d=g);break}e&&d&&_.alternate===null&&t(i,d),a=o(_,a,h),u===null?l=_:u.sibling=_,u=_,d=g}if(h===s.length)return n(i,d),P&&Pi(i,h),l;if(d===null){for(;h<s.length;h++)d=f(i,s[h],c),d!==null&&(a=o(d,a,h),u===null?l=d:u.sibling=d,u=d);return P&&Pi(i,h),l}for(d=r(d);h<s.length;h++)g=m(d,i,h,s[h],c),g!==null&&(e&&g.alternate!==null&&d.delete(g.key===null?h:g.key),a=o(g,a,h),u===null?l=g:u.sibling=g,u=g);return e&&d.forEach(function(e){return t(i,e)}),P&&Pi(i,h),l}function g(a,s,c,l){if(c==null)throw Error(i(151));for(var u=null,d=null,h=s,g=s=0,_=null,v=c.next();h!==null&&!v.done;g++,v=c.next()){h.index>g?(_=h,h=null):_=h.sibling;var y=p(a,h,v.value,l);if(y===null){h===null&&(h=_);break}e&&h&&y.alternate===null&&t(a,h),s=o(y,s,g),d===null?u=y:d.sibling=y,d=y,h=_}if(v.done)return n(a,h),P&&Pi(a,g),u;if(h===null){for(;!v.done;g++,v=c.next())v=f(a,v.value,l),v!==null&&(s=o(v,s,g),d===null?u=v:d.sibling=v,d=v);return P&&Pi(a,g),u}for(h=r(h);!v.done;g++,v=c.next())v=m(h,a,g,v.value,l),v!==null&&(e&&v.alternate!==null&&h.delete(v.key===null?g:v.key),s=o(v,s,g),d===null?u=v:d.sibling=v,d=v);return e&&h.forEach(function(e){return t(a,e)}),P&&Pi(a,g),u}function b(e,r,o,c){if(typeof o==`object`&&o&&o.type===y&&o.key===null&&(o=o.props.children),typeof o==`object`&&o){switch(o.$$typeof){case _:a:{for(var l=o.key;r!==null;){if(r.key===l){if(l=o.type,l===y){if(r.tag===7){n(e,r.sibling),c=a(r,o.props.children),c.return=e,e=c;break a}}else if(r.elementType===l||typeof l==`object`&&l&&l.$$typeof===E&&Ma(l)===r.type){n(e,r.sibling),c=a(r,o.props),za(c,o),c.return=e,e=c;break a}n(e,r);break}else t(e,r);r=r.sibling}o.type===y?(c=yi(o.props.children,e.mode,c,o.key),c.return=e,e=c):(c=vi(o.type,o.key,o.props,null,e.mode,c),za(c,o),c.return=e,e=c)}return s(e);case v:a:{for(l=o.key;r!==null;){if(r.key===l)if(r.tag===4&&r.stateNode.containerInfo===o.containerInfo&&r.stateNode.implementation===o.implementation){n(e,r.sibling),c=a(r,o.children||[]),c.return=e,e=c;break a}else{n(e,r);break}else t(e,r);r=r.sibling}c=Si(o,e.mode,c),c.return=e,e=c}return s(e);case E:return o=Ma(o),b(e,r,o,c)}if(ce(o))return h(e,r,o,c);if(ae(o)){if(l=ae(o),typeof l!=`function`)throw Error(i(150));return o=l.call(o),g(e,r,o,c)}if(typeof o.then==`function`)return b(e,r,Ra(o),c);if(o.$$typeof===S)return b(e,r,sa(e,o),c);Ba(e,o)}return typeof o==`string`&&o!==``||typeof o==`number`||typeof o==`bigint`?(o=``+o,r!==null&&r.tag===6?(n(e,r.sibling),c=a(r,o),c.return=e,e=c):(n(e,r),c=bi(o,e.mode,c),c.return=e,e=c),s(e)):n(e,r)}return function(e,t,n,r){try{La=0;var i=b(e,t,n,r);return Ia=null,i}catch(t){if(t===Ea||t===Oa)throw t;var a=mi(29,t,null,e.mode);return a.lanes=r,a.return=e,a}}}var Ha=Va(!0),Ua=Va(!1),Wa=!1;function Ga(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function Ka(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function qa(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function Ja(e,t,n){var r=e.updateQueue;if(r===null)return null;if(r=r.shared,G&2){var i=r.pending;return i===null?t.next=t:(t.next=i.next,i.next=t),r.pending=t,t=di(e),ui(e,null,n),t}return si(e,r,t,n),di(e)}function Ya(e,t,n){if(t=t.updateQueue,t!==null&&(t=t.shared,n&4194048)){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,ct(e,n)}}function Xa(e,t){var n=e.updateQueue,r=e.alternate;if(r!==null&&(r=r.updateQueue,n===r)){var i=null,a=null;if(n=n.firstBaseUpdate,n!==null){do{var o={lane:n.lane,tag:n.tag,payload:n.payload,callback:null,next:null};a===null?i=a=o:a=a.next=o,n=n.next}while(n!==null);a===null?i=a=t:a=a.next=t}else i=a=t;n={baseState:r.baseState,firstBaseUpdate:i,lastBaseUpdate:a,shared:r.shared,callbacks:r.callbacks},e.updateQueue=n;return}e=n.lastBaseUpdate,e===null?n.firstBaseUpdate=t:e.next=t,n.lastBaseUpdate=t}var Za=!1;function Qa(){if(Za){var e=_a;if(e!==null)throw e}}function $a(e,t,n,r){Za=!1;var i=e.updateQueue;Wa=!1;var a=i.firstBaseUpdate,o=i.lastBaseUpdate,s=i.shared.pending;if(s!==null){i.shared.pending=null;var c=s,l=c.next;c.next=null,o===null?a=l:o.next=l,o=c;var u=e.alternate;u!==null&&(u=u.updateQueue,s=u.lastBaseUpdate,s!==o&&(s===null?u.firstBaseUpdate=l:s.next=l,u.lastBaseUpdate=c))}if(a!==null){var d=i.baseState;o=0,u=l=c=null,s=a;do{var f=s.lane&-536870913,p=f!==s.lane;if(p?(J&f)===f:(r&f)===f){f!==0&&f===ga&&(Za=!0),u!==null&&(u=u.next={lane:0,tag:s.tag,payload:s.payload,callback:null,next:null});a:{var m=e,g=s;f=t;var _=n;switch(g.tag){case 1:if(m=g.payload,typeof m==`function`){d=m.call(_,d,f);break a}d=m;break a;case 3:m.flags=m.flags&-65537|128;case 0:if(m=g.payload,f=typeof m==`function`?m.call(_,d,f):m,f==null)break a;d=h({},d,f);break a;case 2:Wa=!0}}f=s.callback,f!==null&&(e.flags|=64,p&&(e.flags|=8192),p=i.callbacks,p===null?i.callbacks=[f]:p.push(f))}else p={lane:f,tag:s.tag,payload:s.payload,callback:s.callback,next:null},u===null?(l=u=p,c=d):u=u.next=p,o|=f;if(s=s.next,s===null){if(s=i.shared.pending,s===null)break;p=s,s=p.next,p.next=null,i.lastBaseUpdate=p,i.shared.pending=null}}while(1);u===null&&(c=d),i.baseState=c,i.firstBaseUpdate=l,i.lastBaseUpdate=u,a===null&&(i.shared.lanes=0),Gl|=o,e.lanes=o,e.memoizedState=d}}function eo(e,t){if(typeof e!=`function`)throw Error(i(191,e));e.call(t)}function to(e,t){var n=e.callbacks;if(n!==null)for(e.callbacks=null,e=0;e<n.length;e++)eo(n[e],t)}var no=fe(null),ro=fe(0);function io(e,t){e=Wl,k(ro,e),k(no,t),Wl=e|t.baseLanes}function ao(){k(ro,Wl),k(no,no.current)}function oo(){Wl=ro.current,pe(no),pe(ro)}var so=fe(null),co=null;function lo(e){var t=e.alternate;k(I,I.current&1),k(so,e),co===null&&(t===null||no.current!==null||t.memoizedState!==null)&&(co=e)}function uo(e){k(I,I.current),k(so,e),co===null&&(co=e)}function fo(e){e.tag===22?(k(I,I.current),k(so,e),co===null&&(co=e)):po(e)}function po(){k(I,I.current),k(so,so.current)}function mo(e){pe(so),co===e&&(co=null),pe(I)}var I=fe(0);function ho(e){for(var t=e;t!==null;){if(t.tag===13){var n=t.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||af(n)||of(n)))return t}else if(t.tag===19&&(t.memoizedProps.revealOrder===`forwards`||t.memoizedProps.revealOrder===`backwards`||t.memoizedProps.revealOrder===`unstable_legacy-backwards`||t.memoizedProps.revealOrder===`together`)){if(t.flags&128)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var go=0,L=null,R=null,z=null,_o=!1,vo=!1,yo=!1,bo=0,xo=0,So=null,Co=0;function B(){throw Error(i(321))}function wo(e,t){if(t===null)return!1;for(var n=0;n<t.length&&n<e.length;n++)if(!Or(e[n],t[n]))return!1;return!0}function To(e,t,n,r,i,a){return go=a,L=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,D.H=e===null||e.memoizedState===null?Vs:Hs,yo=!1,a=n(r,i),yo=!1,vo&&(a=Do(t,n,r,i)),Eo(e),a}function Eo(e){D.H=Bs;var t=R!==null&&R.next!==null;if(go=0,z=R=L=null,_o=!1,xo=0,So=null,t)throw Error(i(300));e===null||H||(e=e.dependencies,e!==null&&ia(e)&&(H=!0))}function Do(e,t,n,r){L=e;var a=0;do{if(vo&&(So=null),xo=0,vo=!1,25<=a)throw Error(i(301));if(a+=1,z=R=null,e.updateQueue!=null){var o=e.updateQueue;o.lastEffect=null,o.events=null,o.stores=null,o.memoCache!=null&&(o.memoCache.index=0)}D.H=Us,o=t(n,r)}while(vo);return o}function Oo(){var e=D.H,t=e.useState()[0];return t=typeof t.then==`function`?Po(t):t,e=e.useState()[0],(R===null?null:R.memoizedState)!==e&&(L.flags|=1024),t}function ko(){var e=bo!==0;return bo=0,e}function Ao(e,t,n){t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~n}function jo(e){if(_o){for(e=e.memoizedState;e!==null;){var t=e.queue;t!==null&&(t.pending=null),e=e.next}_o=!1}go=0,z=R=L=null,vo=!1,xo=bo=0,So=null}function Mo(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return z===null?L.memoizedState=z=e:z=z.next=e,z}function V(){if(R===null){var e=L.alternate;e=e===null?null:e.memoizedState}else e=R.next;var t=z===null?L.memoizedState:z.next;if(t!==null)z=t,R=e;else{if(e===null)throw L.alternate===null?Error(i(467)):Error(i(310));R=e,e={memoizedState:R.memoizedState,baseState:R.baseState,baseQueue:R.baseQueue,queue:R.queue,next:null},z===null?L.memoizedState=z=e:z=z.next=e}return z}function No(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function Po(e){var t=xo;return xo+=1,So===null&&(So=[]),e=ja(So,e,t),t=L,(z===null?t.memoizedState:z.next)===null&&(t=t.alternate,D.H=t===null||t.memoizedState===null?Vs:Hs),e}function Fo(e){if(typeof e==`object`&&e){if(typeof e.then==`function`)return Po(e);if(e.$$typeof===S)return oa(e)}throw Error(i(438,String(e)))}function Io(e){var t=null,n=L.updateQueue;if(n!==null&&(t=n.memoCache),t==null){var r=L.alternate;r!==null&&(r=r.updateQueue,r!==null&&(r=r.memoCache,r!=null&&(t={data:r.data.map(function(e){return e.slice()}),index:0})))}if(t??={data:[],index:0},n===null&&(n=No(),L.updateQueue=n),n.memoCache=t,n=t.data[t.index],n===void 0)for(n=t.data[t.index]=Array(e),r=0;r<e;r++)n[r]=re;return t.index++,n}function Lo(e,t){return typeof t==`function`?t(e):t}function Ro(e){return zo(V(),R,e)}function zo(e,t,n){var r=e.queue;if(r===null)throw Error(i(311));r.lastRenderedReducer=n;var a=e.baseQueue,o=r.pending;if(o!==null){if(a!==null){var s=a.next;a.next=o.next,o.next=s}t.baseQueue=a=o,r.pending=null}if(o=e.baseState,a===null)e.memoizedState=o;else{t=a.next;var c=s=null,l=null,u=t,d=!1;do{var f=u.lane&-536870913;if(f===u.lane?(go&f)===f:(J&f)===f){var p=u.revertLane;if(p===0)l!==null&&(l=l.next={lane:0,revertLane:0,gesture:null,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null}),f===ga&&(d=!0);else if((go&p)===p){u=u.next,p===ga&&(d=!0);continue}else f={lane:0,revertLane:u.revertLane,gesture:null,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null},l===null?(c=l=f,s=o):l=l.next=f,L.lanes|=p,Gl|=p;f=u.action,yo&&n(o,f),o=u.hasEagerState?u.eagerState:n(o,f)}else p={lane:f,revertLane:u.revertLane,gesture:u.gesture,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null},l===null?(c=l=p,s=o):l=l.next=p,L.lanes|=f,Gl|=f;u=u.next}while(u!==null&&u!==t);if(l===null?s=o:l.next=c,!Or(o,e.memoizedState)&&(H=!0,d&&(n=_a,n!==null)))throw n;e.memoizedState=o,e.baseState=s,e.baseQueue=l,r.lastRenderedState=o}return a===null&&(r.lanes=0),[e.memoizedState,r.dispatch]}function Bo(e){var t=V(),n=t.queue;if(n===null)throw Error(i(311));n.lastRenderedReducer=e;var r=n.dispatch,a=n.pending,o=t.memoizedState;if(a!==null){n.pending=null;var s=a=a.next;do o=e(o,s.action),s=s.next;while(s!==a);Or(o,t.memoizedState)||(H=!0),t.memoizedState=o,t.baseQueue===null&&(t.baseState=o),n.lastRenderedState=o}return[o,r]}function Vo(e,t,n){var r=L,a=V(),o=P;if(o){if(n===void 0)throw Error(i(407));n=n()}else n=t();var s=!Or((R||a).memoizedState,n);if(s&&(a.memoizedState=n,H=!0),a=a.queue,fs(Wo.bind(null,r,a,e),[e]),a.getSnapshot!==t||s||z!==null&&z.memoizedState.tag&1){if(r.flags|=2048,ss(9,{destroy:void 0},Uo.bind(null,r,a,n,t),null),K===null)throw Error(i(349));o||go&127||Ho(r,t,n)}return n}function Ho(e,t,n){e.flags|=16384,e={getSnapshot:t,value:n},t=L.updateQueue,t===null?(t=No(),L.updateQueue=t,t.stores=[e]):(n=t.stores,n===null?t.stores=[e]:n.push(e))}function Uo(e,t,n,r){t.value=n,t.getSnapshot=r,Go(t)&&Ko(e)}function Wo(e,t,n){return n(function(){Go(t)&&Ko(e)})}function Go(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!Or(e,n)}catch{return!0}}function Ko(e){var t=li(e,2);t!==null&&hu(t,e,2)}function qo(e){var t=Mo();if(typeof e==`function`){var n=e;if(e=n(),yo){Ge(!0);try{n()}finally{Ge(!1)}}}return t.memoizedState=t.baseState=e,t.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Lo,lastRenderedState:e},t}function Jo(e,t,n,r){return e.baseState=n,zo(e,R,typeof r==`function`?r:Lo)}function Yo(e,t,n,r,a){if(Ls(e))throw Error(i(485));if(e=t.action,e!==null){var o={payload:a,action:e,next:null,isTransition:!0,status:`pending`,value:null,reason:null,listeners:[],then:function(e){o.listeners.push(e)}};D.T===null?o.isTransition=!1:n(!0),r(o),n=t.pending,n===null?(o.next=t.pending=o,Xo(t,o)):(o.next=n.next,t.pending=n.next=o)}}function Xo(e,t){var n=t.action,r=t.payload,i=e.state;if(t.isTransition){var a=D.T,o={};D.T=o;try{var s=n(i,r),c=D.S;c!==null&&c(o,s),Zo(e,t,s)}catch(n){$o(e,t,n)}finally{a!==null&&o.types!==null&&(a.types=o.types),D.T=a}}else try{a=n(i,r),Zo(e,t,a)}catch(n){$o(e,t,n)}}function Zo(e,t,n){typeof n==`object`&&n&&typeof n.then==`function`?n.then(function(n){Qo(e,t,n)},function(n){return $o(e,t,n)}):Qo(e,t,n)}function Qo(e,t,n){t.status=`fulfilled`,t.value=n,es(t),e.state=n,t=e.pending,t!==null&&(n=t.next,n===t?e.pending=null:(n=n.next,t.next=n,Xo(e,n)))}function $o(e,t,n){var r=e.pending;if(e.pending=null,r!==null){r=r.next;do t.status=`rejected`,t.reason=n,es(t),t=t.next;while(t!==r)}e.action=null}function es(e){e=e.listeners;for(var t=0;t<e.length;t++)(0,e[t])()}function ts(e,t){return t}function ns(e,t){if(P){var n=K.formState;if(n!==null){a:{var r=L;if(P){if(N){b:{for(var i=N,a=Vi;i.nodeType!==8;){if(!a){i=null;break b}if(i=cf(i.nextSibling),i===null){i=null;break b}}a=i.data,i=a===`F!`||a===`F`?i:null}if(i){N=cf(i.nextSibling),r=i.data===`F!`;break a}}Ui(r)}r=!1}r&&(t=n[0])}}return n=Mo(),n.memoizedState=n.baseState=t,r={pending:null,lanes:0,dispatch:null,lastRenderedReducer:ts,lastRenderedState:t},n.queue=r,n=Ps.bind(null,L,r),r.dispatch=n,r=qo(!1),a=Is.bind(null,L,!1,r.queue),r=Mo(),i={state:t,dispatch:null,action:e,pending:null},r.queue=i,n=Yo.bind(null,L,i,a,n),i.dispatch=n,r.memoizedState=e,[t,n,!1]}function rs(e){return is(V(),R,e)}function is(e,t,n){if(t=zo(e,t,ts)[0],e=Ro(Lo)[0],typeof t==`object`&&t&&typeof t.then==`function`)try{var r=Po(t)}catch(e){throw e===Ea?Oa:e}else r=t;t=V();var i=t.queue,a=i.dispatch;return n!==t.memoizedState&&(L.flags|=2048,ss(9,{destroy:void 0},as.bind(null,i,n),null)),[r,a,e]}function as(e,t){e.action=t}function os(e){var t=V(),n=R;if(n!==null)return is(t,n,e);V(),t=t.memoizedState,n=V();var r=n.queue.dispatch;return n.memoizedState=e,[t,r,!1]}function ss(e,t,n,r){return e={tag:e,create:n,deps:r,inst:t,next:null},t=L.updateQueue,t===null&&(t=No(),L.updateQueue=t),n=t.lastEffect,n===null?t.lastEffect=e.next=e:(r=n.next,n.next=e,e.next=r,t.lastEffect=e),e}function cs(){return V().memoizedState}function ls(e,t,n,r){var i=Mo();L.flags|=e,i.memoizedState=ss(1|t,{destroy:void 0},n,r===void 0?null:r)}function us(e,t,n,r){var i=V();r=r===void 0?null:r;var a=i.memoizedState.inst;R!==null&&r!==null&&wo(r,R.memoizedState.deps)?i.memoizedState=ss(t,a,n,r):(L.flags|=e,i.memoizedState=ss(1|t,a,n,r))}function ds(e,t){ls(8390656,8,e,t)}function fs(e,t){us(2048,8,e,t)}function ps(e){L.flags|=4;var t=L.updateQueue;if(t===null)t=No(),L.updateQueue=t,t.events=[e];else{var n=t.events;n===null?t.events=[e]:n.push(e)}}function ms(e){var t=V().memoizedState;return ps({ref:t,nextImpl:e}),function(){if(G&2)throw Error(i(440));return t.impl.apply(void 0,arguments)}}function hs(e,t){return us(4,2,e,t)}function gs(e,t){return us(4,4,e,t)}function _s(e,t){if(typeof t==`function`){e=e();var n=t(e);return function(){typeof n==`function`?n():t(null)}}if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function vs(e,t,n){n=n==null?null:n.concat([e]),us(4,4,_s.bind(null,t,e),n)}function ys(){}function bs(e,t){var n=V();t=t===void 0?null:t;var r=n.memoizedState;return t!==null&&wo(t,r[1])?r[0]:(n.memoizedState=[e,t],e)}function xs(e,t){var n=V();t=t===void 0?null:t;var r=n.memoizedState;if(t!==null&&wo(t,r[1]))return r[0];if(r=e(),yo){Ge(!0);try{e()}finally{Ge(!1)}}return n.memoizedState=[r,t],r}function Ss(e,t,n){return n===void 0||go&1073741824&&!(J&261930)?e.memoizedState=t:(e.memoizedState=n,e=mu(),L.lanes|=e,Gl|=e,n)}function Cs(e,t,n,r){return Or(n,t)?n:no.current===null?!(go&42)||go&1073741824&&!(J&261930)?(H=!0,e.memoizedState=n):(e=mu(),L.lanes|=e,Gl|=e,t):(e=Ss(e,n,r),Or(e,t)||(H=!0),e)}function ws(e,t,n,r,i){var a=O.p;O.p=a!==0&&8>a?a:8;var o=D.T,s={};D.T=s,Is(e,!1,t,n);try{var c=i(),l=D.S;l!==null&&l(s,c),typeof c==`object`&&c&&typeof c.then==`function`?Fs(e,t,ba(c,r),pu(e)):Fs(e,t,r,pu(e))}catch(n){Fs(e,t,{then:function(){},status:`rejected`,reason:n},pu())}finally{O.p=a,o!==null&&s.types!==null&&(o.types=s.types),D.T=o}}function Ts(){}function Es(e,t,n,r){if(e.tag!==5)throw Error(i(476));var a=Ds(e).queue;ws(e,a,t,le,n===null?Ts:function(){return Os(e),n(r)})}function Ds(e){var t=e.memoizedState;if(t!==null)return t;t={memoizedState:le,baseState:le,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Lo,lastRenderedState:le},next:null};var n={};return t.next={memoizedState:n,baseState:n,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Lo,lastRenderedState:n},next:null},e.memoizedState=t,e=e.alternate,e!==null&&(e.memoizedState=t),t}function Os(e){var t=Ds(e);t.next===null&&(t=e.alternate.memoizedState),Fs(e,t.next.queue,{},pu())}function ks(){return oa(Qf)}function As(){return V().memoizedState}function js(){return V().memoizedState}function Ms(e){for(var t=e.return;t!==null;){switch(t.tag){case 24:case 3:var n=pu();e=qa(n);var r=Ja(t,e,n);r!==null&&(hu(r,t,n),Ya(r,t,n)),t={cache:fa()},e.payload=t;return}t=t.return}}function Ns(e,t,n){var r=pu();n={lane:r,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null},Ls(e)?Rs(t,n):(n=ci(e,t,n,r),n!==null&&(hu(n,e,r),zs(n,t,r)))}function Ps(e,t,n){Fs(e,t,n,pu())}function Fs(e,t,n,r){var i={lane:r,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null};if(Ls(e))Rs(t,i);else{var a=e.alternate;if(e.lanes===0&&(a===null||a.lanes===0)&&(a=t.lastRenderedReducer,a!==null))try{var o=t.lastRenderedState,s=a(o,n);if(i.hasEagerState=!0,i.eagerState=s,Or(s,o))return si(e,t,i,0),K===null&&oi(),!1}catch{}if(n=ci(e,t,i,r),n!==null)return hu(n,e,r),zs(n,t,r),!0}return!1}function Is(e,t,n,r){if(r={lane:2,revertLane:dd(),gesture:null,action:r,hasEagerState:!1,eagerState:null,next:null},Ls(e)){if(t)throw Error(i(479))}else t=ci(e,n,r,2),t!==null&&hu(t,e,2)}function Ls(e){var t=e.alternate;return e===L||t!==null&&t===L}function Rs(e,t){vo=_o=!0;var n=e.pending;n===null?t.next=t:(t.next=n.next,n.next=t),e.pending=t}function zs(e,t,n){if(n&4194048){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,ct(e,n)}}var Bs={readContext:oa,use:Fo,useCallback:B,useContext:B,useEffect:B,useImperativeHandle:B,useLayoutEffect:B,useInsertionEffect:B,useMemo:B,useReducer:B,useRef:B,useState:B,useDebugValue:B,useDeferredValue:B,useTransition:B,useSyncExternalStore:B,useId:B,useHostTransitionStatus:B,useFormState:B,useActionState:B,useOptimistic:B,useMemoCache:B,useCacheRefresh:B};Bs.useEffectEvent=B;var Vs={readContext:oa,use:Fo,useCallback:function(e,t){return Mo().memoizedState=[e,t===void 0?null:t],e},useContext:oa,useEffect:ds,useImperativeHandle:function(e,t,n){n=n==null?null:n.concat([e]),ls(4194308,4,_s.bind(null,t,e),n)},useLayoutEffect:function(e,t){return ls(4194308,4,e,t)},useInsertionEffect:function(e,t){ls(4,2,e,t)},useMemo:function(e,t){var n=Mo();t=t===void 0?null:t;var r=e();if(yo){Ge(!0);try{e()}finally{Ge(!1)}}return n.memoizedState=[r,t],r},useReducer:function(e,t,n){var r=Mo();if(n!==void 0){var i=n(t);if(yo){Ge(!0);try{n(t)}finally{Ge(!1)}}}else i=t;return r.memoizedState=r.baseState=i,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:i},r.queue=e,e=e.dispatch=Ns.bind(null,L,e),[r.memoizedState,e]},useRef:function(e){var t=Mo();return e={current:e},t.memoizedState=e},useState:function(e){e=qo(e);var t=e.queue,n=Ps.bind(null,L,t);return t.dispatch=n,[e.memoizedState,n]},useDebugValue:ys,useDeferredValue:function(e,t){return Ss(Mo(),e,t)},useTransition:function(){var e=qo(!1);return e=ws.bind(null,L,e.queue,!0,!1),Mo().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,t,n){var r=L,a=Mo();if(P){if(n===void 0)throw Error(i(407));n=n()}else{if(n=t(),K===null)throw Error(i(349));J&127||Ho(r,t,n)}a.memoizedState=n;var o={value:n,getSnapshot:t};return a.queue=o,ds(Wo.bind(null,r,o,e),[e]),r.flags|=2048,ss(9,{destroy:void 0},Uo.bind(null,r,o,n,t),null),n},useId:function(){var e=Mo(),t=K.identifierPrefix;if(P){var n=Ni,r=Mi;n=(r&~(1<<32-Ke(r)-1)).toString(32)+n,t=`_`+t+`R_`+n,n=bo++,0<n&&(t+=`H`+n.toString(32)),t+=`_`}else n=Co++,t=`_`+t+`r_`+n.toString(32)+`_`;return e.memoizedState=t},useHostTransitionStatus:ks,useFormState:ns,useActionState:ns,useOptimistic:function(e){var t=Mo();t.memoizedState=t.baseState=e;var n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return t.queue=n,t=Is.bind(null,L,!0,n),n.dispatch=t,[e,t]},useMemoCache:Io,useCacheRefresh:function(){return Mo().memoizedState=Ms.bind(null,L)},useEffectEvent:function(e){var t=Mo(),n={impl:e};return t.memoizedState=n,function(){if(G&2)throw Error(i(440));return n.impl.apply(void 0,arguments)}}},Hs={readContext:oa,use:Fo,useCallback:bs,useContext:oa,useEffect:fs,useImperativeHandle:vs,useInsertionEffect:hs,useLayoutEffect:gs,useMemo:xs,useReducer:Ro,useRef:cs,useState:function(){return Ro(Lo)},useDebugValue:ys,useDeferredValue:function(e,t){return Cs(V(),R.memoizedState,e,t)},useTransition:function(){var e=Ro(Lo)[0],t=V().memoizedState;return[typeof e==`boolean`?e:Po(e),t]},useSyncExternalStore:Vo,useId:As,useHostTransitionStatus:ks,useFormState:rs,useActionState:rs,useOptimistic:function(e,t){return Jo(V(),R,e,t)},useMemoCache:Io,useCacheRefresh:js};Hs.useEffectEvent=ms;var Us={readContext:oa,use:Fo,useCallback:bs,useContext:oa,useEffect:fs,useImperativeHandle:vs,useInsertionEffect:hs,useLayoutEffect:gs,useMemo:xs,useReducer:Bo,useRef:cs,useState:function(){return Bo(Lo)},useDebugValue:ys,useDeferredValue:function(e,t){var n=V();return R===null?Ss(n,e,t):Cs(n,R.memoizedState,e,t)},useTransition:function(){var e=Bo(Lo)[0],t=V().memoizedState;return[typeof e==`boolean`?e:Po(e),t]},useSyncExternalStore:Vo,useId:As,useHostTransitionStatus:ks,useFormState:os,useActionState:os,useOptimistic:function(e,t){var n=V();return R===null?(n.baseState=e,[e,n.queue.dispatch]):Jo(n,R,e,t)},useMemoCache:Io,useCacheRefresh:js};Us.useEffectEvent=ms;function Ws(e,t,n,r){t=e.memoizedState,n=n(r,t),n=n==null?t:h({},t,n),e.memoizedState=n,e.lanes===0&&(e.updateQueue.baseState=n)}var Gs={enqueueSetState:function(e,t,n){e=e._reactInternals;var r=pu(),i=qa(r);i.payload=t,n!=null&&(i.callback=n),t=Ja(e,i,r),t!==null&&(hu(t,e,r),Ya(t,e,r))},enqueueReplaceState:function(e,t,n){e=e._reactInternals;var r=pu(),i=qa(r);i.tag=1,i.payload=t,n!=null&&(i.callback=n),t=Ja(e,i,r),t!==null&&(hu(t,e,r),Ya(t,e,r))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var n=pu(),r=qa(n);r.tag=2,t!=null&&(r.callback=t),t=Ja(e,r,n),t!==null&&(hu(t,e,n),Ya(t,e,n))}};function Ks(e,t,n,r,i,a,o){return e=e.stateNode,typeof e.shouldComponentUpdate==`function`?e.shouldComponentUpdate(r,a,o):t.prototype&&t.prototype.isPureReactComponent?!kr(n,r)||!kr(i,a):!0}function qs(e,t,n,r){e=t.state,typeof t.componentWillReceiveProps==`function`&&t.componentWillReceiveProps(n,r),typeof t.UNSAFE_componentWillReceiveProps==`function`&&t.UNSAFE_componentWillReceiveProps(n,r),t.state!==e&&Gs.enqueueReplaceState(t,t.state,null)}function Js(e,t){var n=t;if(`ref`in t)for(var r in n={},t)r!==`ref`&&(n[r]=t[r]);if(e=e.defaultProps)for(var i in n===t&&(n=h({},n)),e)n[i]===void 0&&(n[i]=e[i]);return n}function Ys(e){ni(e)}function Xs(e){console.error(e)}function Zs(e){ni(e)}function Qs(e,t){try{var n=e.onUncaughtError;n(t.value,{componentStack:t.stack})}catch(e){setTimeout(function(){throw e})}}function $s(e,t,n){try{var r=e.onCaughtError;r(n.value,{componentStack:n.stack,errorBoundary:t.tag===1?t.stateNode:null})}catch(e){setTimeout(function(){throw e})}}function ec(e,t,n){return n=qa(n),n.tag=3,n.payload={element:null},n.callback=function(){Qs(e,t)},n}function tc(e){return e=qa(e),e.tag=3,e}function nc(e,t,n,r){var i=n.type.getDerivedStateFromError;if(typeof i==`function`){var a=r.value;e.payload=function(){return i(a)},e.callback=function(){$s(t,n,r)}}var o=n.stateNode;o!==null&&typeof o.componentDidCatch==`function`&&(e.callback=function(){$s(t,n,r),typeof i!=`function`&&(ru===null?ru=new Set([this]):ru.add(this));var e=r.stack;this.componentDidCatch(r.value,{componentStack:e===null?``:e})})}function rc(e,t,n,r,a){if(n.flags|=32768,typeof r==`object`&&r&&typeof r.then==`function`){if(t=n.alternate,t!==null&&ra(t,n,a,!0),n=so.current,n!==null){switch(n.tag){case 31:case 13:return co===null?Du():n.alternate===null&&X===0&&(X=3),n.flags&=-257,n.flags|=65536,n.lanes=a,r===ka?n.flags|=16384:(t=n.updateQueue,t===null?n.updateQueue=new Set([r]):t.add(r),Gu(e,r,a)),!1;case 22:return n.flags|=65536,r===ka?n.flags|=16384:(t=n.updateQueue,t===null?(t={transitions:null,markerInstances:null,retryQueue:new Set([r])},n.updateQueue=t):(n=t.retryQueue,n===null?t.retryQueue=new Set([r]):n.add(r)),Gu(e,r,a)),!1}throw Error(i(435,n.tag))}return Gu(e,r,a),Du(),!1}if(P)return t=so.current,t===null?(r!==Hi&&(t=Error(i(423),{cause:r}),Yi(wi(t,n))),e=e.current.alternate,e.flags|=65536,a&=-a,e.lanes|=a,r=wi(r,n),a=ec(e.stateNode,r,a),Xa(e,a),X!==4&&(X=2)):(!(t.flags&65536)&&(t.flags|=256),t.flags|=65536,t.lanes=a,r!==Hi&&(e=Error(i(422),{cause:r}),Yi(wi(e,n)))),!1;var o=Error(i(520),{cause:r});if(o=wi(o,n),Xl===null?Xl=[o]:Xl.push(o),X!==4&&(X=2),t===null)return!0;r=wi(r,n),n=t;do{switch(n.tag){case 3:return n.flags|=65536,e=a&-a,n.lanes|=e,e=ec(n.stateNode,r,e),Xa(n,e),!1;case 1:if(t=n.type,o=n.stateNode,!(n.flags&128)&&(typeof t.getDerivedStateFromError==`function`||o!==null&&typeof o.componentDidCatch==`function`&&(ru===null||!ru.has(o))))return n.flags|=65536,a&=-a,n.lanes|=a,a=tc(a),nc(a,e,n,r),Xa(n,a),!1}n=n.return}while(n!==null);return!1}var ic=Error(i(461)),H=!1;function ac(e,t,n,r){t.child=e===null?Ua(t,null,n,r):Ha(t,e.child,n,r)}function oc(e,t,n,r,i){n=n.render;var a=t.ref;if(`ref`in r){var o={};for(var s in r)s!==`ref`&&(o[s]=r[s])}else o=r;return aa(t),r=To(e,t,n,o,a,i),s=ko(),e!==null&&!H?(Ao(e,t,i),Ac(e,t,i)):(P&&s&&Ii(t),t.flags|=1,ac(e,t,r,i),t.child)}function sc(e,t,n,r,i){if(e===null){var a=n.type;return typeof a==`function`&&!hi(a)&&a.defaultProps===void 0&&n.compare===null?(t.tag=15,t.type=a,cc(e,t,a,r,i)):(e=vi(n.type,null,r,t,t.mode,i),e.ref=t.ref,e.return=t,t.child=e)}if(a=e.child,!jc(e,i)){var o=a.memoizedProps;if(n=n.compare,n=n===null?kr:n,n(o,r)&&e.ref===t.ref)return Ac(e,t,i)}return t.flags|=1,e=gi(a,r),e.ref=t.ref,e.return=t,t.child=e}function cc(e,t,n,r,i){if(e!==null){var a=e.memoizedProps;if(kr(a,r)&&e.ref===t.ref)if(H=!1,t.pendingProps=r=a,jc(e,i))e.flags&131072&&(H=!0);else return t.lanes=e.lanes,Ac(e,t,i)}return gc(e,t,n,r,i)}function lc(e,t,n,r){var i=r.children,a=e===null?null:e.memoizedState;if(e===null&&t.stateNode===null&&(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),r.mode===`hidden`){if(t.flags&128){if(a=a===null?n:a.baseLanes|n,e!==null){for(r=t.child=e.child,i=0;r!==null;)i=i|r.lanes|r.childLanes,r=r.sibling;r=i&~a}else r=0,t.child=null;return dc(e,t,a,n,r)}if(n&536870912)t.memoizedState={baseLanes:0,cachePool:null},e!==null&&wa(t,a===null?null:a.cachePool),a===null?ao():io(t,a),fo(t);else return r=t.lanes=536870912,dc(e,t,a===null?n:a.baseLanes|n,n,r)}else a===null?(e!==null&&wa(t,null),ao(),po(t)):(wa(t,a.cachePool),io(t,a),po(t),t.memoizedState=null);return ac(e,t,i,n),t.child}function uc(e,t){return e!==null&&e.tag===22||t.stateNode!==null||(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),t.sibling}function dc(e,t,n,r,i){var a=Ca();return a=a===null?null:{parent:F._currentValue,pool:a},t.memoizedState={baseLanes:n,cachePool:a},e!==null&&wa(t,null),ao(),fo(t),e!==null&&ra(e,t,r,!0),t.childLanes=i,null}function fc(e,t){return t=Tc({mode:t.mode,children:t.children},e.mode),t.ref=e.ref,e.child=t,t.return=e,t}function pc(e,t,n){return Ha(t,e.child,null,n),e=fc(t,t.pendingProps),e.flags|=2,mo(t),t.memoizedState=null,e}function mc(e,t,n){var r=t.pendingProps,a=(t.flags&128)!=0;if(t.flags&=-129,e===null){if(P){if(r.mode===`hidden`)return e=fc(t,r),t.lanes=536870912,uc(null,e);if(uo(t),(e=N)?(e=rf(e,Vi),e=e!==null&&e.data===`&`?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:ji===null?null:{id:Mi,overflow:Ni},retryLane:536870912,hydrationErrors:null},n=xi(e),n.return=t,t.child=n,zi=t,N=null)):e=null,e===null)throw Ui(t);return t.lanes=536870912,null}return fc(t,r)}var o=e.memoizedState;if(o!==null){var s=o.dehydrated;if(uo(t),a)if(t.flags&256)t.flags&=-257,t=pc(e,t,n);else if(t.memoizedState!==null)t.child=e.child,t.flags|=128,t=null;else throw Error(i(558));else if(H||ra(e,t,n,!1),a=(n&e.childLanes)!==0,H||a){if(r=K,r!==null&&(s=lt(r,n),s!==0&&s!==o.retryLane))throw o.retryLane=s,li(e,s),hu(r,e,s),ic;Du(),t=pc(e,t,n)}else e=o.treeContext,N=cf(s.nextSibling),zi=t,P=!0,Bi=null,Vi=!1,e!==null&&Ri(t,e),t=fc(t,r),t.flags|=4096;return t}return e=gi(e.child,{mode:r.mode,children:r.children}),e.ref=t.ref,t.child=e,e.return=t,e}function hc(e,t){var n=t.ref;if(n===null)e!==null&&e.ref!==null&&(t.flags|=4194816);else{if(typeof n!=`function`&&typeof n!=`object`)throw Error(i(284));(e===null||e.ref!==n)&&(t.flags|=4194816)}}function gc(e,t,n,r,i){return aa(t),n=To(e,t,n,r,void 0,i),r=ko(),e!==null&&!H?(Ao(e,t,i),Ac(e,t,i)):(P&&r&&Ii(t),t.flags|=1,ac(e,t,n,i),t.child)}function _c(e,t,n,r,i,a){return aa(t),t.updateQueue=null,n=Do(t,r,n,i),Eo(e),r=ko(),e!==null&&!H?(Ao(e,t,a),Ac(e,t,a)):(P&&r&&Ii(t),t.flags|=1,ac(e,t,n,a),t.child)}function vc(e,t,n,r,i){if(aa(t),t.stateNode===null){var a=fi,o=n.contextType;typeof o==`object`&&o&&(a=oa(o)),a=new n(r,a),t.memoizedState=a.state!==null&&a.state!==void 0?a.state:null,a.updater=Gs,t.stateNode=a,a._reactInternals=t,a=t.stateNode,a.props=r,a.state=t.memoizedState,a.refs={},Ga(t),o=n.contextType,a.context=typeof o==`object`&&o?oa(o):fi,a.state=t.memoizedState,o=n.getDerivedStateFromProps,typeof o==`function`&&(Ws(t,n,o,r),a.state=t.memoizedState),typeof n.getDerivedStateFromProps==`function`||typeof a.getSnapshotBeforeUpdate==`function`||typeof a.UNSAFE_componentWillMount!=`function`&&typeof a.componentWillMount!=`function`||(o=a.state,typeof a.componentWillMount==`function`&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount==`function`&&a.UNSAFE_componentWillMount(),o!==a.state&&Gs.enqueueReplaceState(a,a.state,null),$a(t,r,a,i),Qa(),a.state=t.memoizedState),typeof a.componentDidMount==`function`&&(t.flags|=4194308),r=!0}else if(e===null){a=t.stateNode;var s=t.memoizedProps,c=Js(n,s);a.props=c;var l=a.context,u=n.contextType;o=fi,typeof u==`object`&&u&&(o=oa(u));var d=n.getDerivedStateFromProps;u=typeof d==`function`||typeof a.getSnapshotBeforeUpdate==`function`,s=t.pendingProps!==s,u||typeof a.UNSAFE_componentWillReceiveProps!=`function`&&typeof a.componentWillReceiveProps!=`function`||(s||l!==o)&&qs(t,a,r,o),Wa=!1;var f=t.memoizedState;a.state=f,$a(t,r,a,i),Qa(),l=t.memoizedState,s||f!==l||Wa?(typeof d==`function`&&(Ws(t,n,d,r),l=t.memoizedState),(c=Wa||Ks(t,n,c,r,f,l,o))?(u||typeof a.UNSAFE_componentWillMount!=`function`&&typeof a.componentWillMount!=`function`||(typeof a.componentWillMount==`function`&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount==`function`&&a.UNSAFE_componentWillMount()),typeof a.componentDidMount==`function`&&(t.flags|=4194308)):(typeof a.componentDidMount==`function`&&(t.flags|=4194308),t.memoizedProps=r,t.memoizedState=l),a.props=r,a.state=l,a.context=o,r=c):(typeof a.componentDidMount==`function`&&(t.flags|=4194308),r=!1)}else{a=t.stateNode,Ka(e,t),o=t.memoizedProps,u=Js(n,o),a.props=u,d=t.pendingProps,f=a.context,l=n.contextType,c=fi,typeof l==`object`&&l&&(c=oa(l)),s=n.getDerivedStateFromProps,(l=typeof s==`function`||typeof a.getSnapshotBeforeUpdate==`function`)||typeof a.UNSAFE_componentWillReceiveProps!=`function`&&typeof a.componentWillReceiveProps!=`function`||(o!==d||f!==c)&&qs(t,a,r,c),Wa=!1,f=t.memoizedState,a.state=f,$a(t,r,a,i),Qa();var p=t.memoizedState;o!==d||f!==p||Wa||e!==null&&e.dependencies!==null&&ia(e.dependencies)?(typeof s==`function`&&(Ws(t,n,s,r),p=t.memoizedState),(u=Wa||Ks(t,n,u,r,f,p,c)||e!==null&&e.dependencies!==null&&ia(e.dependencies))?(l||typeof a.UNSAFE_componentWillUpdate!=`function`&&typeof a.componentWillUpdate!=`function`||(typeof a.componentWillUpdate==`function`&&a.componentWillUpdate(r,p,c),typeof a.UNSAFE_componentWillUpdate==`function`&&a.UNSAFE_componentWillUpdate(r,p,c)),typeof a.componentDidUpdate==`function`&&(t.flags|=4),typeof a.getSnapshotBeforeUpdate==`function`&&(t.flags|=1024)):(typeof a.componentDidUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=4),typeof a.getSnapshotBeforeUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=1024),t.memoizedProps=r,t.memoizedState=p),a.props=r,a.state=p,a.context=c,r=u):(typeof a.componentDidUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=4),typeof a.getSnapshotBeforeUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=1024),r=!1)}return a=r,hc(e,t),r=(t.flags&128)!=0,a||r?(a=t.stateNode,n=r&&typeof n.getDerivedStateFromError!=`function`?null:a.render(),t.flags|=1,e!==null&&r?(t.child=Ha(t,e.child,null,i),t.child=Ha(t,null,n,i)):ac(e,t,n,i),t.memoizedState=a.state,e=t.child):e=Ac(e,t,i),e}function yc(e,t,n,r){return qi(),t.flags|=256,ac(e,t,n,r),t.child}var bc={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function xc(e){return{baseLanes:e,cachePool:Ta()}}function Sc(e,t,n){return e=e===null?0:e.childLanes&~n,t&&(e|=Jl),e}function Cc(e,t,n){var r=t.pendingProps,a=!1,o=(t.flags&128)!=0,s;if((s=o)||(s=e!==null&&e.memoizedState===null?!1:(I.current&2)!=0),s&&(a=!0,t.flags&=-129),s=(t.flags&32)!=0,t.flags&=-33,e===null){if(P){if(a?lo(t):po(t),(e=N)?(e=rf(e,Vi),e=e!==null&&e.data!==`&`?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:ji===null?null:{id:Mi,overflow:Ni},retryLane:536870912,hydrationErrors:null},n=xi(e),n.return=t,t.child=n,zi=t,N=null)):e=null,e===null)throw Ui(t);return of(e)?t.lanes=32:t.lanes=536870912,null}var c=r.children;return r=r.fallback,a?(po(t),a=t.mode,c=Tc({mode:`hidden`,children:c},a),r=yi(r,a,n,null),c.return=t,r.return=t,c.sibling=r,t.child=c,r=t.child,r.memoizedState=xc(n),r.childLanes=Sc(e,s,n),t.memoizedState=bc,uc(null,r)):(lo(t),wc(t,c))}var l=e.memoizedState;if(l!==null&&(c=l.dehydrated,c!==null)){if(o)t.flags&256?(lo(t),t.flags&=-257,t=Ec(e,t,n)):t.memoizedState===null?(po(t),c=r.fallback,a=t.mode,r=Tc({mode:`visible`,children:r.children},a),c=yi(c,a,n,null),c.flags|=2,r.return=t,c.return=t,r.sibling=c,t.child=r,Ha(t,e.child,null,n),r=t.child,r.memoizedState=xc(n),r.childLanes=Sc(e,s,n),t.memoizedState=bc,t=uc(null,r)):(po(t),t.child=e.child,t.flags|=128,t=null);else if(lo(t),of(c)){if(s=c.nextSibling&&c.nextSibling.dataset,s)var u=s.dgst;s=u,r=Error(i(419)),r.stack=``,r.digest=s,Yi({value:r,source:null,stack:null}),t=Ec(e,t,n)}else if(H||ra(e,t,n,!1),s=(n&e.childLanes)!==0,H||s){if(s=K,s!==null&&(r=lt(s,n),r!==0&&r!==l.retryLane))throw l.retryLane=r,li(e,r),hu(s,e,r),ic;af(c)||Du(),t=Ec(e,t,n)}else af(c)?(t.flags|=192,t.child=e.child,t=null):(e=l.treeContext,N=cf(c.nextSibling),zi=t,P=!0,Bi=null,Vi=!1,e!==null&&Ri(t,e),t=wc(t,r.children),t.flags|=4096);return t}return a?(po(t),c=r.fallback,a=t.mode,l=e.child,u=l.sibling,r=gi(l,{mode:`hidden`,children:r.children}),r.subtreeFlags=l.subtreeFlags&65011712,u===null?(c=yi(c,a,n,null),c.flags|=2):c=gi(u,c),c.return=t,r.return=t,r.sibling=c,t.child=r,uc(null,r),r=t.child,c=e.child.memoizedState,c===null?c=xc(n):(a=c.cachePool,a===null?a=Ta():(l=F._currentValue,a=a.parent===l?a:{parent:l,pool:l}),c={baseLanes:c.baseLanes|n,cachePool:a}),r.memoizedState=c,r.childLanes=Sc(e,s,n),t.memoizedState=bc,uc(e.child,r)):(lo(t),n=e.child,e=n.sibling,n=gi(n,{mode:`visible`,children:r.children}),n.return=t,n.sibling=null,e!==null&&(s=t.deletions,s===null?(t.deletions=[e],t.flags|=16):s.push(e)),t.child=n,t.memoizedState=null,n)}function wc(e,t){return t=Tc({mode:`visible`,children:t},e.mode),t.return=e,e.child=t}function Tc(e,t){return e=mi(22,e,null,t),e.lanes=0,e}function Ec(e,t,n){return Ha(t,e.child,null,n),e=wc(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function Dc(e,t,n){e.lanes|=t;var r=e.alternate;r!==null&&(r.lanes|=t),ta(e.return,t,n)}function Oc(e,t,n,r,i,a){var o=e.memoizedState;o===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:r,tail:n,tailMode:i,treeForkCount:a}:(o.isBackwards=t,o.rendering=null,o.renderingStartTime=0,o.last=r,o.tail=n,o.tailMode=i,o.treeForkCount=a)}function kc(e,t,n){var r=t.pendingProps,i=r.revealOrder,a=r.tail;r=r.children;var o=I.current,s=(o&2)!=0;if(s?(o=o&1|2,t.flags|=128):o&=1,k(I,o),ac(e,t,r,n),r=P?Oi:0,!s&&e!==null&&e.flags&128)a:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&Dc(e,n,t);else if(e.tag===19)Dc(e,n,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break a;for(;e.sibling===null;){if(e.return===null||e.return===t)break a;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(i){case`forwards`:for(n=t.child,i=null;n!==null;)e=n.alternate,e!==null&&ho(e)===null&&(i=n),n=n.sibling;n=i,n===null?(i=t.child,t.child=null):(i=n.sibling,n.sibling=null),Oc(t,!1,i,n,a,r);break;case`backwards`:case`unstable_legacy-backwards`:for(n=null,i=t.child,t.child=null;i!==null;){if(e=i.alternate,e!==null&&ho(e)===null){t.child=i;break}e=i.sibling,i.sibling=n,n=i,i=e}Oc(t,!0,n,null,a,r);break;case`together`:Oc(t,!1,null,null,void 0,r);break;default:t.memoizedState=null}return t.child}function Ac(e,t,n){if(e!==null&&(t.dependencies=e.dependencies),Gl|=t.lanes,(n&t.childLanes)===0)if(e!==null){if(ra(e,t,n,!1),(n&t.childLanes)===0)return null}else return null;if(e!==null&&t.child!==e.child)throw Error(i(153));if(t.child!==null){for(e=t.child,n=gi(e,e.pendingProps),t.child=n,n.return=t;e.sibling!==null;)e=e.sibling,n=n.sibling=gi(e,e.pendingProps),n.return=t;n.sibling=null}return t.child}function jc(e,t){return(e.lanes&t)===0?(e=e.dependencies,!!(e!==null&&ia(e))):!0}function Mc(e,t,n){switch(t.tag){case 3:ve(t,t.stateNode.containerInfo),$i(t,F,e.memoizedState.cache),qi();break;case 27:case 5:be(t);break;case 4:ve(t,t.stateNode.containerInfo);break;case 10:$i(t,t.type,t.memoizedProps.value);break;case 31:if(t.memoizedState!==null)return t.flags|=128,uo(t),null;break;case 13:var r=t.memoizedState;if(r!==null)return r.dehydrated===null?(n&t.child.childLanes)===0?(lo(t),e=Ac(e,t,n),e===null?null:e.sibling):Cc(e,t,n):(lo(t),t.flags|=128,null);lo(t);break;case 19:var i=(e.flags&128)!=0;if(r=(n&t.childLanes)!==0,r||=(ra(e,t,n,!1),(n&t.childLanes)!==0),i){if(r)return kc(e,t,n);t.flags|=128}if(i=t.memoizedState,i!==null&&(i.rendering=null,i.tail=null,i.lastEffect=null),k(I,I.current),r)break;return null;case 22:return t.lanes=0,lc(e,t,n,t.pendingProps);case 24:$i(t,F,e.memoizedState.cache)}return Ac(e,t,n)}function Nc(e,t,n){if(e!==null)if(e.memoizedProps!==t.pendingProps)H=!0;else{if(!jc(e,n)&&!(t.flags&128))return H=!1,Mc(e,t,n);H=!!(e.flags&131072)}else H=!1,P&&t.flags&1048576&&Fi(t,Oi,t.index);switch(t.lanes=0,t.tag){case 16:a:{var r=t.pendingProps;if(e=Ma(t.elementType),t.type=e,typeof e==`function`)hi(e)?(r=Js(e,r),t.tag=1,t=vc(null,t,e,r,n)):(t.tag=0,t=gc(null,t,e,r,n));else{if(e!=null){var a=e.$$typeof;if(a===C){t.tag=11,t=oc(null,t,e,r,n);break a}else if(a===te){t.tag=14,t=sc(null,t,e,r,n);break a}}throw t=se(e)||e,Error(i(306,t,``))}}return t;case 0:return gc(e,t,t.type,t.pendingProps,n);case 1:return r=t.type,a=Js(r,t.pendingProps),vc(e,t,r,a,n);case 3:a:{if(ve(t,t.stateNode.containerInfo),e===null)throw Error(i(387));r=t.pendingProps;var o=t.memoizedState;a=o.element,Ka(e,t),$a(t,r,null,n);var s=t.memoizedState;if(r=s.cache,$i(t,F,r),r!==o.cache&&na(t,[F],n,!0),Qa(),r=s.element,o.isDehydrated)if(o={element:r,isDehydrated:!1,cache:s.cache},t.updateQueue.baseState=o,t.memoizedState=o,t.flags&256){t=yc(e,t,r,n);break a}else if(r!==a){a=wi(Error(i(424)),t),Yi(a),t=yc(e,t,r,n);break a}else{switch(e=t.stateNode.containerInfo,e.nodeType){case 9:e=e.body;break;default:e=e.nodeName===`HTML`?e.ownerDocument.body:e}for(N=cf(e.firstChild),zi=t,P=!0,Bi=null,Vi=!0,n=Ua(t,null,r,n),t.child=n;n;)n.flags=n.flags&-3|4096,n=n.sibling}else{if(qi(),r===a){t=Ac(e,t,n);break a}ac(e,t,r,n)}t=t.child}return t;case 26:return hc(e,t),e===null?(n=kf(t.type,null,t.pendingProps,null))?t.memoizedState=n:P||(n=t.type,e=t.pendingProps,r=Bd(ge.current).createElement(n),r[ht]=t,r[gt]=e,Pd(r,n,e),A(r),t.stateNode=r):t.memoizedState=kf(t.type,e.memoizedProps,t.pendingProps,e.memoizedState),null;case 27:return be(t),e===null&&P&&(r=t.stateNode=ff(t.type,t.pendingProps,ge.current),zi=t,Vi=!0,a=N,Zd(t.type)?(lf=a,N=cf(r.firstChild)):N=a),ac(e,t,t.pendingProps.children,n),hc(e,t),e===null&&(t.flags|=4194304),t.child;case 5:return e===null&&P&&((a=r=N)&&(r=tf(r,t.type,t.pendingProps,Vi),r===null?a=!1:(t.stateNode=r,zi=t,N=cf(r.firstChild),Vi=!1,a=!0)),a||Ui(t)),be(t),a=t.type,o=t.pendingProps,s=e===null?null:e.memoizedProps,r=o.children,Ud(a,o)?r=null:s!==null&&Ud(a,s)&&(t.flags|=32),t.memoizedState!==null&&(a=To(e,t,Oo,null,null,n),Qf._currentValue=a),hc(e,t),ac(e,t,r,n),t.child;case 6:return e===null&&P&&((e=n=N)&&(n=nf(n,t.pendingProps,Vi),n===null?e=!1:(t.stateNode=n,zi=t,N=null,e=!0)),e||Ui(t)),null;case 13:return Cc(e,t,n);case 4:return ve(t,t.stateNode.containerInfo),r=t.pendingProps,e===null?t.child=Ha(t,null,r,n):ac(e,t,r,n),t.child;case 11:return oc(e,t,t.type,t.pendingProps,n);case 7:return ac(e,t,t.pendingProps,n),t.child;case 8:return ac(e,t,t.pendingProps.children,n),t.child;case 12:return ac(e,t,t.pendingProps.children,n),t.child;case 10:return r=t.pendingProps,$i(t,t.type,r.value),ac(e,t,r.children,n),t.child;case 9:return a=t.type._context,r=t.pendingProps.children,aa(t),a=oa(a),r=r(a),t.flags|=1,ac(e,t,r,n),t.child;case 14:return sc(e,t,t.type,t.pendingProps,n);case 15:return cc(e,t,t.type,t.pendingProps,n);case 19:return kc(e,t,n);case 31:return mc(e,t,n);case 22:return lc(e,t,n,t.pendingProps);case 24:return aa(t),r=oa(F),e===null?(a=Ca(),a===null&&(a=K,o=fa(),a.pooledCache=o,o.refCount++,o!==null&&(a.pooledCacheLanes|=n),a=o),t.memoizedState={parent:r,cache:a},Ga(t),$i(t,F,a)):((e.lanes&n)!==0&&(Ka(e,t),$a(t,null,null,n),Qa()),a=e.memoizedState,o=t.memoizedState,a.parent===r?(r=o.cache,$i(t,F,r),r!==a.cache&&na(t,[F],n,!0)):(a={parent:r,cache:r},t.memoizedState=a,t.lanes===0&&(t.memoizedState=t.updateQueue.baseState=a),$i(t,F,r))),ac(e,t,t.pendingProps.children,n),t.child;case 29:throw t.pendingProps}throw Error(i(156,t.tag))}function Pc(e){e.flags|=4}function Fc(e,t,n,r,i){if((t=(e.mode&32)!=0)&&(t=!1),t){if(e.flags|=16777216,(i&335544128)===i)if(e.stateNode.complete)e.flags|=8192;else if(wu())e.flags|=8192;else throw Na=ka,Da}else e.flags&=-16777217}function Ic(e,t){if(t.type!==`stylesheet`||t.state.loading&4)e.flags&=-16777217;else if(e.flags|=16777216,!Wf(t))if(wu())e.flags|=8192;else throw Na=ka,Da}function Lc(e,t){t!==null&&(e.flags|=4),e.flags&16384&&(t=e.tag===22?536870912:rt(),e.lanes|=t,Yl|=t)}function Rc(e,t){if(!P)switch(e.tailMode){case`hidden`:t=e.tail;for(var n=null;t!==null;)t.alternate!==null&&(n=t),t=t.sibling;n===null?e.tail=null:n.sibling=null;break;case`collapsed`:n=e.tail;for(var r=null;n!==null;)n.alternate!==null&&(r=n),n=n.sibling;r===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:r.sibling=null}}function U(e){var t=e.alternate!==null&&e.alternate.child===e.child,n=0,r=0;if(t)for(var i=e.child;i!==null;)n|=i.lanes|i.childLanes,r|=i.subtreeFlags&65011712,r|=i.flags&65011712,i.return=e,i=i.sibling;else for(i=e.child;i!==null;)n|=i.lanes|i.childLanes,r|=i.subtreeFlags,r|=i.flags,i.return=e,i=i.sibling;return e.subtreeFlags|=r,e.childLanes=n,t}function zc(e,t,n){var r=t.pendingProps;switch(Li(t),t.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return U(t),null;case 1:return U(t),null;case 3:return n=t.stateNode,r=null,e!==null&&(r=e.memoizedState.cache),t.memoizedState.cache!==r&&(t.flags|=2048),ea(F),ye(),n.pendingContext&&(n.context=n.pendingContext,n.pendingContext=null),(e===null||e.child===null)&&(Ki(t)?Pc(t):e===null||e.memoizedState.isDehydrated&&!(t.flags&256)||(t.flags|=1024,Ji())),U(t),null;case 26:var a=t.type,o=t.memoizedState;return e===null?(Pc(t),o===null?(U(t),Fc(t,a,null,r,n)):(U(t),Ic(t,o))):o?o===e.memoizedState?(U(t),t.flags&=-16777217):(Pc(t),U(t),Ic(t,o)):(e=e.memoizedProps,e!==r&&Pc(t),U(t),Fc(t,a,e,r,n)),null;case 27:if(xe(t),n=ge.current,a=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==r&&Pc(t);else{if(!r){if(t.stateNode===null)throw Error(i(166));return U(t),null}e=me.current,Ki(t)?Wi(t,e):(e=ff(a,r,n),t.stateNode=e,Pc(t))}return U(t),null;case 5:if(xe(t),a=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==r&&Pc(t);else{if(!r){if(t.stateNode===null)throw Error(i(166));return U(t),null}if(o=me.current,Ki(t))Wi(t,o);else{var s=Bd(ge.current);switch(o){case 1:o=s.createElementNS(`http://www.w3.org/2000/svg`,a);break;case 2:o=s.createElementNS(`http://www.w3.org/1998/Math/MathML`,a);break;default:switch(a){case`svg`:o=s.createElementNS(`http://www.w3.org/2000/svg`,a);break;case`math`:o=s.createElementNS(`http://www.w3.org/1998/Math/MathML`,a);break;case`script`:o=s.createElement(`div`),o.innerHTML=`<script><\/script>`,o=o.removeChild(o.firstChild);break;case`select`:o=typeof r.is==`string`?s.createElement(`select`,{is:r.is}):s.createElement(`select`),r.multiple?o.multiple=!0:r.size&&(o.size=r.size);break;default:o=typeof r.is==`string`?s.createElement(a,{is:r.is}):s.createElement(a)}}o[ht]=t,o[gt]=r;a:for(s=t.child;s!==null;){if(s.tag===5||s.tag===6)o.appendChild(s.stateNode);else if(s.tag!==4&&s.tag!==27&&s.child!==null){s.child.return=s,s=s.child;continue}if(s===t)break a;for(;s.sibling===null;){if(s.return===null||s.return===t)break a;s=s.return}s.sibling.return=s.return,s=s.sibling}t.stateNode=o;a:switch(Pd(o,a,r),a){case`button`:case`input`:case`select`:case`textarea`:r=!!r.autoFocus;break a;case`img`:r=!0;break a;default:r=!1}r&&Pc(t)}}return U(t),Fc(t,t.type,e===null?null:e.memoizedProps,t.pendingProps,n),null;case 6:if(e&&t.stateNode!=null)e.memoizedProps!==r&&Pc(t);else{if(typeof r!=`string`&&t.stateNode===null)throw Error(i(166));if(e=ge.current,Ki(t)){if(e=t.stateNode,n=t.memoizedProps,r=null,a=zi,a!==null)switch(a.tag){case 27:case 5:r=a.memoizedProps}e[ht]=t,e=!!(e.nodeValue===n||r!==null&&!0===r.suppressHydrationWarning||Md(e.nodeValue,n)),e||Ui(t,!0)}else e=Bd(e).createTextNode(r),e[ht]=t,t.stateNode=e}return U(t),null;case 31:if(n=t.memoizedState,e===null||e.memoizedState!==null){if(r=Ki(t),n!==null){if(e===null){if(!r)throw Error(i(318));if(e=t.memoizedState,e=e===null?null:e.dehydrated,!e)throw Error(i(557));e[ht]=t}else qi(),!(t.flags&128)&&(t.memoizedState=null),t.flags|=4;U(t),e=!1}else n=Ji(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=n),e=!0;if(!e)return t.flags&256?(mo(t),t):(mo(t),null);if(t.flags&128)throw Error(i(558))}return U(t),null;case 13:if(r=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(a=Ki(t),r!==null&&r.dehydrated!==null){if(e===null){if(!a)throw Error(i(318));if(a=t.memoizedState,a=a===null?null:a.dehydrated,!a)throw Error(i(317));a[ht]=t}else qi(),!(t.flags&128)&&(t.memoizedState=null),t.flags|=4;U(t),a=!1}else a=Ji(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=a),a=!0;if(!a)return t.flags&256?(mo(t),t):(mo(t),null)}return mo(t),t.flags&128?(t.lanes=n,t):(n=r!==null,e=e!==null&&e.memoizedState!==null,n&&(r=t.child,a=null,r.alternate!==null&&r.alternate.memoizedState!==null&&r.alternate.memoizedState.cachePool!==null&&(a=r.alternate.memoizedState.cachePool.pool),o=null,r.memoizedState!==null&&r.memoizedState.cachePool!==null&&(o=r.memoizedState.cachePool.pool),o!==a&&(r.flags|=2048)),n!==e&&n&&(t.child.flags|=8192),Lc(t,t.updateQueue),U(t),null);case 4:return ye(),e===null&&Sd(t.stateNode.containerInfo),U(t),null;case 10:return ea(t.type),U(t),null;case 19:if(pe(I),r=t.memoizedState,r===null)return U(t),null;if(a=(t.flags&128)!=0,o=r.rendering,o===null)if(a)Rc(r,!1);else{if(X!==0||e!==null&&e.flags&128)for(e=t.child;e!==null;){if(o=ho(e),o!==null){for(t.flags|=128,Rc(r,!1),e=o.updateQueue,t.updateQueue=e,Lc(t,e),t.subtreeFlags=0,e=n,n=t.child;n!==null;)_i(n,e),n=n.sibling;return k(I,I.current&1|2),P&&Pi(t,r.treeForkCount),t.child}e=e.sibling}r.tail!==null&&Pe()>tu&&(t.flags|=128,a=!0,Rc(r,!1),t.lanes=4194304)}else{if(!a)if(e=ho(o),e!==null){if(t.flags|=128,a=!0,e=e.updateQueue,t.updateQueue=e,Lc(t,e),Rc(r,!0),r.tail===null&&r.tailMode===`hidden`&&!o.alternate&&!P)return U(t),null}else 2*Pe()-r.renderingStartTime>tu&&n!==536870912&&(t.flags|=128,a=!0,Rc(r,!1),t.lanes=4194304);r.isBackwards?(o.sibling=t.child,t.child=o):(e=r.last,e===null?t.child=o:e.sibling=o,r.last=o)}return r.tail===null?(U(t),null):(e=r.tail,r.rendering=e,r.tail=e.sibling,r.renderingStartTime=Pe(),e.sibling=null,n=I.current,k(I,a?n&1|2:n&1),P&&Pi(t,r.treeForkCount),e);case 22:case 23:return mo(t),oo(),r=t.memoizedState!==null,e===null?r&&(t.flags|=8192):e.memoizedState!==null!==r&&(t.flags|=8192),r?n&536870912&&!(t.flags&128)&&(U(t),t.subtreeFlags&6&&(t.flags|=8192)):U(t),n=t.updateQueue,n!==null&&Lc(t,n.retryQueue),n=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),r=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(r=t.memoizedState.cachePool.pool),r!==n&&(t.flags|=2048),e!==null&&pe(Sa),null;case 24:return n=null,e!==null&&(n=e.memoizedState.cache),t.memoizedState.cache!==n&&(t.flags|=2048),ea(F),U(t),null;case 25:return null;case 30:return null}throw Error(i(156,t.tag))}function Bc(e,t){switch(Li(t),t.tag){case 1:return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return ea(F),ye(),e=t.flags,e&65536&&!(e&128)?(t.flags=e&-65537|128,t):null;case 26:case 27:case 5:return xe(t),null;case 31:if(t.memoizedState!==null){if(mo(t),t.alternate===null)throw Error(i(340));qi()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 13:if(mo(t),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(i(340));qi()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return pe(I),null;case 4:return ye(),null;case 10:return ea(t.type),null;case 22:case 23:return mo(t),oo(),e!==null&&pe(Sa),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 24:return ea(F),null;case 25:return null;default:return null}}function Vc(e,t){switch(Li(t),t.tag){case 3:ea(F),ye();break;case 26:case 27:case 5:xe(t);break;case 4:ye();break;case 31:t.memoizedState!==null&&mo(t);break;case 13:mo(t);break;case 19:pe(I);break;case 10:ea(t.type);break;case 22:case 23:mo(t),oo(),e!==null&&pe(Sa);break;case 24:ea(F)}}function Hc(e,t){try{var n=t.updateQueue,r=n===null?null:n.lastEffect;if(r!==null){var i=r.next;n=i;do{if((n.tag&e)===e){r=void 0;var a=n.create,o=n.inst;r=a(),o.destroy=r}n=n.next}while(n!==i)}}catch(e){Z(t,t.return,e)}}function Uc(e,t,n){try{var r=t.updateQueue,i=r===null?null:r.lastEffect;if(i!==null){var a=i.next;r=a;do{if((r.tag&e)===e){var o=r.inst,s=o.destroy;if(s!==void 0){o.destroy=void 0,i=t;var c=n,l=s;try{l()}catch(e){Z(i,c,e)}}}r=r.next}while(r!==a)}}catch(e){Z(t,t.return,e)}}function Wc(e){var t=e.updateQueue;if(t!==null){var n=e.stateNode;try{to(t,n)}catch(t){Z(e,e.return,t)}}}function Gc(e,t,n){n.props=Js(e.type,e.memoizedProps),n.state=e.memoizedState;try{n.componentWillUnmount()}catch(n){Z(e,t,n)}}function Kc(e,t){try{var n=e.ref;if(n!==null){switch(e.tag){case 26:case 27:case 5:var r=e.stateNode;break;case 30:r=e.stateNode;break;default:r=e.stateNode}typeof n==`function`?e.refCleanup=n(r):n.current=r}}catch(n){Z(e,t,n)}}function qc(e,t){var n=e.ref,r=e.refCleanup;if(n!==null)if(typeof r==`function`)try{r()}catch(n){Z(e,t,n)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof n==`function`)try{n(null)}catch(n){Z(e,t,n)}else n.current=null}function Jc(e){var t=e.type,n=e.memoizedProps,r=e.stateNode;try{a:switch(t){case`button`:case`input`:case`select`:case`textarea`:n.autoFocus&&r.focus();break a;case`img`:n.src?r.src=n.src:n.srcSet&&(r.srcset=n.srcSet)}}catch(t){Z(e,e.return,t)}}function Yc(e,t,n){try{var r=e.stateNode;Fd(r,e.type,n,t),r[gt]=t}catch(t){Z(e,e.return,t)}}function Xc(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&Zd(e.type)||e.tag===4}function Zc(e){a:for(;;){for(;e.sibling===null;){if(e.return===null||Xc(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&Zd(e.type)||e.flags&2||e.child===null||e.tag===4)continue a;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function Qc(e,t,n){var r=e.tag;if(r===5||r===6)e=e.stateNode,t?(n.nodeType===9?n.body:n.nodeName===`HTML`?n.ownerDocument.body:n).insertBefore(e,t):(t=n.nodeType===9?n.body:n.nodeName===`HTML`?n.ownerDocument.body:n,t.appendChild(e),n=n._reactRootContainer,n!=null||t.onclick!==null||(t.onclick=cn));else if(r!==4&&(r===27&&Zd(e.type)&&(n=e.stateNode,t=null),e=e.child,e!==null))for(Qc(e,t,n),e=e.sibling;e!==null;)Qc(e,t,n),e=e.sibling}function $c(e,t,n){var r=e.tag;if(r===5||r===6)e=e.stateNode,t?n.insertBefore(e,t):n.appendChild(e);else if(r!==4&&(r===27&&Zd(e.type)&&(n=e.stateNode),e=e.child,e!==null))for($c(e,t,n),e=e.sibling;e!==null;)$c(e,t,n),e=e.sibling}function el(e){var t=e.stateNode,n=e.memoizedProps;try{for(var r=e.type,i=t.attributes;i.length;)t.removeAttributeNode(i[0]);Pd(t,r,n),t[ht]=e,t[gt]=n}catch(t){Z(e,e.return,t)}}var tl=!1,nl=!1,rl=!1,il=typeof WeakSet==`function`?WeakSet:Set,al=null;function ol(e,t){if(e=e.containerInfo,Rd=sp,e=Nr(e),Pr(e)){if(`selectionStart`in e)var n={start:e.selectionStart,end:e.selectionEnd};else a:{n=(n=e.ownerDocument)&&n.defaultView||window;var r=n.getSelection&&n.getSelection();if(r&&r.rangeCount!==0){n=r.anchorNode;var a=r.anchorOffset,o=r.focusNode;r=r.focusOffset;try{n.nodeType,o.nodeType}catch{n=null;break a}var s=0,c=-1,l=-1,u=0,d=0,f=e,p=null;b:for(;;){for(var m;f!==n||a!==0&&f.nodeType!==3||(c=s+a),f!==o||r!==0&&f.nodeType!==3||(l=s+r),f.nodeType===3&&(s+=f.nodeValue.length),(m=f.firstChild)!==null;)p=f,f=m;for(;;){if(f===e)break b;if(p===n&&++u===a&&(c=s),p===o&&++d===r&&(l=s),(m=f.nextSibling)!==null)break;f=p,p=f.parentNode}f=m}n=c===-1||l===-1?null:{start:c,end:l}}else n=null}n||={start:0,end:0}}else n=null;for(zd={focusedElem:e,selectionRange:n},sp=!1,al=t;al!==null;)if(t=al,e=t.child,t.subtreeFlags&1028&&e!==null)e.return=t,al=e;else for(;al!==null;){switch(t=al,o=t.alternate,e=t.flags,t.tag){case 0:if(e&4&&(e=t.updateQueue,e=e===null?null:e.events,e!==null))for(n=0;n<e.length;n++)a=e[n],a.ref.impl=a.nextImpl;break;case 11:case 15:break;case 1:if(e&1024&&o!==null){e=void 0,n=t,a=o.memoizedProps,o=o.memoizedState,r=n.stateNode;try{var h=Js(n.type,a);e=r.getSnapshotBeforeUpdate(h,o),r.__reactInternalSnapshotBeforeUpdate=e}catch(e){Z(n,n.return,e)}}break;case 3:if(e&1024){if(e=t.stateNode.containerInfo,n=e.nodeType,n===9)ef(e);else if(n===1)switch(e.nodeName){case`HEAD`:case`HTML`:case`BODY`:ef(e);break;default:e.textContent=``}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;default:if(e&1024)throw Error(i(163))}if(e=t.sibling,e!==null){e.return=t.return,al=e;break}al=t.return}}function sl(e,t,n){var r=n.flags;switch(n.tag){case 0:case 11:case 15:xl(e,n),r&4&&Hc(5,n);break;case 1:if(xl(e,n),r&4)if(e=n.stateNode,t===null)try{e.componentDidMount()}catch(e){Z(n,n.return,e)}else{var i=Js(n.type,t.memoizedProps);t=t.memoizedState;try{e.componentDidUpdate(i,t,e.__reactInternalSnapshotBeforeUpdate)}catch(e){Z(n,n.return,e)}}r&64&&Wc(n),r&512&&Kc(n,n.return);break;case 3:if(xl(e,n),r&64&&(e=n.updateQueue,e!==null)){if(t=null,n.child!==null)switch(n.child.tag){case 27:case 5:t=n.child.stateNode;break;case 1:t=n.child.stateNode}try{to(e,t)}catch(e){Z(n,n.return,e)}}break;case 27:t===null&&r&4&&el(n);case 26:case 5:xl(e,n),t===null&&r&4&&Jc(n),r&512&&Kc(n,n.return);break;case 12:xl(e,n);break;case 31:xl(e,n),r&4&&fl(e,n);break;case 13:xl(e,n),r&4&&pl(e,n),r&64&&(e=n.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(n=Ju.bind(null,n),sf(e,n))));break;case 22:if(r=n.memoizedState!==null||tl,!r){t=t!==null&&t.memoizedState!==null||nl,i=tl;var a=nl;tl=r,(nl=t)&&!a?Cl(e,n,(n.subtreeFlags&8772)!=0):xl(e,n),tl=i,nl=a}break;case 30:break;default:xl(e,n)}}function cl(e){var t=e.alternate;t!==null&&(e.alternate=null,cl(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&Ct(t)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var W=null,ll=!1;function ul(e,t,n){for(n=n.child;n!==null;)dl(e,t,n),n=n.sibling}function dl(e,t,n){if(We&&typeof We.onCommitFiberUnmount==`function`)try{We.onCommitFiberUnmount(Ue,n)}catch{}switch(n.tag){case 26:nl||qc(n,t),ul(e,t,n),n.memoizedState?n.memoizedState.count--:n.stateNode&&(n=n.stateNode,n.parentNode.removeChild(n));break;case 27:nl||qc(n,t);var r=W,i=ll;Zd(n.type)&&(W=n.stateNode,ll=!1),ul(e,t,n),pf(n.stateNode),W=r,ll=i;break;case 5:nl||qc(n,t);case 6:if(r=W,i=ll,W=null,ul(e,t,n),W=r,ll=i,W!==null)if(ll)try{(W.nodeType===9?W.body:W.nodeName===`HTML`?W.ownerDocument.body:W).removeChild(n.stateNode)}catch(e){Z(n,t,e)}else try{W.removeChild(n.stateNode)}catch(e){Z(n,t,e)}break;case 18:W!==null&&(ll?(e=W,Qd(e.nodeType===9?e.body:e.nodeName===`HTML`?e.ownerDocument.body:e,n.stateNode),Np(e)):Qd(W,n.stateNode));break;case 4:r=W,i=ll,W=n.stateNode.containerInfo,ll=!0,ul(e,t,n),W=r,ll=i;break;case 0:case 11:case 14:case 15:Uc(2,n,t),nl||Uc(4,n,t),ul(e,t,n);break;case 1:nl||(qc(n,t),r=n.stateNode,typeof r.componentWillUnmount==`function`&&Gc(n,t,r)),ul(e,t,n);break;case 21:ul(e,t,n);break;case 22:nl=(r=nl)||n.memoizedState!==null,ul(e,t,n),nl=r;break;default:ul(e,t,n)}}function fl(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{Np(e)}catch(e){Z(t,t.return,e)}}}function pl(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{Np(e)}catch(e){Z(t,t.return,e)}}function ml(e){switch(e.tag){case 31:case 13:case 19:var t=e.stateNode;return t===null&&(t=e.stateNode=new il),t;case 22:return e=e.stateNode,t=e._retryCache,t===null&&(t=e._retryCache=new il),t;default:throw Error(i(435,e.tag))}}function hl(e,t){var n=ml(e);t.forEach(function(t){if(!n.has(t)){n.add(t);var r=Yu.bind(null,e,t);t.then(r,r)}})}function gl(e,t){var n=t.deletions;if(n!==null)for(var r=0;r<n.length;r++){var a=n[r],o=e,s=t,c=s;a:for(;c!==null;){switch(c.tag){case 27:if(Zd(c.type)){W=c.stateNode,ll=!1;break a}break;case 5:W=c.stateNode,ll=!1;break a;case 3:case 4:W=c.stateNode.containerInfo,ll=!0;break a}c=c.return}if(W===null)throw Error(i(160));dl(o,s,a),W=null,ll=!1,o=a.alternate,o!==null&&(o.return=null),a.return=null}if(t.subtreeFlags&13886)for(t=t.child;t!==null;)vl(t,e),t=t.sibling}var _l=null;function vl(e,t){var n=e.alternate,r=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:gl(t,e),yl(e),r&4&&(Uc(3,e,e.return),Hc(3,e),Uc(5,e,e.return));break;case 1:gl(t,e),yl(e),r&512&&(nl||n===null||qc(n,n.return)),r&64&&tl&&(e=e.updateQueue,e!==null&&(r=e.callbacks,r!==null&&(n=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=n===null?r:n.concat(r))));break;case 26:var a=_l;if(gl(t,e),yl(e),r&512&&(nl||n===null||qc(n,n.return)),r&4){var o=n===null?null:n.memoizedState;if(r=e.memoizedState,n===null)if(r===null)if(e.stateNode===null){a:{r=e.type,n=e.memoizedProps,a=a.ownerDocument||a;b:switch(r){case`title`:o=a.getElementsByTagName(`title`)[0],(!o||o[St]||o[ht]||o.namespaceURI===`http://www.w3.org/2000/svg`||o.hasAttribute(`itemprop`))&&(o=a.createElement(r),a.head.insertBefore(o,a.querySelector(`head > title`))),Pd(o,r,n),o[ht]=e,A(o),r=o;break a;case`link`:var s=Vf(`link`,`href`,a).get(r+(n.href||``));if(s){for(var c=0;c<s.length;c++)if(o=s[c],o.getAttribute(`href`)===(n.href==null||n.href===``?null:n.href)&&o.getAttribute(`rel`)===(n.rel==null?null:n.rel)&&o.getAttribute(`title`)===(n.title==null?null:n.title)&&o.getAttribute(`crossorigin`)===(n.crossOrigin==null?null:n.crossOrigin)){s.splice(c,1);break b}}o=a.createElement(r),Pd(o,r,n),a.head.appendChild(o);break;case`meta`:if(s=Vf(`meta`,`content`,a).get(r+(n.content||``))){for(c=0;c<s.length;c++)if(o=s[c],o.getAttribute(`content`)===(n.content==null?null:``+n.content)&&o.getAttribute(`name`)===(n.name==null?null:n.name)&&o.getAttribute(`property`)===(n.property==null?null:n.property)&&o.getAttribute(`http-equiv`)===(n.httpEquiv==null?null:n.httpEquiv)&&o.getAttribute(`charset`)===(n.charSet==null?null:n.charSet)){s.splice(c,1);break b}}o=a.createElement(r),Pd(o,r,n),a.head.appendChild(o);break;default:throw Error(i(468,r))}o[ht]=e,A(o),r=o}e.stateNode=r}else Hf(a,e.type,e.stateNode);else e.stateNode=If(a,r,e.memoizedProps);else o===r?r===null&&e.stateNode!==null&&Yc(e,e.memoizedProps,n.memoizedProps):(o===null?n.stateNode!==null&&(n=n.stateNode,n.parentNode.removeChild(n)):o.count--,r===null?Hf(a,e.type,e.stateNode):If(a,r,e.memoizedProps))}break;case 27:gl(t,e),yl(e),r&512&&(nl||n===null||qc(n,n.return)),n!==null&&r&4&&Yc(e,e.memoizedProps,n.memoizedProps);break;case 5:if(gl(t,e),yl(e),r&512&&(nl||n===null||qc(n,n.return)),e.flags&32){a=e.stateNode;try{$t(a,``)}catch(t){Z(e,e.return,t)}}r&4&&e.stateNode!=null&&(a=e.memoizedProps,Yc(e,a,n===null?a:n.memoizedProps)),r&1024&&(rl=!0);break;case 6:if(gl(t,e),yl(e),r&4){if(e.stateNode===null)throw Error(i(162));r=e.memoizedProps,n=e.stateNode;try{n.nodeValue=r}catch(t){Z(e,e.return,t)}}break;case 3:if(Bf=null,a=_l,_l=gf(t.containerInfo),gl(t,e),_l=a,yl(e),r&4&&n!==null&&n.memoizedState.isDehydrated)try{Np(t.containerInfo)}catch(t){Z(e,e.return,t)}rl&&(rl=!1,bl(e));break;case 4:r=_l,_l=gf(e.stateNode.containerInfo),gl(t,e),yl(e),_l=r;break;case 12:gl(t,e),yl(e);break;case 31:gl(t,e),yl(e),r&4&&(r=e.updateQueue,r!==null&&(e.updateQueue=null,hl(e,r)));break;case 13:gl(t,e),yl(e),e.child.flags&8192&&e.memoizedState!==null!=(n!==null&&n.memoizedState!==null)&&($l=Pe()),r&4&&(r=e.updateQueue,r!==null&&(e.updateQueue=null,hl(e,r)));break;case 22:a=e.memoizedState!==null;var l=n!==null&&n.memoizedState!==null,u=tl,d=nl;if(tl=u||a,nl=d||l,gl(t,e),nl=d,tl=u,yl(e),r&8192)a:for(t=e.stateNode,t._visibility=a?t._visibility&-2:t._visibility|1,a&&(n===null||l||tl||nl||Sl(e)),n=null,t=e;;){if(t.tag===5||t.tag===26){if(n===null){l=n=t;try{if(o=l.stateNode,a)s=o.style,typeof s.setProperty==`function`?s.setProperty(`display`,`none`,`important`):s.display=`none`;else{c=l.stateNode;var f=l.memoizedProps.style,p=f!=null&&f.hasOwnProperty(`display`)?f.display:null;c.style.display=p==null||typeof p==`boolean`?``:(``+p).trim()}}catch(e){Z(l,l.return,e)}}}else if(t.tag===6){if(n===null){l=t;try{l.stateNode.nodeValue=a?``:l.memoizedProps}catch(e){Z(l,l.return,e)}}}else if(t.tag===18){if(n===null){l=t;try{var m=l.stateNode;a?$d(m,!0):$d(l.stateNode,!1)}catch(e){Z(l,l.return,e)}}}else if((t.tag!==22&&t.tag!==23||t.memoizedState===null||t===e)&&t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break a;for(;t.sibling===null;){if(t.return===null||t.return===e)break a;n===t&&(n=null),t=t.return}n===t&&(n=null),t.sibling.return=t.return,t=t.sibling}r&4&&(r=e.updateQueue,r!==null&&(n=r.retryQueue,n!==null&&(r.retryQueue=null,hl(e,n))));break;case 19:gl(t,e),yl(e),r&4&&(r=e.updateQueue,r!==null&&(e.updateQueue=null,hl(e,r)));break;case 30:break;case 21:break;default:gl(t,e),yl(e)}}function yl(e){var t=e.flags;if(t&2){try{for(var n,r=e.return;r!==null;){if(Xc(r)){n=r;break}r=r.return}if(n==null)throw Error(i(160));switch(n.tag){case 27:var a=n.stateNode;$c(e,Zc(e),a);break;case 5:var o=n.stateNode;n.flags&32&&($t(o,``),n.flags&=-33),$c(e,Zc(e),o);break;case 3:case 4:var s=n.stateNode.containerInfo;Qc(e,Zc(e),s);break;default:throw Error(i(161))}}catch(t){Z(e,e.return,t)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function bl(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var t=e;bl(t),t.tag===5&&t.flags&1024&&t.stateNode.reset(),e=e.sibling}}function xl(e,t){if(t.subtreeFlags&8772)for(t=t.child;t!==null;)sl(e,t.alternate,t),t=t.sibling}function Sl(e){for(e=e.child;e!==null;){var t=e;switch(t.tag){case 0:case 11:case 14:case 15:Uc(4,t,t.return),Sl(t);break;case 1:qc(t,t.return);var n=t.stateNode;typeof n.componentWillUnmount==`function`&&Gc(t,t.return,n),Sl(t);break;case 27:pf(t.stateNode);case 26:case 5:qc(t,t.return),Sl(t);break;case 22:t.memoizedState===null&&Sl(t);break;case 30:Sl(t);break;default:Sl(t)}e=e.sibling}}function Cl(e,t,n){for(n&&=(t.subtreeFlags&8772)!=0,t=t.child;t!==null;){var r=t.alternate,i=e,a=t,o=a.flags;switch(a.tag){case 0:case 11:case 15:Cl(i,a,n),Hc(4,a);break;case 1:if(Cl(i,a,n),r=a,i=r.stateNode,typeof i.componentDidMount==`function`)try{i.componentDidMount()}catch(e){Z(r,r.return,e)}if(r=a,i=r.updateQueue,i!==null){var s=r.stateNode;try{var c=i.shared.hiddenCallbacks;if(c!==null)for(i.shared.hiddenCallbacks=null,i=0;i<c.length;i++)eo(c[i],s)}catch(e){Z(r,r.return,e)}}n&&o&64&&Wc(a),Kc(a,a.return);break;case 27:el(a);case 26:case 5:Cl(i,a,n),n&&r===null&&o&4&&Jc(a),Kc(a,a.return);break;case 12:Cl(i,a,n);break;case 31:Cl(i,a,n),n&&o&4&&fl(i,a);break;case 13:Cl(i,a,n),n&&o&4&&pl(i,a);break;case 22:a.memoizedState===null&&Cl(i,a,n),Kc(a,a.return);break;case 30:break;default:Cl(i,a,n)}t=t.sibling}}function wl(e,t){var n=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),e=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(e=t.memoizedState.cachePool.pool),e!==n&&(e!=null&&e.refCount++,n!=null&&pa(n))}function Tl(e,t){e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&pa(e))}function El(e,t,n,r){if(t.subtreeFlags&10256)for(t=t.child;t!==null;)Dl(e,t,n,r),t=t.sibling}function Dl(e,t,n,r){var i=t.flags;switch(t.tag){case 0:case 11:case 15:El(e,t,n,r),i&2048&&Hc(9,t);break;case 1:El(e,t,n,r);break;case 3:El(e,t,n,r),i&2048&&(e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&pa(e)));break;case 12:if(i&2048){El(e,t,n,r),e=t.stateNode;try{var a=t.memoizedProps,o=a.id,s=a.onPostCommit;typeof s==`function`&&s(o,t.alternate===null?`mount`:`update`,e.passiveEffectDuration,-0)}catch(e){Z(t,t.return,e)}}else El(e,t,n,r);break;case 31:El(e,t,n,r);break;case 13:El(e,t,n,r);break;case 23:break;case 22:a=t.stateNode,o=t.alternate,t.memoizedState===null?a._visibility&2?El(e,t,n,r):(a._visibility|=2,Ol(e,t,n,r,(t.subtreeFlags&10256)!=0||!1)):a._visibility&2?El(e,t,n,r):kl(e,t),i&2048&&wl(o,t);break;case 24:El(e,t,n,r),i&2048&&Tl(t.alternate,t);break;default:El(e,t,n,r)}}function Ol(e,t,n,r,i){for(i&&=(t.subtreeFlags&10256)!=0||!1,t=t.child;t!==null;){var a=e,o=t,s=n,c=r,l=o.flags;switch(o.tag){case 0:case 11:case 15:Ol(a,o,s,c,i),Hc(8,o);break;case 23:break;case 22:var u=o.stateNode;o.memoizedState===null?(u._visibility|=2,Ol(a,o,s,c,i)):u._visibility&2?Ol(a,o,s,c,i):kl(a,o),i&&l&2048&&wl(o.alternate,o);break;case 24:Ol(a,o,s,c,i),i&&l&2048&&Tl(o.alternate,o);break;default:Ol(a,o,s,c,i)}t=t.sibling}}function kl(e,t){if(t.subtreeFlags&10256)for(t=t.child;t!==null;){var n=e,r=t,i=r.flags;switch(r.tag){case 22:kl(n,r),i&2048&&wl(r.alternate,r);break;case 24:kl(n,r),i&2048&&Tl(r.alternate,r);break;default:kl(n,r)}t=t.sibling}}var Al=8192;function jl(e,t,n){if(e.subtreeFlags&Al)for(e=e.child;e!==null;)Ml(e,t,n),e=e.sibling}function Ml(e,t,n){switch(e.tag){case 26:jl(e,t,n),e.flags&Al&&e.memoizedState!==null&&Gf(n,_l,e.memoizedState,e.memoizedProps);break;case 5:jl(e,t,n);break;case 3:case 4:var r=_l;_l=gf(e.stateNode.containerInfo),jl(e,t,n),_l=r;break;case 22:e.memoizedState===null&&(r=e.alternate,r!==null&&r.memoizedState!==null?(r=Al,Al=16777216,jl(e,t,n),Al=r):jl(e,t,n));break;default:jl(e,t,n)}}function Nl(e){var t=e.alternate;if(t!==null&&(e=t.child,e!==null)){t.child=null;do t=e.sibling,e.sibling=null,e=t;while(e!==null)}}function Pl(e){var t=e.deletions;if(e.flags&16){if(t!==null)for(var n=0;n<t.length;n++){var r=t[n];al=r,Ll(r,e)}Nl(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)Fl(e),e=e.sibling}function Fl(e){switch(e.tag){case 0:case 11:case 15:Pl(e),e.flags&2048&&Uc(9,e,e.return);break;case 3:Pl(e);break;case 12:Pl(e);break;case 22:var t=e.stateNode;e.memoizedState!==null&&t._visibility&2&&(e.return===null||e.return.tag!==13)?(t._visibility&=-3,Il(e)):Pl(e);break;default:Pl(e)}}function Il(e){var t=e.deletions;if(e.flags&16){if(t!==null)for(var n=0;n<t.length;n++){var r=t[n];al=r,Ll(r,e)}Nl(e)}for(e=e.child;e!==null;){switch(t=e,t.tag){case 0:case 11:case 15:Uc(8,t,t.return),Il(t);break;case 22:n=t.stateNode,n._visibility&2&&(n._visibility&=-3,Il(t));break;default:Il(t)}e=e.sibling}}function Ll(e,t){for(;al!==null;){var n=al;switch(n.tag){case 0:case 11:case 15:Uc(8,n,t);break;case 23:case 22:if(n.memoizedState!==null&&n.memoizedState.cachePool!==null){var r=n.memoizedState.cachePool.pool;r!=null&&r.refCount++}break;case 24:pa(n.memoizedState.cache)}if(r=n.child,r!==null)r.return=n,al=r;else a:for(n=e;al!==null;){r=al;var i=r.sibling,a=r.return;if(cl(r),r===n){al=null;break a}if(i!==null){i.return=a,al=i;break a}al=a}}}var Rl={getCacheForType:function(e){var t=oa(F),n=t.data.get(e);return n===void 0&&(n=e(),t.data.set(e,n)),n},cacheSignal:function(){return oa(F).controller.signal}},zl=typeof WeakMap==`function`?WeakMap:Map,G=0,K=null,q=null,J=0,Y=0,Bl=null,Vl=!1,Hl=!1,Ul=!1,Wl=0,X=0,Gl=0,Kl=0,ql=0,Jl=0,Yl=0,Xl=null,Zl=null,Ql=!1,$l=0,eu=0,tu=1/0,nu=null,ru=null,iu=0,au=null,ou=null,su=0,cu=0,lu=null,uu=null,du=0,fu=null;function pu(){return G&2&&J!==0?J&-J:D.T===null?ft():dd()}function mu(){if(Jl===0)if(!(J&536870912)||P){var e=Ze;Ze<<=1,!(Ze&3932160)&&(Ze=262144),Jl=e}else Jl=536870912;return e=so.current,e!==null&&(e.flags|=32),Jl}function hu(e,t,n){(e===K&&(Y===2||Y===9)||e.cancelPendingCommit!==null)&&(Su(e,0),yu(e,J,Jl,!1)),at(e,n),(!(G&2)||e!==K)&&(e===K&&(!(G&2)&&(Kl|=n),X===4&&yu(e,J,Jl,!1)),rd(e))}function gu(e,t,n){if(G&6)throw Error(i(327));var r=!n&&(t&127)==0&&(t&e.expiredLanes)===0||tt(e,t),a=r?Au(e,t):Ou(e,t,!0),o=r;do{if(a===0){Hl&&!r&&yu(e,t,0,!1);break}else{if(n=e.current.alternate,o&&!vu(n)){a=Ou(e,t,!1),o=!1;continue}if(a===2){if(o=t,e.errorRecoveryDisabledLanes&o)var s=0;else s=e.pendingLanes&-536870913,s=s===0?s&536870912?536870912:0:s;if(s!==0){t=s;a:{var c=e;a=Xl;var l=c.current.memoizedState.isDehydrated;if(l&&(Su(c,s).flags|=256),s=Ou(c,s,!1),s!==2){if(Ul&&!l){c.errorRecoveryDisabledLanes|=o,Kl|=o,a=4;break a}o=Zl,Zl=a,o!==null&&(Zl===null?Zl=o:Zl.push.apply(Zl,o))}a=s}if(o=!1,a!==2)continue}}if(a===1){Su(e,0),yu(e,t,0,!0);break}a:{switch(r=e,o=a,o){case 0:case 1:throw Error(i(345));case 4:if((t&4194048)!==t)break;case 6:yu(r,t,Jl,!Vl);break a;case 2:Zl=null;break;case 3:case 5:break;default:throw Error(i(329))}if((t&62914560)===t&&(a=$l+300-Pe(),10<a)){if(yu(r,t,Jl,!Vl),et(r,0,!0)!==0)break a;su=t,r.timeoutHandle=Kd(_u.bind(null,r,n,Zl,nu,Ql,t,Jl,Kl,Yl,Vl,o,`Throttled`,-0,0),a);break a}_u(r,n,Zl,nu,Ql,t,Jl,Kl,Yl,Vl,o,null,-0,0)}}break}while(1);rd(e)}function _u(e,t,n,r,i,a,o,s,c,l,u,d,f,p){if(e.timeoutHandle=-1,d=t.subtreeFlags,d&8192||(d&16785408)==16785408){d={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:cn},Ml(t,a,d);var m=(a&62914560)===a?$l-Pe():(a&4194048)===a?eu-Pe():0;if(m=qf(d,m),m!==null){su=a,e.cancelPendingCommit=m(Lu.bind(null,e,t,a,n,r,i,o,s,c,u,d,null,f,p)),yu(e,a,o,!l);return}}Lu(e,t,a,n,r,i,o,s,c)}function vu(e){for(var t=e;;){var n=t.tag;if((n===0||n===11||n===15)&&t.flags&16384&&(n=t.updateQueue,n!==null&&(n=n.stores,n!==null)))for(var r=0;r<n.length;r++){var i=n[r],a=i.getSnapshot;i=i.value;try{if(!Or(a(),i))return!1}catch{return!1}}if(n=t.child,t.subtreeFlags&16384&&n!==null)n.return=t,t=n;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function yu(e,t,n,r){t&=~ql,t&=~Kl,e.suspendedLanes|=t,e.pingedLanes&=~t,r&&(e.warmLanes|=t),r=e.expirationTimes;for(var i=t;0<i;){var a=31-Ke(i),o=1<<a;r[a]=-1,i&=~o}n!==0&&st(e,n,t)}function bu(){return G&6?!0:(id(0,!1),!1)}function xu(){if(q!==null){if(Y===0)var e=q.return;else e=q,Qi=Zi=null,jo(e),Ia=null,La=0,e=q;for(;e!==null;)Vc(e.alternate,e),e=e.return;q=null}}function Su(e,t){var n=e.timeoutHandle;n!==-1&&(e.timeoutHandle=-1,qd(n)),n=e.cancelPendingCommit,n!==null&&(e.cancelPendingCommit=null,n()),su=0,xu(),K=e,q=n=gi(e.current,null),J=t,Y=0,Bl=null,Vl=!1,Hl=tt(e,t),Ul=!1,Yl=Jl=ql=Kl=Gl=X=0,Zl=Xl=null,Ql=!1,t&8&&(t|=t&32);var r=e.entangledLanes;if(r!==0)for(e=e.entanglements,r&=t;0<r;){var i=31-Ke(r),a=1<<i;t|=e[i],r&=~a}return Wl=t,oi(),n}function Cu(e,t){L=null,D.H=Bs,t===Ea||t===Oa?(t=Pa(),Y=3):t===Da?(t=Pa(),Y=4):Y=t===ic?8:typeof t==`object`&&t&&typeof t.then==`function`?6:1,Bl=t,q===null&&(X=1,Qs(e,wi(t,e.current)))}function wu(){var e=so.current;return e===null?!0:(J&4194048)===J?co===null:(J&62914560)===J||J&536870912?e===co:!1}function Tu(){var e=D.H;return D.H=Bs,e===null?Bs:e}function Eu(){var e=D.A;return D.A=Rl,e}function Du(){X=4,Vl||(J&4194048)!==J&&so.current!==null||(Hl=!0),!(Gl&134217727)&&!(Kl&134217727)||K===null||yu(K,J,Jl,!1)}function Ou(e,t,n){var r=G;G|=2;var i=Tu(),a=Eu();(K!==e||J!==t)&&(nu=null,Su(e,t)),t=!1;var o=X;a:do try{if(Y!==0&&q!==null){var s=q,c=Bl;switch(Y){case 8:xu(),o=6;break a;case 3:case 2:case 9:case 6:so.current===null&&(t=!0);var l=Y;if(Y=0,Bl=null,Pu(e,s,c,l),n&&Hl){o=0;break a}break;default:l=Y,Y=0,Bl=null,Pu(e,s,c,l)}}ku(),o=X;break}catch(t){Cu(e,t)}while(1);return t&&e.shellSuspendCounter++,Qi=Zi=null,G=r,D.H=i,D.A=a,q===null&&(K=null,J=0,oi()),o}function ku(){for(;q!==null;)Mu(q)}function Au(e,t){var n=G;G|=2;var r=Tu(),a=Eu();K!==e||J!==t?(nu=null,tu=Pe()+500,Su(e,t)):Hl=tt(e,t);a:do try{if(Y!==0&&q!==null){t=q;var o=Bl;b:switch(Y){case 1:Y=0,Bl=null,Pu(e,t,o,1);break;case 2:case 9:if(Aa(o)){Y=0,Bl=null,Nu(t);break}t=function(){Y!==2&&Y!==9||K!==e||(Y=7),rd(e)},o.then(t,t);break a;case 3:Y=7;break a;case 4:Y=5;break a;case 7:Aa(o)?(Y=0,Bl=null,Nu(t)):(Y=0,Bl=null,Pu(e,t,o,7));break;case 5:var s=null;switch(q.tag){case 26:s=q.memoizedState;case 5:case 27:var c=q;if(s?Wf(s):c.stateNode.complete){Y=0,Bl=null;var l=c.sibling;if(l!==null)q=l;else{var u=c.return;u===null?q=null:(q=u,Fu(u))}break b}}Y=0,Bl=null,Pu(e,t,o,5);break;case 6:Y=0,Bl=null,Pu(e,t,o,6);break;case 8:xu(),X=6;break a;default:throw Error(i(462))}}ju();break}catch(t){Cu(e,t)}while(1);return Qi=Zi=null,D.H=r,D.A=a,G=n,q===null?(K=null,J=0,oi(),X):0}function ju(){for(;q!==null&&!Me();)Mu(q)}function Mu(e){var t=Nc(e.alternate,e,Wl);e.memoizedProps=e.pendingProps,t===null?Fu(e):q=t}function Nu(e){var t=e,n=t.alternate;switch(t.tag){case 15:case 0:t=_c(n,t,t.pendingProps,t.type,void 0,J);break;case 11:t=_c(n,t,t.pendingProps,t.type.render,t.ref,J);break;case 5:jo(t);default:Vc(n,t),t=q=_i(t,Wl),t=Nc(n,t,Wl)}e.memoizedProps=e.pendingProps,t===null?Fu(e):q=t}function Pu(e,t,n,r){Qi=Zi=null,jo(t),Ia=null,La=0;var i=t.return;try{if(rc(e,i,t,n,J)){X=1,Qs(e,wi(n,e.current)),q=null;return}}catch(t){if(i!==null)throw q=i,t;X=1,Qs(e,wi(n,e.current)),q=null;return}t.flags&32768?(P||r===1?e=!0:Hl||J&536870912?e=!1:(Vl=e=!0,(r===2||r===9||r===3||r===6)&&(r=so.current,r!==null&&r.tag===13&&(r.flags|=16384))),Iu(t,e)):Fu(t)}function Fu(e){var t=e;do{if(t.flags&32768){Iu(t,Vl);return}e=t.return;var n=zc(t.alternate,t,Wl);if(n!==null){q=n;return}if(t=t.sibling,t!==null){q=t;return}q=t=e}while(t!==null);X===0&&(X=5)}function Iu(e,t){do{var n=Bc(e.alternate,e);if(n!==null){n.flags&=32767,q=n;return}if(n=e.return,n!==null&&(n.flags|=32768,n.subtreeFlags=0,n.deletions=null),!t&&(e=e.sibling,e!==null)){q=e;return}q=e=n}while(e!==null);X=6,q=null}function Lu(e,t,n,r,a,o,s,c,l){e.cancelPendingCommit=null;do Hu();while(iu!==0);if(G&6)throw Error(i(327));if(t!==null){if(t===e.current)throw Error(i(177));if(o=t.lanes|t.childLanes,o|=ai,ot(e,n,o,s,c,l),e===K&&(q=K=null,J=0),ou=t,au=e,su=n,cu=o,lu=a,uu=r,t.subtreeFlags&10256||t.flags&10256?(e.callbackNode=null,e.callbackPriority=0,Xu(Re,function(){return Uu(),null})):(e.callbackNode=null,e.callbackPriority=0),r=(t.flags&13878)!=0,t.subtreeFlags&13878||r){r=D.T,D.T=null,a=O.p,O.p=2,s=G,G|=4;try{ol(e,t,n)}finally{G=s,O.p=a,D.T=r}}iu=1,Ru(),zu(),Bu()}}function Ru(){if(iu===1){iu=0;var e=au,t=ou,n=(t.flags&13878)!=0;if(t.subtreeFlags&13878||n){n=D.T,D.T=null;var r=O.p;O.p=2;var i=G;G|=4;try{vl(t,e);var a=zd,o=Nr(e.containerInfo),s=a.focusedElem,c=a.selectionRange;if(o!==s&&s&&s.ownerDocument&&Mr(s.ownerDocument.documentElement,s)){if(c!==null&&Pr(s)){var l=c.start,u=c.end;if(u===void 0&&(u=l),`selectionStart`in s)s.selectionStart=l,s.selectionEnd=Math.min(u,s.value.length);else{var d=s.ownerDocument||document,f=d&&d.defaultView||window;if(f.getSelection){var p=f.getSelection(),m=s.textContent.length,h=Math.min(c.start,m),g=c.end===void 0?h:Math.min(c.end,m);!p.extend&&h>g&&(o=g,g=h,h=o);var _=jr(s,h),v=jr(s,g);if(_&&v&&(p.rangeCount!==1||p.anchorNode!==_.node||p.anchorOffset!==_.offset||p.focusNode!==v.node||p.focusOffset!==v.offset)){var y=d.createRange();y.setStart(_.node,_.offset),p.removeAllRanges(),h>g?(p.addRange(y),p.extend(v.node,v.offset)):(y.setEnd(v.node,v.offset),p.addRange(y))}}}}for(d=[],p=s;p=p.parentNode;)p.nodeType===1&&d.push({element:p,left:p.scrollLeft,top:p.scrollTop});for(typeof s.focus==`function`&&s.focus(),s=0;s<d.length;s++){var b=d[s];b.element.scrollLeft=b.left,b.element.scrollTop=b.top}}sp=!!Rd,zd=Rd=null}finally{G=i,O.p=r,D.T=n}}e.current=t,iu=2}}function zu(){if(iu===2){iu=0;var e=au,t=ou,n=(t.flags&8772)!=0;if(t.subtreeFlags&8772||n){n=D.T,D.T=null;var r=O.p;O.p=2;var i=G;G|=4;try{sl(e,t.alternate,t)}finally{G=i,O.p=r,D.T=n}}iu=3}}function Bu(){if(iu===4||iu===3){iu=0,Ne();var e=au,t=ou,n=su,r=uu;t.subtreeFlags&10256||t.flags&10256?iu=5:(iu=0,ou=au=null,Vu(e,e.pendingLanes));var i=e.pendingLanes;if(i===0&&(ru=null),dt(n),t=t.stateNode,We&&typeof We.onCommitFiberRoot==`function`)try{We.onCommitFiberRoot(Ue,t,void 0,(t.current.flags&128)==128)}catch{}if(r!==null){t=D.T,i=O.p,O.p=2,D.T=null;try{for(var a=e.onRecoverableError,o=0;o<r.length;o++){var s=r[o];a(s.value,{componentStack:s.stack})}}finally{D.T=t,O.p=i}}su&3&&Hu(),rd(e),i=e.pendingLanes,n&261930&&i&42?e===fu?du++:(du=0,fu=e):du=0,id(0,!1)}}function Vu(e,t){(e.pooledCacheLanes&=t)===0&&(t=e.pooledCache,t!=null&&(e.pooledCache=null,pa(t)))}function Hu(){return Ru(),zu(),Bu(),Uu()}function Uu(){if(iu!==5)return!1;var e=au,t=cu;cu=0;var n=dt(su),r=D.T,a=O.p;try{O.p=32>n?32:n,D.T=null,n=lu,lu=null;var o=au,s=su;if(iu=0,ou=au=null,su=0,G&6)throw Error(i(331));var c=G;if(G|=4,Fl(o.current),Dl(o,o.current,s,n),G=c,id(0,!1),We&&typeof We.onPostCommitFiberRoot==`function`)try{We.onPostCommitFiberRoot(Ue,o)}catch{}return!0}finally{O.p=a,D.T=r,Vu(e,t)}}function Wu(e,t,n){t=wi(n,t),t=ec(e.stateNode,t,2),e=Ja(e,t,2),e!==null&&(at(e,2),rd(e))}function Z(e,t,n){if(e.tag===3)Wu(e,e,n);else for(;t!==null;){if(t.tag===3){Wu(t,e,n);break}else if(t.tag===1){var r=t.stateNode;if(typeof t.type.getDerivedStateFromError==`function`||typeof r.componentDidCatch==`function`&&(ru===null||!ru.has(r))){e=wi(n,e),n=tc(2),r=Ja(t,n,2),r!==null&&(nc(n,r,t,e),at(r,2),rd(r));break}}t=t.return}}function Gu(e,t,n){var r=e.pingCache;if(r===null){r=e.pingCache=new zl;var i=new Set;r.set(t,i)}else i=r.get(t),i===void 0&&(i=new Set,r.set(t,i));i.has(n)||(Ul=!0,i.add(n),e=Ku.bind(null,e,t,n),t.then(e,e))}function Ku(e,t,n){var r=e.pingCache;r!==null&&r.delete(t),e.pingedLanes|=e.suspendedLanes&n,e.warmLanes&=~n,K===e&&(J&n)===n&&(X===4||X===3&&(J&62914560)===J&&300>Pe()-$l?!(G&2)&&Su(e,0):ql|=n,Yl===J&&(Yl=0)),rd(e)}function qu(e,t){t===0&&(t=rt()),e=li(e,t),e!==null&&(at(e,t),rd(e))}function Ju(e){var t=e.memoizedState,n=0;t!==null&&(n=t.retryLane),qu(e,n)}function Yu(e,t){var n=0;switch(e.tag){case 31:case 13:var r=e.stateNode,a=e.memoizedState;a!==null&&(n=a.retryLane);break;case 19:r=e.stateNode;break;case 22:r=e.stateNode._retryCache;break;default:throw Error(i(314))}r!==null&&r.delete(t),qu(e,n)}function Xu(e,t){return Ae(e,t)}var Zu=null,Qu=null,$u=!1,ed=!1,td=!1,nd=0;function rd(e){e!==Qu&&e.next===null&&(Qu===null?Zu=Qu=e:Qu=Qu.next=e),ed=!0,$u||($u=!0,ud())}function id(e,t){if(!td&&ed){td=!0;do for(var n=!1,r=Zu;r!==null;){if(!t)if(e!==0){var i=r.pendingLanes;if(i===0)var a=0;else{var o=r.suspendedLanes,s=r.pingedLanes;a=(1<<31-Ke(42|e)+1)-1,a&=i&~(o&~s),a=a&201326741?a&201326741|1:a?a|2:0}a!==0&&(n=!0,ld(r,a))}else a=J,a=et(r,r===K?a:0,r.cancelPendingCommit!==null||r.timeoutHandle!==-1),!(a&3)||tt(r,a)||(n=!0,ld(r,a));r=r.next}while(n);td=!1}}function ad(){od()}function od(){ed=$u=!1;var e=0;nd!==0&&Gd()&&(e=nd);for(var t=Pe(),n=null,r=Zu;r!==null;){var i=r.next,a=sd(r,t);a===0?(r.next=null,n===null?Zu=i:n.next=i,i===null&&(Qu=n)):(n=r,(e!==0||a&3)&&(ed=!0)),r=i}iu!==0&&iu!==5||id(e,!1),nd!==0&&(nd=0)}function sd(e,t){for(var n=e.suspendedLanes,r=e.pingedLanes,i=e.expirationTimes,a=e.pendingLanes&-62914561;0<a;){var o=31-Ke(a),s=1<<o,c=i[o];c===-1?((s&n)===0||(s&r)!==0)&&(i[o]=nt(s,t)):c<=t&&(e.expiredLanes|=s),a&=~s}if(t=K,n=J,n=et(e,e===t?n:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),r=e.callbackNode,n===0||e===t&&(Y===2||Y===9)||e.cancelPendingCommit!==null)return r!==null&&r!==null&&je(r),e.callbackNode=null,e.callbackPriority=0;if(!(n&3)||tt(e,n)){if(t=n&-n,t===e.callbackPriority)return t;switch(r!==null&&je(r),dt(n)){case 2:case 8:n=Le;break;case 32:n=Re;break;case 268435456:n=Be;break;default:n=Re}return r=cd.bind(null,e),n=Ae(n,r),e.callbackPriority=t,e.callbackNode=n,t}return r!==null&&r!==null&&je(r),e.callbackPriority=2,e.callbackNode=null,2}function cd(e,t){if(iu!==0&&iu!==5)return e.callbackNode=null,e.callbackPriority=0,null;var n=e.callbackNode;if(Hu()&&e.callbackNode!==n)return null;var r=J;return r=et(e,e===K?r:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),r===0?null:(gu(e,r,t),sd(e,Pe()),e.callbackNode!=null&&e.callbackNode===n?cd.bind(null,e):null)}function ld(e,t){if(Hu())return null;gu(e,t,!0)}function ud(){Yd(function(){G&6?Ae(Ie,ad):od()})}function dd(){if(nd===0){var e=ga;e===0&&(e=Xe,Xe<<=1,!(Xe&261888)&&(Xe=256)),nd=e}return nd}function fd(e){return e==null||typeof e==`symbol`||typeof e==`boolean`?null:typeof e==`function`?e:sn(``+e)}function pd(e,t){var n=t.ownerDocument.createElement(`input`);return n.name=t.name,n.value=t.value,e.id&&n.setAttribute(`form`,e.id),t.parentNode.insertBefore(n,t),e=new FormData(e),n.parentNode.removeChild(n),e}function md(e,t,n,r,i){if(t===`submit`&&n&&n.stateNode===i){var a=fd((i[gt]||null).action),o=r.submitter;o&&(t=(t=o[gt]||null)?fd(t.formAction):o.getAttribute(`formAction`),t!==null&&(a=t,o=null));var s=new kn(`action`,`action`,null,r,i);e.push({event:s,listeners:[{instance:null,listener:function(){if(r.defaultPrevented){if(nd!==0){var e=o?pd(i,o):new FormData(i);Es(n,{pending:!0,data:e,method:i.method,action:a},null,e)}}else typeof a==`function`&&(s.preventDefault(),e=o?pd(i,o):new FormData(i),Es(n,{pending:!0,data:e,method:i.method,action:a},a,e))},currentTarget:i}]})}}for(var hd=0;hd<ei.length;hd++){var gd=ei[hd];ti(gd.toLowerCase(),`on`+(gd[0].toUpperCase()+gd.slice(1)))}ti(Kr,`onAnimationEnd`),ti(qr,`onAnimationIteration`),ti(Jr,`onAnimationStart`),ti(`dblclick`,`onDoubleClick`),ti(`focusin`,`onFocus`),ti(`focusout`,`onBlur`),ti(Yr,`onTransitionRun`),ti(Xr,`onTransitionStart`),ti(Zr,`onTransitionCancel`),ti(Qr,`onTransitionEnd`),jt(`onMouseEnter`,[`mouseout`,`mouseover`]),jt(`onMouseLeave`,[`mouseout`,`mouseover`]),jt(`onPointerEnter`,[`pointerout`,`pointerover`]),jt(`onPointerLeave`,[`pointerout`,`pointerover`]),At(`onChange`,`change click focusin focusout input keydown keyup selectionchange`.split(` `)),At(`onSelect`,`focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange`.split(` `)),At(`onBeforeInput`,[`compositionend`,`keypress`,`textInput`,`paste`]),At(`onCompositionEnd`,`compositionend focusout keydown keypress keyup mousedown`.split(` `)),At(`onCompositionStart`,`compositionstart focusout keydown keypress keyup mousedown`.split(` `)),At(`onCompositionUpdate`,`compositionupdate focusout keydown keypress keyup mousedown`.split(` `));var _d=`abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting`.split(` `),vd=new Set(`beforetoggle cancel close invalid load scroll scrollend toggle`.split(` `).concat(_d));function yd(e,t){t=(t&4)!=0;for(var n=0;n<e.length;n++){var r=e[n],i=r.event;r=r.listeners;a:{var a=void 0;if(t)for(var o=r.length-1;0<=o;o--){var s=r[o],c=s.instance,l=s.currentTarget;if(s=s.listener,c!==a&&i.isPropagationStopped())break a;a=s,i.currentTarget=l;try{a(i)}catch(e){ni(e)}i.currentTarget=null,a=c}else for(o=0;o<r.length;o++){if(s=r[o],c=s.instance,l=s.currentTarget,s=s.listener,c!==a&&i.isPropagationStopped())break a;a=s,i.currentTarget=l;try{a(i)}catch(e){ni(e)}i.currentTarget=null,a=c}}}}function Q(e,t){var n=t[vt];n===void 0&&(n=t[vt]=new Set);var r=e+`__bubble`;n.has(r)||(Cd(t,e,2,!1),n.add(r))}function bd(e,t,n){var r=0;t&&(r|=4),Cd(n,e,r,t)}var xd=`_reactListening`+Math.random().toString(36).slice(2);function Sd(e){if(!e[xd]){e[xd]=!0,Ot.forEach(function(t){t!==`selectionchange`&&(vd.has(t)||bd(t,!1,e),bd(t,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[xd]||(t[xd]=!0,bd(`selectionchange`,!1,t))}}function Cd(e,t,n,r){switch(mp(t)){case 2:var i=cp;break;case 8:i=lp;break;default:i=up}n=i.bind(null,t,n,e),i=void 0,!vn||t!==`touchstart`&&t!==`touchmove`&&t!==`wheel`||(i=!0),r?i===void 0?e.addEventListener(t,n,!0):e.addEventListener(t,n,{capture:!0,passive:i}):i===void 0?e.addEventListener(t,n,!1):e.addEventListener(t,n,{passive:i})}function wd(e,t,n,r,i){var a=r;if(!(t&1)&&!(t&2)&&r!==null)a:for(;;){if(r===null)return;var s=r.tag;if(s===3||s===4){var c=r.stateNode.containerInfo;if(c===i)break;if(s===4)for(s=r.return;s!==null;){var l=s.tag;if((l===3||l===4)&&s.stateNode.containerInfo===i)return;s=s.return}for(;c!==null;){if(s=wt(c),s===null)return;if(l=s.tag,l===5||l===6||l===26||l===27){r=a=s;continue a}c=c.parentNode}}r=r.return}hn(function(){var r=a,i=un(n),s=[];a:{var c=$r.get(e);if(c!==void 0){var l=kn,u=e;switch(e){case`keypress`:if(wn(n)===0)break a;case`keydown`:case`keyup`:l=Kn;break;case`focusin`:u=`focus`,l=Ln;break;case`focusout`:u=`blur`,l=Ln;break;case`beforeblur`:case`afterblur`:l=Ln;break;case`click`:if(n.button===2)break a;case`auxclick`:case`dblclick`:case`mousedown`:case`mousemove`:case`mouseup`:case`mouseout`:case`mouseover`:case`contextmenu`:l=Fn;break;case`drag`:case`dragend`:case`dragenter`:case`dragexit`:case`dragleave`:case`dragover`:case`dragstart`:case`drop`:l=In;break;case`touchcancel`:case`touchend`:case`touchmove`:case`touchstart`:l=Jn;break;case Kr:case qr:case Jr:l=Rn;break;case Qr:l=Yn;break;case`scroll`:case`scrollend`:l=An;break;case`wheel`:l=Xn;break;case`copy`:case`cut`:case`paste`:l=zn;break;case`gotpointercapture`:case`lostpointercapture`:case`pointercancel`:case`pointerdown`:case`pointermove`:case`pointerout`:case`pointerover`:case`pointerup`:l=qn;break;case`toggle`:case`beforetoggle`:l=M}var d=(t&4)!=0,f=!d&&(e===`scroll`||e===`scrollend`),p=d?c===null?null:c+`Capture`:c;d=[];for(var m=r,h;m!==null;){var g=m;if(h=g.stateNode,g=g.tag,g!==5&&g!==26&&g!==27||h===null||p===null||(g=gn(m,p),g!=null&&d.push(Td(m,g,h))),f)break;m=m.return}0<d.length&&(c=new l(c,u,null,n,i),s.push({event:c,listeners:d}))}}if(!(t&7)){a:{if(c=e===`mouseover`||e===`pointerover`,l=e===`mouseout`||e===`pointerout`,c&&n!==ln&&(u=n.relatedTarget||n.fromElement)&&(wt(u)||u[_t]))break a;if((l||c)&&(c=i.window===i?i:(c=i.ownerDocument)?c.defaultView||c.parentWindow:window,l?(u=n.relatedTarget||n.toElement,l=r,u=u?wt(u):null,u!==null&&(f=o(u),d=u.tag,u!==f||d!==5&&d!==27&&d!==6)&&(u=null)):(l=null,u=r),l!==u)){if(d=Fn,g=`onMouseLeave`,p=`onMouseEnter`,m=`mouse`,(e===`pointerout`||e===`pointerover`)&&(d=qn,g=`onPointerLeave`,p=`onPointerEnter`,m=`pointer`),f=l==null?c:Et(l),h=u==null?c:Et(u),c=new d(g,m+`leave`,l,n,i),c.target=f,c.relatedTarget=h,g=null,wt(i)===r&&(d=new d(p,m+`enter`,u,n,i),d.target=h,d.relatedTarget=f,g=d),f=g,l&&u)b:{for(d=Dd,p=l,m=u,h=0,g=p;g;g=d(g))h++;g=0;for(var _=m;_;_=d(_))g++;for(;0<h-g;)p=d(p),h--;for(;0<g-h;)m=d(m),g--;for(;h--;){if(p===m||m!==null&&p===m.alternate){d=p;break b}p=d(p),m=d(m)}d=null}else d=null;l!==null&&Od(s,c,l,d,!1),u!==null&&f!==null&&Od(s,f,u,d,!0)}}a:{if(c=r?Et(r):window,l=c.nodeName&&c.nodeName.toLowerCase(),l===`select`||l===`input`&&c.type===`file`)var v=gr;else if(ur(c))if(_r)v=Er;else{v=wr;var y=Cr}else l=c.nodeName,!l||l.toLowerCase()!==`input`||c.type!==`checkbox`&&c.type!==`radio`?r&&rn(r.elementType)&&(v=gr):v=Tr;if(v&&=v(e,r)){dr(s,v,n,i);break a}y&&y(e,c,r),e===`focusout`&&r&&c.type===`number`&&r.memoizedProps.value!=null&&Yt(c,`number`,c.value)}switch(y=r?Et(r):window,e){case`focusin`:(ur(y)||y.contentEditable===`true`)&&(Ir=y,Lr=r,Rr=null);break;case`focusout`:Rr=Lr=Ir=null;break;case`mousedown`:zr=!0;break;case`contextmenu`:case`mouseup`:case`dragend`:zr=!1,Br(s,n,i);break;case`selectionchange`:if(Fr)break;case`keydown`:case`keyup`:Br(s,n,i)}var b;if(Qn)b:{switch(e){case`compositionstart`:var x=`onCompositionStart`;break b;case`compositionend`:x=`onCompositionEnd`;break b;case`compositionupdate`:x=`onCompositionUpdate`;break b}x=void 0}else or?ir(e,n)&&(x=`onCompositionEnd`):e===`keydown`&&n.keyCode===229&&(x=`onCompositionStart`);x&&(tr&&n.locale!==`ko`&&(or||x!==`onCompositionStart`?x===`onCompositionEnd`&&or&&(b=Cn()):(bn=i,xn=`value`in bn?bn.value:bn.textContent,or=!0)),y=Ed(r,x),0<y.length&&(x=new Bn(x,e,null,n,i),s.push({event:x,listeners:y}),b?x.data=b:(b=ar(n),b!==null&&(x.data=b)))),(b=er?sr(e,n):cr(e,n))&&(x=Ed(r,`onBeforeInput`),0<x.length&&(y=new Bn(`onBeforeInput`,`beforeinput`,null,n,i),s.push({event:y,listeners:x}),y.data=b)),md(s,e,r,n,i)}yd(s,t)})}function Td(e,t,n){return{instance:e,listener:t,currentTarget:n}}function Ed(e,t){for(var n=t+`Capture`,r=[];e!==null;){var i=e,a=i.stateNode;if(i=i.tag,i!==5&&i!==26&&i!==27||a===null||(i=gn(e,n),i!=null&&r.unshift(Td(e,i,a)),i=gn(e,t),i!=null&&r.push(Td(e,i,a))),e.tag===3)return r;e=e.return}return[]}function Dd(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function Od(e,t,n,r,i){for(var a=t._reactName,o=[];n!==null&&n!==r;){var s=n,c=s.alternate,l=s.stateNode;if(s=s.tag,c!==null&&c===r)break;s!==5&&s!==26&&s!==27||l===null||(c=l,i?(l=gn(n,a),l!=null&&o.unshift(Td(n,l,c))):i||(l=gn(n,a),l!=null&&o.push(Td(n,l,c)))),n=n.return}o.length!==0&&e.push({event:t,listeners:o})}var kd=/\r\n?/g,Ad=/\u0000|\uFFFD/g;function jd(e){return(typeof e==`string`?e:``+e).replace(kd,`
`).replace(Ad,``)}function Md(e,t){return t=jd(t),jd(e)===t}function $(e,t,n,r,a,o){switch(n){case`children`:typeof r==`string`?t===`body`||t===`textarea`&&r===``||$t(e,r):(typeof r==`number`||typeof r==`bigint`)&&t!==`body`&&$t(e,``+r);break;case`className`:Lt(e,`class`,r);break;case`tabIndex`:Lt(e,`tabindex`,r);break;case`dir`:case`role`:case`viewBox`:case`width`:case`height`:Lt(e,n,r);break;case`style`:nn(e,r,o);break;case`data`:if(t!==`object`){Lt(e,`data`,r);break}case`src`:case`href`:if(r===``&&(t!==`a`||n!==`href`)){e.removeAttribute(n);break}if(r==null||typeof r==`function`||typeof r==`symbol`||typeof r==`boolean`){e.removeAttribute(n);break}r=sn(``+r),e.setAttribute(n,r);break;case`action`:case`formAction`:if(typeof r==`function`){e.setAttribute(n,`javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')`);break}else typeof o==`function`&&(n===`formAction`?(t!==`input`&&$(e,t,`name`,a.name,a,null),$(e,t,`formEncType`,a.formEncType,a,null),$(e,t,`formMethod`,a.formMethod,a,null),$(e,t,`formTarget`,a.formTarget,a,null)):($(e,t,`encType`,a.encType,a,null),$(e,t,`method`,a.method,a,null),$(e,t,`target`,a.target,a,null)));if(r==null||typeof r==`symbol`||typeof r==`boolean`){e.removeAttribute(n);break}r=sn(``+r),e.setAttribute(n,r);break;case`onClick`:r!=null&&(e.onclick=cn);break;case`onScroll`:r!=null&&Q(`scroll`,e);break;case`onScrollEnd`:r!=null&&Q(`scrollend`,e);break;case`dangerouslySetInnerHTML`:if(r!=null){if(typeof r!=`object`||!(`__html`in r))throw Error(i(61));if(n=r.__html,n!=null){if(a.children!=null)throw Error(i(60));e.innerHTML=n}}break;case`multiple`:e.multiple=r&&typeof r!=`function`&&typeof r!=`symbol`;break;case`muted`:e.muted=r&&typeof r!=`function`&&typeof r!=`symbol`;break;case`suppressContentEditableWarning`:case`suppressHydrationWarning`:case`defaultValue`:case`defaultChecked`:case`innerHTML`:case`ref`:break;case`autoFocus`:break;case`xlinkHref`:if(r==null||typeof r==`function`||typeof r==`boolean`||typeof r==`symbol`){e.removeAttribute(`xlink:href`);break}n=sn(``+r),e.setAttributeNS(`http://www.w3.org/1999/xlink`,`xlink:href`,n);break;case`contentEditable`:case`spellCheck`:case`draggable`:case`value`:case`autoReverse`:case`externalResourcesRequired`:case`focusable`:case`preserveAlpha`:r!=null&&typeof r!=`function`&&typeof r!=`symbol`?e.setAttribute(n,``+r):e.removeAttribute(n);break;case`inert`:case`allowFullScreen`:case`async`:case`autoPlay`:case`controls`:case`default`:case`defer`:case`disabled`:case`disablePictureInPicture`:case`disableRemotePlayback`:case`formNoValidate`:case`hidden`:case`loop`:case`noModule`:case`noValidate`:case`open`:case`playsInline`:case`readOnly`:case`required`:case`reversed`:case`scoped`:case`seamless`:case`itemScope`:r&&typeof r!=`function`&&typeof r!=`symbol`?e.setAttribute(n,``):e.removeAttribute(n);break;case`capture`:case`download`:!0===r?e.setAttribute(n,``):!1!==r&&r!=null&&typeof r!=`function`&&typeof r!=`symbol`?e.setAttribute(n,r):e.removeAttribute(n);break;case`cols`:case`rows`:case`size`:case`span`:r!=null&&typeof r!=`function`&&typeof r!=`symbol`&&!isNaN(r)&&1<=r?e.setAttribute(n,r):e.removeAttribute(n);break;case`rowSpan`:case`start`:r==null||typeof r==`function`||typeof r==`symbol`||isNaN(r)?e.removeAttribute(n):e.setAttribute(n,r);break;case`popover`:Q(`beforetoggle`,e),Q(`toggle`,e),It(e,`popover`,r);break;case`xlinkActuate`:Rt(e,`http://www.w3.org/1999/xlink`,`xlink:actuate`,r);break;case`xlinkArcrole`:Rt(e,`http://www.w3.org/1999/xlink`,`xlink:arcrole`,r);break;case`xlinkRole`:Rt(e,`http://www.w3.org/1999/xlink`,`xlink:role`,r);break;case`xlinkShow`:Rt(e,`http://www.w3.org/1999/xlink`,`xlink:show`,r);break;case`xlinkTitle`:Rt(e,`http://www.w3.org/1999/xlink`,`xlink:title`,r);break;case`xlinkType`:Rt(e,`http://www.w3.org/1999/xlink`,`xlink:type`,r);break;case`xmlBase`:Rt(e,`http://www.w3.org/XML/1998/namespace`,`xml:base`,r);break;case`xmlLang`:Rt(e,`http://www.w3.org/XML/1998/namespace`,`xml:lang`,r);break;case`xmlSpace`:Rt(e,`http://www.w3.org/XML/1998/namespace`,`xml:space`,r);break;case`is`:It(e,`is`,r);break;case`innerText`:case`textContent`:break;default:(!(2<n.length)||n[0]!==`o`&&n[0]!==`O`||n[1]!==`n`&&n[1]!==`N`)&&(n=an.get(n)||n,It(e,n,r))}}function Nd(e,t,n,r,a,o){switch(n){case`style`:nn(e,r,o);break;case`dangerouslySetInnerHTML`:if(r!=null){if(typeof r!=`object`||!(`__html`in r))throw Error(i(61));if(n=r.__html,n!=null){if(a.children!=null)throw Error(i(60));e.innerHTML=n}}break;case`children`:typeof r==`string`?$t(e,r):(typeof r==`number`||typeof r==`bigint`)&&$t(e,``+r);break;case`onScroll`:r!=null&&Q(`scroll`,e);break;case`onScrollEnd`:r!=null&&Q(`scrollend`,e);break;case`onClick`:r!=null&&(e.onclick=cn);break;case`suppressContentEditableWarning`:case`suppressHydrationWarning`:case`innerHTML`:case`ref`:break;case`innerText`:case`textContent`:break;default:if(!kt.hasOwnProperty(n))a:{if(n[0]===`o`&&n[1]===`n`&&(a=n.endsWith(`Capture`),t=n.slice(2,a?n.length-7:void 0),o=e[gt]||null,o=o==null?null:o[n],typeof o==`function`&&e.removeEventListener(t,o,a),typeof r==`function`)){typeof o!=`function`&&o!==null&&(n in e?e[n]=null:e.hasAttribute(n)&&e.removeAttribute(n)),e.addEventListener(t,r,a);break a}n in e?e[n]=r:!0===r?e.setAttribute(n,``):It(e,n,r)}}}function Pd(e,t,n){switch(t){case`div`:case`span`:case`svg`:case`path`:case`a`:case`g`:case`p`:case`li`:break;case`img`:Q(`error`,e),Q(`load`,e);var r=!1,a=!1,o;for(o in n)if(n.hasOwnProperty(o)){var s=n[o];if(s!=null)switch(o){case`src`:r=!0;break;case`srcSet`:a=!0;break;case`children`:case`dangerouslySetInnerHTML`:throw Error(i(137,t));default:$(e,t,o,s,n,null)}}a&&$(e,t,`srcSet`,n.srcSet,n,null),r&&$(e,t,`src`,n.src,n,null);return;case`input`:Q(`invalid`,e);var c=o=s=a=null,l=null,u=null;for(r in n)if(n.hasOwnProperty(r)){var d=n[r];if(d!=null)switch(r){case`name`:a=d;break;case`type`:s=d;break;case`checked`:l=d;break;case`defaultChecked`:u=d;break;case`value`:o=d;break;case`defaultValue`:c=d;break;case`children`:case`dangerouslySetInnerHTML`:if(d!=null)throw Error(i(137,t));break;default:$(e,t,r,d,n,null)}}Jt(e,o,c,l,u,s,a,!1);return;case`select`:for(a in Q(`invalid`,e),r=s=o=null,n)if(n.hasOwnProperty(a)&&(c=n[a],c!=null))switch(a){case`value`:o=c;break;case`defaultValue`:s=c;break;case`multiple`:r=c;default:$(e,t,a,c,n,null)}t=o,n=s,e.multiple=!!r,t==null?n!=null&&Xt(e,!!r,n,!0):Xt(e,!!r,t,!1);return;case`textarea`:for(s in Q(`invalid`,e),o=a=r=null,n)if(n.hasOwnProperty(s)&&(c=n[s],c!=null))switch(s){case`value`:r=c;break;case`defaultValue`:a=c;break;case`children`:o=c;break;case`dangerouslySetInnerHTML`:if(c!=null)throw Error(i(91));break;default:$(e,t,s,c,n,null)}Qt(e,r,a,o);return;case`option`:for(l in n)if(n.hasOwnProperty(l)&&(r=n[l],r!=null))switch(l){case`selected`:e.selected=r&&typeof r!=`function`&&typeof r!=`symbol`;break;default:$(e,t,l,r,n,null)}return;case`dialog`:Q(`beforetoggle`,e),Q(`toggle`,e),Q(`cancel`,e),Q(`close`,e);break;case`iframe`:case`object`:Q(`load`,e);break;case`video`:case`audio`:for(r=0;r<_d.length;r++)Q(_d[r],e);break;case`image`:Q(`error`,e),Q(`load`,e);break;case`details`:Q(`toggle`,e);break;case`embed`:case`source`:case`link`:Q(`error`,e),Q(`load`,e);case`area`:case`base`:case`br`:case`col`:case`hr`:case`keygen`:case`meta`:case`param`:case`track`:case`wbr`:case`menuitem`:for(u in n)if(n.hasOwnProperty(u)&&(r=n[u],r!=null))switch(u){case`children`:case`dangerouslySetInnerHTML`:throw Error(i(137,t));default:$(e,t,u,r,n,null)}return;default:if(rn(t)){for(d in n)n.hasOwnProperty(d)&&(r=n[d],r!==void 0&&Nd(e,t,d,r,n,void 0));return}}for(c in n)n.hasOwnProperty(c)&&(r=n[c],r!=null&&$(e,t,c,r,n,null))}function Fd(e,t,n,r){switch(t){case`div`:case`span`:case`svg`:case`path`:case`a`:case`g`:case`p`:case`li`:break;case`input`:var a=null,o=null,s=null,c=null,l=null,u=null,d=null;for(m in n){var f=n[m];if(n.hasOwnProperty(m)&&f!=null)switch(m){case`checked`:break;case`value`:break;case`defaultValue`:l=f;default:r.hasOwnProperty(m)||$(e,t,m,null,r,f)}}for(var p in r){var m=r[p];if(f=n[p],r.hasOwnProperty(p)&&(m!=null||f!=null))switch(p){case`type`:o=m;break;case`name`:a=m;break;case`checked`:u=m;break;case`defaultChecked`:d=m;break;case`value`:s=m;break;case`defaultValue`:c=m;break;case`children`:case`dangerouslySetInnerHTML`:if(m!=null)throw Error(i(137,t));break;default:m!==f&&$(e,t,p,m,r,f)}}qt(e,s,c,l,u,d,o,a);return;case`select`:for(o in m=s=c=p=null,n)if(l=n[o],n.hasOwnProperty(o)&&l!=null)switch(o){case`value`:break;case`multiple`:m=l;default:r.hasOwnProperty(o)||$(e,t,o,null,r,l)}for(a in r)if(o=r[a],l=n[a],r.hasOwnProperty(a)&&(o!=null||l!=null))switch(a){case`value`:p=o;break;case`defaultValue`:c=o;break;case`multiple`:s=o;default:o!==l&&$(e,t,a,o,r,l)}t=c,n=s,r=m,p==null?!!r!=!!n&&(t==null?Xt(e,!!n,n?[]:``,!1):Xt(e,!!n,t,!0)):Xt(e,!!n,p,!1);return;case`textarea`:for(c in m=p=null,n)if(a=n[c],n.hasOwnProperty(c)&&a!=null&&!r.hasOwnProperty(c))switch(c){case`value`:break;case`children`:break;default:$(e,t,c,null,r,a)}for(s in r)if(a=r[s],o=n[s],r.hasOwnProperty(s)&&(a!=null||o!=null))switch(s){case`value`:p=a;break;case`defaultValue`:m=a;break;case`children`:break;case`dangerouslySetInnerHTML`:if(a!=null)throw Error(i(91));break;default:a!==o&&$(e,t,s,a,r,o)}Zt(e,p,m);return;case`option`:for(var h in n)if(p=n[h],n.hasOwnProperty(h)&&p!=null&&!r.hasOwnProperty(h))switch(h){case`selected`:e.selected=!1;break;default:$(e,t,h,null,r,p)}for(l in r)if(p=r[l],m=n[l],r.hasOwnProperty(l)&&p!==m&&(p!=null||m!=null))switch(l){case`selected`:e.selected=p&&typeof p!=`function`&&typeof p!=`symbol`;break;default:$(e,t,l,p,r,m)}return;case`img`:case`link`:case`area`:case`base`:case`br`:case`col`:case`embed`:case`hr`:case`keygen`:case`meta`:case`param`:case`source`:case`track`:case`wbr`:case`menuitem`:for(var g in n)p=n[g],n.hasOwnProperty(g)&&p!=null&&!r.hasOwnProperty(g)&&$(e,t,g,null,r,p);for(u in r)if(p=r[u],m=n[u],r.hasOwnProperty(u)&&p!==m&&(p!=null||m!=null))switch(u){case`children`:case`dangerouslySetInnerHTML`:if(p!=null)throw Error(i(137,t));break;default:$(e,t,u,p,r,m)}return;default:if(rn(t)){for(var _ in n)p=n[_],n.hasOwnProperty(_)&&p!==void 0&&!r.hasOwnProperty(_)&&Nd(e,t,_,void 0,r,p);for(d in r)p=r[d],m=n[d],!r.hasOwnProperty(d)||p===m||p===void 0&&m===void 0||Nd(e,t,d,p,r,m);return}}for(var v in n)p=n[v],n.hasOwnProperty(v)&&p!=null&&!r.hasOwnProperty(v)&&$(e,t,v,null,r,p);for(f in r)p=r[f],m=n[f],!r.hasOwnProperty(f)||p===m||p==null&&m==null||$(e,t,f,p,r,m)}function Id(e){switch(e){case`css`:case`script`:case`font`:case`img`:case`image`:case`input`:case`link`:return!0;default:return!1}}function Ld(){if(typeof performance.getEntriesByType==`function`){for(var e=0,t=0,n=performance.getEntriesByType(`resource`),r=0;r<n.length;r++){var i=n[r],a=i.transferSize,o=i.initiatorType,s=i.duration;if(a&&s&&Id(o)){for(o=0,s=i.responseEnd,r+=1;r<n.length;r++){var c=n[r],l=c.startTime;if(l>s)break;var u=c.transferSize,d=c.initiatorType;u&&Id(d)&&(c=c.responseEnd,o+=u*(c<s?1:(s-l)/(c-l)))}if(--r,t+=8*(a+o)/(i.duration/1e3),e++,10<e)break}}if(0<e)return t/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e==`number`)?e:5}var Rd=null,zd=null;function Bd(e){return e.nodeType===9?e:e.ownerDocument}function Vd(e){switch(e){case`http://www.w3.org/2000/svg`:return 1;case`http://www.w3.org/1998/Math/MathML`:return 2;default:return 0}}function Hd(e,t){if(e===0)switch(t){case`svg`:return 1;case`math`:return 2;default:return 0}return e===1&&t===`foreignObject`?0:e}function Ud(e,t){return e===`textarea`||e===`noscript`||typeof t.children==`string`||typeof t.children==`number`||typeof t.children==`bigint`||typeof t.dangerouslySetInnerHTML==`object`&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var Wd=null;function Gd(){var e=window.event;return e&&e.type===`popstate`?e===Wd?!1:(Wd=e,!0):(Wd=null,!1)}var Kd=typeof setTimeout==`function`?setTimeout:void 0,qd=typeof clearTimeout==`function`?clearTimeout:void 0,Jd=typeof Promise==`function`?Promise:void 0,Yd=typeof queueMicrotask==`function`?queueMicrotask:Jd===void 0?Kd:function(e){return Jd.resolve(null).then(e).catch(Xd)};function Xd(e){setTimeout(function(){throw e})}function Zd(e){return e===`head`}function Qd(e,t){var n=t,r=0;do{var i=n.nextSibling;if(e.removeChild(n),i&&i.nodeType===8)if(n=i.data,n===`/$`||n===`/&`){if(r===0){e.removeChild(i),Np(t);return}r--}else if(n===`$`||n===`$?`||n===`$~`||n===`$!`||n===`&`)r++;else if(n===`html`)pf(e.ownerDocument.documentElement);else if(n===`head`){n=e.ownerDocument.head,pf(n);for(var a=n.firstChild;a;){var o=a.nextSibling,s=a.nodeName;a[St]||s===`SCRIPT`||s===`STYLE`||s===`LINK`&&a.rel.toLowerCase()===`stylesheet`||n.removeChild(a),a=o}}else n===`body`&&pf(e.ownerDocument.body);n=i}while(n);Np(t)}function $d(e,t){var n=e;e=0;do{var r=n.nextSibling;if(n.nodeType===1?t?(n._stashedDisplay=n.style.display,n.style.display=`none`):(n.style.display=n._stashedDisplay||``,n.getAttribute(`style`)===``&&n.removeAttribute(`style`)):n.nodeType===3&&(t?(n._stashedText=n.nodeValue,n.nodeValue=``):n.nodeValue=n._stashedText||``),r&&r.nodeType===8)if(n=r.data,n===`/$`){if(e===0)break;e--}else n!==`$`&&n!==`$?`&&n!==`$~`&&n!==`$!`||e++;n=r}while(n)}function ef(e){var t=e.firstChild;for(t&&t.nodeType===10&&(t=t.nextSibling);t;){var n=t;switch(t=t.nextSibling,n.nodeName){case`HTML`:case`HEAD`:case`BODY`:ef(n),Ct(n);continue;case`SCRIPT`:case`STYLE`:continue;case`LINK`:if(n.rel.toLowerCase()===`stylesheet`)continue}e.removeChild(n)}}function tf(e,t,n,r){for(;e.nodeType===1;){var i=n;if(e.nodeName.toLowerCase()!==t.toLowerCase()){if(!r&&(e.nodeName!==`INPUT`||e.type!==`hidden`))break}else if(!r)if(t===`input`&&e.type===`hidden`){var a=i.name==null?null:``+i.name;if(i.type===`hidden`&&e.getAttribute(`name`)===a)return e}else return e;else if(!e[St])switch(t){case`meta`:if(!e.hasAttribute(`itemprop`))break;return e;case`link`:if(a=e.getAttribute(`rel`),a===`stylesheet`&&e.hasAttribute(`data-precedence`)||a!==i.rel||e.getAttribute(`href`)!==(i.href==null||i.href===``?null:i.href)||e.getAttribute(`crossorigin`)!==(i.crossOrigin==null?null:i.crossOrigin)||e.getAttribute(`title`)!==(i.title==null?null:i.title))break;return e;case`style`:if(e.hasAttribute(`data-precedence`))break;return e;case`script`:if(a=e.getAttribute(`src`),(a!==(i.src==null?null:i.src)||e.getAttribute(`type`)!==(i.type==null?null:i.type)||e.getAttribute(`crossorigin`)!==(i.crossOrigin==null?null:i.crossOrigin))&&a&&e.hasAttribute(`async`)&&!e.hasAttribute(`itemprop`))break;return e;default:return e}if(e=cf(e.nextSibling),e===null)break}return null}function nf(e,t,n){if(t===``)return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!==`INPUT`||e.type!==`hidden`)&&!n||(e=cf(e.nextSibling),e===null))return null;return e}function rf(e,t){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!==`INPUT`||e.type!==`hidden`)&&!t||(e=cf(e.nextSibling),e===null))return null;return e}function af(e){return e.data===`$?`||e.data===`$~`}function of(e){return e.data===`$!`||e.data===`$?`&&e.ownerDocument.readyState!==`loading`}function sf(e,t){var n=e.ownerDocument;if(e.data===`$~`)e._reactRetry=t;else if(e.data!==`$?`||n.readyState!==`loading`)t();else{var r=function(){t(),n.removeEventListener(`DOMContentLoaded`,r)};n.addEventListener(`DOMContentLoaded`,r),e._reactRetry=r}}function cf(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t===`$`||t===`$!`||t===`$?`||t===`$~`||t===`&`||t===`F!`||t===`F`)break;if(t===`/$`||t===`/&`)return null}}return e}var lf=null;function uf(e){e=e.nextSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n===`/$`||n===`/&`){if(t===0)return cf(e.nextSibling);t--}else n!==`$`&&n!==`$!`&&n!==`$?`&&n!==`$~`&&n!==`&`||t++}e=e.nextSibling}return null}function df(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n===`$`||n===`$!`||n===`$?`||n===`$~`||n===`&`){if(t===0)return e;t--}else n!==`/$`&&n!==`/&`||t++}e=e.previousSibling}return null}function ff(e,t,n){switch(t=Bd(n),e){case`html`:if(e=t.documentElement,!e)throw Error(i(452));return e;case`head`:if(e=t.head,!e)throw Error(i(453));return e;case`body`:if(e=t.body,!e)throw Error(i(454));return e;default:throw Error(i(451))}}function pf(e){for(var t=e.attributes;t.length;)e.removeAttributeNode(t[0]);Ct(e)}var mf=new Map,hf=new Set;function gf(e){return typeof e.getRootNode==`function`?e.getRootNode():e.nodeType===9?e:e.ownerDocument}var _f=O.d;O.d={f:vf,r:yf,D:Sf,C:Cf,L:wf,m:Tf,X:Df,S:Ef,M:Of};function vf(){var e=_f.f(),t=bu();return e||t}function yf(e){var t=Tt(e);t!==null&&t.tag===5&&t.type===`form`?Os(t):_f.r(e)}var bf=typeof document>`u`?null:document;function xf(e,t,n){var r=bf;if(r&&typeof t==`string`&&t){var i=Kt(t);i=`link[rel="`+e+`"][href="`+i+`"]`,typeof n==`string`&&(i+=`[crossorigin="`+n+`"]`),hf.has(i)||(hf.add(i),e={rel:e,crossOrigin:n,href:t},r.querySelector(i)===null&&(t=r.createElement(`link`),Pd(t,`link`,e),A(t),r.head.appendChild(t)))}}function Sf(e){_f.D(e),xf(`dns-prefetch`,e,null)}function Cf(e,t){_f.C(e,t),xf(`preconnect`,e,t)}function wf(e,t,n){_f.L(e,t,n);var r=bf;if(r&&e&&t){var i=`link[rel="preload"][as="`+Kt(t)+`"]`;t===`image`&&n&&n.imageSrcSet?(i+=`[imagesrcset="`+Kt(n.imageSrcSet)+`"]`,typeof n.imageSizes==`string`&&(i+=`[imagesizes="`+Kt(n.imageSizes)+`"]`)):i+=`[href="`+Kt(e)+`"]`;var a=i;switch(t){case`style`:a=Af(e);break;case`script`:a=Pf(e)}mf.has(a)||(e=h({rel:`preload`,href:t===`image`&&n&&n.imageSrcSet?void 0:e,as:t},n),mf.set(a,e),r.querySelector(i)!==null||t===`style`&&r.querySelector(jf(a))||t===`script`&&r.querySelector(Ff(a))||(t=r.createElement(`link`),Pd(t,`link`,e),A(t),r.head.appendChild(t)))}}function Tf(e,t){_f.m(e,t);var n=bf;if(n&&e){var r=t&&typeof t.as==`string`?t.as:`script`,i=`link[rel="modulepreload"][as="`+Kt(r)+`"][href="`+Kt(e)+`"]`,a=i;switch(r){case`audioworklet`:case`paintworklet`:case`serviceworker`:case`sharedworker`:case`worker`:case`script`:a=Pf(e)}if(!mf.has(a)&&(e=h({rel:`modulepreload`,href:e},t),mf.set(a,e),n.querySelector(i)===null)){switch(r){case`audioworklet`:case`paintworklet`:case`serviceworker`:case`sharedworker`:case`worker`:case`script`:if(n.querySelector(Ff(a)))return}r=n.createElement(`link`),Pd(r,`link`,e),A(r),n.head.appendChild(r)}}}function Ef(e,t,n){_f.S(e,t,n);var r=bf;if(r&&e){var i=Dt(r).hoistableStyles,a=Af(e);t||=`default`;var o=i.get(a);if(!o){var s={loading:0,preload:null};if(o=r.querySelector(jf(a)))s.loading=5;else{e=h({rel:`stylesheet`,href:e,"data-precedence":t},n),(n=mf.get(a))&&Rf(e,n);var c=o=r.createElement(`link`);A(c),Pd(c,`link`,e),c._p=new Promise(function(e,t){c.onload=e,c.onerror=t}),c.addEventListener(`load`,function(){s.loading|=1}),c.addEventListener(`error`,function(){s.loading|=2}),s.loading|=4,Lf(o,t,r)}o={type:`stylesheet`,instance:o,count:1,state:s},i.set(a,o)}}}function Df(e,t){_f.X(e,t);var n=bf;if(n&&e){var r=Dt(n).hoistableScripts,i=Pf(e),a=r.get(i);a||(a=n.querySelector(Ff(i)),a||(e=h({src:e,async:!0},t),(t=mf.get(i))&&zf(e,t),a=n.createElement(`script`),A(a),Pd(a,`link`,e),n.head.appendChild(a)),a={type:`script`,instance:a,count:1,state:null},r.set(i,a))}}function Of(e,t){_f.M(e,t);var n=bf;if(n&&e){var r=Dt(n).hoistableScripts,i=Pf(e),a=r.get(i);a||(a=n.querySelector(Ff(i)),a||(e=h({src:e,async:!0,type:`module`},t),(t=mf.get(i))&&zf(e,t),a=n.createElement(`script`),A(a),Pd(a,`link`,e),n.head.appendChild(a)),a={type:`script`,instance:a,count:1,state:null},r.set(i,a))}}function kf(e,t,n,r){var a=(a=ge.current)?gf(a):null;if(!a)throw Error(i(446));switch(e){case`meta`:case`title`:return null;case`style`:return typeof n.precedence==`string`&&typeof n.href==`string`?(t=Af(n.href),n=Dt(a).hoistableStyles,r=n.get(t),r||(r={type:`style`,instance:null,count:0,state:null},n.set(t,r)),r):{type:`void`,instance:null,count:0,state:null};case`link`:if(n.rel===`stylesheet`&&typeof n.href==`string`&&typeof n.precedence==`string`){e=Af(n.href);var o=Dt(a).hoistableStyles,s=o.get(e);if(s||(a=a.ownerDocument||a,s={type:`stylesheet`,instance:null,count:0,state:{loading:0,preload:null}},o.set(e,s),(o=a.querySelector(jf(e)))&&!o._p&&(s.instance=o,s.state.loading=5),mf.has(e)||(n={rel:`preload`,as:`style`,href:n.href,crossOrigin:n.crossOrigin,integrity:n.integrity,media:n.media,hrefLang:n.hrefLang,referrerPolicy:n.referrerPolicy},mf.set(e,n),o||Nf(a,e,n,s.state))),t&&r===null)throw Error(i(528,``));return s}if(t&&r!==null)throw Error(i(529,``));return null;case`script`:return t=n.async,n=n.src,typeof n==`string`&&t&&typeof t!=`function`&&typeof t!=`symbol`?(t=Pf(n),n=Dt(a).hoistableScripts,r=n.get(t),r||(r={type:`script`,instance:null,count:0,state:null},n.set(t,r)),r):{type:`void`,instance:null,count:0,state:null};default:throw Error(i(444,e))}}function Af(e){return`href="`+Kt(e)+`"`}function jf(e){return`link[rel="stylesheet"][`+e+`]`}function Mf(e){return h({},e,{"data-precedence":e.precedence,precedence:null})}function Nf(e,t,n,r){e.querySelector(`link[rel="preload"][as="style"][`+t+`]`)?r.loading=1:(t=e.createElement(`link`),r.preload=t,t.addEventListener(`load`,function(){return r.loading|=1}),t.addEventListener(`error`,function(){return r.loading|=2}),Pd(t,`link`,n),A(t),e.head.appendChild(t))}function Pf(e){return`[src="`+Kt(e)+`"]`}function Ff(e){return`script[async]`+e}function If(e,t,n){if(t.count++,t.instance===null)switch(t.type){case`style`:var r=e.querySelector(`style[data-href~="`+Kt(n.href)+`"]`);if(r)return t.instance=r,A(r),r;var a=h({},n,{"data-href":n.href,"data-precedence":n.precedence,href:null,precedence:null});return r=(e.ownerDocument||e).createElement(`style`),A(r),Pd(r,`style`,a),Lf(r,n.precedence,e),t.instance=r;case`stylesheet`:a=Af(n.href);var o=e.querySelector(jf(a));if(o)return t.state.loading|=4,t.instance=o,A(o),o;r=Mf(n),(a=mf.get(a))&&Rf(r,a),o=(e.ownerDocument||e).createElement(`link`),A(o);var s=o;return s._p=new Promise(function(e,t){s.onload=e,s.onerror=t}),Pd(o,`link`,r),t.state.loading|=4,Lf(o,n.precedence,e),t.instance=o;case`script`:return o=Pf(n.src),(a=e.querySelector(Ff(o)))?(t.instance=a,A(a),a):(r=n,(a=mf.get(o))&&(r=h({},n),zf(r,a)),e=e.ownerDocument||e,a=e.createElement(`script`),A(a),Pd(a,`link`,r),e.head.appendChild(a),t.instance=a);case`void`:return null;default:throw Error(i(443,t.type))}else t.type===`stylesheet`&&!(t.state.loading&4)&&(r=t.instance,t.state.loading|=4,Lf(r,n.precedence,e));return t.instance}function Lf(e,t,n){for(var r=n.querySelectorAll(`link[rel="stylesheet"][data-precedence],style[data-precedence]`),i=r.length?r[r.length-1]:null,a=i,o=0;o<r.length;o++){var s=r[o];if(s.dataset.precedence===t)a=s;else if(a!==i)break}a?a.parentNode.insertBefore(e,a.nextSibling):(t=n.nodeType===9?n.head:n,t.insertBefore(e,t.firstChild))}function Rf(e,t){e.crossOrigin??=t.crossOrigin,e.referrerPolicy??=t.referrerPolicy,e.title??=t.title}function zf(e,t){e.crossOrigin??=t.crossOrigin,e.referrerPolicy??=t.referrerPolicy,e.integrity??=t.integrity}var Bf=null;function Vf(e,t,n){if(Bf===null){var r=new Map,i=Bf=new Map;i.set(n,r)}else i=Bf,r=i.get(n),r||(r=new Map,i.set(n,r));if(r.has(e))return r;for(r.set(e,null),n=n.getElementsByTagName(e),i=0;i<n.length;i++){var a=n[i];if(!(a[St]||a[ht]||e===`link`&&a.getAttribute(`rel`)===`stylesheet`)&&a.namespaceURI!==`http://www.w3.org/2000/svg`){var o=a.getAttribute(t)||``;o=e+o;var s=r.get(o);s?s.push(a):r.set(o,[a])}}return r}function Hf(e,t,n){e=e.ownerDocument||e,e.head.insertBefore(n,t===`title`?e.querySelector(`head > title`):null)}function Uf(e,t,n){if(n===1||t.itemProp!=null)return!1;switch(e){case`meta`:case`title`:return!0;case`style`:if(typeof t.precedence!=`string`||typeof t.href!=`string`||t.href===``)break;return!0;case`link`:if(typeof t.rel!=`string`||typeof t.href!=`string`||t.href===``||t.onLoad||t.onError)break;switch(t.rel){case`stylesheet`:return e=t.disabled,typeof t.precedence==`string`&&e==null;default:return!0}case`script`:if(t.async&&typeof t.async!=`function`&&typeof t.async!=`symbol`&&!t.onLoad&&!t.onError&&t.src&&typeof t.src==`string`)return!0}return!1}function Wf(e){return!(e.type===`stylesheet`&&!(e.state.loading&3))}function Gf(e,t,n,r){if(n.type===`stylesheet`&&(typeof r.media!=`string`||!1!==matchMedia(r.media).matches)&&!(n.state.loading&4)){if(n.instance===null){var i=Af(r.href),a=t.querySelector(jf(i));if(a){t=a._p,typeof t==`object`&&t&&typeof t.then==`function`&&(e.count++,e=Jf.bind(e),t.then(e,e)),n.state.loading|=4,n.instance=a,A(a);return}a=t.ownerDocument||t,r=Mf(r),(i=mf.get(i))&&Rf(r,i),a=a.createElement(`link`),A(a);var o=a;o._p=new Promise(function(e,t){o.onload=e,o.onerror=t}),Pd(a,`link`,r),n.instance=a}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(n,t),(t=n.state.preload)&&!(n.state.loading&3)&&(e.count++,n=Jf.bind(e),t.addEventListener(`load`,n),t.addEventListener(`error`,n))}}var Kf=0;function qf(e,t){return e.stylesheets&&e.count===0&&Xf(e,e.stylesheets),0<e.count||0<e.imgCount?function(n){var r=setTimeout(function(){if(e.stylesheets&&Xf(e,e.stylesheets),e.unsuspend){var t=e.unsuspend;e.unsuspend=null,t()}},6e4+t);0<e.imgBytes&&Kf===0&&(Kf=62500*Ld());var i=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&Xf(e,e.stylesheets),e.unsuspend)){var t=e.unsuspend;e.unsuspend=null,t()}},(e.imgBytes>Kf?50:800)+t);return e.unsuspend=n,function(){e.unsuspend=null,clearTimeout(r),clearTimeout(i)}}:null}function Jf(){if(this.count--,this.count===0&&(this.imgCount===0||!this.waitingForImages)){if(this.stylesheets)Xf(this,this.stylesheets);else if(this.unsuspend){var e=this.unsuspend;this.unsuspend=null,e()}}}var Yf=null;function Xf(e,t){e.stylesheets=null,e.unsuspend!==null&&(e.count++,Yf=new Map,t.forEach(Zf,e),Yf=null,Jf.call(e))}function Zf(e,t){if(!(t.state.loading&4)){var n=Yf.get(e);if(n)var r=n.get(null);else{n=new Map,Yf.set(e,n);for(var i=e.querySelectorAll(`link[data-precedence],style[data-precedence]`),a=0;a<i.length;a++){var o=i[a];(o.nodeName===`LINK`||o.getAttribute(`media`)!==`not all`)&&(n.set(o.dataset.precedence,o),r=o)}r&&n.set(null,r)}i=t.instance,o=i.getAttribute(`data-precedence`),a=n.get(o)||r,a===r&&n.set(null,i),n.set(o,i),this.count++,r=Jf.bind(this),i.addEventListener(`load`,r),i.addEventListener(`error`,r),a?a.parentNode.insertBefore(i,a.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(i,e.firstChild)),t.state.loading|=4}}var Qf={$$typeof:S,Provider:null,Consumer:null,_currentValue:le,_currentValue2:le,_threadCount:0};function $f(e,t,n,r,i,a,o,s,c){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=it(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=it(0),this.hiddenUpdates=it(null),this.identifierPrefix=r,this.onUncaughtError=i,this.onCaughtError=a,this.onRecoverableError=o,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=c,this.incompleteTransitions=new Map}function ep(e,t,n,r,i,a,o,s,c,l,u,d){return e=new $f(e,t,n,o,c,l,u,d,s),t=1,!0===a&&(t|=24),a=mi(3,null,null,t),e.current=a,a.stateNode=e,t=fa(),t.refCount++,e.pooledCache=t,t.refCount++,a.memoizedState={element:r,isDehydrated:n,cache:t},Ga(a),e}function tp(e){return e?(e=fi,e):fi}function np(e,t,n,r,i,a){i=tp(i),r.context===null?r.context=i:r.pendingContext=i,r=qa(t),r.payload={element:n},a=a===void 0?null:a,a!==null&&(r.callback=a),n=Ja(e,r,t),n!==null&&(hu(n,e,t),Ya(n,e,t))}function rp(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var n=e.retryLane;e.retryLane=n!==0&&n<t?n:t}}function ip(e,t){rp(e,t),(e=e.alternate)&&rp(e,t)}function ap(e){if(e.tag===13||e.tag===31){var t=li(e,67108864);t!==null&&hu(t,e,67108864),ip(e,67108864)}}function op(e){if(e.tag===13||e.tag===31){var t=pu();t=ut(t);var n=li(e,t);n!==null&&hu(n,e,t),ip(e,t)}}var sp=!0;function cp(e,t,n,r){var i=D.T;D.T=null;var a=O.p;try{O.p=2,up(e,t,n,r)}finally{O.p=a,D.T=i}}function lp(e,t,n,r){var i=D.T;D.T=null;var a=O.p;try{O.p=8,up(e,t,n,r)}finally{O.p=a,D.T=i}}function up(e,t,n,r){if(sp){var i=dp(r);if(i===null)wd(e,t,r,fp,n),Cp(e,r);else if(Tp(i,e,t,n,r))r.stopPropagation();else if(Cp(e,r),t&4&&-1<Sp.indexOf(e)){for(;i!==null;){var a=Tt(i);if(a!==null)switch(a.tag){case 3:if(a=a.stateNode,a.current.memoizedState.isDehydrated){var o=$e(a.pendingLanes);if(o!==0){var s=a;for(s.pendingLanes|=2,s.entangledLanes|=2;o;){var c=1<<31-Ke(o);s.entanglements[1]|=c,o&=~c}rd(a),!(G&6)&&(tu=Pe()+500,id(0,!1))}}break;case 31:case 13:s=li(a,2),s!==null&&hu(s,a,2),bu(),ip(a,2)}if(a=dp(r),a===null&&wd(e,t,r,fp,n),a===i)break;i=a}i!==null&&r.stopPropagation()}else wd(e,t,r,null,n)}}function dp(e){return e=un(e),pp(e)}var fp=null;function pp(e){if(fp=null,e=wt(e),e!==null){var t=o(e);if(t===null)e=null;else{var n=t.tag;if(n===13){if(e=s(t),e!==null)return e;e=null}else if(n===31){if(e=c(t),e!==null)return e;e=null}else if(n===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null)}}return fp=e,null}function mp(e){switch(e){case`beforetoggle`:case`cancel`:case`click`:case`close`:case`contextmenu`:case`copy`:case`cut`:case`auxclick`:case`dblclick`:case`dragend`:case`dragstart`:case`drop`:case`focusin`:case`focusout`:case`input`:case`invalid`:case`keydown`:case`keypress`:case`keyup`:case`mousedown`:case`mouseup`:case`paste`:case`pause`:case`play`:case`pointercancel`:case`pointerdown`:case`pointerup`:case`ratechange`:case`reset`:case`resize`:case`seeked`:case`submit`:case`toggle`:case`touchcancel`:case`touchend`:case`touchstart`:case`volumechange`:case`change`:case`selectionchange`:case`textInput`:case`compositionstart`:case`compositionend`:case`compositionupdate`:case`beforeblur`:case`afterblur`:case`beforeinput`:case`blur`:case`fullscreenchange`:case`focus`:case`hashchange`:case`popstate`:case`select`:case`selectstart`:return 2;case`drag`:case`dragenter`:case`dragexit`:case`dragleave`:case`dragover`:case`mousemove`:case`mouseout`:case`mouseover`:case`pointermove`:case`pointerout`:case`pointerover`:case`scroll`:case`touchmove`:case`wheel`:case`mouseenter`:case`mouseleave`:case`pointerenter`:case`pointerleave`:return 8;case`message`:switch(Fe()){case Ie:return 2;case Le:return 8;case Re:case ze:return 32;case Be:return 268435456;default:return 32}default:return 32}}var hp=!1,gp=null,_p=null,vp=null,yp=new Map,bp=new Map,xp=[],Sp=`mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset`.split(` `);function Cp(e,t){switch(e){case`focusin`:case`focusout`:gp=null;break;case`dragenter`:case`dragleave`:_p=null;break;case`mouseover`:case`mouseout`:vp=null;break;case`pointerover`:case`pointerout`:yp.delete(t.pointerId);break;case`gotpointercapture`:case`lostpointercapture`:bp.delete(t.pointerId)}}function wp(e,t,n,r,i,a){return e===null||e.nativeEvent!==a?(e={blockedOn:t,domEventName:n,eventSystemFlags:r,nativeEvent:a,targetContainers:[i]},t!==null&&(t=Tt(t),t!==null&&ap(t)),e):(e.eventSystemFlags|=r,t=e.targetContainers,i!==null&&t.indexOf(i)===-1&&t.push(i),e)}function Tp(e,t,n,r,i){switch(t){case`focusin`:return gp=wp(gp,e,t,n,r,i),!0;case`dragenter`:return _p=wp(_p,e,t,n,r,i),!0;case`mouseover`:return vp=wp(vp,e,t,n,r,i),!0;case`pointerover`:var a=i.pointerId;return yp.set(a,wp(yp.get(a)||null,e,t,n,r,i)),!0;case`gotpointercapture`:return a=i.pointerId,bp.set(a,wp(bp.get(a)||null,e,t,n,r,i)),!0}return!1}function Ep(e){var t=wt(e.target);if(t!==null){var n=o(t);if(n!==null){if(t=n.tag,t===13){if(t=s(n),t!==null){e.blockedOn=t,pt(e.priority,function(){op(n)});return}}else if(t===31){if(t=c(n),t!==null){e.blockedOn=t,pt(e.priority,function(){op(n)});return}}else if(t===3&&n.stateNode.current.memoizedState.isDehydrated){e.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}e.blockedOn=null}function Dp(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var n=dp(e.nativeEvent);if(n===null){n=e.nativeEvent;var r=new n.constructor(n.type,n);ln=r,n.target.dispatchEvent(r),ln=null}else return t=Tt(n),t!==null&&ap(t),e.blockedOn=n,!1;t.shift()}return!0}function Op(e,t,n){Dp(e)&&n.delete(t)}function kp(){hp=!1,gp!==null&&Dp(gp)&&(gp=null),_p!==null&&Dp(_p)&&(_p=null),vp!==null&&Dp(vp)&&(vp=null),yp.forEach(Op),bp.forEach(Op)}function Ap(e,n){e.blockedOn===n&&(e.blockedOn=null,hp||(hp=!0,t.unstable_scheduleCallback(t.unstable_NormalPriority,kp)))}var jp=null;function Mp(e){jp!==e&&(jp=e,t.unstable_scheduleCallback(t.unstable_NormalPriority,function(){jp===e&&(jp=null);for(var t=0;t<e.length;t+=3){var n=e[t],r=e[t+1],i=e[t+2];if(typeof r!=`function`){if(pp(r||n)===null)continue;break}var a=Tt(n);a!==null&&(e.splice(t,3),t-=3,Es(a,{pending:!0,data:i,method:n.method,action:r},r,i))}}))}function Np(e){function t(t){return Ap(t,e)}gp!==null&&Ap(gp,e),_p!==null&&Ap(_p,e),vp!==null&&Ap(vp,e),yp.forEach(t),bp.forEach(t);for(var n=0;n<xp.length;n++){var r=xp[n];r.blockedOn===e&&(r.blockedOn=null)}for(;0<xp.length&&(n=xp[0],n.blockedOn===null);)Ep(n),n.blockedOn===null&&xp.shift();if(n=(e.ownerDocument||e).$$reactFormReplay,n!=null)for(r=0;r<n.length;r+=3){var i=n[r],a=n[r+1],o=i[gt]||null;if(typeof a==`function`)o||Mp(n);else if(o){var s=null;if(a&&a.hasAttribute(`formAction`)){if(i=a,o=a[gt]||null)s=o.formAction;else if(pp(i)!==null)continue}else s=o.action;typeof s==`function`?n[r+1]=s:(n.splice(r,3),r-=3),Mp(n)}}}function Pp(){function e(e){e.canIntercept&&e.info===`react-transition`&&e.intercept({handler:function(){return new Promise(function(e){return i=e})},focusReset:`manual`,scroll:`manual`})}function t(){i!==null&&(i(),i=null),r||setTimeout(n,20)}function n(){if(!r&&!navigation.transition){var e=navigation.currentEntry;e&&e.url!=null&&navigation.navigate(e.url,{state:e.getState(),info:`react-transition`,history:`replace`})}}if(typeof navigation==`object`){var r=!1,i=null;return navigation.addEventListener(`navigate`,e),navigation.addEventListener(`navigatesuccess`,t),navigation.addEventListener(`navigateerror`,t),setTimeout(n,100),function(){r=!0,navigation.removeEventListener(`navigate`,e),navigation.removeEventListener(`navigatesuccess`,t),navigation.removeEventListener(`navigateerror`,t),i!==null&&(i(),i=null)}}}function Fp(e){this._internalRoot=e}Ip.prototype.render=Fp.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(i(409));var n=t.current;np(n,pu(),e,t,null,null)},Ip.prototype.unmount=Fp.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;np(e.current,2,null,e,null,null),bu(),t[_t]=null}};function Ip(e){this._internalRoot=e}Ip.prototype.unstable_scheduleHydration=function(e){if(e){var t=ft();e={blockedOn:null,target:e,priority:t};for(var n=0;n<xp.length&&t!==0&&t<xp[n].priority;n++);xp.splice(n,0,e),n===0&&Ep(e)}};var Lp=n.version;if(Lp!==`19.2.5`)throw Error(i(527,Lp,`19.2.5`));O.findDOMNode=function(e){var t=e._reactInternals;if(t===void 0)throw typeof e.render==`function`?Error(i(188)):(e=Object.keys(e).join(`,`),Error(i(268,e)));return e=d(t),e=e===null?null:p(e),e=e===null?null:e.stateNode,e};var Rp={bundleType:0,version:`19.2.5`,rendererPackageName:`react-dom`,currentDispatcherRef:D,reconcilerVersion:`19.2.5`};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<`u`){var zp=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!zp.isDisabled&&zp.supportsFiber)try{Ue=zp.inject(Rp),We=zp}catch{}}e.createRoot=function(e,t){if(!a(e))throw Error(i(299));var n=!1,r=``,o=Ys,s=Xs,c=Zs;return t!=null&&(!0===t.unstable_strictMode&&(n=!0),t.identifierPrefix!==void 0&&(r=t.identifierPrefix),t.onUncaughtError!==void 0&&(o=t.onUncaughtError),t.onCaughtError!==void 0&&(s=t.onCaughtError),t.onRecoverableError!==void 0&&(c=t.onRecoverableError)),t=ep(e,1,!1,null,null,n,r,null,o,s,c,Pp),e[_t]=t.current,Sd(e),new Fp(t)}})),g=o(((e,t)=>{function n(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>`u`||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!=`function`))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n)}catch(e){console.error(e)}}n(),t.exports=h()})),_=`modulepreload`,v=function(e){return`/`+e},y={},b=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e=document.getElementsByTagName(`link`),i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);function o(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}r=o(t.map(t=>{if(t=v(t,n),t in y)return;y[t]=!0;let r=t.endsWith(`.css`),i=r?`[rel="stylesheet"]`:``;if(n)for(let n=e.length-1;n>=0;n--){let i=e[n];if(i.href===t&&(!r||i.rel===`stylesheet`))return}else if(document.querySelector(`link[href="${t}"]${i}`))return;let o=document.createElement(`link`);if(o.rel=r?`stylesheet`:_,r||(o.as=`script`),o.crossOrigin=``,o.href=t,a&&o.setAttribute(`nonce`,a),document.head.appendChild(o),r)return new Promise((e,n)=>{o.addEventListener(`load`,e),o.addEventListener(`error`,()=>n(Error(`Unable to preload CSS for ${t}`)))})}))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},x=c(u(),1),ee=`popstate`;function S(e){return typeof e==`object`&&!!e&&`pathname`in e&&`search`in e&&`hash`in e&&`state`in e&&`key`in e}function C(e={}){function t(e,t){let n=t.state?.masked,{pathname:r,search:i,hash:a}=n||e.location;return ne(``,{pathname:r,search:i,hash:a},t.state&&t.state.usr||null,t.state&&t.state.key||`default`,n?{pathname:e.location.pathname,search:e.location.search,hash:e.location.hash}:void 0)}function n(e,t){return typeof t==`string`?t:re(t)}return ae(t,n,null,e)}function w(e,t){if(e===!1||e==null)throw Error(t)}function T(e,t){if(!e){typeof console<`u`&&console.warn(t);try{throw Error(t)}catch{}}}function te(){return Math.random().toString(36).substring(2,10)}function E(e,t){return{usr:e.state,key:e.key,idx:t,masked:e.unstable_mask?{pathname:e.pathname,search:e.search,hash:e.hash}:void 0}}function ne(e,t,n=null,r,i){return{pathname:typeof e==`string`?e:e.pathname,search:``,hash:``,...typeof t==`string`?ie(t):t,state:n,key:t&&t.key||r||te(),unstable_mask:i}}function re({pathname:e=`/`,search:t=``,hash:n=``}){return t&&t!==`?`&&(e+=t.charAt(0)===`?`?t:`?`+t),n&&n!==`#`&&(e+=n.charAt(0)===`#`?n:`#`+n),e}function ie(e){let t={};if(e){let n=e.indexOf(`#`);n>=0&&(t.hash=e.substring(n),e=e.substring(0,n));let r=e.indexOf(`?`);r>=0&&(t.search=e.substring(r),e=e.substring(0,r)),e&&(t.pathname=e)}return t}function ae(e,t,n,r={}){let{window:i=document.defaultView,v5Compat:a=!1}=r,o=i.history,s=`POP`,c=null,l=u();l??(l=0,o.replaceState({...o.state,idx:l},``));function u(){return(o.state||{idx:null}).idx}function d(){s=`POP`;let e=u(),t=e==null?null:e-l;l=e,c&&c({action:s,location:h.location,delta:t})}function f(e,t){s=`PUSH`;let r=S(e)?e:ne(h.location,e,t);n&&n(r,e),l=u()+1;let d=E(r,l),f=h.createHref(r.unstable_mask||r);try{o.pushState(d,``,f)}catch(e){if(e instanceof DOMException&&e.name===`DataCloneError`)throw e;i.location.assign(f)}a&&c&&c({action:s,location:h.location,delta:1})}function p(e,t){s=`REPLACE`;let r=S(e)?e:ne(h.location,e,t);n&&n(r,e),l=u();let i=E(r,l),d=h.createHref(r.unstable_mask||r);o.replaceState(i,``,d),a&&c&&c({action:s,location:h.location,delta:0})}function m(e){return oe(e)}let h={get action(){return s},get location(){return e(i,o)},listen(e){if(c)throw Error(`A history only accepts one active listener`);return i.addEventListener(ee,d),c=e,()=>{i.removeEventListener(ee,d),c=null}},createHref(e){return t(i,e)},createURL:m,encodeLocation(e){let t=m(e);return{pathname:t.pathname,search:t.search,hash:t.hash}},push:f,replace:p,go(e){return o.go(e)}};return h}function oe(e,t=!1){let n=`http://localhost`;typeof window<`u`&&(n=window.location.origin===`null`?window.location.href:window.location.origin),w(n,`No window.location.(origin|href) available to create URL`);let r=typeof e==`string`?e:re(e);return r=r.replace(/ $/,`%20`),!t&&r.startsWith(`//`)&&(r=n+r),new URL(r,n)}function se(e,t,n=`/`){return ce(e,t,n,!1)}function ce(e,t,n,r){let i=Ce((typeof t==`string`?ie(t):t).pathname||`/`,n);if(i==null)return null;let a=O(e);ue(a);let o=null;for(let e=0;o==null&&e<a.length;++e){let t=Se(i);o=ye(a[e],t,r)}return o}function D(e,t){let{route:n,pathname:r,params:i}=e;return{id:n.id,pathname:r,params:i,data:t[n.id],loaderData:t[n.id],handle:n.handle}}function O(e,t=[],n=[],r=``,i=!1){let a=(e,a,o=i,s)=>{let c={relativePath:s===void 0?e.path||``:s,caseSensitive:e.caseSensitive===!0,childrenIndex:a,route:e};if(c.relativePath.startsWith(`/`)){if(!c.relativePath.startsWith(r)&&o)return;w(c.relativePath.startsWith(r),`Absolute route path "${c.relativePath}" nested under path "${r}" is not valid. An absolute child route path must start with the combined path of all its parent routes.`),c.relativePath=c.relativePath.slice(r.length)}let l=Me([r,c.relativePath]),u=n.concat(c);e.children&&e.children.length>0&&(w(e.index!==!0,`Index routes must not have child routes. Please remove all child routes from route path "${l}".`),O(e.children,t,u,l,o)),!(e.path==null&&!e.index)&&t.push({path:l,score:_e(l,e.index),routesMeta:u})};return e.forEach((e,t)=>{if(e.path===``||!e.path?.includes(`?`))a(e,t);else for(let n of le(e.path))a(e,t,!0,n)}),t}function le(e){let t=e.split(`/`);if(t.length===0)return[];let[n,...r]=t,i=n.endsWith(`?`),a=n.replace(/\?$/,``);if(r.length===0)return i?[a,``]:[a];let o=le(r.join(`/`)),s=[];return s.push(...o.map(e=>e===``?a:[a,e].join(`/`))),i&&s.push(...o),s.map(t=>e.startsWith(`/`)&&t===``?`/`:t)}function ue(e){e.sort((e,t)=>e.score===t.score?ve(e.routesMeta.map(e=>e.childrenIndex),t.routesMeta.map(e=>e.childrenIndex)):t.score-e.score)}var de=/^:[\w-]+$/,fe=3,pe=2,k=1,me=10,he=-2,ge=e=>e===`*`;function _e(e,t){let n=e.split(`/`),r=n.length;return n.some(ge)&&(r+=he),t&&(r+=pe),n.filter(e=>!ge(e)).reduce((e,t)=>e+(de.test(t)?fe:t===``?k:me),r)}function ve(e,t){return e.length===t.length&&e.slice(0,-1).every((e,n)=>e===t[n])?e[e.length-1]-t[t.length-1]:0}function ye(e,t,n=!1){let{routesMeta:r}=e,i={},a=`/`,o=[];for(let e=0;e<r.length;++e){let s=r[e],c=e===r.length-1,l=a===`/`?t:t.slice(a.length)||`/`,u=be({path:s.relativePath,caseSensitive:s.caseSensitive,end:c},l),d=s.route;if(!u&&c&&n&&!r[r.length-1].route.index&&(u=be({path:s.relativePath,caseSensitive:s.caseSensitive,end:!1},l)),!u)return null;Object.assign(i,u.params),o.push({params:i,pathname:Me([a,u.pathname]),pathnameBase:Pe(Me([a,u.pathnameBase])),route:d}),u.pathnameBase!==`/`&&(a=Me([a,u.pathnameBase]))}return o}function be(e,t){typeof e==`string`&&(e={path:e,caseSensitive:!1,end:!0});let[n,r]=xe(e.path,e.caseSensitive,e.end),i=t.match(n);if(!i)return null;let a=i[0],o=a.replace(/(.)\/+$/,`$1`),s=i.slice(1);return{params:r.reduce((e,{paramName:t,isOptional:n},r)=>{if(t===`*`){let e=s[r]||``;o=a.slice(0,a.length-e.length).replace(/(.)\/+$/,`$1`)}let i=s[r];return n&&!i?e[t]=void 0:e[t]=(i||``).replace(/%2F/g,`/`),e},{}),pathname:a,pathnameBase:o,pattern:e}}function xe(e,t=!1,n=!0){T(e===`*`||!e.endsWith(`*`)||e.endsWith(`/*`),`Route path "${e}" will be treated as if it were "${e.replace(/\*$/,`/*`)}" because the \`*\` character must always follow a \`/\` in the pattern. To get rid of this warning, please change the route path to "${e.replace(/\*$/,`/*`)}".`);let r=[],i=`^`+e.replace(/\/*\*?$/,``).replace(/^\/*/,`/`).replace(/[\\.*+^${}|()[\]]/g,`\\$&`).replace(/\/:([\w-]+)(\?)?/g,(e,t,n,i,a)=>{if(r.push({paramName:t,isOptional:n!=null}),n){let t=a.charAt(i+e.length);return t&&t!==`/`?`/([^\\/]*)`:`(?:/([^\\/]*))?`}return`/([^\\/]+)`}).replace(/\/([\w-]+)\?(\/|$)/g,`(/$1)?$2`);return e.endsWith(`*`)?(r.push({paramName:`*`}),i+=e===`*`||e===`/*`?`(.*)$`:`(?:\\/(.+)|\\/*)$`):n?i+=`\\/*$`:e!==``&&e!==`/`&&(i+=`(?:(?=\\/|$))`),[new RegExp(i,t?void 0:`i`),r]}function Se(e){try{return e.split(`/`).map(e=>decodeURIComponent(e).replace(/\//g,`%2F`)).join(`/`)}catch(t){return T(!1,`The URL path "${e}" could not be decoded because it is a malformed URL segment. This is probably due to a bad percent encoding (${t}).`),e}}function Ce(e,t){if(t===`/`)return e;if(!e.toLowerCase().startsWith(t.toLowerCase()))return null;let n=t.endsWith(`/`)?t.length-1:t.length,r=e.charAt(n);return r&&r!==`/`?null:e.slice(n)||`/`}var we=/^(?:[a-z][a-z0-9+.-]*:|\/\/)/i;function Te(e,t=`/`){let{pathname:n,search:r=``,hash:i=``}=typeof e==`string`?ie(e):e,a;return n?(n=je(n),a=n.startsWith(`/`)?Ee(n.substring(1),`/`):Ee(n,t)):a=t,{pathname:a,search:Fe(r),hash:Ie(i)}}function Ee(e,t){let n=Ne(t).split(`/`);return e.split(`/`).forEach(e=>{e===`..`?n.length>1&&n.pop():e!==`.`&&n.push(e)}),n.length>1?n.join(`/`):`/`}function De(e,t,n,r){return`Cannot include a '${e}' character in a manually specified \`to.${t}\` field [${JSON.stringify(r)}].  Please separate it out to the \`to.${n}\` field. Alternatively you may provide the full path as a string in <Link to="..."> and the router will parse it for you.`}function Oe(e){return e.filter((e,t)=>t===0||e.route.path&&e.route.path.length>0)}function ke(e){let t=Oe(e);return t.map((e,n)=>n===t.length-1?e.pathname:e.pathnameBase)}function Ae(e,t,n,r=!1){let i;typeof e==`string`?i=ie(e):(i={...e},w(!i.pathname||!i.pathname.includes(`?`),De(`?`,`pathname`,`search`,i)),w(!i.pathname||!i.pathname.includes(`#`),De(`#`,`pathname`,`hash`,i)),w(!i.search||!i.search.includes(`#`),De(`#`,`search`,`hash`,i)));let a=e===``||i.pathname===``,o=a?`/`:i.pathname,s;if(o==null)s=n;else{let e=t.length-1;if(!r&&o.startsWith(`..`)){let t=o.split(`/`);for(;t[0]===`..`;)t.shift(),--e;i.pathname=t.join(`/`)}s=e>=0?t[e]:`/`}let c=Te(i,s),l=o&&o!==`/`&&o.endsWith(`/`),u=(a||o===`.`)&&n.endsWith(`/`);return!c.pathname.endsWith(`/`)&&(l||u)&&(c.pathname+=`/`),c}var je=e=>e.replace(/\/\/+/g,`/`),Me=e=>je(e.join(`/`)),Ne=e=>e.replace(/\/+$/,``),Pe=e=>Ne(e).replace(/^\/*/,`/`),Fe=e=>!e||e===`?`?``:e.startsWith(`?`)?e:`?`+e,Ie=e=>!e||e===`#`?``:e.startsWith(`#`)?e:`#`+e,Le=class{constructor(e,t,n,r=!1){this.status=e,this.statusText=t||``,this.internal=r,n instanceof Error?(this.data=n.toString(),this.error=n):this.data=n}};function Re(e){return e!=null&&typeof e.status==`number`&&typeof e.statusText==`string`&&typeof e.internal==`boolean`&&`data`in e}function ze(e){return Me(e.map(e=>e.route.path).filter(Boolean))||`/`}var Be=typeof window<`u`&&window.document!==void 0&&window.document.createElement!==void 0;function Ve(e,t){let n=e;if(typeof n!=`string`||!we.test(n))return{absoluteURL:void 0,isExternal:!1,to:n};let r=n,i=!1;if(Be)try{let e=new URL(window.location.href),r=n.startsWith(`//`)?new URL(e.protocol+n):new URL(n),a=Ce(r.pathname,t);r.origin===e.origin&&a!=null?n=a+r.search+r.hash:i=!0}catch{T(!1,`<Link to="${n}"> contains an invalid URL which will probably break when clicked - please update to a valid URL path.`)}return{absoluteURL:r,isExternal:i,to:n}}Object.getOwnPropertyNames(Object.prototype).sort().join(`\0`);var He=[`POST`,`PUT`,`PATCH`,`DELETE`];new Set(He);var Ue=[`GET`,...He];new Set(Ue);var We=x.createContext(null);We.displayName=`DataRouter`;var Ge=x.createContext(null);Ge.displayName=`DataRouterState`;var Ke=x.createContext(!1);function qe(){return x.useContext(Ke)}var Je=x.createContext({isTransitioning:!1});Je.displayName=`ViewTransition`;var Ye=x.createContext(new Map);Ye.displayName=`Fetchers`;var Xe=x.createContext(null);Xe.displayName=`Await`;var Ze=x.createContext(null);Ze.displayName=`Navigation`;var Qe=x.createContext(null);Qe.displayName=`Location`;var $e=x.createContext({outlet:null,matches:[],isDataRoute:!1});$e.displayName=`Route`;var et=x.createContext(null);et.displayName=`RouteError`;var tt=`REACT_ROUTER_ERROR`,nt=`REDIRECT`,rt=`ROUTE_ERROR_RESPONSE`;function it(e){if(e.startsWith(`${tt}:${nt}:{`))try{let t=JSON.parse(e.slice(28));if(typeof t==`object`&&t&&typeof t.status==`number`&&typeof t.statusText==`string`&&typeof t.location==`string`&&typeof t.reloadDocument==`boolean`&&typeof t.replace==`boolean`)return t}catch{}}function at(e){if(e.startsWith(`${tt}:${rt}:{`))try{let t=JSON.parse(e.slice(40));if(typeof t==`object`&&t&&typeof t.status==`number`&&typeof t.statusText==`string`)return new Le(t.status,t.statusText,t.data)}catch{}}function ot(e,{relative:t}={}){w(st(),`useHref() may be used only in the context of a <Router> component.`);let{basename:n,navigator:r}=x.useContext(Ze),{hash:i,pathname:a,search:o}=mt(e,{relative:t}),s=a;return n!==`/`&&(s=a===`/`?n:Me([n,a])),r.createHref({pathname:s,search:o,hash:i})}function st(){return x.useContext(Qe)!=null}function ct(){return w(st(),`useLocation() may be used only in the context of a <Router> component.`),x.useContext(Qe).location}var lt=`You should call navigate() in a React.useEffect(), not when your component is first rendered.`;function ut(e){x.useContext(Ze).static||x.useLayoutEffect(e)}function dt(){let{isDataRoute:e}=x.useContext($e);return e?Mt():ft()}function ft(){w(st(),`useNavigate() may be used only in the context of a <Router> component.`);let e=x.useContext(We),{basename:t,navigator:n}=x.useContext(Ze),{matches:r}=x.useContext($e),{pathname:i}=ct(),a=JSON.stringify(ke(r)),o=x.useRef(!1);return ut(()=>{o.current=!0}),x.useCallback((r,s={})=>{if(T(o.current,lt),!o.current)return;if(typeof r==`number`){n.go(r);return}let c=Ae(r,JSON.parse(a),i,s.relative===`path`);e==null&&t!==`/`&&(c.pathname=c.pathname===`/`?t:Me([t,c.pathname])),(s.replace?n.replace:n.push)(c,s.state,s)},[t,n,a,i,e])}x.createContext(null);function pt(){let{matches:e}=x.useContext($e);return e[e.length-1]?.params??{}}function mt(e,{relative:t}={}){let{matches:n}=x.useContext($e),{pathname:r}=ct(),i=JSON.stringify(ke(n));return x.useMemo(()=>Ae(e,JSON.parse(i),r,t===`path`),[e,i,r,t])}function ht(e,t){return gt(e,t)}function gt(e,t,n){w(st(),`useRoutes() may be used only in the context of a <Router> component.`);let{navigator:r}=x.useContext(Ze),{matches:i}=x.useContext($e),a=i[i.length-1],o=a?a.params:{},s=a?a.pathname:`/`,c=a?a.pathnameBase:`/`,l=a&&a.route;{let e=l&&l.path||``;Pt(s,!l||e.endsWith(`*`)||e.endsWith(`*?`),`You rendered descendant <Routes> (or called \`useRoutes()\`) at "${s}" (under <Route path="${e}">) but the parent route path has no trailing "*". This means if you navigate deeper, the parent won't match anymore and therefore the child routes will never render.

Please change the parent <Route path="${e}"> to <Route path="${e===`/`?`*`:`${e}/*`}">.`)}let u=ct(),d;if(t){let e=typeof t==`string`?ie(t):t;w(c===`/`||e.pathname?.startsWith(c),`When overriding the location using \`<Routes location>\` or \`useRoutes(routes, location)\`, the location pathname must begin with the portion of the URL pathname that was matched by all parent routes. The current pathname base is "${c}" but pathname "${e.pathname}" was given in the \`location\` prop.`),d=e}else d=u;let f=d.pathname||`/`,p=f;if(c!==`/`){let e=c.replace(/^\//,``).split(`/`);p=`/`+f.replace(/^\//,``).split(`/`).slice(e.length).join(`/`)}let m=se(e,{pathname:p});T(l||m!=null,`No routes matched location "${d.pathname}${d.search}${d.hash}" `),T(m==null||m[m.length-1].route.element!==void 0||m[m.length-1].route.Component!==void 0||m[m.length-1].route.lazy!==void 0,`Matched leaf route at location "${d.pathname}${d.search}${d.hash}" does not have an element or Component. This means it will render an <Outlet /> with a null value by default resulting in an "empty" page.`);let h=Ct(m&&m.map(e=>Object.assign({},e,{params:Object.assign({},o,e.params),pathname:Me([c,r.encodeLocation?r.encodeLocation(e.pathname.replace(/%/g,`%25`).replace(/\?/g,`%3F`).replace(/#/g,`%23`)).pathname:e.pathname]),pathnameBase:e.pathnameBase===`/`?c:Me([c,r.encodeLocation?r.encodeLocation(e.pathnameBase.replace(/%/g,`%25`).replace(/\?/g,`%3F`).replace(/#/g,`%23`)).pathname:e.pathnameBase])})),i,n);return t&&h?x.createElement(Qe.Provider,{value:{location:{pathname:`/`,search:``,hash:``,state:null,key:`default`,unstable_mask:void 0,...d},navigationType:`POP`}},h):h}function _t(){let e=jt(),t=Re(e)?`${e.status} ${e.statusText}`:e instanceof Error?e.message:JSON.stringify(e),n=e instanceof Error?e.stack:null,r=`rgba(200,200,200, 0.5)`,i={padding:`0.5rem`,backgroundColor:r},a={padding:`2px 4px`,backgroundColor:r},o=null;return console.error(`Error handled by React Router default ErrorBoundary:`,e),o=x.createElement(x.Fragment,null,x.createElement(`p`,null,`💿 Hey developer 👋`),x.createElement(`p`,null,`You can provide a way better UX than this when your app throws errors by providing your own `,x.createElement(`code`,{style:a},`ErrorBoundary`),` or`,` `,x.createElement(`code`,{style:a},`errorElement`),` prop on your route.`)),x.createElement(x.Fragment,null,x.createElement(`h2`,null,`Unexpected Application Error!`),x.createElement(`h3`,{style:{fontStyle:`italic`}},t),n?x.createElement(`pre`,{style:i},n):null,o)}var vt=x.createElement(_t,null),yt=class extends x.Component{constructor(e){super(e),this.state={location:e.location,revalidation:e.revalidation,error:e.error}}static getDerivedStateFromError(e){return{error:e}}static getDerivedStateFromProps(e,t){return t.location!==e.location||t.revalidation!==`idle`&&e.revalidation===`idle`?{error:e.error,location:e.location,revalidation:e.revalidation}:{error:e.error===void 0?t.error:e.error,location:t.location,revalidation:e.revalidation||t.revalidation}}componentDidCatch(e,t){this.props.onError?this.props.onError(e,t):console.error(`React Router caught the following error during render`,e)}render(){let e=this.state.error;if(this.context&&typeof e==`object`&&e&&`digest`in e&&typeof e.digest==`string`){let t=at(e.digest);t&&(e=t)}let t=e===void 0?this.props.children:x.createElement($e.Provider,{value:this.props.routeContext},x.createElement(et.Provider,{value:e,children:this.props.component}));return this.context?x.createElement(xt,{error:e},t):t}};yt.contextType=Ke;var bt=new WeakMap;function xt({children:e,error:t}){let{basename:n}=x.useContext(Ze);if(typeof t==`object`&&t&&`digest`in t&&typeof t.digest==`string`){let e=it(t.digest);if(e){let r=bt.get(t);if(r)throw r;let i=Ve(e.location,n);if(Be&&!bt.get(t))if(i.isExternal||e.reloadDocument)window.location.href=i.absoluteURL||i.to;else{let n=Promise.resolve().then(()=>window.__reactRouterDataRouter.navigate(i.to,{replace:e.replace}));throw bt.set(t,n),n}return x.createElement(`meta`,{httpEquiv:`refresh`,content:`0;url=${i.absoluteURL||i.to}`})}}return e}function St({routeContext:e,match:t,children:n}){let r=x.useContext(We);return r&&r.static&&r.staticContext&&(t.route.errorElement||t.route.ErrorBoundary)&&(r.staticContext._deepestRenderedBoundaryId=t.route.id),x.createElement($e.Provider,{value:e},n)}function Ct(e,t=[],n){let r=n?.state;if(e==null){if(!r)return null;if(r.errors)e=r.matches;else if(t.length===0&&!r.initialized&&r.matches.length>0)e=r.matches;else return null}let i=e,a=r?.errors;if(a!=null){let e=i.findIndex(e=>e.route.id&&a?.[e.route.id]!==void 0);w(e>=0,`Could not find a matching route for errors on route IDs: ${Object.keys(a).join(`,`)}`),i=i.slice(0,Math.min(i.length,e+1))}let o=!1,s=-1;if(n&&r){o=r.renderFallback;for(let e=0;e<i.length;e++){let t=i[e];if((t.route.HydrateFallback||t.route.hydrateFallbackElement)&&(s=e),t.route.id){let{loaderData:e,errors:a}=r,c=t.route.loader&&!e.hasOwnProperty(t.route.id)&&(!a||a[t.route.id]===void 0);if(t.route.lazy||c){n.isStatic&&(o=!0),i=s>=0?i.slice(0,s+1):[i[0]];break}}}}let c=n?.onError,l=r&&c?(e,t)=>{c(e,{location:r.location,params:r.matches?.[0]?.params??{},unstable_pattern:ze(r.matches),errorInfo:t})}:void 0;return i.reduceRight((e,n,c)=>{let u,d=!1,f=null,p=null;r&&(u=a&&n.route.id?a[n.route.id]:void 0,f=n.route.errorElement||vt,o&&(s<0&&c===0?(Pt(`route-fallback`,!1,"No `HydrateFallback` element provided to render during initial hydration"),d=!0,p=null):s===c&&(d=!0,p=n.route.hydrateFallbackElement||null)));let m=t.concat(i.slice(0,c+1)),h=()=>{let t;return t=u?f:d?p:n.route.Component?x.createElement(n.route.Component,null):n.route.element?n.route.element:e,x.createElement(St,{match:n,routeContext:{outlet:e,matches:m,isDataRoute:r!=null},children:t})};return r&&(n.route.ErrorBoundary||n.route.errorElement||c===0)?x.createElement(yt,{location:r.location,revalidation:r.revalidation,component:f,error:u,children:h(),routeContext:{outlet:null,matches:m,isDataRoute:!0},onError:l}):h()},null)}function wt(e){return`${e} must be used within a data router.  See https://reactrouter.com/en/main/routers/picking-a-router.`}function Tt(e){let t=x.useContext(We);return w(t,wt(e)),t}function Et(e){let t=x.useContext(Ge);return w(t,wt(e)),t}function Dt(e){let t=x.useContext($e);return w(t,wt(e)),t}function A(e){let t=Dt(e),n=t.matches[t.matches.length-1];return w(n.route.id,`${e} can only be used on routes that contain a unique "id"`),n.route.id}function Ot(){return A(`useRouteId`)}function kt(){return Et(`useNavigation`).navigation}function At(){let{matches:e,loaderData:t}=Et(`useMatches`);return x.useMemo(()=>e.map(e=>D(e,t)),[e,t])}function jt(){let e=x.useContext(et),t=Et(`useRouteError`),n=A(`useRouteError`);return e===void 0?t.errors?.[n]:e}function Mt(){let{router:e}=Tt(`useNavigate`),t=A(`useNavigate`),n=x.useRef(!1);return ut(()=>{n.current=!0}),x.useCallback(async(r,i={})=>{T(n.current,lt),n.current&&(typeof r==`number`?await e.navigate(r):await e.navigate(r,{fromRouteId:t,...i}))},[e,t])}var Nt={};function Pt(e,t,n){!t&&!Nt[e]&&(Nt[e]=!0,T(!1,n))}x.memo(Ft);function Ft({routes:e,future:t,state:n,isStatic:r,onError:i}){return gt(e,void 0,{state:n,isStatic:r,onError:i,future:t})}function It({to:e,replace:t,state:n,relative:r}){w(st(),`<Navigate> may be used only in the context of a <Router> component.`);let{static:i}=x.useContext(Ze);T(!i,`<Navigate> must not be used on the initial render in a <StaticRouter>. This is a no-op, but you should modify your code so the <Navigate> is only ever rendered in response to some user interaction or state change.`);let{matches:a}=x.useContext($e),{pathname:o}=ct(),s=dt(),c=Ae(e,ke(a),o,r===`path`),l=JSON.stringify(c);return x.useEffect(()=>{s(JSON.parse(l),{replace:t,state:n,relative:r})},[s,l,r,t,n]),null}function Lt(e){w(!1,`A <Route> is only ever to be used as the child of <Routes> element, never rendered directly. Please wrap your <Route> in a <Routes>.`)}function Rt({basename:e=`/`,children:t=null,location:n,navigationType:r=`POP`,navigator:i,static:a=!1,unstable_useTransitions:o}){w(!st(),`You cannot render a <Router> inside another <Router>. You should never have more than one in your app.`);let s=e.replace(/^\/*/,`/`),c=x.useMemo(()=>({basename:s,navigator:i,static:a,unstable_useTransitions:o,future:{}}),[s,i,a,o]);typeof n==`string`&&(n=ie(n));let{pathname:l=`/`,search:u=``,hash:d=``,state:f=null,key:p=`default`,unstable_mask:m}=n,h=x.useMemo(()=>{let e=Ce(l,s);return e==null?null:{location:{pathname:e,search:u,hash:d,state:f,key:p,unstable_mask:m},navigationType:r}},[s,l,u,d,f,p,r,m]);return T(h!=null,`<Router basename="${s}"> is not able to match the URL "${l}${u}${d}" because it does not start with the basename, so the <Router> won't render anything.`),h==null?null:x.createElement(Ze.Provider,{value:c},x.createElement(Qe.Provider,{children:t,value:h}))}function zt({children:e,location:t}){return ht(Bt(e),t)}x.Component;function Bt(e,t=[]){let n=[];return x.Children.forEach(e,(e,r)=>{if(!x.isValidElement(e))return;let i=[...t,r];if(e.type===x.Fragment){n.push.apply(n,Bt(e.props.children,i));return}w(e.type===Lt,`[${typeof e.type==`string`?e.type:e.type.name}] is not a <Route> component. All component children of <Routes> must be a <Route> or <React.Fragment>`),w(!e.props.index||!e.props.children,`An index route cannot have child routes.`);let a={id:e.props.id||i.join(`-`),caseSensitive:e.props.caseSensitive,element:e.props.element,Component:e.props.Component,index:e.props.index,path:e.props.path,middleware:e.props.middleware,loader:e.props.loader,action:e.props.action,hydrateFallbackElement:e.props.hydrateFallbackElement,HydrateFallback:e.props.HydrateFallback,errorElement:e.props.errorElement,ErrorBoundary:e.props.ErrorBoundary,hasErrorBoundary:e.props.hasErrorBoundary===!0||e.props.ErrorBoundary!=null||e.props.errorElement!=null,shouldRevalidate:e.props.shouldRevalidate,handle:e.props.handle,lazy:e.props.lazy};e.props.children&&(a.children=Bt(e.props.children,i)),n.push(a)}),n}var Vt=`get`,Ht=`application/x-www-form-urlencoded`;function Ut(e){return typeof HTMLElement<`u`&&e instanceof HTMLElement}function Wt(e){return Ut(e)&&e.tagName.toLowerCase()===`button`}function Gt(e){return Ut(e)&&e.tagName.toLowerCase()===`form`}function Kt(e){return Ut(e)&&e.tagName.toLowerCase()===`input`}function qt(e){return!!(e.metaKey||e.altKey||e.ctrlKey||e.shiftKey)}function Jt(e,t){return e.button===0&&(!t||t===`_self`)&&!qt(e)}var Yt=null;function Xt(){if(Yt===null)try{new FormData(document.createElement(`form`),0),Yt=!1}catch{Yt=!0}return Yt}var Zt=new Set([`application/x-www-form-urlencoded`,`multipart/form-data`,`text/plain`]);function Qt(e){return e!=null&&!Zt.has(e)?(T(!1,`"${e}" is not a valid \`encType\` for \`<Form>\`/\`<fetcher.Form>\` and will default to "${Ht}"`),null):e}function $t(e,t){let n,r,i,a,o;if(Gt(e)){let o=e.getAttribute(`action`);r=o?Ce(o,t):null,n=e.getAttribute(`method`)||Vt,i=Qt(e.getAttribute(`enctype`))||Ht,a=new FormData(e)}else if(Wt(e)||Kt(e)&&(e.type===`submit`||e.type===`image`)){let o=e.form;if(o==null)throw Error(`Cannot submit a <button> or <input type="submit"> without a <form>`);let s=e.getAttribute(`formaction`)||o.getAttribute(`action`);if(r=s?Ce(s,t):null,n=e.getAttribute(`formmethod`)||o.getAttribute(`method`)||Vt,i=Qt(e.getAttribute(`formenctype`))||Qt(o.getAttribute(`enctype`))||Ht,a=new FormData(o,e),!Xt()){let{name:t,type:n,value:r}=e;if(n===`image`){let e=t?`${t}.`:``;a.append(`${e}x`,`0`),a.append(`${e}y`,`0`)}else t&&a.append(t,r)}}else if(Ut(e))throw Error(`Cannot submit element that is not <form>, <button>, or <input type="submit|image">`);else n=Vt,r=null,i=Ht,o=e;return a&&i===`text/plain`&&(o=a,a=void 0),{action:r,method:n.toLowerCase(),encType:i,formData:a,body:o}}Object.getOwnPropertyNames(Object.prototype).sort().join(`\0`);var en={"&":`\\u0026`,">":`\\u003e`,"<":`\\u003c`,"\u2028":`\\u2028`,"\u2029":`\\u2029`},tn=/[&><\u2028\u2029]/g;function nn(e){return e.replace(tn,e=>en[e])}function rn(e,t){if(e===!1||e==null)throw Error(t)}function an(e,t,n,r){let i=typeof e==`string`?new URL(e,typeof window>`u`?`server://singlefetch/`:window.location.origin):e;return n?i.pathname.endsWith(`/`)?i.pathname=`${i.pathname}_.${r}`:i.pathname=`${i.pathname}.${r}`:i.pathname===`/`?i.pathname=`_root.${r}`:t&&Ce(i.pathname,t)===`/`?i.pathname=`${Ne(t)}/_root.${r}`:i.pathname=`${Ne(i.pathname)}.${r}`,i}async function on(e,t){if(e.id in t)return t[e.id];try{let n=await b(()=>import(e.module),[]);return t[e.id]=n,n}catch(t){return console.error(`Error loading route module \`${e.module}\`, reloading page...`),console.error(t),window.__reactRouterContext&&window.__reactRouterContext.isSpaMode,window.location.reload(),new Promise(()=>{})}}function sn(e){return e!=null&&typeof e.page==`string`}function cn(e){return e==null?!1:e.href==null?e.rel===`preload`&&typeof e.imageSrcSet==`string`&&typeof e.imageSizes==`string`:typeof e.rel==`string`&&typeof e.href==`string`}async function ln(e,t,n){return mn((await Promise.all(e.map(async e=>{let r=t.routes[e.route.id];if(r){let e=await on(r,n);return e.links?e.links():[]}return[]}))).flat(1).filter(cn).filter(e=>e.rel===`stylesheet`||e.rel===`preload`).map(e=>e.rel===`stylesheet`?{...e,rel:`prefetch`,as:`style`}:{...e,rel:`prefetch`}))}function un(e,t,n,r,i,a){let o=(e,t)=>n[t]?e.route.id!==n[t].route.id:!0,s=(e,t)=>n[t].pathname!==e.pathname||n[t].route.path?.endsWith(`*`)&&n[t].params[`*`]!==e.params[`*`];return a===`assets`?t.filter((e,t)=>o(e,t)||s(e,t)):a===`data`?t.filter((t,a)=>{let c=r.routes[t.route.id];if(!c||!c.hasLoader)return!1;if(o(t,a)||s(t,a))return!0;if(t.route.shouldRevalidate){let r=t.route.shouldRevalidate({currentUrl:new URL(i.pathname+i.search+i.hash,window.origin),currentParams:n[0]?.params||{},nextUrl:new URL(e,window.origin),nextParams:t.params,defaultShouldRevalidate:!0});if(typeof r==`boolean`)return r}return!0}):[]}function dn(e,t,{includeHydrateFallback:n}={}){return fn(e.map(e=>{let r=t.routes[e.route.id];if(!r)return[];let i=[r.module];return r.clientActionModule&&(i=i.concat(r.clientActionModule)),r.clientLoaderModule&&(i=i.concat(r.clientLoaderModule)),n&&r.hydrateFallbackModule&&(i=i.concat(r.hydrateFallbackModule)),r.imports&&(i=i.concat(r.imports)),i}).flat(1))}function fn(e){return[...new Set(e)]}function pn(e){let t={},n=Object.keys(e).sort();for(let r of n)t[r]=e[r];return t}function mn(e,t){let n=new Set,r=new Set(t);return e.reduce((e,i)=>{if(t&&!sn(i)&&i.as===`script`&&i.href&&r.has(i.href))return e;let a=JSON.stringify(pn(i));return n.has(a)||(n.add(a),e.push({key:a,link:i})),e},[])}function hn(){let e=x.useContext(We);return rn(e,`You must render this element inside a <DataRouterContext.Provider> element`),e}function gn(){let e=x.useContext(Ge);return rn(e,`You must render this element inside a <DataRouterStateContext.Provider> element`),e}var _n=x.createContext(void 0);_n.displayName=`FrameworkContext`;function vn(){let e=x.useContext(_n);return rn(e,`You must render this element inside a <HydratedRouter> element`),e}function yn(e,t){let n=x.useContext(_n),[r,i]=x.useState(!1),[a,o]=x.useState(!1),{onFocus:s,onBlur:c,onMouseEnter:l,onMouseLeave:u,onTouchStart:d}=t,f=x.useRef(null);x.useEffect(()=>{if(e===`render`&&o(!0),e===`viewport`){let e=new IntersectionObserver(e=>{e.forEach(e=>{o(e.isIntersecting)})},{threshold:.5});return f.current&&e.observe(f.current),()=>{e.disconnect()}}},[e]),x.useEffect(()=>{if(r){let e=setTimeout(()=>{o(!0)},100);return()=>{clearTimeout(e)}}},[r]);let p=()=>{i(!0)},m=()=>{i(!1),o(!1)};return n?e===`intent`?[a,f,{onFocus:bn(s,p),onBlur:bn(c,m),onMouseEnter:bn(l,p),onMouseLeave:bn(u,m),onTouchStart:bn(d,p)}]:[a,f,{}]:[!1,f,{}]}function bn(e,t){return n=>{e&&e(n),n.defaultPrevented||t(n)}}function xn({page:e,...t}){let n=qe(),{router:r}=hn(),i=x.useMemo(()=>se(r.routes,e,r.basename),[r.routes,e,r.basename]);return i?n?x.createElement(Cn,{page:e,matches:i,...t}):x.createElement(wn,{page:e,matches:i,...t}):null}function Sn(e){let{manifest:t,routeModules:n}=vn(),[r,i]=x.useState([]);return x.useEffect(()=>{let r=!1;return ln(e,t,n).then(e=>{r||i(e)}),()=>{r=!0}},[e,t,n]),r}function Cn({page:e,matches:t,...n}){let r=ct(),{future:i}=vn(),{basename:a}=hn(),o=x.useMemo(()=>{if(e===r.pathname+r.search+r.hash)return[];let n=an(e,a,i.unstable_trailingSlashAwareDataRequests,`rsc`),o=!1,s=[];for(let e of t)typeof e.route.shouldRevalidate==`function`?o=!0:s.push(e.route.id);return o&&s.length>0&&n.searchParams.set(`_routes`,s.join(`,`)),[n.pathname+n.search]},[a,i.unstable_trailingSlashAwareDataRequests,e,r,t]);return x.createElement(x.Fragment,null,o.map(e=>x.createElement(`link`,{key:e,rel:`prefetch`,as:`fetch`,href:e,...n})))}function wn({page:e,matches:t,...n}){let r=ct(),{future:i,manifest:a,routeModules:o}=vn(),{basename:s}=hn(),{loaderData:c,matches:l}=gn(),u=x.useMemo(()=>un(e,t,l,a,r,`data`),[e,t,l,a,r]),d=x.useMemo(()=>un(e,t,l,a,r,`assets`),[e,t,l,a,r]),f=x.useMemo(()=>{if(e===r.pathname+r.search+r.hash)return[];let n=new Set,l=!1;if(t.forEach(e=>{let t=a.routes[e.route.id];!t||!t.hasLoader||(!u.some(t=>t.route.id===e.route.id)&&e.route.id in c&&o[e.route.id]?.shouldRevalidate||t.hasClientLoader?l=!0:n.add(e.route.id))}),n.size===0)return[];let d=an(e,s,i.unstable_trailingSlashAwareDataRequests,`data`);return l&&n.size>0&&d.searchParams.set(`_routes`,t.filter(e=>n.has(e.route.id)).map(e=>e.route.id).join(`,`)),[d.pathname+d.search]},[s,i.unstable_trailingSlashAwareDataRequests,c,r,a,u,t,e,o]),p=x.useMemo(()=>dn(d,a),[d,a]),m=Sn(d);return x.createElement(x.Fragment,null,f.map(e=>x.createElement(`link`,{key:e,rel:`prefetch`,as:`fetch`,href:e,...n})),p.map(e=>x.createElement(`link`,{key:e,rel:`modulepreload`,href:e,...n})),m.map(({key:e,link:t})=>x.createElement(`link`,{key:e,nonce:n.nonce,...t,crossOrigin:t.crossOrigin??n.crossOrigin})))}function Tn(...e){return t=>{e.forEach(e=>{typeof e==`function`?e(t):e!=null&&(e.current=t)})}}x.Component;var En=typeof window<`u`&&window.document!==void 0&&window.document.createElement!==void 0;try{En&&(window.__reactRouterVersion=`7.14.2`)}catch{}function Dn({basename:e,children:t,unstable_useTransitions:n,window:r}){let i=x.useRef();i.current??=C({window:r,v5Compat:!0});let a=i.current,[o,s]=x.useState({action:a.action,location:a.location}),c=x.useCallback(e=>{n===!1?s(e):x.startTransition(()=>s(e))},[n]);return x.useLayoutEffect(()=>a.listen(c),[a,c]),x.createElement(Rt,{basename:e,children:t,location:o.location,navigationType:o.action,navigator:a,unstable_useTransitions:n})}function On({basename:e,children:t,history:n,unstable_useTransitions:r}){let[i,a]=x.useState({action:n.action,location:n.location}),o=x.useCallback(e=>{r===!1?a(e):x.startTransition(()=>a(e))},[r]);return x.useLayoutEffect(()=>n.listen(o),[n,o]),x.createElement(Rt,{basename:e,children:t,location:i.location,navigationType:i.action,navigator:n,unstable_useTransitions:r})}On.displayName=`unstable_HistoryRouter`;var kn=/^(?:[a-z][a-z0-9+.-]*:|\/\/)/i,j=x.forwardRef(function({onClick:e,discover:t=`render`,prefetch:n=`none`,relative:r,reloadDocument:i,replace:a,unstable_mask:o,state:s,target:c,to:l,preventScrollReset:u,viewTransition:d,unstable_defaultShouldRevalidate:f,...p},m){let{basename:h,navigator:g,unstable_useTransitions:_}=x.useContext(Ze),v=typeof l==`string`&&kn.test(l),y=Ve(l,h);l=y.to;let b=ot(l,{relative:r}),ee=ct(),S=null;if(o){let e=Ae(o,[],ee.unstable_mask?ee.unstable_mask.pathname:`/`,!0);h!==`/`&&(e.pathname=e.pathname===`/`?h:Me([h,e.pathname])),S=g.createHref(e)}let[C,w,T]=yn(n,p),te=In(l,{replace:a,unstable_mask:o,state:s,target:c,preventScrollReset:u,relative:r,viewTransition:d,unstable_defaultShouldRevalidate:f,unstable_useTransitions:_});function E(t){e&&e(t),t.defaultPrevented||te(t)}let ne=!(y.isExternal||i),re=x.createElement(`a`,{...p,...T,href:(ne?S:void 0)||y.absoluteURL||b,onClick:ne?E:e,ref:Tn(m,w),target:c,"data-discover":!v&&t===`render`?`true`:void 0});return C&&!v?x.createElement(x.Fragment,null,re,x.createElement(xn,{page:b})):re});j.displayName=`Link`;var An=x.forwardRef(function({"aria-current":e=`page`,caseSensitive:t=!1,className:n=``,end:r=!1,style:i,to:a,viewTransition:o,children:s,...c},l){let u=mt(a,{relative:c.relative}),d=ct(),f=x.useContext(Ge),{navigator:p,basename:m}=x.useContext(Ze),h=f!=null&&Kn(u)&&o===!0,g=p.encodeLocation?p.encodeLocation(u).pathname:u.pathname,_=d.pathname,v=f&&f.navigation&&f.navigation.location?f.navigation.location.pathname:null;t||(_=_.toLowerCase(),v=v?v.toLowerCase():null,g=g.toLowerCase()),v&&m&&(v=Ce(v,m)||v);let y=g!==`/`&&g.endsWith(`/`)?g.length-1:g.length,b=_===g||!r&&_.startsWith(g)&&_.charAt(y)===`/`,ee=v!=null&&(v===g||!r&&v.startsWith(g)&&v.charAt(g.length)===`/`),S={isActive:b,isPending:ee,isTransitioning:h},C=b?e:void 0,w;w=typeof n==`function`?n(S):[n,b?`active`:null,ee?`pending`:null,h?`transitioning`:null].filter(Boolean).join(` `);let T=typeof i==`function`?i(S):i;return x.createElement(j,{...c,"aria-current":C,className:w,ref:l,style:T,to:a,viewTransition:o},typeof s==`function`?s(S):s)});An.displayName=`NavLink`;var jn=x.forwardRef(({discover:e=`render`,fetcherKey:t,navigate:n,reloadDocument:r,replace:i,state:a,method:o=Vt,action:s,onSubmit:c,relative:l,preventScrollReset:u,viewTransition:d,unstable_defaultShouldRevalidate:f,...p},m)=>{let{unstable_useTransitions:h}=x.useContext(Ze),g=zn(),_=Bn(s,{relative:l}),v=o.toLowerCase()===`get`?`get`:`post`,y=typeof s==`string`&&kn.test(s);return x.createElement(`form`,{ref:m,method:v,action:_,onSubmit:r?c:e=>{if(c&&c(e),e.defaultPrevented)return;e.preventDefault();let r=e.nativeEvent.submitter,s=r?.getAttribute(`formmethod`)||o,p=()=>g(r||e.currentTarget,{fetcherKey:t,method:s,navigate:n,replace:i,state:a,relative:l,preventScrollReset:u,viewTransition:d,unstable_defaultShouldRevalidate:f});h&&n!==!1?x.startTransition(()=>p()):p()},...p,"data-discover":!y&&e===`render`?`true`:void 0})});jn.displayName=`Form`;function Mn({getKey:e,storageKey:t,...n}){let r=x.useContext(_n),{basename:i}=x.useContext(Ze),a=ct(),o=At();Wn({getKey:e,storageKey:t});let s=x.useMemo(()=>{if(!r||!e)return null;let t=Un(a,o,i,e);return t===a.key?null:t},[]);if(!r||r.isSpaMode)return null;let c=((e,t)=>{if(!window.history.state||!window.history.state.key){let e=Math.random().toString(32).slice(2);window.history.replaceState({key:e},``)}try{let n=JSON.parse(sessionStorage.getItem(e)||`{}`)[t||window.history.state.key];typeof n==`number`&&window.scrollTo(0,n)}catch(t){console.error(t),sessionStorage.removeItem(e)}}).toString();return x.createElement(`script`,{...n,suppressHydrationWarning:!0,dangerouslySetInnerHTML:{__html:`(${c})(${nn(JSON.stringify(t||Vn))}, ${nn(JSON.stringify(s))})`}})}Mn.displayName=`ScrollRestoration`;function Nn(e){return`${e} must be used within a data router.  See https://reactrouter.com/en/main/routers/picking-a-router.`}function Pn(e){let t=x.useContext(We);return w(t,Nn(e)),t}function Fn(e){let t=x.useContext(Ge);return w(t,Nn(e)),t}function In(e,{target:t,replace:n,unstable_mask:r,state:i,preventScrollReset:a,relative:o,viewTransition:s,unstable_defaultShouldRevalidate:c,unstable_useTransitions:l}={}){let u=dt(),d=ct(),f=mt(e,{relative:o});return x.useCallback(p=>{if(Jt(p,t)){p.preventDefault();let t=n===void 0?re(d)===re(f):n,m=()=>u(e,{replace:t,unstable_mask:r,state:i,preventScrollReset:a,relative:o,viewTransition:s,unstable_defaultShouldRevalidate:c});l?x.startTransition(()=>m()):m()}},[d,u,f,n,r,i,t,e,a,o,s,c,l])}var Ln=0,Rn=()=>`__${String(++Ln)}__`;function zn(){let{router:e}=Pn(`useSubmit`),{basename:t}=x.useContext(Ze),n=Ot(),r=e.fetch,i=e.navigate;return x.useCallback(async(e,a={})=>{let{action:o,method:s,encType:c,formData:l,body:u}=$t(e,t);a.navigate===!1?await r(a.fetcherKey||Rn(),n,a.action||o,{unstable_defaultShouldRevalidate:a.unstable_defaultShouldRevalidate,preventScrollReset:a.preventScrollReset,formData:l,body:u,formMethod:a.method||s,formEncType:a.encType||c,flushSync:a.flushSync}):await i(a.action||o,{unstable_defaultShouldRevalidate:a.unstable_defaultShouldRevalidate,preventScrollReset:a.preventScrollReset,formData:l,body:u,formMethod:a.method||s,formEncType:a.encType||c,replace:a.replace,state:a.state,fromRouteId:n,flushSync:a.flushSync,viewTransition:a.viewTransition})},[r,i,t,n])}function Bn(e,{relative:t}={}){let{basename:n}=x.useContext(Ze),r=x.useContext($e);w(r,`useFormAction must be used inside a RouteContext`);let[i]=r.matches.slice(-1),a={...mt(e||`.`,{relative:t})},o=ct();if(e==null){a.search=o.search;let e=new URLSearchParams(a.search),t=e.getAll(`index`);if(t.some(e=>e===``)){e.delete(`index`),t.filter(e=>e).forEach(t=>e.append(`index`,t));let n=e.toString();a.search=n?`?${n}`:``}}return(!e||e===`.`)&&i.route.index&&(a.search=a.search?a.search.replace(/^\?/,`?index&`):`?index`),n!==`/`&&(a.pathname=a.pathname===`/`?n:Me([n,a.pathname])),re(a)}var Vn=`react-router-scroll-positions`,Hn={};function Un(e,t,n,r){let i=null;return r&&(i=r(n===`/`?e:{...e,pathname:Ce(e.pathname,n)||e.pathname},t)),i??=e.key,i}function Wn({getKey:e,storageKey:t}={}){let{router:n}=Pn(`useScrollRestoration`),{restoreScrollPosition:r,preventScrollReset:i}=Fn(`useScrollRestoration`),{basename:a}=x.useContext(Ze),o=ct(),s=At(),c=kt();x.useEffect(()=>(window.history.scrollRestoration=`manual`,()=>{window.history.scrollRestoration=`auto`}),[]),Gn(x.useCallback(()=>{if(c.state===`idle`){let t=Un(o,s,a,e);Hn[t]=window.scrollY}try{sessionStorage.setItem(t||Vn,JSON.stringify(Hn))}catch(e){T(!1,`Failed to save scroll positions in sessionStorage, <ScrollRestoration /> will not work properly (${e}).`)}window.history.scrollRestoration=`auto`},[c.state,e,a,o,s,t])),typeof document<`u`&&(x.useLayoutEffect(()=>{try{let e=sessionStorage.getItem(t||Vn);e&&(Hn=JSON.parse(e))}catch{}},[t]),x.useLayoutEffect(()=>{let t=n?.enableScrollRestoration(Hn,()=>window.scrollY,e?(t,n)=>Un(t,n,a,e):void 0);return()=>t&&t()},[n,a,e]),x.useLayoutEffect(()=>{if(r!==!1){if(typeof r==`number`){window.scrollTo(0,r);return}try{if(o.hash){let e=document.getElementById(decodeURIComponent(o.hash.slice(1)));if(e){e.scrollIntoView();return}}}catch{T(!1,`"${o.hash.slice(1)}" is not a decodable element ID. The view will not scroll to it.`)}i!==!0&&window.scrollTo(0,0)}},[o,r,i]))}function Gn(e,t){let{capture:n}=t||{};x.useEffect(()=>{let t=n==null?void 0:{capture:n};return window.addEventListener(`pagehide`,e,t),()=>{window.removeEventListener(`pagehide`,e,t)}},[e,n])}function Kn(e,{relative:t}={}){let n=x.useContext(Je);w(n!=null,"`useViewTransitionState` must be used within `react-router-dom`'s `RouterProvider`.  Did you accidentally import `RouterProvider` from `react-router`?");let{basename:r}=Pn(`useViewTransitionState`),i=mt(e,{relative:t});if(!n.isTransitioning)return!1;let a=Ce(n.currentLocation.pathname,r)||n.currentLocation.pathname,o=Ce(n.nextLocation.pathname,r)||n.nextLocation.pathname;return be(i.pathname,o)!=null||be(i.pathname,a)!=null}var qn=g();function Jn(e){if(!e){window.scrollTo(0,0);return}let t=document.querySelector(e);t&&t.scrollIntoView()}function Yn({title:e,children:t}){return(0,x.useEffect)(()=>{document.title=e;let t=window.requestAnimationFrame(()=>{Jn(window.location.hash),window.detectorInit?.(),window.swiperInit?.(),window.glightboxInit?.(),window.isotopeInit?.()});return()=>{window.cancelAnimationFrame(t)}},[e]),t}var Xn=o((e=>{var t=Symbol.for(`react.transitional.element`),n=Symbol.for(`react.fragment`);function r(e,n,r){var i=null;if(r!==void 0&&(i=``+r),n.key!==void 0&&(i=``+n.key),`key`in n)for(var a in r={},n)a!==`key`&&(r[a]=n[a]);else r=n;return n=r.ref,{$$typeof:t,type:e,key:i,ref:n===void 0?null:n,props:r}}e.Fragment=n,e.jsx=r,e.jsxs=r})),M=o(((e,t)=>{t.exports=Xn()}))(),Zn=[{label:`Home`,to:`/`},{label:`About Us`,to:`/about`},{label:`Portfolio`,to:`/portfolio`},{label:`Quotation`,to:`/quotation`},{label:`Contact Us`,to:`/contact`}];function Qn({id:e=`footer`}){return(0,M.jsxs)(M.Fragment,{children:[(0,M.jsx)(`style`,{children:`
        .site-footer-quick-links {
          margin: 0;
          padding: 0;
          list-style: none;
          display: flex;
          flex-direction: column;
          gap: 0.7rem;
        }
        .site-footer-quick-links a {
          color: #d6d3ce;
          text-decoration: none;
          transition: color 0.2s ease, transform 0.2s ease;
        }
        .site-footer-quick-links a:hover,
        .site-footer-quick-links a:focus-visible {
          color: #ffffff;
          transform: translateX(3px);
        }
        .site-footer-brand {
          display: inline-block;
          width: clamp(4.5rem, 8vw, 6rem);
        }
        .site-footer-brand-logo {
          width: 100%;
          height: auto;
          display: block;
        }
      `}),(0,M.jsx)(`footer`,{className:`bg-footer-black`,id:e,children:(0,M.jsx)(`div`,{className:`container py-6 py-md-7 px-md-5`,children:(0,M.jsxs)(`div`,{className:`row g-4 g-lg-5 align-items-start`,children:[(0,M.jsxs)(`div`,{className:`col-lg-5`,children:[(0,M.jsx)(`div`,{className:`mb-4 d-inline-block`,children:(0,M.jsx)(j,{className:`navbar-brand pt-0 site-footer-brand`,to:`/`,children:(0,M.jsx)(`img`,{className:`site-footer-brand-logo`,src:`/assets/img/home/logo.png`,alt:`Hub PhoenixMedia logo`})})}),(0,M.jsx)(`h3`,{className:`text-white mb-3`,children:`Professional photo and video editing support for photographers worldwide.`}),(0,M.jsx)(`p`,{className:`text-300 mb-4`,children:`Send a few RAW images, share your style reference, and start with a free trial before moving into full editing batches.`}),(0,M.jsxs)(`div`,{className:`d-flex flex-wrap gap-3 align-items-center`,children:[(0,M.jsx)(j,{className:`btn btn-warning rounded-0 px-4 py-2 fw-bold text-uppercase`,to:`/contact`,children:`Start Free Trial`}),(0,M.jsx)(j,{className:`btn btn-outline-light rounded-0 px-4 py-2 fw-bold text-uppercase`,to:`/contact`,children:`Contact Us`}),(0,M.jsx)(`p`,{className:`mb-0 text-300`,children:`Thanks & Regards, Hitesh Gawai`})]})]}),(0,M.jsx)(`div`,{className:`col-lg-7`,children:(0,M.jsxs)(`div`,{className:`row g-3`,children:[(0,M.jsxs)(`div`,{className:`col-sm-4`,children:[(0,M.jsx)(`p`,{className:`text-warning text-uppercase fw-bold fs--2 mb-2`,children:`Quick Links`}),(0,M.jsx)(`ul`,{className:`site-footer-quick-links`,children:Zn.map(e=>(0,M.jsx)(`li`,{children:(0,M.jsx)(j,{to:e.to,children:e.label})},e.to))})]}),(0,M.jsxs)(`div`,{className:`col-sm-4`,children:[(0,M.jsx)(`p`,{className:`text-warning text-uppercase fw-bold fs--2 mb-2`,children:`Email`}),(0,M.jsx)(`p`,{className:`mb-2`,children:(0,M.jsx)(`a`,{className:`text-200 text-decoration-none`,href:`mailto:info@photoeditorsservice.com`,children:`info@photoeditorsservice.com`})}),(0,M.jsx)(`p`,{className:`mb-0`,children:(0,M.jsx)(`a`,{className:`text-200 text-decoration-none`,href:`mailto:hitesh@photoeditorsservice.com`,children:`hitesh@photoeditorsservice.com`})})]}),(0,M.jsxs)(`div`,{className:`col-sm-4`,children:[(0,M.jsx)(`p`,{className:`text-warning text-uppercase fw-bold fs--2 mb-2`,children:`Phone / WhatsApp`}),(0,M.jsx)(`p`,{className:`mb-2`,children:(0,M.jsx)(`a`,{className:`text-200 text-decoration-none`,href:`tel:+919987145759`,children:`+91 9987145759`})}),(0,M.jsx)(`p`,{className:`text-warning text-uppercase fw-bold fs--2 mb-2 mt-4`,children:`Location`}),(0,M.jsx)(`p`,{className:`text-300 mb-0`,children:`Mumbai, India`})]}),(0,M.jsxs)(`div`,{className:`col-12 pt-2`,children:[(0,M.jsx)(`p`,{className:`text-warning text-uppercase fw-bold fs--2 mb-2`,children:`Website`}),(0,M.jsx)(`p`,{className:`mb-0`,children:(0,M.jsx)(`a`,{className:`text-200 text-decoration-none`,href:`https://www.photoeditorsservice.com`,target:`_blank`,rel:`noreferrer`,children:`www.photoeditorsservice.com`})})]})]})})]})})}),(0,M.jsx)(`section`,{className:`bg-black py-0`,children:(0,M.jsx)(`div`,{className:`container px-md-5`,children:(0,M.jsxs)(`div`,{className:`row g-0 justify-content-md-between justify-content-evenly py-4`,children:[(0,M.jsx)(`div`,{className:`col-12 col-sm-8 col-md-6 col-lg-auto text-center text-md-start`,children:(0,M.jsx)(`p`,{className:`fs--1 my-2 fw-light text-100`,children:`All rights reserved for Hub PhoenixMedia Editors, 2026`})}),(0,M.jsx)(`div`,{className:`col-12 col-sm-8 col-md-6`,children:(0,M.jsx)(`p`,{className:`fs--1 fw-light my-2 text-center text-md-end text-100`,children:`Professional photo and video editing support for photographers worldwide.`})})]})})})]})}var $n=[{label:`Home`,to:`/`},{label:`About Us`,to:`/about`},{label:`Portfolio`,to:`/portfolio`},{label:`Quotation`,to:`/quotation`},{label:`Contact Us`,to:`/contact`}];function er({activePath:e=`/`,children:t=null,navigationItems:n=$n,panelTitle:r=null,contactHref:i=`/contact`,contactLabel:a=`Contact Us`}){let o=ct(),[s,c]=(0,x.useState)(!1),l=o.pathname||e,u=n.find(t=>t.current||t.to===l||t.to===e)??n[0],d=r??u?.label??`Menu`,f=l===`/contact`?`/quotation`:i,p=l===`/contact`?`Get Quotation`:a,m=f.startsWith(`#`);return(0,x.useEffect)(()=>{if(!s)return;let e=document.body.style.overflow,t=document.body.style.paddingRight,n=window.innerWidth-document.documentElement.clientWidth,r=e=>{e.key===`Escape`&&c(!1)};return document.body.style.overflow=`hidden`,n>0&&(document.body.style.paddingRight=`${n}px`),window.addEventListener(`keydown`,r),()=>{document.body.style.overflow=e,document.body.style.paddingRight=t,window.removeEventListener(`keydown`,r)}},[s]),(0,M.jsxs)(M.Fragment,{children:[(0,M.jsx)(`style`,{children:`
        .site-header {
          position: relative;
          z-index: 40;
        }
        .site-header-shell {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 1rem;
          flex: 0 0 100%;
          width: 100%;
        }
        .site-header-brand {
          display: inline-block;
          width: clamp(3.5rem, 7vw, 4.75rem);
          text-decoration: none;
          flex-shrink: 0;
        }
        .site-header-brand-logo {
          width: 100%;
          height: auto;
          display: block;
          transform-origin: center;
          will-change: transform;
          animation: siteHeaderLogoIntro 1.35s cubic-bezier(0.22, 1, 0.36, 1) 0.12s both;
        }
        @keyframes siteHeaderLogoIntro {
          0% {
            transform: scale(0.82);
          }
          24% {
            transform: scale(1.14);
          }
          40% {
            transform: scale(0.96);
          }
          54% {
            transform: scale(1.04);
          }
          68% {
            transform: translateX(-2px) rotate(-4deg) scale(1.02);
          }
          76% {
            transform: translateX(2px) rotate(4deg) scale(1.02);
          }
          84% {
            transform: translateX(-1px) rotate(-2deg) scale(1.01);
          }
          92% {
            transform: translateX(1px) rotate(2deg) scale(1.005);
          }
          100% {
            transform: translateX(0) rotate(0) scale(1);
          }
        }
        .site-header-toggle {
          width: auto;
          min-width: 7.4rem;
          min-height: 3.65rem;
          padding: 0.85rem 1rem 0.85rem 1.2rem;
          border: 1px solid rgba(17, 17, 17, 0.12);
          border-radius: 999px;
          background: rgba(255, 255, 255, 0.94);
          box-shadow: 0 16px 32px rgba(22, 15, 19, 0.08);
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 0.85rem;
          margin-left: auto;
          transition: transform 0.2s ease, box-shadow 0.2s ease, background 0.2s ease;
        }
        .site-header-toggle:hover,
        .site-header-toggle:focus-visible {
          background: #ffffff;
          box-shadow: 0 18px 36px rgba(22, 15, 19, 0.12);
          transform: translateY(-1px);
        }
        .site-header-toggle-label {
          font-size: 0.72rem;
          font-weight: 800;
          letter-spacing: 0.18em;
          text-transform: uppercase;
          color: #111111;
        }
        .site-header-toggle-icon {
          width: 1.45rem;
          height: 1.05rem;
          position: relative;
          display: inline-block;
          flex-shrink: 0;
        }
        .site-header-toggle-icon::before,
        .site-header-toggle-icon::after,
        .site-header-toggle-icon span {
          content: '';
          position: absolute;
          left: 0;
          width: 100%;
          height: 2px;
          border-radius: 999px;
          background: #111111;
          transition: transform 0.2s ease, opacity 0.2s ease, top 0.2s ease, bottom 0.2s ease;
        }
        .site-header-toggle-icon::before {
          top: 1px;
        }
        .site-header-toggle-icon span {
          top: 50%;
          transform: translateY(-50%);
        }
        .site-header-toggle-icon::after {
          bottom: 1px;
        }
        .site-header-toggle.is-open .site-header-toggle-icon::before {
          top: 50%;
          transform: translateY(-50%) rotate(45deg);
        }
        .site-header-toggle.is-open .site-header-toggle-icon span {
          opacity: 0;
        }
        .site-header-toggle.is-open .site-header-toggle-icon::after {
          top: 50%;
          bottom: auto;
          transform: translateY(-50%) rotate(-45deg);
        }
        .site-header-backdrop {
          position: fixed;
          inset: 0;
          border: 0;
          background: rgba(10, 10, 10, 0.48);
          opacity: 0;
          visibility: hidden;
          pointer-events: none;
          transition: opacity 0.25s ease;
          z-index: 40;
        }
        .site-header-backdrop.show {
          opacity: 1;
          visibility: visible;
          pointer-events: auto;
        }
        .site-header-drawer {
          position: fixed;
          top: 0;
          right: 0;
          width: min(25rem, 100vw);
          height: 100vh;
          padding: 1.25rem;
          overflow-y: auto;
          overscroll-behavior: contain;
          -webkit-overflow-scrolling: touch;
          scrollbar-width: thin;
          scrollbar-color: rgba(255, 255, 255, 0.28) transparent;
          transform: translateX(100%);
          visibility: hidden;
          transition: transform 0.28s ease;
          z-index: 45;
          pointer-events: none;
        }
        .site-header-drawer::-webkit-scrollbar {
          width: 8px;
        }
        .site-header-drawer::-webkit-scrollbar-track {
          background: transparent;
        }
        .site-header-drawer::-webkit-scrollbar-thumb {
          border-radius: 999px;
          background: rgba(255, 255, 255, 0.22);
        }
        .site-header-drawer.show {
          transform: translateX(0);
          visibility: visible;
          pointer-events: auto;
        }
        .site-header-panel {
          min-height: calc(100vh - 2.5rem);
          display: flex;
          flex-direction: column;
          border-radius: 1.75rem 0 0 1.75rem;
          padding: 1.25rem;
          background: linear-gradient(180deg, #111111 0%, #1f1a1d 100%);
          box-shadow: -24px 0 50px rgba(8, 8, 8, 0.2);
        }
        .site-header-panel-top {
          display: flex;
          align-items: flex-start;
          justify-content: space-between;
          gap: 1rem;
          margin-bottom: 1.75rem;
        }
        .site-header-panel-eyebrow {
          margin: 0;
          color: rgba(255, 255, 255, 0.56);
          font-size: 0.72rem;
          font-weight: 700;
          letter-spacing: 0.18em;
          text-transform: uppercase;
        }
        .site-header-panel-title {
          margin: 0.3rem 0 0;
          color: #ffffff;
          font-size: 1.45rem;
          line-height: 1.05;
        }
        .site-header-close {
          width: 3rem;
          height: 3rem;
          border: 1px solid rgba(255, 255, 255, 0.12);
          border-radius: 999px;
          background: rgba(255, 255, 255, 0.06);
          color: #ffffff;
          font-size: 1.2rem;
          font-weight: 700;
          line-height: 1;
          flex-shrink: 0;
        }
        .site-header-links {
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
          margin: 0;
          padding: 0;
          list-style: none;
        }
        .site-header-link {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 1rem;
          padding: 1rem 1.1rem;
          border-radius: 1rem;
          background: rgba(255, 255, 255, 0.04);
          color: #ffffff;
          font-size: 1rem;
          font-weight: 600;
          letter-spacing: 0.02em;
          text-decoration: none;
          transition: background 0.2s ease, transform 0.2s ease, color 0.2s ease;
        }
        .site-header-link::after {
          content: attr(data-step);
          color: rgba(255, 255, 255, 0.38);
          font-size: 0.7rem;
          font-weight: 700;
          letter-spacing: 0.18em;
        }
        .site-header-link:hover,
        .site-header-link:focus-visible {
          background: rgba(255, 255, 255, 0.1);
          color: #ffffff;
          transform: translateX(-4px);
        }
        .site-header-link.active {
          background: linear-gradient(135deg, rgba(245, 147, 0, 0.22), rgba(255, 255, 255, 0.08));
          color: #f8c16d;
        }
        .site-header-link.active::after {
          color: #f8c16d;
        }
        .site-header-panel-footer {
          margin-top: auto;
          border-radius: 1.25rem;
          display: flex;
          flex-direction: column;
          gap: 0.8rem;
          padding: 0.95rem 1rem 0.9rem;
          background: linear-gradient(135deg, rgba(245, 147, 0, 0.18), rgba(255, 255, 255, 0.06));
        }
        .site-header-panel-footer p {
          margin: 0;
          color: rgba(255, 255, 255, 0.76);
          line-height: 1.45;
        }
        .site-header-panel-actions {
          display: flex;
          flex-direction: column;
          gap: 0.55rem;
          align-items: stretch;
        }
        .site-header-panel-actions .btn {
          width: 100%;
          min-height: 3.2rem;
          padding-top: 0.85rem;
          padding-bottom: 0.85rem;
          justify-content: center;
        }
        .site-header-slot {
          margin-top: 1.5rem;
          flex: 0 0 100%;
          width: 100%;
        }
        .site-page-banner {
          max-width: 34rem;
        }
        .site-page-banner-kicker {
          margin-bottom: 0.8rem;
          color: #f59300;
          font-size: 0.78rem;
          font-weight: 800;
          letter-spacing: 0.18em;
          text-transform: uppercase;
        }
        .site-page-banner-title {
          margin-bottom: 0;
          color: #111111;
          font-size: clamp(2.1rem, 4vw, 4rem);
          font-weight: 700;
          line-height: 0.98;
          letter-spacing: -0.04em;
        }
        @media (max-width: 991.98px) {
          .site-header-slot {
            margin-top: 1.15rem;
          }
        }
        @media (prefers-reduced-motion: reduce) {
          .site-header-brand-logo {
            animation: none;
          }
        }
        @media (max-width: 767.98px) {
          .site-header-drawer {
            width: 100vw;
            padding: 0;
          }
          .site-header-panel {
            border-radius: 0;
            padding: 1rem;
            min-height: 100vh;
          }
          .site-header-brand {
            width: clamp(3rem, 15vw, 4rem);
          }
          .site-header-toggle {
            min-width: 3.65rem;
            padding: 0.85rem 1rem;
          }
          .site-header-toggle-label {
            display: none;
          }
          .site-page-banner-title {
            font-size: clamp(1.9rem, 9vw, 3rem);
          }
        }
      `}),(0,M.jsxs)(`nav`,{className:`navbar navbar-light py-3 px-0 overflow-hidden site-header`,children:[(0,M.jsxs)(`div`,{className:`container px-md-5`,children:[(0,M.jsxs)(`div`,{className:`site-header-shell`,children:[(0,M.jsx)(j,{className:`navbar-brand pt-0 site-header-brand`,to:`/`,onClick:()=>c(!1),children:(0,M.jsx)(`img`,{className:`site-header-brand-logo`,src:`/assets/img/home/logo.png`,alt:`Hub PhoenixMedia logo`})}),(0,M.jsxs)(`button`,{className:`btn shadow-none site-header-toggle ${s?`is-open`:``}`,type:`button`,onClick:()=>c(e=>!e),"aria-controls":`site-navigation`,"aria-expanded":s,"aria-label":`Toggle navigation menu`,children:[(0,M.jsx)(`span`,{className:`site-header-toggle-label`,children:`Menu`}),(0,M.jsx)(`span`,{className:`site-header-toggle-icon`,"aria-hidden":`true`,children:(0,M.jsx)(`span`,{})})]})]}),t?(0,M.jsx)(`div`,{className:`site-header-slot`,children:t}):null]}),(0,M.jsx)(`button`,{type:`button`,className:`site-header-backdrop ${s?`show`:``}`,onClick:()=>c(!1),"aria-label":`Close navigation menu`}),(0,M.jsx)(`aside`,{className:`site-header-drawer ${s?`show`:``}`,id:`site-navigation`,role:`dialog`,"aria-modal":`true`,"aria-hidden":!s,"aria-labelledby":`site-navigation-title`,children:(0,M.jsxs)(`div`,{className:`site-header-panel`,children:[(0,M.jsxs)(`div`,{className:`site-header-panel-top`,children:[(0,M.jsxs)(`div`,{children:[(0,M.jsx)(`p`,{className:`site-header-panel-eyebrow`,children:`Current Page`}),(0,M.jsx)(`h2`,{className:`site-header-panel-title`,id:`site-navigation-title`,children:d})]}),(0,M.jsx)(`button`,{type:`button`,className:`site-header-close`,onClick:()=>c(!1),"aria-label":`Close navigation menu`,children:`X`})]}),(0,M.jsx)(`ul`,{className:`site-header-links`,children:n.map((t,n)=>(0,M.jsx)(`li`,{children:t.href?(0,M.jsx)(`a`,{className:`site-header-link ${t.current?`active`:``}`,"data-step":`${n+1}`.padStart(2,`0`),href:t.href,"aria-current":t.current?`page`:void 0,onClick:()=>c(!1),children:t.label}):(0,M.jsx)(j,{className:`site-header-link ${t.to===l||t.to===e||t.current?`active`:``}`,"data-step":`${n+1}`.padStart(2,`0`),to:t.to,"aria-current":t.to===l||t.to===e||t.current?`page`:void 0,onClick:()=>c(!1),children:t.label})},t.label))}),(0,M.jsxs)(`div`,{className:`site-header-panel-footer`,children:[(0,M.jsx)(`p`,{children:`Cleaner navigation, fast access, and a simpler way to move through the whole site.`}),(0,M.jsxs)(`div`,{className:`site-header-panel-actions`,children:[m?(0,M.jsx)(`a`,{className:`btn btn-warning rounded-pill px-4 py-2 fw-bold text-uppercase`,href:f,onClick:()=>c(!1),children:p}):(0,M.jsx)(j,{className:`btn btn-warning rounded-pill px-4 py-2 fw-bold text-uppercase`,to:f,onClick:()=>c(!1),children:p}),(0,M.jsx)(j,{className:`btn btn-outline-light rounded-pill px-4 py-2 fw-bold text-uppercase`,to:`/contact`,onClick:()=>c(!1),children:`Free Trial`})]})]})]})})]})]})}function tr({activePath:e=`/`,headerContent:t=null,footerId:n=`footer`,children:r}){return(0,M.jsxs)(`div`,{children:[(0,M.jsxs)(`main`,{className:`main`,id:`top`,children:[(0,M.jsx)(`div`,{className:`cursor-outer d-none d-md-block`}),(0,M.jsx)(er,{activePath:e,children:t}),r]}),(0,M.jsx)(Qn,{id:n})]})}var nr=[{label:`Established`,value:`2017`,copy:`Built to support photographers with dependable editing and long-term consistency.`},{label:`Team Size`,value:`35`,copy:`Editors and retouchers working across multiple image categories and delivery needs.`},{label:`Wedding Desk`,value:`20`,copy:`Specialists focused on large wedding volumes, gallery consistency, and faster batch flow.`},{label:`Retouching Desk`,value:`15`,copy:`Advanced retouchers handling premium portraits, beauty cleanup, and polished finishing.`}],rr=[{title:`Style First`,copy:`We shape the edit around your reference, color preference, and delivery expectations so the work feels like your own brand.`},{title:`Clear Communication`,copy:`Fast replies, straightforward updates, and simpler review loops help projects move without confusion or missed details.`},{title:`Reliable Turnaround`,copy:`Our workflow is designed to keep regular batches, urgent requests, and ongoing client deadlines on track.`},{title:`Long-Term Support`,copy:`We are built for ongoing relationships, not just one-off edits, so the process becomes easier over time.`}],ir=[{year:`2017`,title:`Started in Mumbai`,copy:`Hub PhoenixMedia Editors began with a focus on dependable support for photographers who needed consistent post-production help.`},{year:`2019`,title:`Scaled wedding production`,copy:`The team expanded wedding editing capacity to handle larger galleries while keeping style consistency under tighter timelines.`},{year:`2022`,title:`Broadened specialty work`,copy:`Retouching, product cleanup, portrait polish, and real estate enhancement became stronger parts of the delivery pipeline.`},{year:`Today`,title:`Serving global clients`,copy:`We continue supporting photographers, studios, and creative teams across different regions and working hours.`}],ar=[{step:`01`,title:`Share Your Files`,copy:`Send RAW files, selects, or working folders through the process that fits your current workflow.`},{step:`02`,title:`Set The Direction`,copy:`Reference images, sample edits, presets, and written notes help us align with your expected look from the start.`},{step:`03`,title:`Edit And Review`,copy:`Our team works through editing and internal quality checks before the files come back for your review.`},{step:`04`,title:`Deliver With Consistency`,copy:`Final delivery stays organized, polished, and easier to scale when you need regular or high-volume support.`}],or=[`Wedding photographers`,`Portrait studios`,`Beauty teams`,`Ecommerce brands`,`Real estate photographers`,`Creative agencies`];function sr(){return(0,M.jsx)(Yn,{title:`About | Hub PhoenixMedia Editors`,children:(0,M.jsxs)(tr,{activePath:`/about`,headerContent:(0,M.jsxs)(`div`,{className:`site-page-banner`,children:[(0,M.jsx)(`p`,{className:`site-page-banner-kicker`,children:`About`}),(0,M.jsx)(`h1`,{className:`site-page-banner-title`,children:`About Us`})]}),children:[(0,M.jsx)(`style`,{children:`
          .about-story-section {
            position: relative;
            overflow: hidden;
            padding: 1rem 0 2.5rem;
          }
          .about-story-section::before {
            content: '';
            position: absolute;
            top: -6rem;
            left: -7rem;
            width: 22rem;
            height: 22rem;
            border-radius: 999px;
            background: radial-gradient(circle, rgba(245, 147, 0, 0.14) 0%, rgba(245, 147, 0, 0) 72%);
            pointer-events: none;
          }
          .about-story-collage {
            position: relative;
            background: #111111;
            color: #ffffff;
            padding: 0.9rem;
            box-shadow: 0 28px 56px rgba(17, 17, 17, 0.14);
            height: 100%;
          }
          .about-story-main-image {
            position: relative;
            overflow: hidden;
            aspect-ratio: 4 / 4.35;
            margin-bottom: 0.85rem;
          }
          .about-story-main-image img,
          .about-story-mini-image img {
            width: 100%;
            height: 100%;
            object-fit: cover;
            display: block;
          }
          .about-story-badge {
            position: absolute;
            left: 1rem;
            bottom: 1rem;
            display: inline-flex;
            align-items: center;
            gap: 0.6rem;
            padding: 0.75rem 0.95rem;
            background: rgba(17, 17, 17, 0.74);
            backdrop-filter: blur(10px);
            color: #ffffff;
          }
          .about-story-badge strong {
            color: #f8b24f;
            font-size: 1.05rem;
          }
          .about-story-mini-grid {
            display: grid;
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 0.9rem;
          }
          .about-story-mini-card {
            background: rgba(255, 255, 255, 0.06);
            padding: 0.65rem;
          }
          .about-story-mini-image {
            overflow: hidden;
            aspect-ratio: 4 / 3;
            margin-bottom: 0.65rem;
          }
          .about-story-mini-label {
            color: #f8b24f;
            font-size: 0.72rem;
            font-weight: 800;
            letter-spacing: 0.14em;
            text-transform: uppercase;
          }
          .about-story-mini-copy {
            color: rgba(255, 255, 255, 0.72);
            line-height: 1.55;
          }
          .about-story-copy {
            max-width: 44rem;
          }
          .about-story-lead {
            color: #5f5f5f;
            line-height: 1.9;
          }
          .about-story-partners {
            display: flex;
            flex-wrap: wrap;
            gap: 0.6rem;
          }
          .about-story-partner-chip {
            padding: 0.6rem 0.85rem;
            border: 1px solid #ece7e3;
            background: #fffaf5;
            color: #333333;
            font-size: 0.78rem;
            font-weight: 600;
          }
          .about-story-actions {
            display: flex;
            flex-wrap: wrap;
            gap: 0.85rem;
          }
          .about-metrics-section {
            padding-bottom: 4rem;
          }
          .about-metric-card {
            height: 100%;
            padding: 1.25rem;
            background: #ffffff;
            border: 1px solid #ececec;
            box-shadow: 0 18px 36px rgba(17, 17, 17, 0.06);
          }
          .about-metric-label {
            color: #8a8a8a;
            font-size: 0.72rem;
            font-weight: 800;
            letter-spacing: 0.14em;
            text-transform: uppercase;
          }
          .about-metric-value {
            color: #111111;
            font-size: clamp(2rem, 3vw, 2.6rem);
            font-weight: 700;
            line-height: 1;
          }
          .about-metric-copy {
            color: #666666;
            line-height: 1.75;
          }
          .about-values-section {
            padding-top: 0;
            padding-bottom: 4.5rem;
          }
          .about-values-panel {
            background: linear-gradient(180deg, #111111 0%, #1f1a1d 100%);
            color: #ffffff;
            padding: 1.4rem;
            box-shadow: 0 26px 52px rgba(17, 17, 17, 0.12);
          }
          .about-values-panel-copy {
            color: rgba(255, 255, 255, 0.74);
            line-height: 1.85;
          }
          .about-value-card {
            height: 100%;
            padding: 1.1rem;
            border: 1px solid rgba(255, 255, 255, 0.1);
            background: rgba(255, 255, 255, 0.05);
          }
          .about-value-card h3 {
            color: #ffffff;
            font-size: 1.08rem;
          }
          .about-value-card p {
            color: rgba(255, 255, 255, 0.72);
            line-height: 1.75;
            margin-bottom: 0;
          }
          .about-timeline-shell {
            height: 100%;
            padding: 1.35rem;
            border: 1px solid #ececec;
            background: #ffffff;
            box-shadow: 0 18px 36px rgba(17, 17, 17, 0.06);
          }
          .about-timeline-list {
            display: flex;
            flex-direction: column;
            gap: 1rem;
          }
          .about-timeline-item {
            display: grid;
            grid-template-columns: 5rem 1fr;
            gap: 1rem;
            align-items: start;
            padding-top: 1rem;
            border-top: 1px solid #efefef;
          }
          .about-timeline-item:first-child {
            border-top: 0;
            padding-top: 0;
          }
          .about-timeline-year {
            color: #f59300;
            font-size: 0.8rem;
            font-weight: 800;
            letter-spacing: 0.14em;
            text-transform: uppercase;
          }
          .about-timeline-title {
            color: #111111;
            font-size: 1.08rem;
          }
          .about-timeline-copy {
            color: #666666;
            line-height: 1.75;
            margin-bottom: 0;
          }
          .about-workflow-section {
            padding: 4rem 0;
            background: #111111;
            color: #ffffff;
          }
          .about-workflow-copy {
            max-width: 40rem;
            color: rgba(255, 255, 255, 0.74);
            line-height: 1.85;
          }
          .about-workflow-card {
            height: 100%;
            padding: 1.25rem;
            border: 1px solid rgba(255, 255, 255, 0.1);
            background: rgba(255, 255, 255, 0.05);
          }
          .about-workflow-step {
            display: inline-flex;
            align-items: center;
            justify-content: center;
            min-width: 3.2rem;
            padding: 0.45rem 0.7rem;
            margin-bottom: 0.8rem;
            background: rgba(245, 147, 0, 0.14);
            color: #f8b24f;
            font-size: 0.72rem;
            font-weight: 800;
            letter-spacing: 0.14em;
          }
          .about-workflow-card h3 {
            color: #ffffff;
            font-size: 1.08rem;
          }
          .about-workflow-card p {
            color: rgba(255, 255, 255, 0.72);
            line-height: 1.8;
            margin-bottom: 0;
          }
          .about-cta-section {
            padding-bottom: 5rem;
          }
          .about-cta-card {
            background: linear-gradient(180deg, #111111 0%, #1f1a1d 100%);
            color: #ffffff;
            padding: 1.5rem;
            box-shadow: 0 30px 60px rgba(17, 17, 17, 0.14);
          }
          .about-cta-copy {
            color: rgba(255, 255, 255, 0.74);
            line-height: 1.85;
          }
          @media (max-width: 991.98px) {
            .about-story-section,
            .about-metrics-section,
            .about-values-section,
            .about-cta-section {
              padding-bottom: 3.5rem;
            }
            .about-workflow-section {
              padding: 3.5rem 0;
            }
          }
          @media (max-width: 767.98px) {
            .about-story-collage,
            .about-values-panel,
            .about-timeline-shell,
            .about-metric-card,
            .about-workflow-card,
            .about-cta-card {
              padding: 1rem;
            }
            .about-story-mini-grid {
              grid-template-columns: 1fr;
            }
            .about-timeline-item {
              grid-template-columns: 1fr;
              gap: 0.45rem;
            }
          }
        `}),(0,M.jsx)(`section`,{className:`about-story-section`,children:(0,M.jsx)(`div`,{className:`container px-md-5`,children:(0,M.jsxs)(`div`,{className:`row g-4 g-lg-5 align-items-stretch`,children:[(0,M.jsx)(`div`,{className:`col-lg-5`,children:(0,M.jsxs)(`div`,{className:`about-story-collage`,children:[(0,M.jsxs)(`div`,{className:`about-story-main-image`,children:[(0,M.jsx)(`img`,{src:`/assets/img/about-us/detail.jpeg`,alt:`Editing detail showcase`}),(0,M.jsxs)(`div`,{className:`about-story-badge`,children:[(0,M.jsx)(`strong`,{children:`24/7`}),(0,M.jsx)(`span`,{children:`Global communication support`})]})]}),(0,M.jsxs)(`div`,{className:`about-story-mini-grid`,children:[(0,M.jsxs)(`div`,{className:`about-story-mini-card`,children:[(0,M.jsx)(`div`,{className:`about-story-mini-image`,children:(0,M.jsx)(`img`,{src:`/assets/img/about-us/before-image.png`,alt:`Image preparation sample`})}),(0,M.jsx)(`p`,{className:`about-story-mini-label mb-2`,children:`Consistency`}),(0,M.jsx)(`p`,{className:`about-story-mini-copy mb-0`,children:`A workflow built to keep color, tone, and cleanup more consistent across full projects.`})]}),(0,M.jsxs)(`div`,{className:`about-story-mini-card`,children:[(0,M.jsx)(`div`,{className:`about-story-mini-image`,children:(0,M.jsx)(`img`,{src:`/assets/img/about-us/after-image.png`,alt:`Final editing showcase`})}),(0,M.jsx)(`p`,{className:`about-story-mini-label mb-2`,children:`Delivery`}),(0,M.jsx)(`p`,{className:`about-story-mini-copy mb-0`,children:`Professional output shaped around client-ready results and smoother post-production handoff.`})]})]})]})}),(0,M.jsx)(`div`,{className:`col-lg-7`,children:(0,M.jsxs)(`div`,{className:`about-story-copy`,children:[(0,M.jsx)(`p`,{className:`text-warning text-uppercase fw-bold mb-2`,children:`Who We Are`}),(0,M.jsx)(`h2`,{className:`fs-2 fs-md-5 mb-3`,children:`Professional editing support built for photographers who need quality, consistency, and a team they can trust for the long run.`}),(0,M.jsx)(`p`,{className:`about-story-lead mb-3`,children:`Hub PhoenixMedia Editors is a professional photo and video editing company based in Mumbai, India, serving photographers, studios, and creative teams across different markets and time zones.`}),(0,M.jsx)(`p`,{className:`about-story-lead mb-3`,children:`Since 2017, we have focused on helping clients save time on post-production without losing the style, polish, and reliability that their own brand depends on.`}),(0,M.jsx)(`p`,{className:`about-story-lead mb-4`,children:`From wedding batches to portrait retouching, ecommerce cleanup, and real estate enhancement, our work is built around practical support, cleaner workflow, and edits that stay true to the look each client wants to protect.`}),(0,M.jsx)(`div`,{className:`about-story-partners mb-4`,children:or.map(e=>(0,M.jsx)(`span`,{className:`about-story-partner-chip`,children:e},e))}),(0,M.jsxs)(`div`,{className:`about-story-actions`,children:[(0,M.jsx)(j,{className:`btn btn-dark rounded-0 px-4 py-3 fw-bold text-uppercase`,to:`/contact`,children:`Start Free Trial`}),(0,M.jsx)(j,{className:`btn btn-outline-dark rounded-0 px-4 py-3 fw-bold text-uppercase`,to:`/portfolio`,children:`View Portfolio`})]})]})})]})})}),(0,M.jsx)(`section`,{className:`about-metrics-section`,children:(0,M.jsx)(`div`,{className:`container px-md-5`,children:(0,M.jsx)(`div`,{className:`row g-4`,children:nr.map(e=>(0,M.jsx)(`div`,{className:`col-md-6 col-xl-3`,children:(0,M.jsxs)(`div`,{className:`about-metric-card`,children:[(0,M.jsx)(`p`,{className:`about-metric-label mb-2`,children:e.label}),(0,M.jsx)(`p`,{className:`about-metric-value mb-3`,children:e.value}),(0,M.jsx)(`p`,{className:`about-metric-copy mb-0`,children:e.copy})]})},e.label))})})}),(0,M.jsx)(`section`,{className:`about-values-section`,children:(0,M.jsx)(`div`,{className:`container px-md-5`,children:(0,M.jsxs)(`div`,{className:`row g-4 g-lg-5 align-items-stretch`,children:[(0,M.jsx)(`div`,{className:`col-lg-7`,children:(0,M.jsxs)(`div`,{className:`about-values-panel h-100`,children:[(0,M.jsx)(`p`,{className:`text-warning text-uppercase fw-bold mb-2`,children:`What Guides Us`}),(0,M.jsx)(`h2`,{className:`fs-2 fs-md-4 text-white mb-3`,children:`The company is built around clear workflow, dependable communication, and edits that feel aligned with the client instead of outsourced.`}),(0,M.jsx)(`p`,{className:`about-values-panel-copy mb-4`,children:`We understand that photographers are not just outsourcing labor. They are trusting someone else with their style, delivery reputation, and client experience. That is why every part of our process is designed to reduce friction and protect consistency.`}),(0,M.jsx)(`div`,{className:`row g-3`,children:rr.map(e=>(0,M.jsx)(`div`,{className:`col-md-6`,children:(0,M.jsxs)(`div`,{className:`about-value-card`,children:[(0,M.jsx)(`h3`,{className:`mb-2`,children:e.title}),(0,M.jsx)(`p`,{children:e.copy})]})},e.title))})]})}),(0,M.jsx)(`div`,{className:`col-lg-5`,children:(0,M.jsxs)(`div`,{className:`about-timeline-shell h-100`,children:[(0,M.jsx)(`p`,{className:`text-warning text-uppercase fw-bold mb-2`,children:`Growth Timeline`}),(0,M.jsx)(`h2`,{className:`fs-3 mb-4`,children:`How the team has grown into a more complete editing support system.`}),(0,M.jsx)(`div`,{className:`about-timeline-list`,children:ir.map(e=>(0,M.jsxs)(`div`,{className:`about-timeline-item`,children:[(0,M.jsx)(`p`,{className:`about-timeline-year mb-0`,children:e.year}),(0,M.jsxs)(`div`,{children:[(0,M.jsx)(`h3`,{className:`about-timeline-title mb-2`,children:e.title}),(0,M.jsx)(`p`,{className:`about-timeline-copy`,children:e.copy})]})]},`${e.year}-${e.title}`))})]})})]})})}),(0,M.jsx)(`section`,{className:`about-workflow-section`,children:(0,M.jsxs)(`div`,{className:`container px-md-5`,children:[(0,M.jsx)(`div`,{className:`row g-4 mb-4 mb-md-5`,children:(0,M.jsxs)(`div`,{className:`col-lg-8`,children:[(0,M.jsx)(`p`,{className:`text-warning text-uppercase fw-bold mb-2`,children:`How We Work`}),(0,M.jsx)(`h2`,{className:`fs-2 fs-md-5 text-white mb-3`,children:`A workflow designed to stay simple for the client, even when project volume starts getting heavy.`}),(0,M.jsx)(`p`,{className:`about-workflow-copy mb-0`,children:`We keep the process structured enough for consistency and flexible enough to adapt to different shooting styles, review habits, and delivery timelines.`})]})}),(0,M.jsx)(`div`,{className:`row g-4`,children:ar.map(e=>(0,M.jsx)(`div`,{className:`col-md-6 col-xl-3`,children:(0,M.jsxs)(`div`,{className:`about-workflow-card`,children:[(0,M.jsx)(`span`,{className:`about-workflow-step`,children:e.step}),(0,M.jsx)(`h3`,{className:`mb-2`,children:e.title}),(0,M.jsx)(`p`,{children:e.copy})]})},e.step))})]})}),(0,M.jsx)(`section`,{className:`about-cta-section`,children:(0,M.jsx)(`div`,{className:`container px-md-5`,children:(0,M.jsx)(`div`,{className:`about-cta-card`,children:(0,M.jsxs)(`div`,{className:`row g-4 align-items-center`,children:[(0,M.jsxs)(`div`,{className:`col-lg-8`,children:[(0,M.jsx)(`p`,{className:`text-warning text-uppercase fw-bold mb-2`,children:`Ready To Work Together`}),(0,M.jsx)(`h2`,{className:`fs-2 fs-md-4 text-white mb-3`,children:`If you need a post-production partner that can adapt to your style and support long-term growth, we are ready to start with a simple trial.`}),(0,M.jsx)(`p`,{className:`about-cta-copy mb-0`,children:`Send a few images, share your reference, and let us show how the workflow can fit your editing process without making the handoff feel complicated.`})]}),(0,M.jsxs)(`div`,{className:`col-lg-4 d-flex flex-wrap gap-3 justify-content-lg-end`,children:[(0,M.jsx)(j,{className:`btn btn-warning rounded-0 px-4 py-3 fw-bold text-uppercase`,to:`/contact`,children:`Start Free Trial`}),(0,M.jsx)(j,{className:`btn btn-outline-light rounded-0 px-4 py-3 fw-bold text-uppercase`,to:`/portfolio`,children:`See Portfolio`})]})]})})})})]})})}var cr=[{label:`Email`,value:`info@photoeditorsservice.com`,copy:`Best for quotation requests, sample files, project details, and longer editing discussions.`,href:`mailto:info@photoeditorsservice.com?subject=Contact%20Request`},{label:`Phone`,value:`+91 9987145759`,copy:`A direct option for discussing turnaround, workflow, and production support.`,href:`tel:+919987145759`},{label:`WhatsApp`,value:`Chat With The Team`,copy:`Useful for quick questions, active project follow-up, and simpler daily communication.`,href:`https://wa.me/919987145759`}],lr=[`Wedding Photo Editing`,`Fashion & Beauty Retouching`,`Headshot & Portrait Retouching`,`Product & Ecommerce Editing`,`Real Estate Editing`,`Video Editing`,`Other`],ur=[{label:`Location`,value:`Mumbai, Maharashtra, India`,copy:`Our production base is in Mumbai while we support photographers and brands in multiple regions.`},{label:`Time Zone`,value:`IST (UTC+5:30)`,copy:`Helpful for coordinating review windows, delivery timing, and regular communication.`},{label:`Support Style`,value:`Email, Phone, WhatsApp`,copy:`Choose the contact method that matches how you already manage your projects.`}],dr={name:``,email:``,phone:``,service:``,message:``};function fr(){let[e,t]=(0,x.useState)(dr),n=e=>{let{name:n,value:r}=e.target;t(e=>({...e,[n]:r}))};return(0,M.jsx)(Yn,{title:`Contact | Hub PhoenixMedia Editors`,children:(0,M.jsxs)(tr,{activePath:`/contact`,headerContent:(0,M.jsxs)(`div`,{className:`site-page-banner`,children:[(0,M.jsx)(`p`,{className:`site-page-banner-kicker`,children:`Contact`}),(0,M.jsx)(`h1`,{className:`site-page-banner-title`,children:`Contact Us`})]}),children:[(0,M.jsx)(`style`,{children:`
          .contact-hero-section {
            position: relative;
            overflow: hidden;
            padding: 1rem 0 2.5rem;
          }
          .contact-hero-section::before {
            content: '';
            position: absolute;
            top: -7rem;
            left: -7rem;
            width: 24rem;
            height: 24rem;
            border-radius: 999px;
            background: radial-gradient(circle, rgba(245, 147, 0, 0.14) 0%, rgba(245, 147, 0, 0) 72%);
            pointer-events: none;
          }
          .contact-hero-lead {
            color: #666666;
            line-height: 1.9;
          }
          .contact-chip-list {
            display: flex;
            flex-wrap: wrap;
            gap: 0.65rem;
          }
          .contact-chip {
            padding: 0.65rem 0.95rem;
            border: 1px solid #ece7e3;
            background: #fffaf5;
            color: #333333;
            font-size: 0.78rem;
            font-weight: 700;
          }
          .contact-action-row {
            display: flex;
            flex-wrap: wrap;
            gap: 0.85rem;
          }
          .contact-hero-panel {
            height: 100%;
            padding: 1.2rem;
            background: linear-gradient(180deg, #111111 0%, #1f1a1d 100%);
            color: #ffffff;
            box-shadow: 0 28px 56px rgba(17, 17, 17, 0.12);
          }
          .contact-hero-panel-copy {
            color: rgba(255, 255, 255, 0.74);
            line-height: 1.85;
          }
          .contact-main-section {
            padding-bottom: 2.5rem;
          }
          .contact-form-card {
            height: 100%;
            padding: 1.3rem;
            background: #ffffff;
            border: 1px solid #ececec;
            box-shadow: 0 22px 44px rgba(17, 17, 17, 0.06);
          }
          .contact-form-copy {
            color: #666666;
            line-height: 1.85;
          }
          .contact-form-label {
            display: block;
            margin-bottom: 0.45rem;
            color: #555555;
            font-size: 0.78rem;
            font-weight: 800;
            letter-spacing: 0.08em;
            text-transform: uppercase;
          }
          .contact-form-input,
          .contact-form-select,
          .contact-form-textarea {
            width: 100%;
            border: 1px solid #e6e0da;
            background: #fffdfb;
            color: #1f1f1f;
            padding: 0.9rem 1rem;
            font-size: 0.98rem;
            line-height: 1.5;
            transition: border-color 0.2s ease, box-shadow 0.2s ease, background 0.2s ease;
          }
          .contact-form-input:focus,
          .contact-form-select:focus,
          .contact-form-textarea:focus {
            outline: none;
            border-color: #f59300;
            box-shadow: 0 0 0 3px rgba(245, 147, 0, 0.12);
            background: #ffffff;
          }
          .contact-form-textarea {
            min-height: 9rem;
            resize: vertical;
          }
          .contact-form-note {
            padding: 0.95rem 1rem;
            background: #fff7eb;
            border: 1px solid #f1dfc3;
            color: #5b5348;
            line-height: 1.75;
          }
          .contact-form-actions {
            display: flex;
            flex-wrap: wrap;
            gap: 0.85rem;
          }
          .contact-channel-list {
            display: grid;
            gap: 0.9rem;
          }
          .contact-channel-card {
            display: block;
            padding: 1rem;
            border: 1px solid rgba(255, 255, 255, 0.12);
            background: rgba(255, 255, 255, 0.05);
            color: #ffffff;
            text-decoration: none;
            transition: background 0.2s ease, transform 0.2s ease;
          }
          .contact-channel-card:hover,
          .contact-channel-card:focus-visible {
            background: rgba(255, 255, 255, 0.09);
            color: #ffffff;
            transform: translateY(-2px);
          }
          .contact-channel-label {
            display: block;
            color: #f8b24f;
            font-size: 0.72rem;
            font-weight: 800;
            letter-spacing: 0.14em;
            text-transform: uppercase;
            margin-bottom: 0.45rem;
          }
          .contact-channel-value {
            display: block;
            color: #ffffff;
            font-size: 1.08rem;
            font-weight: 700;
            line-height: 1.4;
            margin-bottom: 0.45rem;
          }
          .contact-channel-copy {
            margin-bottom: 0;
            color: rgba(255, 255, 255, 0.74);
            line-height: 1.75;
          }
          .contact-map-section {
            padding: 0 0 3.5rem;
          }
          .contact-map-frame {
            width: 100%;
            min-height: 19rem;
            border: 0;
            display: block;
          }
          .contact-map-card {
            height: 100%;
            padding: 1.3rem;
            background: #fff8ee;
            border: 1px solid #f0e2cf;
            box-shadow: 0 22px 44px rgba(17, 17, 17, 0.06);
          }
          .contact-map-copy {
            color: #5f5f5f;
            line-height: 1.85;
          }
          .contact-detail-grid {
            display: grid;
            grid-template-columns: repeat(3, minmax(0, 1fr));
            gap: 0.9rem;
          }
          .contact-detail-card {
            padding: 1rem;
            background: #ffffff;
            border: 1px solid #efe0ca;
          }
          .contact-detail-label {
            color: #8a8a8a;
            font-size: 0.72rem;
            font-weight: 800;
            letter-spacing: 0.14em;
            text-transform: uppercase;
            margin-bottom: 0.35rem;
          }
          .contact-detail-value {
            color: #111111;
            font-size: 1.02rem;
            font-weight: 700;
            line-height: 1.45;
            margin-bottom: 0.35rem;
          }
          .contact-detail-copy {
            color: #5f5f5f;
            line-height: 1.75;
            margin-bottom: 0;
          }
          @media (max-width: 991.98px) {
            .contact-hero-section,
            .contact-main-section,
            .contact-map-section {
              padding-bottom: 2.5rem;
            }
          }
          @media (max-width: 767.98px) {
            .contact-hero-panel,
            .contact-form-card,
            .contact-map-card {
              padding: 1rem;
            }
            .contact-form-actions,
            .contact-action-row {
              flex-direction: column;
            }
            .contact-detail-grid {
              grid-template-columns: 1fr;
            }
            .contact-map-frame {
              min-height: 16rem;
            }
          }
        `}),(0,M.jsx)(`section`,{className:`contact-hero-section`,children:(0,M.jsx)(`div`,{className:`container px-md-5`,children:(0,M.jsxs)(`div`,{className:`row g-4 g-lg-5 align-items-stretch`,children:[(0,M.jsx)(`div`,{className:`col-lg-7`,children:(0,M.jsxs)(`div`,{children:[(0,M.jsx)(`p`,{className:`text-warning text-uppercase fw-bold mb-2`,children:`Let's Talk`}),(0,M.jsx)(`h2`,{className:`fs-2 fs-md-5 mb-3`,children:`Contact form, quick links, and location map in a shorter page layout.`}),(0,M.jsx)(`p`,{className:`contact-hero-lead mb-4`,children:`Use the form below for project details, or reach us directly by email, phone, or WhatsApp if you want a faster conversation.`}),(0,M.jsxs)(`div`,{className:`contact-chip-list mb-4`,children:[(0,M.jsx)(`span`,{className:`contact-chip`,children:`Wedding editing`}),(0,M.jsx)(`span`,{className:`contact-chip`,children:`Retouching support`}),(0,M.jsx)(`span`,{className:`contact-chip`,children:`Ecommerce cleanup`}),(0,M.jsx)(`span`,{className:`contact-chip`,children:`Video finishing`})]}),(0,M.jsxs)(`div`,{className:`contact-action-row`,children:[(0,M.jsx)(`a`,{className:`btn btn-dark rounded-0 px-4 py-3 fw-bold text-uppercase`,href:`#contact-form`,children:`Open Contact Form`}),(0,M.jsx)(j,{className:`btn btn-outline-dark rounded-0 px-4 py-3 fw-bold text-uppercase`,to:`/quotation`,children:`See Quotation`})]})]})}),(0,M.jsx)(`div`,{className:`col-lg-5`,children:(0,M.jsxs)(`div`,{className:`contact-hero-panel`,children:[(0,M.jsx)(`p`,{className:`text-warning text-uppercase fw-bold mb-2`,children:`Quick Contact`}),(0,M.jsx)(`h2`,{className:`fs-3 text-white mb-3`,children:`Pick the fastest way to reach the team.`}),(0,M.jsx)(`p`,{className:`contact-hero-panel-copy mb-4`,children:`Email works best for full project briefs. WhatsApp and phone are useful for quicker questions.`}),(0,M.jsx)(`div`,{className:`contact-channel-list`,children:cr.map(e=>(0,M.jsxs)(`a`,{className:`contact-channel-card`,href:e.href,target:e.href.startsWith(`https://`)?`_blank`:void 0,rel:e.href.startsWith(`https://`)?`noreferrer`:void 0,children:[(0,M.jsx)(`span`,{className:`contact-channel-label`,children:e.label}),(0,M.jsx)(`span`,{className:`contact-channel-value`,children:e.value})]},e.label))})]})})]})})}),(0,M.jsx)(`section`,{className:`contact-main-section`,id:`contact-form`,children:(0,M.jsx)(`div`,{className:`container px-md-5`,children:(0,M.jsx)(`div`,{className:`row g-4 align-items-stretch`,children:(0,M.jsx)(`div`,{className:`col-12`,children:(0,M.jsxs)(`div`,{className:`contact-form-card`,children:[(0,M.jsx)(`p`,{className:`text-warning text-uppercase fw-bold mb-2`,children:`Send Your Inquiry`}),(0,M.jsxs)(`div`,{className:`d-flex flex-wrap justify-content-between align-items-start gap-3 mb-4`,children:[(0,M.jsxs)(`div`,{children:[(0,M.jsx)(`h2`,{className:`fs-2 fs-md-4 mb-2`,children:`A simpler contact form with only the essentials.`}),(0,M.jsx)(`p`,{className:`contact-form-copy mb-0`,children:`The email button opens your mail app with the message already prepared.`})]}),(0,M.jsx)(j,{className:`btn btn-outline-dark rounded-0 px-4 py-3 fw-bold text-uppercase`,to:`/quotation`,children:`See Pricing`})]}),(0,M.jsxs)(`form`,{onSubmit:t=>{t.preventDefault();let n=`Contact Request - ${e.service||`Editing Inquiry`}`,r=[`Name: ${e.name}`,`Email: ${e.email}`,`Phone / WhatsApp: ${e.phone||`Not provided`}`,`Service Needed: ${e.service||`Not selected`}`,``,`Project Message:`,e.message];window.location.href=`mailto:info@photoeditorsservice.com?subject=${encodeURIComponent(n)}&body=${encodeURIComponent(r.join(`
`))}`},children:[(0,M.jsxs)(`div`,{className:`row g-3`,children:[(0,M.jsxs)(`div`,{className:`col-md-6`,children:[(0,M.jsx)(`label`,{className:`contact-form-label`,htmlFor:`contact-name`,children:`Name`}),(0,M.jsx)(`input`,{id:`contact-name`,name:`name`,className:`contact-form-input`,type:`text`,value:e.name,onChange:n,required:!0})]}),(0,M.jsxs)(`div`,{className:`col-md-6`,children:[(0,M.jsx)(`label`,{className:`contact-form-label`,htmlFor:`contact-email`,children:`Email`}),(0,M.jsx)(`input`,{id:`contact-email`,name:`email`,className:`contact-form-input`,type:`email`,value:e.email,onChange:n,required:!0})]}),(0,M.jsxs)(`div`,{className:`col-md-6`,children:[(0,M.jsx)(`label`,{className:`contact-form-label`,htmlFor:`contact-phone`,children:`Phone / WhatsApp`}),(0,M.jsx)(`input`,{id:`contact-phone`,name:`phone`,className:`contact-form-input`,type:`text`,value:e.phone,onChange:n})]}),(0,M.jsxs)(`div`,{className:`col-md-6`,children:[(0,M.jsx)(`label`,{className:`contact-form-label`,htmlFor:`contact-service`,children:`Service Needed`}),(0,M.jsxs)(`select`,{id:`contact-service`,name:`service`,className:`contact-form-select`,value:e.service,onChange:n,required:!0,children:[(0,M.jsx)(`option`,{value:``,children:`Select a service`}),lr.map(e=>(0,M.jsx)(`option`,{value:e,children:e},e))]})]}),(0,M.jsxs)(`div`,{className:`col-12`,children:[(0,M.jsx)(`label`,{className:`contact-form-label`,htmlFor:`contact-message`,children:`Project Message`}),(0,M.jsx)(`textarea`,{id:`contact-message`,name:`message`,className:`contact-form-textarea`,value:e.message,onChange:n,placeholder:`Tell us about the project, editing expectations, references, and anything else that will help.`,required:!0})]})]}),(0,M.jsx)(`div`,{className:`contact-form-note mt-3`,children:`Attachments such as RAW samples, JPEG references, or style notes can be added directly after your email app opens.`}),(0,M.jsxs)(`div`,{className:`contact-form-actions mt-4`,children:[(0,M.jsx)(`button`,{className:`btn btn-dark rounded-0 px-4 py-3 fw-bold text-uppercase`,type:`submit`,children:`Send By Email`}),(0,M.jsx)(`a`,{className:`btn btn-outline-dark rounded-0 px-4 py-3 fw-bold text-uppercase`,href:`https://wa.me/919987145759`,target:`_blank`,rel:`noreferrer`,children:`Chat On WhatsApp`})]})]})]})})})})}),(0,M.jsx)(`section`,{className:`contact-map-section`,children:(0,M.jsx)(`div`,{className:`container px-md-5`,children:(0,M.jsxs)(`div`,{className:`contact-map-card`,children:[(0,M.jsxs)(`div`,{className:`row g-3 align-items-end mb-4`,children:[(0,M.jsxs)(`div`,{className:`col-lg-8`,children:[(0,M.jsx)(`p`,{className:`text-warning text-uppercase fw-bold mb-2`,children:`Location & Support`}),(0,M.jsx)(`h2`,{className:`fs-2 fs-md-4 mb-2`,children:`Compact map section with studio details.`}),(0,M.jsx)(`p`,{className:`contact-map-copy mb-0`,children:`The map stays on the page, but the section is shorter and easier to scan now.`})]}),(0,M.jsx)(`div`,{className:`col-lg-4 d-flex justify-content-lg-end`,children:(0,M.jsx)(`a`,{className:`btn btn-dark rounded-0 px-4 py-3 fw-bold text-uppercase`,href:`https://www.google.com/maps/search/Mumbai,+Maharashtra,+India`,target:`_blank`,rel:`noreferrer`,children:`Open In Google Maps`})})]}),(0,M.jsx)(`div`,{className:`contact-detail-grid mb-4`,children:ur.map(e=>(0,M.jsxs)(`div`,{className:`contact-detail-card`,children:[(0,M.jsx)(`p`,{className:`contact-detail-label`,children:e.label}),(0,M.jsx)(`p`,{className:`contact-detail-value`,children:e.value}),(0,M.jsx)(`p`,{className:`contact-detail-copy`,children:e.copy})]},e.label))}),(0,M.jsx)(`iframe`,{className:`contact-map-frame`,title:`Hub PhoenixMedia Editors location map`,src:`https://www.google.com/maps?q=Mumbai%2C%20Maharashtra%2C%20India&z=11&output=embed`,loading:`lazy`,referrerPolicy:`no-referrer-when-downgrade`,allowFullScreen:!0})]})})})]})})}var pr=(e,t,n)=>Math.min(n,Math.max(t,e));function mr({before:e,after:t,compareValue:n,onChange:r,serviceLabel:i,sampleName:a}){let o=(0,x.useRef)(null),s=(0,x.useRef)(!1),[c,l]=(0,x.useState)(!1),[u,d]=(0,x.useState)(!1),f=(0,x.useCallback)(e=>{let t=o.current?.getBoundingClientRect();if(!t)return;let i=(e-t.left)/t.width*100;i=pr(i,0,100),Math.abs(i-n)>.5&&r(i)},[n,r]),p=(0,x.useCallback)(e=>{e.preventDefault(),s.current=!0,e.currentTarget.setPointerCapture(e.pointerId),f(e.clientX)},[f]),m=(0,x.useCallback)(e=>{s.current&&(e.preventDefault(),f(e.clientX))},[f]),h=(0,x.useCallback)(e=>{s.current=!1,e.currentTarget.hasPointerCapture?.(e.pointerId)&&e.currentTarget.releasePointerCapture(e.pointerId)},[]),g=(0,x.useCallback)(e=>{e.key===`ArrowLeft`&&(e.preventDefault(),r(pr(n-5,0,100))),e.key===`ArrowRight`&&(e.preventDefault(),r(pr(n+5,0,100))),e.key===`Home`&&(e.preventDefault(),r(0)),e.key===`End`&&(e.preventDefault(),r(100))},[n,r]),_=(0,x.useCallback)(e=>{if(!s.current)return;e.preventDefault();let t=e.touches[0];t&&f(t.clientX)},[f]);return(0,x.useEffect)(()=>{if(s.current)return window.addEventListener(`touchmove`,_,{passive:!1}),window.addEventListener(`touchend`,h),()=>{window.removeEventListener(`touchmove`,_),window.removeEventListener(`touchend`,h)}},[h,_]),(0,M.jsxs)(`div`,{className:`service-compare-shell h-100`,children:[(0,M.jsxs)(`div`,{ref:o,className:`service-compare-stage position-relative overflow-hidden ${s.current?`grabbing`:c?`grab`:``}`,onPointerDown:p,onPointerMove:m,onPointerUp:h,onPointerCancel:h,onKeyDown:g,onMouseEnter:()=>l(!0),onMouseLeave:()=>l(!1),onFocus:()=>d(!0),onBlur:()=>d(!1),role:`slider`,tabIndex:0,"aria-label":`${i} before and after comparison. Use left and right arrow keys to adjust the split view.`,"aria-valuemin":0,"aria-valuemax":100,"aria-valuenow":Math.round(n),style:{aspectRatio:`4 / 3`},children:[(0,M.jsx)(`img`,{className:`w-100 h-100 service-compare-image`,src:t,alt:`${i} after editing`,loading:`eager`}),(0,M.jsx)(`div`,{className:`position-absolute top-0 start-0 w-100 h-100`,style:{clipPath:`inset(0 ${100-n}% 0 0)`},children:(0,M.jsx)(`img`,{className:`w-100 h-100 service-compare-image`,src:e,alt:`${i} before editing`,loading:`eager`})}),(0,M.jsx)(`div`,{className:`service-compare-line`,style:{left:`${n}%`},"aria-hidden":`true`,children:(0,M.jsx)(`div`,{className:`service-compare-line-glow`})}),(0,M.jsx)(`div`,{className:`service-compare-handle position-absolute top-50 ${s.current?`dragging`:``}`,style:{left:`${n}%`},"aria-hidden":`true`,children:(0,M.jsxs)(`svg`,{className:`service-compare-handle-icon`,viewBox:`0 0 24 24`,width:`20`,height:`20`,stroke:`currentColor`,strokeWidth:`2`,fill:`none`,strokeLinecap:`round`,strokeLinejoin:`round`,children:[(0,M.jsx)(`path`,{d:`M8 5l-5 7 5 7`}),(0,M.jsx)(`path`,{d:`M16 5l5 7-5 7`})]})}),(0,M.jsxs)(`div`,{className:`service-compare-caption`,children:[(0,M.jsx)(`span`,{className:`service-compare-caption-service`,children:i}),(0,M.jsx)(`span`,{className:`service-compare-caption-dot`}),(0,M.jsx)(`span`,{children:a}),(0,M.jsx)(`span`,{className:`service-compare-caption-hint`,children:`Drag to compare`})]})]}),(0,M.jsx)(`style`,{jsx:!0,children:`
        .service-compare-shell {
          position: relative;
          width: 100%;
        }

        .service-compare-stage {
          border-radius: 24px;
          cursor: ew-resize;
          touch-action: pan-y pinch-zoom;
          user-select: none;
          background: linear-gradient(135deg, #2a1f25 0%, #1a1217 100%);
          box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.25), 0 0 0 1px rgba(255, 255, 255, 0.1);
          outline: none;
          transition: box-shadow 0.2s ease;
        }

        .service-compare-stage:focus-visible {
          box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.25), 0 0 0 3px rgba(249, 92, 25, 0.5);
        }

        .service-compare-stage.grab {
          cursor: grab;
        }

        .service-compare-stage.grabbing {
          cursor: grabbing;
        }

        .service-compare-image {
          pointer-events: none;
          object-fit: scale-down;
          // object-position: center top;
          transition: filter 0.2s ease;
        }

        .service-compare-line {
          position: absolute;
          top: 0;
          height: 100%;
          width: 3px;
          background: linear-gradient(180deg, rgba(255,255,255,0.9) 0%, #ffffff 50%, rgba(255,255,255,0.9) 100%);
          box-shadow: 0 0 20px rgba(0, 0, 0, 0.3);
          transform: translateX(-50%);
          will-change: left;
        }

        .service-compare-line-glow {
          position: absolute;
          top: 0;
          left: 50%;
          width: 20px;
          height: 100%;
          background: radial-gradient(ellipse at center, rgba(255,255,255,0.4) 0%, transparent 80%);
          transform: translateX(-50%);
          pointer-events: none;
        }

        .service-compare-handle {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 56px;
          height: 56px;
          border-radius: 50%;
          background: linear-gradient(135deg, #ffffff 0%, #f5f5f5 100%);
          border: 2px solid rgba(255, 105, 147, 0.3);
          box-shadow: 0 8px 28px rgba(0, 0, 0, 0.28), 0 0 0 4px rgba(255, 255, 255, 0.5);
          transform: translate(-50%, -50%);
          transition: all 0.2s cubic-bezier(0.2, 0.9, 0.4, 1.1);
          cursor: ew-resize;
          will-change: left;
        }

        .service-compare-handle::before {
          content: '';
          position: absolute;
          top: -8px;
          left: -8px;
          right: -8px;
          bottom: -8px;
          border-radius: 50%;
          background: rgba(255, 105, 147, 0.15);
          opacity: 0;
          transition: opacity 0.2s ease;
        }

        .service-compare-handle:hover::before,
        .service-compare-handle.dragging::before {
          opacity: 1;
        }

        .service-compare-handle.dragging {
          transform: translate(-50%, -50%) scale(1.08);
          box-shadow: 0 12px 32px rgba(0, 0, 0, 0.35), 0 0 0 6px rgba(255, 105, 147, 0.4);
        }

        .service-compare-handle-icon {
          color: #ff6993;
          transition: transform 0.2s ease;
        }

        .service-compare-handle:hover .service-compare-handle-icon {
          transform: scale(1.1);
        }

        .service-compare-caption {
          position: absolute;
          left: 50%;
          bottom: -52px;
          transform: translateX(-50%);
          display: inline-flex;
          align-items: center;
          gap: 0.75rem;
          padding: 0.6rem 1.25rem;
          border-radius: 60px;
          background: #ffffff;
          box-shadow: 0 12px 28px rgba(0, 0, 0, 0.12);
          color: #5f4f59;
          font-size: 0.75rem;
          font-weight: 600;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          white-space: nowrap;
          border: 1px solid #eee;
        }

        .service-compare-caption-service {
          color: #ff6993;
        }

        .service-compare-caption-dot {
          width: 5px;
          height: 5px;
          border-radius: 50%;
          background: #ddd;
        }

        .service-compare-caption-hint {
          font-size: 0.65rem;
          color: #999;
          font-weight: 400;
          letter-spacing: 0;
          background: #f5f5f5;
          padding: 0.2rem 0.6rem;
          border-radius: 20px;
          margin-left: 0.25rem;
        }

        @media (max-width: 767.98px) {
          .service-compare-stage {
            border-radius: 18px;
          }

          .service-compare-handle {
            width: 48px;
            height: 48px;
          }

          .service-compare-caption {
            bottom: -44px;
            padding: 0.45rem 1rem;
            font-size: 0.65rem;
            gap: 0.5rem;
          }

          .service-compare-caption-hint {
            display: none;
          }
        }
      `})]})}var hr=[{id:`wedding`,label:`Wedding`,cover:`/assets/img/wedding/cover.jpg`,eyebrow:`Wedding Photo Editing Services`,title:`Complete wedding photo editing support for high-volume galleries and polished album delivery.`,description:`Built for wedding photographers who need reliable, consistent editing across full events, portraits, and album-ready selections.`,includes:[`Culling`,`Color Correction`,`Exposure Adjustment`,`Cropping & Straightening`,`Skin Retouching`,`Noise Reduction`,`Lightroom Preset Application`,`Album Editing`],samples:[{name:`Ceremony Glow`,before:`/assets/img/wedding/before-2.jpg`,after:`/assets/img/wedding/after-2.jpg`,detail:`/assets/img/wedding/after-2.jpg`},{name:`Bride Portrait`,before:`/assets/img/wedding/before-3.jpg`,after:`/assets/img/wedding/after-3.jpg`,detail:`/assets/img/wedding/after-3.jpg`}]},{id:`fashion-beauty`,label:`Fashion & Beauty`,cover:`/assets/img/Fashion & Beauty/Collage_Fotor67.jpg`,eyebrow:`Fashion & Beauty Retouching`,title:`High-end fashion and beauty retouching with refined detail and magazine-level finish.`,description:`Designed for editorials, campaigns, and beauty portraits that need premium skin work, tonal control, and polished final delivery.`,includes:[`High-End Skin Retouching`,`Frequency Separation`,`Dodge & Burn`,`Hair Retouching`,`Blemish Removal`,`Color Grading`,`Magazine-Level Retouching`],samples:[{name:`Beauty Detail`,before:`/assets/img/Fashion & Beauty/before-1.jpg`,after:`/assets/img/Fashion & Beauty/after-1.jpg`,detail:`/assets/img/Fashion & Beauty/after-1.jpg`},{name:`Editorial Tone`,before:`/assets/img/Fashion & Beauty/before-2.jpg`,after:`/assets/img/Fashion & Beauty/after-2.jpg`,detail:`/assets/img/Fashion & Beauty/after-2.jpg`}]},{id:`headshots`,label:`Headshots`,cover:`/assets/img/Headshot/after-4.jpg`,eyebrow:`Headshot & Portrait Retouching`,title:`Professional portrait retouching that keeps headshots clean, confident, and natural.`,description:`Ideal for studio portraits, business headshots, and personal branding images that need careful cleanup without losing authenticity.`,includes:[`Skin Retouching`,`Teeth Whitening`,`Eye Enhancement`,`Stray Hair Removal`,`Background Cleanup`,`Object Removal`],samples:[{name:`Studio Headshot`,before:`/assets/img/Headshot/before-3.jpg`,after:`/assets/img/Headshot/after-3.jpg`,detail:`/assets/img/Headshot/after-3.jpg`},{name:`Clean Portrait`,before:`/assets/img/Headshot/before-4.jpg`,after:`/assets/img/Headshot/after-4.jpg`,detail:`/assets/img/Headshot/after-4.jpg`}]},{id:`ecommerce`,label:`Ecommerce`,cover:`/assets/img/Product/after-2.jpg`,eyebrow:`Product & Ecommerce Photo Editing`,title:`Clean, conversion-focused product editing for catalogs, stores, and marketplace listings.`,description:`Perfect for ecommerce brands that need consistent product presentation, clean backgrounds, and sharp polished results.`,includes:[`Clipping Path`,`Background Removal`,`Shadow Creation`,`Reflection Effects`,`Color Correction`,`Product Retouching`],samples:[{name:`Catalog Cleanup`,before:`/assets/img/Product/before-1.jpg`,after:`/assets/img/Product/after-1.jpg`,detail:`/assets/img/Product/after-1.jpg`},{name:`Color Match`,before:`/assets/img/Product/before-2.jpg`,after:`/assets/img/Product/after-2.jpg`,detail:`/assets/img/Product/after-2.jpg`}]},{id:`real-estate`,label:`Real Estate`,cover:`/assets/img/real-estate/after-1.jpeg`,eyebrow:`Real Estate Photo Editing`,title:`Clean real estate editing for brighter interiors, balanced windows, and listing-ready property images.`,description:`Built for property photographers who need consistent edits that make interiors and exteriors look polished, natural, and ready to publish.`,includes:[`HDR Blending`,`Window Pull`,`Sky Replacement`,`Exposure Correction`,`Color Balance`,`Perspective Correction`],samples:[{name:`Interior Balance`,before:`/assets/img/real-estate/before-1.jpeg`,after:`/assets/img/real-estate/after-1.jpeg`,detail:`/assets/img/real-estate/after-1.jpeg`},{name:`Listing Finish`,before:`/assets/img/real-estate/before-2.jpeg`,after:`/assets/img/real-estate/after-2.jpeg`,detail:`/assets/img/real-estate/after-2.jpeg`}]}],gr=[{title:`Send a small RAW set`,copy:`Choose a few images that represent your usual lighting, colors, and client expectations.`}],_r=[{label:`Style Match`,copy:`We build the sample around your preferred color, retouching, and overall finishing style.`},{label:`Clear Workflow`,copy:`You get a simple handoff and review process before committing to a full editing schedule.`},{label:`Low-Risk Start`,copy:`Test the quality first, then decide when you are ready to send larger or recurring batches.`}],vr=[{stat:`Since 2017`,title:`Established Workflow`,copy:`A proven editing partner shaped by years of day-to-day production support for photographers.`},{stat:`35 Editors`,title:`Dedicated Team`,copy:`Enough editing capacity to support volume while keeping the work consistent and organized.`},{stat:`Style Match`,title:`Consistent Results`,copy:`We follow your preferred look so every gallery, portrait, or product set feels cohesive.`},{stat:`Fast TAT`,title:`Reliable Turnaround`,copy:`Delivery windows stay clear and practical, helping you plan client deadlines with confidence.`}],yr=[`Wedding photographers`,`Portrait studios`,`Beauty teams`,`Ecommerce brands`,`Real estate photographers`,`Content creators`];function br(){let[e,t]=(0,x.useState)(hr[0].id),[n,r]=(0,x.useState)(0),[i,a]=(0,x.useState)(50),o=hr.find(t=>t.id===e)??hr[0],s=o.samples[n]??o.samples[0],c=e=>{t(e),r(0),a(50)},l=e=>{r(e),a(50)};return(0,M.jsx)(Yn,{title:`Hub PhoenixMedia Editors | Professional Photo & Video Editing Services`,children:(0,M.jsxs)(`div`,{children:[(0,M.jsx)(`style`,{children:`
          .hero-section {
            position: relative;
            overflow: hidden;
            display: flex;
            align-items: flex-start;
            padding: 0.75rem 0 2rem;
            background:
              radial-gradient(circle at 14% 18%, rgba(245, 147, 0, 0.16) 0%, rgba(245, 147, 0, 0) 34%),
              radial-gradient(circle at 82% 16%, rgba(17, 17, 17, 0.08) 0%, rgba(17, 17, 17, 0) 28%),
              linear-gradient(180deg, #fffaf3 0%, #ffffff 48%, #f5f2ec 100%);
          }
          .hero-section::before {
            content: '';
            position: absolute;
            top: -5rem;
            left: -5rem;
            width: 20rem;
            height: 20rem;
            border-radius: 999px;
            background: radial-gradient(circle, rgba(245, 147, 0, 0.22) 0%, rgba(245, 147, 0, 0) 72%);
            filter: blur(10px);
            animation: heroGlowDrift 11s ease-in-out infinite alternate;
            pointer-events: none;
          }
          .hero-section::after {
            content: '';
            position: absolute;
            right: -4rem;
            bottom: -5rem;
            width: 18rem;
            height: 18rem;
            border-radius: 999px;
            background: radial-gradient(circle, rgba(17, 17, 17, 0.1) 0%, rgba(17, 17, 17, 0) 72%);
            filter: blur(10px);
            animation: heroGlowDrift 14s ease-in-out infinite alternate-reverse;
            pointer-events: none;
          }
          .hero-copy-shell {
            position: relative;
            z-index: 1;
            width: 100%;
            margin: 0 auto;
          }
          .hero-copy-block {
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: flex-start;
            gap: 0.65rem;
            text-align: center;
            animation: heroFadeUp 0.9s ease both;
          }
          .hero-company {
            margin: 0;
            color: #111111;
            font-size: 70px;
            font-weight: 700;
            line-height: 0.98;
            letter-spacing: -0.05em;
            text-wrap: balance;
          }
          .hero-headline {
            max-width: 64rem;
            margin: 0;
            color: #262626;
            font-size: 20px;
            font-weight: 600;
            line-height: 1.18;
            letter-spacing: -0.02em;
            text-wrap: balance;
          }
          .hero-description {
            max-width: 48rem;
            margin: 0;
            color: #5b5b5b;
            font-size: 14PX;
            line-height: 1.68;
            text-wrap: auto;
          }
          .hero-actions {
            display: flex;
            flex-wrap: wrap;
            gap: 0.9rem;
            justify-content: center;
            align-items: center;
            margin-top: 1rem;
          }
          .hero-meta {
            margin-top: 0.4rem;
            color: #6d7179;
            font-size: 0.82rem;
            font-weight: 700;
            letter-spacing: 0.18em;
            text-transform: uppercase;
            text-align: center;
            text-wrap: balance;
          }
          .hero-button {
            position: relative;
            overflow: hidden;
            min-width: 12.75rem;
            border-radius: 999px;
            transition: transform 0.22s ease, box-shadow 0.22s ease, background 0.22s ease, color 0.22s ease, border-color 0.22s ease;
          }
          .hero-button::before {
            content: '';
            position: absolute;
            inset: 0;
            background: linear-gradient(120deg, rgba(255, 255, 255, 0) 18%, rgba(255, 255, 255, 0.34) 50%, rgba(255, 255, 255, 0) 82%);
            transform: translateX(-145%);
            animation: heroButtonSweep 5.1s ease-in-out infinite;
            pointer-events: none;
          }
          .hero-button:hover,
          .hero-button:focus-visible {
            transform: translateY(-4px) scale(1.01);
          }
          .hero-button-primary {
            background: #f59300;
            border-color: #f59300;
            color: #111111;
            box-shadow: 0 18px 34px rgba(245, 147, 0, 0.24);
            animation: heroPrimaryPulse 3.4s ease-in-out 1s infinite;
          }
          .hero-button-primary:hover,
          .hero-button-primary:focus-visible {
            color: #111111;
            box-shadow: 0 24px 40px rgba(245, 147, 0, 0.3);
          }
          .hero-button-secondary {
            border-color: rgba(17, 17, 17, 0.16);
            background: rgba(255, 255, 255, 0.82);
            color: #111111;
            box-shadow: 0 14px 28px rgba(17, 17, 17, 0.08);
            backdrop-filter: blur(10px);
            animation: heroSecondaryShake 4.8s ease-in-out 1.7s infinite;
          }
          .hero-button-secondary:hover,
          .hero-button-secondary:focus-visible {
            background: #111111;
            border-color: #111111;
            color: #ffffff;
            box-shadow: 0 18px 32px rgba(17, 17, 17, 0.16);
          }
          .hero-video-shell {
            width: 100%;
            // max-width: 48rem;
            margin: 0.8rem auto 0;
            animation: heroFadeUp 1.05s ease 0.12s both;
          }
          .hero-video-frame {
            position: relative;
            overflow: hidden;
            aspect-ratio: 16 / 9;
            border-radius: 1.4rem;
            background: #0f0f10;
            box-shadow: 0 30px 64px rgba(20, 14, 17, 0.16);
          }
          .hero-video {
            width: 100%;
            height: 100%;
            display: block;
            object-fit: cover;
          }
          @keyframes heroFadeUp {
            from {
              opacity: 0;
              transform: translateY(32px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }
          @keyframes heroGlowDrift {
            from {
              transform: translate3d(0, 0, 0) scale(1);
            }
            to {
              transform: translate3d(1rem, 1.3rem, 0) scale(1.08);
            }
          }
          @keyframes heroButtonSweep {
            0%, 64%, 100% {
              transform: translateX(-145%);
            }
            76% {
              transform: translateX(145%);
            }
          }
          @keyframes heroPrimaryPulse {
            0%, 100% {
              transform: translateY(0) scale(1);
              box-shadow: 0 18px 34px rgba(245, 147, 0, 0.24);
            }
            50% {
              transform: translateY(-2px) scale(1.025);
              box-shadow: 0 24px 42px rgba(245, 147, 0, 0.32);
            }
          }
          @keyframes heroSecondaryShake {
            0%, 100% {
              transform: translateX(0);
            }
            4% {
              transform: translateX(-2px);
            }
            8% {
              transform: translateX(2px);
            }
            12% {
              transform: translateX(-1px);
            }
            16% {
              transform: translateX(1px);
            }
            20% {
              transform: translateX(0);
            }
          }
          .about-support-card {
            background: linear-gradient(180deg, #111111 0%, #1f1a1d 100%);
          }
          .about-mini-stat {
            border: 1px solid rgba(255, 255, 255, 0.08);
            background: rgba(255, 255, 255, 0.04);
          }
          .about-mini-stat-value {
            color: #ffffff;
            font-size: clamp(1.6rem, 3vw, 2.4rem);
            font-weight: 700;
            line-height: 1;
          }
          .about-mini-stat-copy {
            color: rgba(255, 255, 255, 0.72);
          }
          .about-workflow-card {
            border-left: 4px solid #f59300;
          }
          .service-preview-card {
            position: relative;
            min-height: 116px;
            border-radius: 0;
            transition: transform 0.2s ease, box-shadow 0.2s ease, background 0.2s ease;
          }
          .service-preview-card:hover {
            transform: translateY(-2px);
          }
          .service-preview-card.is-active {
            box-shadow: 0 18px 38px rgba(17, 17, 17, 0.14);
          }
          .service-preview-thumb {
            position: absolute;
            top: 0.85rem;
            right: 0.85rem;
            width: 3.6rem;
            aspect-ratio: 1 / 1;
            overflow: hidden;
            border-radius: 0.9rem;
            border: 1px solid rgba(255, 255, 255, 0.28);
            box-shadow: 0 10px 20px rgba(0, 0, 0, 0.12);
          }
          .service-preview-copy.has-thumb {
            padding-right: 4.75rem;
          }
          .service-preview-status {
            letter-spacing: 0.12em;
          }
          .service-compare-shell {
            position: relative;
          }
          .service-compare-stage {
            border-radius: 20px;
            cursor: ew-resize;
            touch-action: pan-y;
            user-select: none;
            background: #ddd0d8;
            box-shadow: 0 20px 44px rgba(38, 24, 34, 0.16);
            outline: none;
          }
          .service-compare-stage:focus-visible {
            box-shadow: 0 20px 44px rgba(38, 24, 34, 0.16), 0 0 0 4px rgba(249, 92, 25, 0.22);
          }
          .service-compare-line {
            position: absolute;
            top: 0;
            height: 100%;
            width: 2px;
            background: rgba(255, 255, 255, 0.98);
            box-shadow: 0 0 0 1px rgba(255, 255, 255, 0.18);
          }
          .service-compare-handle {
            display: inline-flex;
            align-items: center;
            justify-content: center;
            gap: 0.25rem;
            width: 50px;
            height: 50px;
            border-radius: 999px;
            background: rgba(255, 255, 255, 0.96);
            border: 3px solid #ffffff;
            box-shadow: 0 10px 30px rgba(55, 30, 44, 0.2);
          }
          .service-compare-arrow {
            font-size: 1rem;
            line-height: 1;
            color: #ffffff;
            font-weight: 700;
            width: 14px;
            height: 14px;
            border-radius: 999px;
            background: rgba(255, 105, 147, 0.7);
            display: inline-flex;
            align-items: center;
            justify-content: center;
          }
          .service-compare-center-line {
            width: 2px;
            height: 20px;
            border-radius: 999px;
            background: rgba(255, 105, 147, 0.76);
          }
          .service-compare-label {
            display: inline-flex;
            align-items: center;
            justify-content: center;
            min-height: 44px;
            padding: 0.75rem 1.55rem;
            border-radius: 0;
            background: rgba(255, 255, 255, 0.94);
            color: #54464e;
            font-size: 0.9rem;
            font-weight: 500;
            letter-spacing: 0.02em;
            white-space: nowrap;
            box-shadow: 0 14px 30px rgba(50, 24, 39, 0.14);
          }
          .service-compare-label-right {
            background: rgba(255, 255, 255, 0.82);
          }
          .service-compare-caption {
            position: absolute;
            left: 50%;
            bottom: -40px;
            transform: translateX(-50%);
            display: inline-flex;
            align-items: center;
            gap: 0.55rem;
            padding: 0.65rem 1rem;
            border-radius: 999px;
            background: #ffffff;
            box-shadow: 0 14px 30px rgba(52, 29, 43, 0.12);
            color: #5f4f59;
            font-size: 0.72rem;
            font-weight: 700;
            letter-spacing: 0.12em;
            text-transform: uppercase;
          }
          .service-compare-caption-service {
            color: #20161c;
          }
          .service-compare-caption-dot {
            width: 6px;
            height: 6px;
            border-radius: 999px;
            background: #ff7ea8;
          }
          .free-trial-pillar-card {
            height: 100%;
            padding: 1rem;
            border: 1px solid rgba(255, 255, 255, 0.12);
            background: rgba(255, 255, 255, 0.05);
          }
          .free-trial-pillar-label {
            margin-bottom: 0.55rem;
            color: #f8b24f;
            font-size: 0.72rem;
            font-weight: 800;
            letter-spacing: 0.16em;
            text-transform: uppercase;
          }
          .free-trial-pillar-copy {
            margin-bottom: 0;
            color: rgba(255, 255, 255, 0.76);
            line-height: 1.7;
          }
          .free-trial-step-card {
            height: 100%;
            padding: 1.1rem;
            border: 1px solid rgba(255, 255, 255, 0.12);
            background: rgba(255, 255, 255, 0.04);
          }
          .free-trial-step-number {
            display: inline-flex;
            align-items: center;
            justify-content: center;
            min-width: 3.25rem;
            margin-bottom: 0.8rem;
            padding: 0.45rem 0.7rem;
            background: rgba(245, 147, 0, 0.14);
            color: #f8b24f;
            font-size: 0.7rem;
            font-weight: 800;
            letter-spacing: 0.16em;
            text-transform: uppercase;
          }
          .free-trial-step-title {
            margin-bottom: 0.55rem;
            color: #ffffff;
            font-size: 1.08rem;
          }
          .free-trial-step-copy {
            margin-bottom: 0;
            color: rgba(255, 255, 255, 0.76);
            line-height: 1.7;
          }
          .free-trial-note {
            border: 1px solid rgba(245, 147, 0, 0.22);
            background: linear-gradient(135deg, rgba(245, 147, 0, 0.14), rgba(255, 255, 255, 0.04));
          }
          .why-stay-intro {
            max-width: 32rem;
            margin-bottom: 1.25rem;
            color: #5d5d5d;
            line-height: 1.75;
          }
          .why-stay-card {
            height: 100%;
            padding: 1rem;
            border: 1px solid #e7e7e7;
            background: #f8f8f8;
            transition: transform 0.2s ease, box-shadow 0.2s ease;
          }
          .why-stay-card:hover {
            transform: translateY(-2px);
            box-shadow: 0 16px 32px rgba(17, 17, 17, 0.08);
          }
          .why-stay-card-kicker {
            color: #8a8a8a;
            font-size: 0.66rem;
            font-weight: 800;
            letter-spacing: 0.16em;
            text-transform: uppercase;
          }
          .why-stay-card-stat {
            display: inline-flex;
            align-items: center;
            justify-content: center;
            padding: 0.38rem 0.7rem;
            background: #111111;
            color: #f8b24f;
            font-size: 0.66rem;
            font-weight: 800;
            letter-spacing: 0.14em;
            text-transform: uppercase;
          }
          .why-stay-card-title {
            margin-bottom: 0.45rem;
            color: #111111;
            font-size: 1.04rem;
          }
          .why-stay-card-copy {
            margin-bottom: 0;
            color: #5d5d5d;
            line-height: 1.65;
          }
          .why-stay-audience {
            display: flex;
            flex-wrap: wrap;
            gap: 0.6rem;
            margin-top: 1rem;
          }
          .why-stay-audience-chip {
            display: inline-flex;
            align-items: center;
            padding: 0.55rem 0.85rem;
            border: 1px solid rgba(255, 255, 255, 0.14);
            background: rgba(255, 255, 255, 0.06);
            color: #ffffff;
            font-size: 0.74rem;
            font-weight: 600;
          }
          @media (min-width: 992px) {
            .hero-company,
            .hero-headline {
              white-space: nowrap;
            }
          }
          @media (max-width: 767.98px) {
            .hero-section {
              padding-top: 0.5rem;
              padding-bottom: 2.5rem;
            }
            .hero-copy-block {
              gap: 0.55rem;
              padding-top: 0.35rem;
            }
            .hero-company {
              font-size: clamp(2.35rem, 11.5vw, 3.7rem);
              line-height: 0.94;
              white-space: normal;
            }
            .hero-headline {
              max-width: 100%;
              font-size: clamp(1.08rem, 4.9vw, 1.45rem);
              line-height: 1.24;
              white-space: normal;
            }
            .hero-description {
              font-size: 0.95rem;
              line-height: 1.62;
            }
            .hero-actions {
              width: 100%;
              flex-direction: column;
              gap: 0.8rem;
            }
            .hero-meta {
              font-size: 0.7rem;
              letter-spacing: 0.14em;
              line-height: 1.7;
            }
            .hero-button {
              width: 100%;
            }
            .hero-video-shell {
              max-width: 100%;
              margin-top: 1rem;
            }
            .hero-video-frame {
              border-radius: 1.1rem;
            }
            .service-compare-stage {
              border-radius: 16px;
            }
            .service-compare-handle {
              width: 46px;
              height: 46px;
            }
            .service-compare-label {
              min-height: 38px;
              padding: 0.6rem 1.1rem;
              font-size: 0.82rem;
            }
            .service-compare-caption {
              bottom: -34px;
              padding: 0.55rem 0.8rem;
              font-size: 0.64rem;
            }
            .free-trial-pillar-card,
            .free-trial-step-card,
            .why-stay-card {
              padding: 0.95rem;
            }
            .free-trial-step-title,
            .why-stay-card-title {
              font-size: 1rem;
            }
          }
          @media (prefers-reduced-motion: reduce) {
            .hero-section::before,
            .hero-section::after,
            .hero-copy-block,
            .hero-video-shell,
            .hero-button,
            .hero-button::before {
              animation: none !important;
            }
            .hero-button,
            .hero-button:hover,
            .hero-button:focus-visible {
              transition: none;
              transform: none;
            }
          }
        `}),(0,M.jsxs)(tr,{activePath:`/`,children:[(0,M.jsx)(`section`,{className:`hero-section`,children:(0,M.jsxs)(`div`,{className:`container px-md-5`,children:[(0,M.jsx)(`div`,{className:`hero-copy-shell`,children:(0,M.jsxs)(`div`,{className:`hero-copy-block`,children:[(0,M.jsx)(`h1`,{className:`hero-company`,children:`Hub PhoenixMedia Editors`}),(0,M.jsx)(`p`,{className:`hero-headline`,children:`Professional Photo & Video Editing Services for Photographers Worldwide`}),(0,M.jsx)(`p`,{className:`hero-description`,children:`Giving you time to focus on what matters most — while we handle your editing with precision, consistency, and care.`}),(0,M.jsxs)(`div`,{className:`hero-actions`,children:[(0,M.jsx)(j,{className:`btn hero-button hero-button-primary px-4 px-md-5 py-3 fw-bold text-uppercase`,to:`/contact`,children:`Start Free Trial`}),(0,M.jsx)(j,{className:`btn hero-button hero-button-secondary px-4 px-md-5 py-3 fw-bold text-uppercase`,to:`/portfolio`,children:`View Services`})]}),(0,M.jsx)(`p`,{className:`hero-meta`,children:`Established 2017 | Team of 35 editors and retouchers | Trusted worldwide`})]})}),(0,M.jsx)(`div`,{className:`hero-video-shell`,children:(0,M.jsx)(`div`,{className:`hero-video-frame`,children:(0,M.jsx)(`video`,{className:`hero-video`,src:`/assets/img/home/roadtrip_1.mp4`,autoPlay:!0,loop:!0,muted:!0,playsInline:!0,preload:`auto`,"aria-label":`Hub PhoenixMedia editing showcase video`})})})]})}),(0,M.jsx)(`section`,{className:`pt-4 pt-md-6 pb-5 pb-md-6 overflow-hidden`,id:`about`,children:(0,M.jsx)(`div`,{className:`container px-md-5`,children:(0,M.jsxs)(`div`,{className:`row g-4 g-lg-5 align-items-stretch`,children:[(0,M.jsx)(`div`,{className:`col-lg-5`,children:(0,M.jsxs)(`div`,{className:`about-support-card text-white p-4 p-md-5 shadow-sm h-100 d-flex flex-column`,children:[(0,M.jsxs)(`div`,{className:`mb-4`,children:[(0,M.jsx)(`p`,{className:`text-warning text-uppercase fw-bold mb-2`,children:`Trusted Since`}),(0,M.jsx)(`h2`,{className:`display-4 mb-3 lh-1 text-white`,children:`2017`}),(0,M.jsx)(`p`,{className:`text-300 mb-0`,children:`Consistent editing support for photographers, studios, and creative teams that need reliable post-production without losing their style.`})]}),(0,M.jsxs)(`div`,{className:`row g-3`,children:[(0,M.jsx)(`div`,{className:`col-sm-6`,children:(0,M.jsxs)(`div`,{className:`about-mini-stat p-3 p-md-4 h-100`,children:[(0,M.jsx)(`p`,{className:`text-warning text-uppercase fw-bold fs--2 mb-2`,children:`Team Strength`}),(0,M.jsx)(`p`,{className:`about-mini-stat-value mb-2`,children:`35`}),(0,M.jsx)(`p`,{className:`about-mini-stat-copy mb-0`,children:`Editors and retouchers focused on consistent delivery.`})]})}),(0,M.jsx)(`div`,{className:`col-sm-6`,children:(0,M.jsxs)(`div`,{className:`about-mini-stat p-3 p-md-4 h-100`,children:[(0,M.jsx)(`p`,{className:`text-warning text-uppercase fw-bold fs--2 mb-2`,children:`Global Support`}),(0,M.jsx)(`p`,{className:`about-mini-stat-value mb-2`,children:`24/7`}),(0,M.jsx)(`p`,{className:`about-mini-stat-copy mb-0`,children:`Fast communication for clients across different time zones.`})]})}),(0,M.jsx)(`div`,{className:`col-12`,children:(0,M.jsxs)(`div`,{className:`bg-white text-dark p-3 p-md-4 shadow-sm about-workflow-card`,children:[(0,M.jsx)(`p`,{className:`text-warning text-uppercase fw-bold fs--2 mb-2`,children:`Workflow Fit`}),(0,M.jsx)(`h3`,{className:`mb-2`,children:`Built around your editing style and delivery process.`}),(0,M.jsx)(`p`,{className:`text-700 mb-0`,children:`From wedding batches to premium retouching, we shape the workflow around your look, deadlines, and client expectations.`})]})})]})]})}),(0,M.jsxs)(`div`,{className:`col-lg-7`,children:[(0,M.jsx)(`p`,{className:`text-warning text-uppercase fw-bold mb-2`,children:`About Us`}),(0,M.jsx)(`h2`,{className:`fs-3 fs-md-5 mb-4`,children:`Professional editing support built for photographers who need quality, speed, and consistency.`}),(0,M.jsx)(`p`,{className:`text-300 mb-3`,children:`Hub PhoenixMedia Editors is a professional photo and video editing company based in Mumbai, India, serving photographers and studios across the globe.`}),(0,M.jsx)(`p`,{className:`text-300 mb-4`,children:`Established in 2017, our team has built a strong reputation for tailored editing, dependable turnaround, and results that stay true to each client's style.`}),(0,M.jsxs)(`div`,{className:`row g-3 mb-4`,children:[(0,M.jsx)(`div`,{className:`col-sm-6`,children:(0,M.jsxs)(`div`,{className:`bg-light h-100 p-3 p-md-4 border-start border-4 border-warning`,children:[(0,M.jsx)(`p`,{className:`text-warning text-uppercase fw-bold fs--1 mb-2`,children:`Wedding Editors`}),(0,M.jsx)(`h3`,{className:`mb-1`,children:`20 Specialists`}),(0,M.jsx)(`p`,{className:`text-300 mb-0`,children:`Built for high-volume wedding projects with smooth, consistent delivery.`})]})}),(0,M.jsx)(`div`,{className:`col-sm-6`,children:(0,M.jsxs)(`div`,{className:`bg-light h-100 p-3 p-md-4 border-start border-4 border-dark`,children:[(0,M.jsx)(`p`,{className:`text-warning text-uppercase fw-bold fs--1 mb-2`,children:`Expert Retouchers`}),(0,M.jsx)(`h3`,{className:`mb-1`,children:`15 Specialists`}),(0,M.jsx)(`p`,{className:`text-300 mb-0`,children:`Focused on premium retouching work that still looks natural and refined.`})]})})]}),(0,M.jsxs)(`div`,{className:`bg-black text-white p-4 p-md-5`,children:[(0,M.jsx)(`p`,{className:`text-warning text-uppercase fw-bold mb-2`,children:`Our Mission`}),(0,M.jsx)(`h3`,{className:`text-white mb-3`,children:`Helping photographers save time, grow with confidence, and keep every project consistent.`}),(0,M.jsx)(`p`,{className:`text-300 mb-0`,children:`We understand the pressure of tight deadlines, large workloads, and client expectations, so we provide a complete post-production workflow tailored to your editing style.`})]})]})]})})}),(0,M.jsx)(`section`,{className:`pt-4 pt-md-5 pb-4 pb-md-5`,id:`services`,children:(0,M.jsxs)(`div`,{className:`container px-md-5`,children:[(0,M.jsx)(`div`,{className:`row justify-content-center text-center mb-4 mb-md-5`,children:(0,M.jsxs)(`div`,{className:`col-lg-8`,children:[(0,M.jsx)(`p`,{className:`text-warning text-uppercase fw-bold mb-2`,children:`Our Services`}),(0,M.jsx)(`h2`,{className:`fs-2 fs-md-5 mb-3`,children:`Interactive before and after previews for the editing work your clients care about most.`}),(0,M.jsx)(`p`,{className:`text-300 mb-0`,children:`Explore each editing category, switch previews instantly, and compare the final look with a live before and after slider.`})]})}),(0,M.jsx)(`div`,{className:`d-flex flex-wrap justify-content-center gap-2 mb-4 mb-md-5`,children:hr.map(t=>(0,M.jsx)(`button`,{type:`button`,onClick:()=>c(t.id),className:`btn rounded-0 px-3 py-2 text-uppercase fw-bold shadow-none fs--2 ${t.id===e?`btn-dark text-white`:`btn-outline-dark`}`,children:t.label},t.id))}),(0,M.jsxs)(`div`,{className:`row g-4 g-lg-5 align-items-start`,children:[(0,M.jsx)(`div`,{className:`col-lg-7`,children:(0,M.jsx)(mr,{before:s.before,after:s.after,compareValue:i,onChange:a,serviceLabel:o.label,sampleName:s.name})}),(0,M.jsx)(`div`,{className:`col-lg-5`,children:(0,M.jsxs)(`div`,{className:`bg-white border border-200 p-3 shadow-sm`,children:[(0,M.jsx)(`p`,{className:`text-warning text-uppercase fw-bold mb-2`,children:o.eyebrow}),(0,M.jsx)(`h3`,{className:`fs-2 mb-2`,children:o.title}),(0,M.jsx)(`p`,{className:`text-300 mb-2`,children:o.description}),(0,M.jsxs)(`div`,{className:`mb-3`,children:[(0,M.jsx)(`p`,{className:`text-uppercase fw-bold fs--2 text-dark mb-2`,children:`Services Include`}),(0,M.jsx)(`div`,{className:`d-flex flex-wrap gap-1`,children:o.includes.map(e=>(0,M.jsx)(`span`,{className:`bg-light border border-200 px-2 py-1 fs--2 text-dark`,children:e},e))})]}),(0,M.jsxs)(`div`,{className:`d-flex align-items-center justify-content-between mb-2`,children:[(0,M.jsx)(`p`,{className:`text-uppercase fw-bold fs--2 text-dark mb-0`,children:`Choose a preview`}),(0,M.jsxs)(`p`,{className:`text-uppercase fw-bold fs--2 text-300 mb-0`,children:[n+1,` / `,o.samples.length]})]}),(0,M.jsx)(`div`,{className:`row g-2`,children:o.samples.map((e,t)=>{let r=t===n,i=e.detail;return(0,M.jsx)(`div`,{className:`col-12`,children:(0,M.jsx)(`button`,{type:`button`,onClick:()=>l(t),className:`w-100 text-start border-0 p-0 bg-transparent`,children:(0,M.jsxs)(`div`,{className:`service-preview-card p-3 ${r?`bg-black text-white shadow-sm is-active`:`bg-light text-dark border border-200`}`,children:[i?(0,M.jsx)(`div`,{className:`service-preview-thumb`,children:(0,M.jsx)(`img`,{className:`img-fluid w-100 h-100`,style:{objectFit:`cover`},src:i,alt:`${e.name} preview`})}):null,(0,M.jsxs)(`div`,{className:`service-preview-copy ${i?`has-thumb`:``}`,children:[(0,M.jsxs)(`div`,{className:`d-flex align-items-start justify-content-between gap-2 mb-1`,children:[(0,M.jsxs)(`p`,{className:`text-uppercase fw-bold fs--2 mb-0 text-warning`,children:[`Preview `,t+1]}),r?null:(0,M.jsx)(`span`,{className:`service-preview-status text-uppercase fw-bold fs--2 flex-shrink-0 text-dark`,children:`Open`})]}),(0,M.jsx)(`h4`,{className:`fs-1 mb-1 ${r?`text-white`:`text-dark`}`,children:e.name}),(0,M.jsx)(`p`,{className:`mb-0 fs--2 ${r?`text-200`:`text-300`}`,children:r?`Loaded in the comparison slider now.`:`Tap to compare this edit.`})]})]})})},`${o.id}-${e.name}-${t}`)})})]})})]})]})}),(0,M.jsx)(`section`,{className:`pt-3 pt-md-4 pb-5 pb-md-6`,id:`free-trial`,children:(0,M.jsx)(`div`,{className:`container px-md-5`,children:(0,M.jsxs)(`div`,{className:`row g-4 g-lg-5 align-items-stretch`,children:[(0,M.jsx)(`div`,{className:`col-lg-7`,children:(0,M.jsxs)(`div`,{className:`bg-black text-white p-4 p-md-5 h-100 shadow-sm`,children:[(0,M.jsx)(`p`,{className:`text-warning text-uppercase fw-bold mb-2`,children:`Free Trial`}),(0,M.jsx)(`h2`,{className:`fs-2 fs-md-4 text-white mb-3`,children:`Risk-free start for photographers who want to check our editing quality before committing.`}),(0,M.jsx)(`p`,{className:`text-300 mb-4`,children:`We provide a free trial so you can experience our workflow, quality, and consistency before sending full batches.`}),(0,M.jsx)(`div`,{className:`row g-3 mb-3`,children:_r.map(e=>(0,M.jsx)(`div`,{className:`col-md-4`,children:(0,M.jsxs)(`div`,{className:`free-trial-pillar-card`,children:[(0,M.jsx)(`p`,{className:`free-trial-pillar-label`,children:e.label}),(0,M.jsx)(`p`,{className:`free-trial-pillar-copy`,children:e.copy})]})},e.label))}),(0,M.jsx)(`div`,{className:`row g-3`,children:gr.map((e,t)=>(0,M.jsx)(`div`,{className:`col-md-6`,children:(0,M.jsxs)(`div`,{className:`free-trial-step-card`,children:[(0,M.jsxs)(`span`,{className:`free-trial-step-number`,children:[`Step `,t+1]}),(0,M.jsx)(`h3`,{className:`free-trial-step-title`,children:e.title}),(0,M.jsx)(`p`,{className:`free-trial-step-copy`,children:e.copy})]})},e.title))}),(0,M.jsxs)(`div`,{className:`free-trial-note p-3 p-md-4 mt-4`,children:[(0,M.jsx)(`p`,{className:`text-warning text-uppercase fw-bold fs--2 mb-2`,children:`What Happens Next`}),(0,M.jsx)(`p`,{className:`text-200 mb-0`,children:`Once you are satisfied with the sample results, we continue with the same approved direction so you can send full batches with more confidence and less back-and-forth.`})]})]})}),(0,M.jsx)(`div`,{className:`col-lg-5`,children:(0,M.jsxs)(`div`,{className:`bg-white border border-200 h-100 shadow-sm overflow-hidden`,children:[(0,M.jsxs)(`div`,{className:`position-relative overflow-hidden`,style:{aspectRatio:`16 / 9`},children:[(0,M.jsx)(`img`,{className:`img-fluid w-100 h-100`,style:{objectFit:`cover`},src:`/assets/img/Fashion & Beauty/Collage_Fotor67.jpg`,alt:`Editing turnaround showcase`}),(0,M.jsxs)(`div`,{className:`position-absolute bottom-0 start-0 w-100 p-3 p-md-4`,style:{background:`linear-gradient(180deg, rgba(0,0,0,0) 0%, rgba(0,0,0,0.72) 100%)`},children:[(0,M.jsx)(`p`,{className:`text-warning text-uppercase fw-bold mb-1`,children:`Turnaround Time`}),(0,M.jsx)(`p`,{className:`text-white mb-0`,children:`Fast, dependable delivery for both regular and urgent projects.`})]})]}),(0,M.jsxs)(`div`,{className:`p-4 p-md-4`,children:[(0,M.jsxs)(`div`,{className:`bg-light border border-200 p-3 p-md-4 mb-3`,children:[(0,M.jsx)(`p`,{className:`text-uppercase fw-bold fs--2 text-dark mb-2`,children:`Standard Delivery`}),(0,M.jsx)(`h3`,{className:`mb-1`,children:`2 - 5 business days`}),(0,M.jsx)(`p`,{className:`text-300 mb-0`,children:`Reliable delivery for regular editing batches and scheduled projects.`})]}),(0,M.jsxs)(`div`,{className:`bg-black text-white p-3 p-md-4`,children:[(0,M.jsx)(`p`,{className:`text-warning text-uppercase fw-bold fs--2 mb-2`,children:`Urgent Delivery`}),(0,M.jsx)(`h3`,{className:`mb-1 text-white`,children:`50% additional charges`}),(0,M.jsx)(`p`,{className:`text-300 mb-0`,children:`Available for priority work when you need faster turnaround.`})]}),(0,M.jsxs)(`div`,{className:`d-flex gap-3 mt-3`,children:[(0,M.jsxs)(`div`,{className:`bg-light border border-200 px-3 py-2 flex-fill`,children:[(0,M.jsx)(`p`,{className:`text-uppercase fw-bold fs--2 text-warning mb-1`,children:`Workflow`}),(0,M.jsx)(`p`,{className:`mb-0 fs--1 text-dark`,children:`Simple, clear, and client-ready delivery.`})]}),(0,M.jsxs)(`div`,{className:`bg-light border border-200 px-3 py-2 flex-fill`,children:[(0,M.jsx)(`p`,{className:`text-uppercase fw-bold fs--2 text-warning mb-1`,children:`Priority`}),(0,M.jsx)(`p`,{className:`mb-0 fs--1 text-dark`,children:`Rush support available when deadlines get tight.`})]})]})]})]})})]})})}),(0,M.jsx)(`section`,{className:`pt-1 pt-md-2 pb-7 pb-md-8`,id:`why-us`,children:(0,M.jsx)(`div`,{className:`container px-md-5`,children:(0,M.jsxs)(`div`,{className:`row g-4 g-lg-5 align-items-stretch`,children:[(0,M.jsx)(`div`,{className:`col-lg-6`,children:(0,M.jsxs)(`div`,{className:`bg-black text-white p-3 p-md-4 h-100 shadow-sm`,children:[(0,M.jsx)(`div`,{className:`overflow-hidden mb-3`,style:{aspectRatio:`16 / 11`},children:(0,M.jsx)(`img`,{className:`img-fluid w-100 h-100`,style:{objectFit:`cover`},src:`/assets/img/Headshot/3.jpg`,alt:`Photo editing showcase`})}),(0,M.jsxs)(`div`,{className:`px-1 px-md-2 pb-1`,children:[(0,M.jsx)(`p`,{className:`text-warning text-uppercase fw-bold mb-2`,children:`Why Choose Us`}),(0,M.jsx)(`h2`,{className:`fs-2 fs-md-4 text-white mb-3`,children:`A dependable editing partner for photographers who care about speed, consistency, and client-ready results.`}),(0,M.jsx)(`p`,{className:`text-300 mb-0`,children:`Built for long-term creative support with reliable communication, careful file handling, and editing that stays true to your style.`})]})]})}),(0,M.jsx)(`div`,{className:`col-lg-6`,children:(0,M.jsxs)(`div`,{className:`bg-white border border-200 p-4 p-md-5 h-100 shadow-sm`,children:[(0,M.jsx)(`p`,{className:`text-warning text-uppercase fw-bold mb-2`,children:`Why Photographers Stay With Us`}),(0,M.jsx)(`p`,{className:`why-stay-intro`,children:`Long-term partnerships usually come from consistent edits, practical communication, and a workflow that saves photographers time without making quality feel outsourced.`}),(0,M.jsx)(`div`,{className:`row g-3`,children:vr.map(e=>(0,M.jsx)(`div`,{className:`col-sm-6`,children:(0,M.jsxs)(`div`,{className:`why-stay-card`,children:[(0,M.jsxs)(`div`,{className:`d-flex align-items-center justify-content-between gap-2 mb-3`,children:[(0,M.jsx)(`span`,{className:`why-stay-card-kicker`,children:`Reason`}),(0,M.jsx)(`span`,{className:`why-stay-card-stat`,children:e.stat})]}),(0,M.jsx)(`h3`,{className:`why-stay-card-title`,children:e.title}),(0,M.jsx)(`p`,{className:`why-stay-card-copy`,children:e.copy})]})},e.title))}),(0,M.jsxs)(`div`,{className:`bg-black text-white p-3 p-md-4 mt-3`,children:[(0,M.jsx)(`p`,{className:`text-warning text-uppercase fw-bold fs--2 mb-2`,children:`Best For`}),(0,M.jsx)(`p`,{className:`mb-0 text-300`,children:`Wedding photographers, portrait studios, beauty teams, ecommerce brands, real estate photographers, and creators who need dependable outsourced editing support.`}),(0,M.jsx)(`div`,{className:`why-stay-audience`,children:yr.map(e=>(0,M.jsx)(`span`,{className:`why-stay-audience-chip`,children:e},e))})]})]})})]})})})]})]})})}var xr=[{id:`wedding`,label:`Wedding`,cover:`/assets/img/wedding/cover.jpg`,eyebrow:`Wedding Photo Editing Services`,title:`Complete wedding photo editing support for high-volume galleries and polished album delivery.`,description:`Built for wedding photographers who need reliable, consistent editing across full events, portraits, and album-ready selections.`,includes:[`Culling`,`Color Correction`,`Exposure Adjustment`,`Cropping & Straightening`,`Skin Retouching`,`Noise Reduction`,`Lightroom Preset Application`,`Album Editing`],samples:[{name:`Ceremony Glow`,before:`/assets/img/wedding/before-1.jpg`,after:`/assets/img/wedding/after-1.jpg`,detail:`/assets/img/wedding/after-1.jpg`},{name:`Bride Portrait`,before:`/assets/img/wedding/before-2.jpg`,after:`/assets/img/wedding/after-2.jpg`,detail:`/assets/img/wedding/after-2.jpg`},{name:`Evening Finish`,before:`/assets/img/wedding/before-3.jpg`,after:`/assets/img/wedding/after-3.jpg`,detail:`/assets/img/wedding/after-3.jpg`}]},{id:`fashion-beauty`,label:`Fashion & Beauty`,cover:`/assets/img/Fashion & Beauty/Collage_Fotor67.jpg`,eyebrow:`Fashion & Beauty Retouching`,title:`High-end fashion and beauty retouching with refined detail and magazine-level finish.`,description:`Designed for editorials, campaigns, and beauty portraits that need premium skin work, tonal control, and polished final delivery.`,includes:[`High-End Skin Retouching`,`Frequency Separation`,`Dodge & Burn`,`Hair Retouching`,`Blemish Removal`,`Color Grading`,`Magazine-Level Retouching`],samples:[{name:`Beauty Detail`,before:`/assets/img/Fashion & Beauty/before-1.jpg`,after:`/assets/img/Fashion & Beauty/after-1.jpg`,detail:`/assets/img/Fashion & Beauty/after-1.jpg`},{name:`Editorial Tone`,before:`/assets/img/Fashion & Beauty/before-2.jpg`,after:`/assets/img/Fashion & Beauty/after-2.jpg`,detail:`/assets/img/Fashion & Beauty/after-2.jpg`},{name:`Skin Finish`,before:`/assets/img/Fashion & Beauty/before-3.jpg`,after:`/assets/img/Fashion & Beauty/after-3.jpg`,detail:`/assets/img/Fashion & Beauty/after-3.jpg`},{name:`Campaign Polish`,before:`/assets/img/Fashion & Beauty/before-4.jpg`,after:`/assets/img/Fashion & Beauty/after-4.jpg`,detail:`/assets/img/Fashion & Beauty/after-4.jpg`}]},{id:`headshots`,label:`Headshots`,cover:`/assets/img/Headshot/after-4.jpg`,eyebrow:`Headshot & Portrait Retouching`,title:`Professional portrait retouching that keeps headshots clean, confident, and natural.`,description:`Ideal for studio portraits, business headshots, and personal branding images that need careful cleanup without losing authenticity.`,includes:[`Skin Retouching`,`Teeth Whitening`,`Eye Enhancement`,`Stray Hair Removal`,`Background Cleanup`,`Object Removal`],samples:[{name:`Studio Headshot`,before:`/assets/img/Headshot/before-3.jpg`,after:`/assets/img/Headshot/after-3.jpg`,detail:`/assets/img/Headshot/after-3.jpg`},{name:`Clean Portrait`,before:`/assets/img/Headshot/before-4.jpg`,after:`/assets/img/Headshot/after-4.jpg`,detail:`/assets/img/Headshot/after-4.jpg`}]},{id:`ecommerce`,label:`Ecommerce`,cover:`/assets/img/Product/after-2.jpg`,eyebrow:`Product & Ecommerce Photo Editing`,title:`Clean, conversion-focused product editing for catalogs, stores, and marketplace listings.`,description:`Perfect for ecommerce brands that need consistent product presentation, clean backgrounds, and sharp polished results.`,includes:[`Clipping Path`,`Background Removal`,`Shadow Creation`,`Reflection Effects`,`Color Correction`,`Product Retouching`],samples:[{name:`Catalog Cleanup`,before:`/assets/img/Product/before-1.jpg`,after:`/assets/img/Product/after-1.jpg`,detail:`/assets/img/Product/after-1.jpg`},{name:`Color Match`,before:`/assets/img/Product/before-2.jpg`,after:`/assets/img/Product/after-2.jpg`,detail:`/assets/img/Product/after-2.jpg`},{name:`Shadow Balance`,before:`/assets/img/Product/before-3.jpg`,after:`/assets/img/Product/after-3.jpg`,detail:`/assets/img/Product/after-3.jpg`},{name:`Marketplace Finish`,before:`/assets/img/Product/before-4.jpg`,after:`/assets/img/Product/after-4.jpg`,detail:`/assets/img/Product/after-4.jpg`}]},{id:`real-estate`,label:`Real Estate`,cover:`/assets/img/real-estate/after-1.jpeg`,eyebrow:`Real Estate Photo Editing`,title:`Clean real estate editing for brighter interiors, balanced windows, and listing-ready property images.`,description:`Built for property photographers who need consistent edits that make interiors and exteriors look polished, natural, and ready to publish.`,includes:[`HDR Blending`,`Window Pull`,`Sky Replacement`,`Exposure Correction`,`Color Balance`,`Perspective Correction`],samples:[{name:`Interior Balance`,before:`/assets/img/real-estate/before-1.jpeg`,after:`/assets/img/real-estate/after-1.jpeg`,detail:`/assets/img/real-estate/after-1.jpeg`},{name:`Listing Finish`,before:`/assets/img/real-estate/before-2.jpeg`,after:`/assets/img/real-estate/after-2.jpeg`,detail:`/assets/img/real-estate/after-2.jpeg`},{name:`Exterior Cleanup`,before:`/assets/img/real-estate/before-3.jpeg`,after:`/assets/img/real-estate/after-3.jpeg`,detail:`/assets/img/real-estate/after-3.jpeg`},{name:`Property Polish`,before:`/assets/img/real-estate/before-4.jpeg`,after:`/assets/img/real-estate/after-4.jpeg`,detail:`/assets/img/real-estate/after-4.jpeg`}]}],Sr=[],Cr=[...xr,...Sr];function wr(e){return Cr.find(t=>t.id===e)}function Tr(){return(0,M.jsx)(Yn,{title:`Portfolio | Editing Portfolio`,children:(0,M.jsxs)(tr,{activePath:`/portfolio`,headerContent:(0,M.jsxs)(`div`,{className:`site-page-banner`,children:[(0,M.jsx)(`p`,{className:`site-page-banner-kicker`,children:`Portfolio`}),(0,M.jsx)(`h1`,{className:`site-page-banner-title`,children:`Editing Portfolio`})]}),children:[(0,M.jsx)(`style`,{children:`
          .portfolio-services-section {
            position: relative;
            overflow: hidden;
            padding: 1rem 0 5rem;
          }
          .portfolio-services-section::before {
            content: '';
            position: absolute;
            top: -6rem;
            left: -7rem;
            width: 22rem;
            height: 22rem;
            border-radius: 999px;
            background: radial-gradient(circle, rgba(245, 147, 0, 0.14) 0%, rgba(245, 147, 0, 0) 72%);
            pointer-events: none;
          }
          .portfolio-services-intro {
            max-width: 46rem;
          }
          .portfolio-services-copy {
            color: #646464;
            line-height: 1.85;
          }
          .portfolio-service-card {
            height: 100%;
            background: #ffffff;
            border: 1px solid #ececec;
            box-shadow: 0 22px 44px rgba(17, 17, 17, 0.06);
            overflow: hidden;
            transition: transform 0.2s ease, box-shadow 0.2s ease;
          }
          .portfolio-service-card:hover {
            transform: translateY(-4px);
            box-shadow: 0 28px 48px rgba(17, 17, 17, 0.1);
          }
          .portfolio-service-media {
            position: relative;
            aspect-ratio: 16 / 11;
            overflow: hidden;
            background: #111111;
          }
          .portfolio-service-media img {
            width: 100%;
            height: 100%;
            object-fit: cover;
            display: block;
          }
          .portfolio-service-media-overlay {
            position: absolute;
            inset: auto 0 0 0;
            padding: 1rem 1.1rem;
            background: linear-gradient(180deg, rgba(0,0,0,0) 0%, rgba(0,0,0,0.76) 100%);
          }
          .portfolio-service-media-label {
            margin-bottom: 0;
            color: #ffffff;
            font-size: 1rem;
            font-weight: 700;
          }
          .portfolio-service-body {
            padding: 1.35rem;
          }
          .portfolio-service-eyebrow {
            color: #f59300;
            font-size: 0.72rem;
            font-weight: 800;
            letter-spacing: 0.16em;
            text-transform: uppercase;
          }
          .portfolio-service-title {
            color: #111111;
            font-size: 1.25rem;
            line-height: 1.35;
          }
          .portfolio-service-description {
            color: #676767;
            line-height: 1.8;
          }
          .portfolio-service-tags {
            display: flex;
            flex-wrap: wrap;
            gap: 0.55rem;
            margin: 0 0 1.15rem;
            padding: 0;
            list-style: none;
          }
          .portfolio-service-tag {
            padding: 0.45rem 0.75rem;
            background: #f7f7f7;
            border: 1px solid #ececec;
            color: #444444;
            font-size: 0.75rem;
          }
          .portfolio-service-footer {
            display: flex;
            align-items: center;
            justify-content: flex-end;
            gap: 1rem;
            border-top: 1px solid #ececec;
            padding-top: 1rem;
          }
          @media (max-width: 767.98px) {
            .portfolio-services-section {
              padding-bottom: 4rem;
            }
            .portfolio-service-body {
              padding: 1.05rem;
            }
            .portfolio-service-footer {
              align-items: flex-start;
              flex-direction: column;
            }
          }
        `}),(0,M.jsx)(`section`,{className:`portfolio-services-section`,children:(0,M.jsxs)(`div`,{className:`container px-md-5`,children:[(0,M.jsx)(`div`,{className:`row align-items-end g-4 mb-4 mb-md-5`,children:(0,M.jsx)(`div`,{className:`col-lg-8`,children:(0,M.jsxs)(`div`,{className:`portfolio-services-intro`,children:[(0,M.jsx)(`p`,{className:`text-warning text-uppercase fw-bold mb-2`,children:`Portfolio Categories`}),(0,M.jsx)(`h2`,{className:`fs-2 fs-md-5 mb-3`,children:`Browse every editing portfolio and open a dedicated page for each category.`}),(0,M.jsx)(`p`,{className:`portfolio-services-copy mb-0`,children:`Each category below leads to its own portfolio page, where visitors can review a stronger collection of sample work for that editing style.`})]})})}),(0,M.jsx)(`div`,{className:`row g-4`,children:Cr.map(e=>(0,M.jsx)(`div`,{className:`col-lg-6`,children:(0,M.jsxs)(`article`,{className:`portfolio-service-card`,children:[(0,M.jsxs)(`div`,{className:`portfolio-service-media`,children:[(0,M.jsx)(`img`,{src:e.cover??e.samples[0]?.after??e.samples[0]?.detail,alt:`${e.label} service preview`}),(0,M.jsx)(`div`,{className:`portfolio-service-media-overlay`,children:(0,M.jsx)(`p`,{className:`portfolio-service-media-label`,children:e.label})})]}),(0,M.jsxs)(`div`,{className:`portfolio-service-body`,children:[(0,M.jsxs)(`p`,{className:`portfolio-service-eyebrow mb-2`,children:[e.label,` Portfolio`]}),(0,M.jsx)(`h3`,{className:`portfolio-service-title mb-3`,children:e.title}),(0,M.jsx)(`p`,{className:`portfolio-service-description mb-4`,children:e.description}),(0,M.jsx)(`ul`,{className:`portfolio-service-tags`,children:e.includes.slice(0,4).map(e=>(0,M.jsx)(`li`,{className:`portfolio-service-tag`,children:e},e))}),(0,M.jsx)(`div`,{className:`portfolio-service-footer`,children:(0,M.jsx)(j,{className:`btn btn-dark rounded-0 px-4 py-2 fw-bold text-uppercase`,to:`/portfolio/${e.id}`,children:`Open Portfolio`})})]})]})},e.id))})]})})]})})}var Er=[{title:`Wedding Photo Editing Services`,services:[`Culling`,`Color Correction`,`Exposure Adjustment`,`Cropping & Straightening`,`Skin Retouching`,`Noise Reduction`,`Lightroom Preset Application`,`Album Editing`],pricing:[{label:`Culling`,value:`$0.07 per image`},{label:`Color Correction (Wedding Images - Lightroom)`,value:`$0.15 and above per image`},{label:`Color Correction (Lifestyle, Events, Portrait, Fashion, etc.)`,value:`$0.50 and above per image`}]},{title:`Fashion & Beauty Retouching`,services:[`High-End Skin Retouching`,`Frequency Separation`,`Dodge & Burn`,`Hair Retouching`,`Blemish Removal`,`Color Grading`,`Magazine-Level Retouching`],pricing:[{label:`Basic Retouching`,value:`$8 per image`},{label:`High-End Retouching`,value:`$15 per image`},{label:`Expert-Level High-End Retouching`,value:`$30 and above per image`}]},{title:`Headshot & Portrait Retouching`,services:[`Skin Retouching`,`Teeth Whitening`,`Eye Enhancement`,`Stray Hair Removal`,`Background Cleanup`,`Object Removal`],pricing:[{label:`Basic Retouching`,value:`$8 per image`},{label:`High-End Retouching`,value:`$15 per image`},{label:`Expert-Level High-End Retouching`,value:`$30 and above per image`}]},{title:`Product & Ecommerce Photo Editing`,services:[`Clipping Path`,`Background Removal`,`Shadow Creation`,`Reflection Effects`,`Color Correction`,`Product Retouching`],pricing:[{label:`Path Clipping / Product Retouching`,value:`$1.20 and above per image`}]},{title:`Real Estate Photo Editing`,services:[`HDR Blending`,`Flambient Editing`,`Sky Replacement`,`Window Pull`,`Exposure Correction`,`Object Removal`],pricing:[{label:`Real Estate Retouching`,value:`$2 and above per image`}]},{title:`Video Editing Services`,services:[`Audio Leveling`,`Color Correction`,`Stabilization`,`Music Addition`,`Transitions`,`Highlight Videos`],pricing:[{label:`Video Editing`,value:`$30 and above per minute`,note:`Depends on video type, editing complexity, and instructions.`}]}],Dr=[`Send a few RAW wedding images`,`Share your editing style or reference image`,`Receive edited samples`,`Approve and start full project`],Or=[{label:`Project Type`,copy:`Tell us which service you need and whether it is a one-time batch or ongoing work.`},{label:`Volume`,copy:`Share image count or video duration so we can respond with the right estimate structure.`},{label:`Reference Style`,copy:`Attach sample edits, Lightroom references, or mood images when you want us to match a specific look.`},{label:`Turnaround`,copy:`Let us know your expected delivery window, especially for urgent jobs or recurring deadlines.`}],kr=[{label:`Email`,value:`info@photoeditorsservice.com`,href:`mailto:info@photoeditorsservice.com?subject=Quotation%20Request`},{label:`Direct Line`,value:`+91 9987145759`,href:`tel:+919987145759`},{label:`WhatsApp`,value:`Chat with the team`,href:`https://wa.me/919987145759`}];function Ar(){return(0,M.jsx)(Yn,{title:`Quotation | Hub PhoenixMedia Editors`,children:(0,M.jsxs)(tr,{activePath:`/quotation`,headerContent:(0,M.jsxs)(`div`,{className:`site-page-banner`,children:[(0,M.jsx)(`p`,{className:`site-page-banner-kicker`,children:`Quotation`}),(0,M.jsx)(`h1`,{className:`site-page-banner-title`,children:`Quotation & Pricing`})]}),children:[(0,M.jsx)(`style`,{children:`
          .quotation-hero-section {
            position: relative;
            overflow: hidden;
            padding: 1rem 0 4rem;
          }
          .quotation-hero-section::before {
            content: '';
            position: absolute;
            top: -7rem;
            right: -6rem;
            width: 24rem;
            height: 24rem;
            border-radius: 999px;
            background: radial-gradient(circle, rgba(245, 147, 0, 0.14) 0%, rgba(245, 147, 0, 0) 72%);
            pointer-events: none;
          }
          .quotation-hero-copy {
            max-width: 43rem;
          }
          .quotation-hero-lead {
            color: #616161;
            line-height: 1.9;
          }
          .quotation-action-row {
            display: flex;
            flex-wrap: wrap;
            gap: 0.85rem;
          }
          .quotation-hero-panel {
            height: 100%;
            padding: 1.4rem;
            background: linear-gradient(180deg, #111111 0%, #1f1a1d 100%);
            color: #ffffff;
            box-shadow: 0 28px 56px rgba(17, 17, 17, 0.12);
          }
          .quotation-hero-panel-kicker {
            color: #f8b24f;
            font-size: 0.78rem;
            font-weight: 800;
            letter-spacing: 0.16em;
            text-transform: uppercase;
          }
          .quotation-hero-panel h2 {
            color: #ffffff;
            font-size: clamp(1.65rem, 2.2vw, 2.15rem);
            line-height: 1.2;
          }
          .quotation-hero-panel p {
            color: rgba(255, 255, 255, 0.76);
            line-height: 1.8;
          }
          .quotation-hero-note {
            padding: 1rem;
            border: 1px solid rgba(245, 147, 0, 0.2);
            background: rgba(245, 147, 0, 0.1);
          }
          .quotation-services-section {
            padding-bottom: 4rem;
          }
          .quotation-section-copy {
            color: #666666;
            line-height: 1.85;
            max-width: 46rem;
          }
          .quotation-service-card {
            height: 100%;
            padding: 1.35rem;
            background: #ffffff;
            border: 1px solid #ececec;
            box-shadow: 0 18px 36px rgba(17, 17, 17, 0.06);
          }
          .quotation-service-top {
            display: flex;
            align-items: flex-start;
            gap: 1rem;
            margin-bottom: 1.2rem;
          }
          .quotation-service-number {
            display: inline-flex;
            align-items: center;
            justify-content: center;
            min-width: 3rem;
            padding: 0.45rem 0.7rem;
            background: #111111;
            color: #f8b24f;
            font-size: 0.72rem;
            font-weight: 800;
            letter-spacing: 0.14em;
            text-transform: uppercase;
          }
          .quotation-service-title {
            color: #111111;
            font-size: 1.28rem;
            line-height: 1.35;
          }
          .quotation-service-block + .quotation-service-block {
            margin-top: 1.3rem;
          }
          .quotation-service-kicker {
            color: #f59300;
            font-size: 0.72rem;
            font-weight: 800;
            letter-spacing: 0.14em;
            text-transform: uppercase;
            margin-bottom: 0.8rem;
          }
          .quotation-service-list {
            display: flex;
            flex-wrap: wrap;
            gap: 0.55rem;
            margin: 0;
            padding: 0;
            list-style: none;
          }
          .quotation-service-list li {
            padding: 0.5rem 0.75rem;
            background: #fff7eb;
            border: 1px solid #f4e1c8;
            color: #4a4a4a;
            font-size: 0.78rem;
            font-weight: 600;
            line-height: 1.45;
          }
          .quotation-price-list {
            display: grid;
            gap: 0.75rem;
          }
          .quotation-price-item {
            padding: 0.95rem 1rem;
            border: 1px solid #ececec;
            background: #fafafa;
          }
          .quotation-price-label {
            margin-bottom: 0.35rem;
            color: #666666;
            font-size: 0.84rem;
            font-weight: 700;
            line-height: 1.6;
          }
          .quotation-price-value {
            margin-bottom: 0;
            color: #111111;
            font-size: 1rem;
            font-weight: 800;
            line-height: 1.4;
          }
          .quotation-price-note {
            margin: 0.45rem 0 0;
            color: #6a6a6a;
            font-size: 0.84rem;
            line-height: 1.7;
          }
          .quotation-free-trial-section {
            padding: 4rem 0;
            background: #111111;
            color: #ffffff;
          }
          .quotation-free-trial-panel {
            height: 100%;
            padding: 1.4rem;
            border: 1px solid rgba(255, 255, 255, 0.1);
            background: rgba(255, 255, 255, 0.04);
          }
          .quotation-free-trial-copy {
            color: rgba(255, 255, 255, 0.76);
            line-height: 1.85;
          }
          .quotation-free-trial-note {
            margin-top: 1rem;
            padding: 1rem;
            background: rgba(245, 147, 0, 0.14);
            border: 1px solid rgba(245, 147, 0, 0.2);
            color: rgba(255, 255, 255, 0.84);
            line-height: 1.8;
          }
          .quotation-trial-step-card {
            height: 100%;
            padding: 1.15rem;
            border: 1px solid rgba(255, 255, 255, 0.1);
            background: rgba(255, 255, 255, 0.05);
          }
          .quotation-trial-step-number {
            display: inline-flex;
            align-items: center;
            justify-content: center;
            min-width: 3.2rem;
            padding: 0.45rem 0.7rem;
            margin-bottom: 0.8rem;
            background: rgba(245, 147, 0, 0.14);
            color: #f8b24f;
            font-size: 0.72rem;
            font-weight: 800;
            letter-spacing: 0.14em;
            text-transform: uppercase;
          }
          .quotation-trial-step-card p {
            margin-bottom: 0;
            color: rgba(255, 255, 255, 0.78);
            line-height: 1.8;
          }
          .quotation-contact-section {
            padding: 4rem 0 5rem;
          }
          .quotation-request-card {
            height: 100%;
            padding: 1.4rem;
            background: #ffffff;
            border: 1px solid #ececec;
            box-shadow: 0 18px 36px rgba(17, 17, 17, 0.06);
          }
          .quotation-detail-card {
            height: 100%;
            padding: 1rem;
            background: #fffaf5;
            border: 1px solid #f0e3d3;
          }
          .quotation-detail-label {
            color: #8a8a8a;
            font-size: 0.72rem;
            font-weight: 800;
            letter-spacing: 0.14em;
            text-transform: uppercase;
          }
          .quotation-detail-card p {
            color: #4f4f4f;
            line-height: 1.75;
            margin-bottom: 0;
          }
          .quotation-message-card {
            margin-top: 1.1rem;
            padding: 1.1rem;
            background: #111111;
            color: #ffffff;
          }
          .quotation-message-card p {
            color: rgba(255, 255, 255, 0.76);
            line-height: 1.85;
            margin-bottom: 0;
          }
          .quotation-support-panel {
            height: 100%;
            padding: 1.4rem;
            background: linear-gradient(180deg, #111111 0%, #1f1a1d 100%);
            color: #ffffff;
            box-shadow: 0 28px 56px rgba(17, 17, 17, 0.12);
          }
          .quotation-support-list {
            display: flex;
            flex-direction: column;
            gap: 0.9rem;
          }
          .quotation-support-item {
            display: block;
            padding: 1rem;
            border: 1px solid rgba(255, 255, 255, 0.12);
            background: rgba(255, 255, 255, 0.05);
            color: #ffffff;
            text-decoration: none;
            transition: background 0.2s ease, transform 0.2s ease;
          }
          .quotation-support-item:hover,
          .quotation-support-item:focus-visible {
            background: rgba(255, 255, 255, 0.09);
            color: #ffffff;
            transform: translateY(-2px);
          }
          .quotation-support-label {
            display: block;
            color: #f8b24f;
            font-size: 0.72rem;
            font-weight: 800;
            letter-spacing: 0.14em;
            text-transform: uppercase;
            margin-bottom: 0.45rem;
          }
          .quotation-support-value {
            display: block;
            color: rgba(255, 255, 255, 0.82);
            line-height: 1.7;
          }
          .quotation-support-copy {
            color: rgba(255, 255, 255, 0.74);
            line-height: 1.85;
          }
          .quotation-support-actions {
            display: flex;
            flex-wrap: wrap;
            gap: 0.8rem;
            margin-top: 1.25rem;
          }
          @media (max-width: 991.98px) {
            .quotation-hero-section,
            .quotation-services-section,
            .quotation-contact-section {
              padding-bottom: 3.5rem;
            }
            .quotation-free-trial-section {
              padding: 3.5rem 0;
            }
          }
          @media (max-width: 767.98px) {
            .quotation-hero-panel,
            .quotation-service-card,
            .quotation-free-trial-panel,
            .quotation-trial-step-card,
            .quotation-request-card,
            .quotation-detail-card,
            .quotation-support-panel {
              padding: 1rem;
            }
            .quotation-service-top {
              flex-direction: column;
            }
          }
        `}),(0,M.jsx)(`section`,{className:`quotation-hero-section`,children:(0,M.jsx)(`div`,{className:`container px-md-5`,children:(0,M.jsxs)(`div`,{className:`row g-4 g-lg-5 align-items-stretch`,children:[(0,M.jsx)(`div`,{className:`col-lg-7`,children:(0,M.jsxs)(`div`,{className:`quotation-hero-copy`,children:[(0,M.jsx)(`p`,{className:`text-warning text-uppercase fw-bold mb-2`,children:`Quotation & Pricing`}),(0,M.jsx)(`h2`,{className:`fs-2 fs-md-5 mb-3`,children:`Service details and pricing updated with the latest categories, rates, and free trial workflow.`}),(0,M.jsx)(`p`,{className:`quotation-hero-lead mb-3`,children:`Below you can review the exact service coverage and pricing structure for wedding editing, fashion and beauty retouching, headshots, ecommerce, real estate, and video editing.`}),(0,M.jsx)(`p`,{className:`quotation-hero-lead mb-4`,children:`Once you are ready, send your brief, references, and delivery notes so we can respond with the best next step for your project.`}),(0,M.jsxs)(`div`,{className:`quotation-action-row`,children:[(0,M.jsx)(`a`,{className:`btn btn-dark rounded-0 px-4 py-3 fw-bold text-uppercase`,href:`mailto:info@photoeditorsservice.com?subject=Quotation%20Request`,children:`Email Your Brief`}),(0,M.jsx)(`a`,{className:`btn btn-outline-dark rounded-0 px-4 py-3 fw-bold text-uppercase`,href:`https://wa.me/919987145759`,target:`_blank`,rel:`noreferrer`,children:`Chat On WhatsApp`})]})]})}),(0,M.jsx)(`div`,{className:`col-lg-5`,children:(0,M.jsxs)(`div`,{className:`quotation-hero-panel`,children:[(0,M.jsx)(`p`,{className:`quotation-hero-panel-kicker mb-2`,children:`Current quotation guide`}),(0,M.jsx)(`h2`,{className:`mb-3`,children:`Clear service lists, visible starting prices, and a free trial option before full batches begin.`}),(0,M.jsx)(`p`,{className:`mb-3`,children:`This page now focuses first on the exact service and pricing content, then adds a simple contact section to help clients send cleaner requests.`}),(0,M.jsx)(`div`,{className:`quotation-hero-note`,children:(0,M.jsx)(`p`,{className:`mb-0`,children:`Final pricing can still increase for more advanced retouching depth, difficult extractions, urgent delivery, or special instructions.`})})]})})]})})}),(0,M.jsx)(`section`,{className:`quotation-services-section`,children:(0,M.jsxs)(`div`,{className:`container px-md-5`,children:[(0,M.jsx)(`div`,{className:`row g-4 mb-4 mb-md-5`,children:(0,M.jsxs)(`div`,{className:`col-lg-8`,children:[(0,M.jsx)(`p`,{className:`text-warning text-uppercase fw-bold mb-2`,children:`Services & Pricing`}),(0,M.jsx)(`h2`,{className:`fs-2 fs-md-5 mb-3`,children:`Updated quotation content for every editing category.`}),(0,M.jsx)(`p`,{className:`quotation-section-copy mb-0`,children:`The service lists and pricing blocks below follow your new quotation content, replacing the older category and process sections.`})]})}),(0,M.jsx)(`div`,{className:`row g-4`,children:Er.map((e,t)=>(0,M.jsx)(`div`,{className:`col-lg-6`,children:(0,M.jsxs)(`article`,{className:`quotation-service-card`,children:[(0,M.jsxs)(`div`,{className:`quotation-service-top`,children:[(0,M.jsx)(`span`,{className:`quotation-service-number`,children:String(t+1).padStart(2,`0`)}),(0,M.jsx)(`h3`,{className:`quotation-service-title mb-0`,children:e.title})]}),(0,M.jsxs)(`div`,{className:`quotation-service-block`,children:[(0,M.jsx)(`p`,{className:`quotation-service-kicker`,children:`Services Include`}),(0,M.jsx)(`ul`,{className:`quotation-service-list`,children:e.services.map(e=>(0,M.jsx)(`li`,{children:e},e))})]}),(0,M.jsxs)(`div`,{className:`quotation-service-block`,children:[(0,M.jsx)(`p`,{className:`quotation-service-kicker`,children:`Pricing`}),(0,M.jsx)(`div`,{className:`quotation-price-list`,children:e.pricing.map(e=>(0,M.jsxs)(`div`,{className:`quotation-price-item`,children:[(0,M.jsx)(`p`,{className:`quotation-price-label`,children:e.label}),(0,M.jsx)(`p`,{className:`quotation-price-value`,children:e.value}),e.note?(0,M.jsx)(`p`,{className:`quotation-price-note`,children:e.note}):null]},e.label))})]})]})},e.title))})]})}),(0,M.jsx)(`section`,{className:`quotation-free-trial-section`,children:(0,M.jsx)(`div`,{className:`container px-md-5`,children:(0,M.jsxs)(`div`,{className:`row g-4 g-lg-5 align-items-stretch`,children:[(0,M.jsx)(`div`,{className:`col-lg-5`,children:(0,M.jsxs)(`div`,{className:`quotation-free-trial-panel`,children:[(0,M.jsx)(`p`,{className:`text-warning text-uppercase fw-bold mb-2`,children:`Free Trial`}),(0,M.jsx)(`h2`,{className:`fs-2 fs-md-4 text-white mb-3`,children:`FREE TRIAL - Risk-Free Start`}),(0,M.jsx)(`p`,{className:`quotation-free-trial-copy mb-3`,children:`We provide a free trial for photographers who want to experience our editing quality before committing.`}),(0,M.jsx)(`p`,{className:`text-warning text-uppercase fw-bold mb-2`,children:`How It Works`}),(0,M.jsx)(`div`,{className:`quotation-free-trial-note`,children:`Once you are satisfied with the results, you can continue sending full batches.`})]})}),(0,M.jsx)(`div`,{className:`col-lg-7`,children:(0,M.jsx)(`div`,{className:`row g-4`,children:Dr.map((e,t)=>(0,M.jsx)(`div`,{className:`col-md-6`,children:(0,M.jsxs)(`div`,{className:`quotation-trial-step-card`,children:[(0,M.jsxs)(`span`,{className:`quotation-trial-step-number`,children:[`Step `,t+1]}),(0,M.jsx)(`p`,{children:e})]})},e))})})]})})}),(0,M.jsx)(`section`,{className:`quotation-contact-section`,children:(0,M.jsx)(`div`,{className:`container px-md-5`,children:(0,M.jsxs)(`div`,{className:`row g-4 g-lg-5 align-items-stretch`,children:[(0,M.jsx)(`div`,{className:`col-lg-7`,children:(0,M.jsxs)(`div`,{className:`quotation-request-card`,children:[(0,M.jsx)(`p`,{className:`text-warning text-uppercase fw-bold mb-2`,children:`Request Details`}),(0,M.jsx)(`h2`,{className:`fs-2 fs-md-4 mb-3`,children:`Send a short brief with the basics and we can guide the next step quickly.`}),(0,M.jsx)(`p`,{className:`quotation-section-copy mb-4`,children:`This section is added after the pricing content to make it easier for visitors to send a complete quotation request without confusion.`}),(0,M.jsx)(`div`,{className:`row g-3`,children:Or.map(e=>(0,M.jsx)(`div`,{className:`col-md-6`,children:(0,M.jsxs)(`div`,{className:`quotation-detail-card`,children:[(0,M.jsx)(`p`,{className:`quotation-detail-label mb-2`,children:e.label}),(0,M.jsx)(`p`,{children:e.copy})]})},e.label))}),(0,M.jsxs)(`div`,{className:`quotation-message-card`,children:[(0,M.jsx)(`p`,{className:`text-warning text-uppercase fw-bold mb-2`,children:`Simple Message Template`}),(0,M.jsx)(`p`,{children:`Hello, I need a quotation for [service type]. My expected volume is [image count or video duration]. The editing style should match [reference]. My target turnaround is [timeframe]. Please advise the best next step.`})]})]})}),(0,M.jsx)(`div`,{className:`col-lg-5`,children:(0,M.jsxs)(`div`,{className:`quotation-support-panel`,children:[(0,M.jsx)(`p`,{className:`text-warning text-uppercase fw-bold mb-2`,children:`Direct Contact`}),(0,M.jsx)(`h2`,{className:`fs-3 text-white mb-3`,children:`Choose the easiest way to send your quotation request.`}),(0,M.jsx)(`p`,{className:`quotation-support-copy mb-4`,children:`If you already have sample files ready, email is usually the cleanest place to start. For quick questions, WhatsApp works well too.`}),(0,M.jsx)(`div`,{className:`quotation-support-list`,children:kr.map(e=>(0,M.jsxs)(`a`,{className:`quotation-support-item`,href:e.href,target:e.href.startsWith(`https://`)?`_blank`:void 0,rel:e.href.startsWith(`https://`)?`noreferrer`:void 0,children:[(0,M.jsx)(`span`,{className:`quotation-support-label`,children:e.label}),(0,M.jsx)(`span`,{className:`quotation-support-value`,children:e.value})]},e.label))}),(0,M.jsxs)(`div`,{className:`quotation-support-actions`,children:[(0,M.jsx)(j,{className:`btn btn-warning rounded-0 px-4 py-3 fw-bold text-uppercase`,to:`/portfolio`,children:`See Portfolio`}),(0,M.jsx)(j,{className:`btn btn-outline-light rounded-0 px-4 py-3 fw-bold text-uppercase`,to:`/contact`,children:`Start Free Trial`})]})]})})]})})})]})})}function jr({serviceLabel:e,sample:t}){let[n,r]=(0,x.useState)(50);return(0,M.jsxs)(`article`,{className:`service-detail-sample-card h-100`,children:[(0,M.jsxs)(`div`,{className:`service-detail-sample-header`,children:[(0,M.jsxs)(`div`,{children:[(0,M.jsx)(`p`,{className:`service-detail-sample-kicker mb-2`,children:`Sample View`}),(0,M.jsx)(`h3`,{className:`service-detail-sample-title mb-0`,children:t.name})]}),(0,M.jsx)(`span`,{className:`service-detail-sample-chip`,children:`Portfolio`})]}),(0,M.jsx)(mr,{before:t.before,after:t.after,compareValue:n,onChange:r,serviceLabel:e,sampleName:t.name})]})}function Mr(){let{serviceId:e}=pt(),t=wr(e);return t?(0,M.jsx)(Yn,{title:`${t.label} | Portfolio`,children:(0,M.jsxs)(tr,{activePath:`/portfolio`,headerContent:(0,M.jsxs)(`div`,{className:`site-page-banner`,children:[(0,M.jsx)(`p`,{className:`site-page-banner-kicker`,children:`Portfolio Detail`}),(0,M.jsx)(`h1`,{className:`site-page-banner-title`,children:t.label})]}),children:[(0,M.jsx)(`style`,{children:`
          .service-detail-hero {
            position: relative;
            overflow: hidden;
            padding: 1rem 0 3rem;
          }
          .service-detail-hero::before {
            content: '';
            position: absolute;
            top: -5rem;
            right: -6rem;
            width: 20rem;
            height: 20rem;
            border-radius: 999px;
            background: radial-gradient(circle, rgba(245, 147, 0, 0.16) 0%, rgba(245, 147, 0, 0) 72%);
            pointer-events: none;
          }
          .service-detail-panel {
            background: #111111;
            color: #ffffff;
            padding: 1.5rem;
            height: 100%;
            box-shadow: 0 26px 52px rgba(17, 17, 17, 0.12);
          }
          .service-detail-backlink {
            display: inline-flex;
            align-items: center;
            gap: 0.55rem;
            color: #f8b24f;
            font-size: 0.76rem;
            font-weight: 800;
            letter-spacing: 0.14em;
            text-decoration: none;
            text-transform: uppercase;
          }
          .service-detail-description {
            color: rgba(255, 255, 255, 0.76);
            line-height: 1.8;
          }
          .service-detail-chip-list {
            display: flex;
            flex-wrap: wrap;
            gap: 0.6rem;
          }
          .service-detail-chip {
            padding: 0.55rem 0.85rem;
            border: 1px solid rgba(255, 255, 255, 0.12);
            background: rgba(255, 255, 255, 0.05);
            color: #ffffff;
            font-size: 0.78rem;
          }
          .service-detail-stat-card {
            height: 100%;
            padding: 1.25rem;
            border: 1px solid #ececec;
            background: #ffffff;
            box-shadow: 0 16px 32px rgba(17, 17, 17, 0.06);
          }
          .service-detail-stat-label {
            color: #888888;
            font-size: 0.72rem;
            font-weight: 800;
            letter-spacing: 0.14em;
            text-transform: uppercase;
          }
          .service-detail-stat-value {
            color: #111111;
            font-size: 1.7rem;
            font-weight: 700;
            line-height: 1.1;
          }
          .service-detail-stat-tags {
            display: flex;
            flex-wrap: wrap;
            gap: 0.55rem;
          }
          .service-detail-stat-tag {
            padding: 0.45rem 0.75rem;
            border: 1px solid #ececec;
            background: #f7f7f7;
            color: #444444;
            font-size: 0.75rem;
            line-height: 1.4;
          }
          .service-detail-gallery {
            padding-bottom: 5rem;
          }
          .service-detail-gallery-copy {
            max-width: 40rem;
            color: #666666;
            line-height: 1.8;
          }
          .service-detail-sample-card {
            padding: 1.1rem;
            background: #ffffff;
            border: 1px solid #ececec;
            box-shadow: 0 22px 44px rgba(17, 17, 17, 0.06);
          }
          .service-detail-sample-header {
            display: flex;
            align-items: flex-start;
            justify-content: space-between;
            gap: 1rem;
            margin-bottom: 1rem;
          }
          .service-detail-sample-kicker {
            color: #f59300;
            font-size: 0.72rem;
            font-weight: 800;
            letter-spacing: 0.14em;
            text-transform: uppercase;
          }
          .service-detail-sample-title {
            color: #111111;
            font-size: 1.12rem;
          }
          .service-detail-sample-chip {
            padding: 0.45rem 0.75rem;
            background: #111111;
            color: #f8b24f;
            font-size: 0.68rem;
            font-weight: 800;
            letter-spacing: 0.14em;
            text-transform: uppercase;
            white-space: nowrap;
          }
          @media (max-width: 767.98px) {
            .service-detail-panel,
            .service-detail-stat-card,
            .service-detail-sample-card {
              padding: 1rem;
            }
            .service-detail-gallery {
              padding-bottom: 4rem;
            }
            .service-detail-sample-header {
              flex-direction: column;
            }
          }
        `}),(0,M.jsx)(`section`,{className:`service-detail-hero`,children:(0,M.jsx)(`div`,{className:`container px-md-5`,children:(0,M.jsxs)(`div`,{className:`row g-4 g-lg-5 align-items-stretch`,children:[(0,M.jsx)(`div`,{className:`col-lg-7`,children:(0,M.jsxs)(`div`,{className:`service-detail-panel`,children:[(0,M.jsxs)(j,{className:`service-detail-backlink mb-4`,to:`/portfolio`,children:[(0,M.jsx)(`span`,{className:`fas fa-arrow-left`,"aria-hidden":`true`}),`Back to portfolio`]}),(0,M.jsxs)(`p`,{className:`text-warning text-uppercase fw-bold mb-2`,children:[t.label,` Portfolio`]}),(0,M.jsx)(`h2`,{className:`fs-2 fs-md-4 text-white mb-3`,children:t.title}),(0,M.jsx)(`p`,{className:`service-detail-description mb-4`,children:t.description}),(0,M.jsx)(`div`,{className:`service-detail-chip-list`,children:t.includes.map(e=>(0,M.jsx)(`span`,{className:`service-detail-chip`,children:e},e))})]})}),(0,M.jsx)(`div`,{className:`col-lg-5`,children:(0,M.jsxs)(`div`,{className:`row g-3 h-100`,children:[(0,M.jsx)(`div`,{className:`col-sm-6 col-lg-12`,children:(0,M.jsxs)(`div`,{className:`service-detail-stat-card`,children:[(0,M.jsx)(`p`,{className:`service-detail-stat-label mb-2`,children:`Editing Focus`}),(0,M.jsx)(`p`,{className:`service-detail-stat-value mb-3`,children:`Key Services`}),(0,M.jsx)(`div`,{className:`service-detail-stat-tags`,children:t.includes.slice(0,4).map(e=>(0,M.jsx)(`span`,{className:`service-detail-stat-tag`,children:e},e))})]})}),(0,M.jsx)(`div`,{className:`col-sm-6 col-lg-12`,children:(0,M.jsxs)(`div`,{className:`service-detail-stat-card`,children:[(0,M.jsx)(`p`,{className:`service-detail-stat-label mb-2`,children:`Portfolio Type`}),(0,M.jsx)(`p`,{className:`service-detail-stat-value mb-2`,children:t.label}),(0,M.jsx)(`p`,{className:`text-300 mb-0`,children:`Built to present this editing category clearly for clients and portfolio visitors.`})]})})]})})]})})}),(0,M.jsx)(`section`,{className:`service-detail-gallery`,children:(0,M.jsxs)(`div`,{className:`container px-md-5`,children:[(0,M.jsx)(`div`,{className:`row g-4 mb-4 mb-md-5`,children:(0,M.jsxs)(`div`,{className:`col-lg-8`,children:[(0,M.jsx)(`p`,{className:`text-warning text-uppercase fw-bold mb-2`,children:`Portfolio Samples`}),(0,M.jsxs)(`h2`,{className:`fs-2 fs-md-5 mb-3`,children:[t.label,` portfolio samples collected in one page.`]}),(0,M.jsx)(`p`,{className:`service-detail-gallery-copy mb-0`,children:`Each sample below uses the same interactive compare layout, so visitors can review the work in a cleaner and more focused way.`})]})}),(0,M.jsx)(`div`,{className:`row g-4`,children:t.samples.map((e,n)=>(0,M.jsx)(`div`,{className:`col-lg-6`,children:(0,M.jsx)(jr,{serviceLabel:t.label,sample:e})},`${t.id}-${e.name}-${n}`))})]})})]})}):(0,M.jsx)(It,{to:`/portfolio`,replace:!0})}function Nr(){return(0,M.jsxs)(zt,{children:[(0,M.jsx)(Lt,{path:`/`,element:(0,M.jsx)(br,{})}),(0,M.jsx)(Lt,{path:`/portfolio`,element:(0,M.jsx)(Tr,{})}),(0,M.jsx)(Lt,{path:`/portfolio/:serviceId`,element:(0,M.jsx)(Mr,{})}),(0,M.jsx)(Lt,{path:`/quotation`,element:(0,M.jsx)(Ar,{})}),(0,M.jsx)(Lt,{path:`/about`,element:(0,M.jsx)(sr,{})}),(0,M.jsx)(Lt,{path:`/contact`,element:(0,M.jsx)(fr,{})}),(0,M.jsx)(Lt,{path:`*`,element:(0,M.jsx)(It,{to:`/`,replace:!0})})]})}(0,qn.createRoot)(document.getElementById(`root`)).render((0,M.jsx)(x.StrictMode,{children:(0,M.jsx)(Dn,{children:(0,M.jsx)(Nr,{})})}));