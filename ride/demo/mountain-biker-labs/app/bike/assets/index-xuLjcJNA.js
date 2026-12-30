(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n).catch(()=>{})}})();var rn,an,oi,si,i,a,o,s,c,l,u=Symbol.for(`pv`),d={},f=[],p=/^m(i|n|o|s|text|space)$/,m=Array.isArray,h=f.slice,g=Object.assign;function _(e){e&&e.parentNode&&e.remove()}function v(e,t,n,r,i){var a={type:e,props:t,key:n,ref:r,__k:null,__:null,__b:0,__e:null,__c:null,constructor:u,__v:i||++an,__i:-1,__u:0};return!i&&rn.vnode&&rn.vnode(a),a}function y(e){return e.children}function b(e,t){this.props=e,this.context=t,this.__g=0}function x(e,t){if(t!=null){for(var n;t<e.__k.length;t++)if((n=e.__k[t])&&n.__e)return n.__e;if(typeof e.type!=`function`||e.props.__P)return null}return e.__&&x(e.__,e.__i+1)}function S(e){(8&e.__g||(e.__g|=8,oi.push(e),i++))&&si==rn.debounceRendering||((si=rn.debounceRendering)||queueMicrotask)(C)}function C(){try{for(var e,t,n,r,o,s,c,l=1;oi.length;)if(rn.__k&&rn.__k(),oi.length>l&&oi.sort(a),e=oi.shift(),l=oi.length,e&&8&e.__g&&(o=e.__P)&&(r=(t=e.__v).__e,s=[],c=[],(n=g({constructor:u},t)).__v=t.__v+1,rn.vnode&&rn.vnode(n),j(o,n,t,e.__n,o.namespaceURI,32&t.__u?[r]:null,s,r||x(t),32&t.__u,c),n.__v=t.__v,n.__.__k[n.__i]=n,P(s,n,c),t.__=t.__e=null,n.__e!=r))for(;(n=n.__)&&n.__c&&!n.props.__P;)n.__e=null,n.__k.some(function(e){return e&&(n.__e=e.__e)})}finally{(i=oi.length)&&(si||queueMicrotask)(C)}}function w(e,t,n,r,i,a,o,s,c,l,u){var p,h,g,_,v,y,b,x=r.__k||f;for(m(t)||(t=[t]),c=T(n,t,x,c,y=t.length),p=0;p<y;p++)(g=n.__k[p])!=null&&(h=~g.__i&&x[g.__i]||d,g.__i=p,b=j(e,g,h,i,a,o,s,c,l,u),_=g.__e,(h.ref!=g.ref||8&h.__u)&&(h.ref&&te(h.ref,null,g,h),g.ref&&u.push(g.ref,g.__c||_,g)),v||=_,!(4&g.__u)||g.__v&&c&&c==h.__e&&typeof g.type==`function`?typeof g.type==`function`&&b!==void 0?c=b:_&&(c=_.nextSibling):c=E(g,c,e,!h.__v),h.__&&(h.__=h.__e=null),g.__u&=-21);return n.__e=v,c}function T(e,t,n,r,i){var a,o,s,c,l,d,f,p,h,g=n.length,_=g,b=0,S=0,C=e.__k=Array(i);for(a=0;a<i;a++)(o=t[a])!=null&&typeof o!=`boolean`&&typeof o!=`function`?(typeof o!=`object`||o.constructor===String?o=C[a]=v(null,o):m(o)?o=C[a]=v(y,{children:o}):o.constructor===u&&o.__b?o=C[a]=v(o.type,o.props,o.key,o.ref,o.__v):C[a]=o,c=a+b,o.__=e,o.__b=e.__b+1,s=null,~(l=o.__i=D(o,n,c,_))&&(_--,(s=n[l])&&(s.__u|=2)),s&&s.__v?(o.__u|=16,l==c-1?b--:l==c+1?b++:l!=c&&(l>c?b--:b++,S=1)):(~l||(i>g?b--:i<g&&b++),typeof o.type!=`function`&&(o.__u|=4))):C[a]=null;if(S){for(d=[],f=[],a=0;a<i;a++)if((o=C[a])&&16&o.__u){for(b=0,p=d.length;b<p;)d[h=b+p>>1]<o.__i?b=h+1:p=h;d[b]=o.__i,f[a]=b+1}for(b=d.length;a--;)f[a]&&(f[a]==b?b--:C[a].__u|=4)}if(_)for(a=0;a<g;a++)!(s=n[a])||2&s.__u||(s.__e==r&&(r=x(s)),ne(s,s));return r}function E(e,t,n,r){var i,a,o,s,c;if(typeof e.type==`function`){if(e.props.__P)return t;if(i=e.__k)for(a=0;a<i.length;a++)(o=i[a])&&(o.__=e,t=E(o,t,n,!1));return t}for(t&&!t.parentNode&&(t=x(e))&&!t.parentNode&&(t=null),s=e.__e,c=t;c&&c.nodeType==8;)c=c.nextSibling;for(s!=c&&(!r&&n.moveBefore&&s.parentNode?n.moveBefore(s,t):n.insertBefore(s,t||null)),t=s;(t&&=t.nextSibling)&&t.nodeType==8&&!t.data.startsWith(`$s`););return t}function D(e,t,n,r){var i,a=e.key,o=e.type,s=t[n],c=s&&!(2&s.__u);if(s===null&&a==null||c&&a==s.key&&o==s.type)return n;if(r>+!!c){for(i=n-1;i>=0;i--)if((s=t[i])&&!(2&s.__u)&&a==s.key&&o==s.type)return i;for(i=n+1;i<t.length;i++)if((s=t[i])&&!(2&s.__u)&&a==s.key&&o==s.type)return i}return-1}function O(e,t,n){n??=``,t[0]==`-`?e.setProperty(t,n):e[t]=n}function k(e,t,n,r,i){var a,o;if(t==`style`){if(typeof n==`string`)e.style.cssText=n;else{if(typeof r==`string`&&(e.style.cssText=r=``),r)for(t in r)n&&t in n||O(e.style,t);if(n)for(t in n)r&&n[t]===r[t]||O(e.style,t,n[t])}}else if(t[0]==`o`&&t[1]==`n`)typeof n!=`function`&&(n=null),(e.__e||={})[t]=n,n&&typeof r==`function`||(o=l[t]||(l[t]=A(t)),(e.__a||={})[t]=c,a=t!=(t=t.replace(s,`$1`)),(t=t.slice(2))[0]<`a`&&(t=t.toLowerCase()),n?e.addEventListener(t,o,a):e.removeEventListener(t,o,a));else{if(i==`http://www.w3.org/2000/svg`)t=t.replace(/xlink(H|:h)/,`h`).replace(/sName$/,`s`);else if(t!=`width`&&t!=`height`&&t!=`href`&&t!=`list`&&t!=`form`&&t!=`tabIndex`&&t!=`download`&&t!=`rowSpan`&&t!=`colSpan`&&t!=`role`&&t!=`popover`&&t in e)try{e[t]=n??``;return}catch{}if(typeof n==`function`)return;n==null||!1===n&&t[4]!=`-`?e.removeAttribute(t):e.setAttribute(t,t==`popover`&&n==1?``:n)}}function A(e){return function(t){var n=this.__e;if(n){if(n=n[e],t[o]==null)t[o]=c++;else if(t[o]<this.__a[e])return;return n(rn.event?rn.event(t):t)}}}function j(e,t,n,r,i,a,o,s,c,l){var d,p,m,h,v,S,C,T,E,D,O,k,A,j,P,te,ie,F,ae=t.type;if(t.constructor!==u)return null;128&n.__u&&(c=32&n.__u,d=n.__c.__z)&&(t.__u|=c,p=a=[],d.nodeType==8?s=M(d,a):a.push(d),s=a[0]||s),(d=rn.__b)&&d(t);e:if(typeof ae==`function`){m=o.length;try{if(T=t.props,E=(d=ae.prototype)&&d.render,D=(d=ae.contextType)&&r[d.__c],O=d?D?D.props.value:d.__:r,(h=n.__c)?(t.__c=h,2&h.__g&&(h.__g|=1)):(E?t.__c=h=new ae(T,O):(t.__c=h=new b(T,O),h.constructor=ae,h.render=re),D&&D.sub(h),h.state||(h.state={}),h.__n=r,h.__g|=8,h.__h=[],h.__k=[]),E&&(h.__s||(h.__s=h.state),ae.getDerivedStateFromProps&&(h.__s==h.state&&(h.__s=g({},h.__s)),g(h.__s,ae.getDerivedStateFromProps(T,h.__s)))),v=h.props,S=h.state,h.__v=t,n.__c){if(T!==v&&E&&!ae.getDerivedStateFromProps&&h.componentWillReceiveProps&&h.componentWillReceiveProps(T,O),t.__v==n.__v&&!(8&h.__g)||!(4&h.__g)&&h.shouldComponentUpdate&&!1===h.shouldComponentUpdate(T,h.__s,O)){t.__v!=n.__v&&(h.props=T,h.state=h.__s,h.__g&=-9),t.__e=n.__e,t.__k=n.__k,t.__k.some(function(e){e&&(e.__=t)}),f.push.apply(h.__h,h.__k),h.__k=[],h.__h.length&&o.push(h),s=x(n);break e}h.componentWillUpdate&&h.componentWillUpdate(T,h.__s,O),E&&h.componentDidUpdate&&h.__h.push(function(){h.componentDidUpdate(v,S,C)})}else E&&!ae.getDerivedStateFromProps&&h.componentWillMount&&h.componentWillMount(),E&&h.componentDidMount&&h.__h.push(h.componentDidMount);h.context=O,h.props=T,h.__P=e,h.__g&=-5,k=rn.__r,A=E?1:25;do h.__g&=-9,k&&k(t),d=h.render(h.props,h.state=h.__s,h.context);while(8&h.__g&&--A);E&&(f.push.apply(h.__h,h.__k),h.__k=[]),h.state=h.__s,h.getChildContext&&(r=g({},r,h.getChildContext())),E&&n.__c&&h.getSnapshotBeforeUpdate&&(C=h.getSnapshotBeforeUpdate(v,S)),j=d&&d.type===y&&d.key==null?d.props.children:d,T.__P&&(d=s,i=(e=T.__P).namespaceURI,c=a=null,n.props&&n.props.__P!=e&&(n.__k.some(function(e){e&&ne(e,e)}),n.__k=null),s=n.__k&&x(n,0)),s=w(e,j,t,n,r,i,a,o,s,c,l),T.__P&&(t.__e=null,s=d),t.__u&=-161,p&&p.some(_),h.__h.length&&o.push(h),1&h.__g&&(h.__g&=-4)}catch(e){if(o.length=m,t.__v=null,c||a){if(e&&e.then){if(t.__u|=128|c,a){for(~(ie=a.indexOf(s||void 0))||(ie=a.length);(F=a[ie-1])&&F.nodeType==8;)ie--;for(;ie<a.length;ie++)if(F=a[ie]){if(a[ie]=null,P){if(F==te)break}else{if(F.nodeType!=8)break;F.data.startsWith(`$s`)&&(te=M(P=F))}}}if(!P){for(;s&&s.nodeType==8&&s.nextSibling;)s=s.nextSibling;P=s}(d=M(P=t.__c.__z||(t.__c.__z=P)))?(t.__e=P,s=d):t.__e=s,s&&=s.nextSibling}else a&&a.some(_)}else t.__e=n.__e;t.__k||=n.__k||[],t.__k.some(function(e){e&&(e.__=t)}),e&&e.then||N(t),(d=n.__c)&&d.__v!=t&&((t.__c=d).__v=t),rn.__e(e,t,n)}}else s=t.__e=ee(n.__e,t,n,r,i,a,o,c,l,e);return(d=rn.diffed)&&d(t),s}function M(e,t){if(e&&e.nodeType==8&&e.data.startsWith(`$s`))for(var n=1;e=e.nextSibling;){if(e.nodeType==8){if(e.data.startsWith(`$s`))n++;else if(e.data.startsWith(`/$s`)&&!--n)return e}t&&t.push(e)}}function N(e){e&&(e.__c&&(e.__c.__g|=4),e.__k&&e.__k.some(N))}function P(e,t,n){for(var r=0;r<n.length;)te(n[r++],n[r++],n[r++]);rn.__c&&rn.__c(t,e),e.some(function(t){try{e=t.__h,t.__h=[],e.some(function(e){e.call(t)})}catch(e){rn.__e(e,t.__v)}})}function ee(e,t,n,r,i,a,o,s,c,l){var u,f,m,g,v,y,b,S,C=n.props||d,T=t.props,E=t.type;if(E==`svg`?i=`http://www.w3.org/2000/svg`:E==`math`?i=`http://www.w3.org/1998/Math/MathML`:i||=`http://www.w3.org/1999/xhtml`,a){for(u=0;u<a.length;u++)if((v=a[u])&&(E?v.localName==E:v.nodeType==3)){e=v,a[u]=null;break}}if(!e){if(S=l.ownerDocument||document,!E)return S.createTextNode(T);e=S.createElementNS(i,E,T.is?T:l),s&&=(rn.__m&&rn.__m(t,a),!1),a=null}if(E){if(l=E==`template`&&e.content||e,a=E==`textarea`&&T.defaultValue!=null?null:a&&h.call(l.childNodes),!s&&a)for(C={},u=0;u<e.attributes.length;u++)C[(v=e.attributes[u]).name]=v.value;for(u in C)v=C[u],u==`dangerouslySetInnerHTML`?m=v:u==`children`||u in T||u==`value`&&`defaultValue`in T||u==`checked`&&`defaultChecked`in T||k(e,u,null,v,i);for(u in T)v=T[u],u==`children`?g=v:u==`dangerouslySetInnerHTML`?f=v:u==`value`?y=v:u==`checked`?b=v:s&&typeof v!=`function`||C[u]===v||k(e,u,v,C[u],i);f?(s||m&&(f.__html==m.__html||f.__html==e.innerHTML)||(e.innerHTML=f.__html),t.__k=[]):(m&&(e.textContent=``),(E==`foreignObject`||i==`http://www.w3.org/1998/Math/MathML`&&p.test(E))&&(i=`http://www.w3.org/1999/xhtml`),w(l,g,t,n,r,i,a,o,a?a[0]:n.__k&&x(n,0),s,c),a&&a.some(_)),s&&E!=`textarea`||(u=`value`,E==`progress`&&y==null?e.removeAttribute(u):y==null||y===e[u]&&(E!=`progress`||y)||k(e,u,y,C[u],i),u=`checked`,b!=null&&b!=e[u]&&k(e,u,b,C[u],i))}else C===T||s&&e.data==T||(e.data=T);return e}function te(e,t,n,r){try{typeof e==`function`?t?t.__x=e(t)||1:(r&&=r.__c||r.__e)&&(t=r.__x)&&(r.__x=null,typeof t==`function`?t():e(null)):e.current=t}catch(e){rn.__e(e,n)}}function ne(e,t,n){var r,i,a,o;if(rn.unmount&&rn.unmount(e),!(r=e.ref)||r.current&&r.current!=e.__e||te(r,null,t,e),r=e.__c){if(r.componentWillUnmount)try{r.componentWillUnmount()}catch(e){rn.__e(e,t)}r.__P=r.__n=null}if(r=e.__k)for(o=0;o<r.length;o++)r[o]&&ne(r[o],t,typeof e.type!=`function`||n&&!e.props.__P);n||((r=e.__c)&&(r=r.__z)&&(i=M(r,a=[]))&&(r==e.__e&&a.some(_),_(i),_(r)),_(e.__e)),e.__e=e.__c=e.__=null}function re(e,t,n){return this.constructor(e,n)}rn={__e:function(e,t,n,r){for(var a,o,s;t=t.__;)if((a=t.__c)&&(t=a.__v)&&!(1&a.__g)){a.__g|=4;try{if((s=(o=a.constructor)&&o.getDerivedStateFromError)&&a.setState(o.getDerivedStateFromError(e)),a.componentDidCatch&&(a.componentDidCatch(e,r||{}),s=1),s&&8&a.__g)return void(a.__g|=2)}catch(t){e=t}}throw i=0,e}},an=0,b.prototype.setState=function(e,t){var n=this.__s;n&&n!=this.state||(n=this.__s=g({},this.state)),typeof e==`function`&&(e=e(g({},n),this.props)),e&&(g(n,e),this.__v&&(t&&this.__k.push(t),S(this)))},b.prototype.forceUpdate=function(e){this.__v&&(this.__g|=4,e&&this.__h.push(e),S(this))},b.prototype.render=y,oi=[],i=0,a=function(e,t){return e.__v.__b-t.__v.__b},o=Symbol(),s=/(PointerCapture)$|Capture$/i,c=0,l={};var ie,F,ae,oe=Object.is,se=0,ce=[],le=[],ue=rn,de=ue.__r,fe=ue.diffed,pe=ue.__c,me=ue.unmount;function he(e){var t=ie++;ue.__h&&ue.__h(F,t,se||e),se=0;var n=F.__H||(F.__H={__:[],__h:[]});return n.__[t]||(n.__[t]={})}function ge(e){return se=1,function(e,t,n){var r,i=he(2);return i.t=e,i.__c||(i.__=[Ee(void 0,t),function(e){var t=(i.__N||i.__)[0],n=i.t(t,e);oe(t,n)||(i.__N=[n,i.__[1]],i.__c.setState({}))}],i.__c=F,F.__f||(F.__f=!0,F.shouldComponentUpdate=(r=F.shouldComponentUpdate,function(e,t,n){var i=this.__H;if(!i)return!0;var a=!1,o=this.props!=e;if(i.__.some(function(e){e.__N&&(a=!0,oe(e.__[0],e.__N[0])||(o=!0))}),r){var s=r.call(this,e,t,n);return a?s||o:s}return!a||o}))),i.__}(Ee,e)}function _e(e,t){var n=he(3);!ue.__s&&L(n.__H,t)&&(n.__P=!0,n.__=e,n.u=t,F.__H.__h.push(n))}function ve(e){return se=5,ye(function(){return{current:e}},[])}function ye(e,t){var n=he(7);return L(n.__H,t)&&(n.__=e(),n.__H=t),n.__}function be(e){for(var t,n=[],r=function(){try{we(t)}catch(r){e?ue.__e(r,{__:(t=t.__P)&&t.__v}):(t.__c=function(){throw r},n.push(t))}};t=le.shift();)r();le=n}function xe(){var e;do for(be(1);e=ce.shift();){var t=e.__H;if(e.__P&&t)try{t.__h.some(we),t.__h.some(Te),t.__h=[]}catch(n){t.__h=[],ue.__e(n,e.__v)}}while(le.length)}ue.__k=be,ue.__r=function(e){de&&de(e);var t=e.__c,n=t.__H;n&&(F==t?t.__h=[]:(n.__h.some(we),n.__h.some(Te)),n.__h=[],n.__.some(function(e){e.__N&&(e.__=e.__N),e.u=e.__N=void 0})),F=t,ie=0},ue.diffed=function(e){fe&&fe(e);var t=e.__c;t&&t.__H&&(t.__H.__h.length&&Ce(ce.push(t)),t.__H.__.some(function(e){e.u&&(e.__H=e.u)})),F=null},ue.__c=function(e,t){t.some(function(e){try{e.__h.some(we),e.__h=e.__h.filter(function(e){return!e.__||Te(e)})}catch(t){e.__h=[function(){throw t}]}}),pe&&pe(e,t)},ue.unmount=function(e){me&&me(e);var t,n,r=e.__c;r&&r.__H&&(r.__H.__.some(function(r){try{if(r.__P&&r.__c){if(n===void 0){for(n=e.__;n&&(!n.__c||!n.__c.__P);)n=n.__;n&&=n.__c}r.__P=n,Ce(le.push(r))}else we(r)}catch(e){t=e}}),r.__H=void 0,t&&ue.__e(t,r.__v))};var Se=typeof requestAnimationFrame==`function`;function I(e){var t=function(){clearTimeout(n),Se&&cancelAnimationFrame(r),setTimeout(e)},n=setTimeout(t,35),r=Se&&requestAnimationFrame(t)}function Ce(e){e!=1&&ae==ue.requestAnimationFrame||((ae=ue.requestAnimationFrame)||I)(xe)}function we(e){var t=e.__c;typeof t==`function`&&(e.__c=void 0,t())}function Te(e){e.__c=e.__()}function L(e,t){return!e||e.length!=t.length||t.some(function(t,n){return!oe(t,e[n])})}function Ee(e,t){return typeof t==`function`?t(e):t}var R=3.141592653589793,et=1.5707963267948966,tt=R/180,nt=180/R,rt=.6366197723675814,it=1.5707963267341256,at=6077100506506192e-26,ot=-.16666666666666632,st=.00833333333332249,ct=-.0001984126982985795,lt=27557313707070068e-22,ut=-2.5050760253406863e-8,dt=158969099521155e-24,ft=.0416666666666666,pt=-.001388888888887411,mt=2480158728947673e-20,ht=-2.7557314351390663e-7,gt=2.087572321298175e-9,_t=-11359647557788195e-27;function vt(e){let t=e*e,n=st+t*(ct+t*(lt+t*(ut+t*dt)));return e+t*e*(ot+t*n)}function yt(e){let t=e*e,n=t*(ft+t*(pt+t*(mt+t*(ht+t*(gt+t*_t)))));return 1-(.5*t-t*n)}function bt(e){let t=Math.round(e*rt),n=e-t*it-t*at;switch(t&3){case 0:return vt(n);case 1:return yt(n);case 2:return-vt(n);default:return-yt(n)}}function xt(e){let t=Math.round(e*rt),n=e-t*it-t*at;switch(t&3){case 0:return yt(n);case 1:return-vt(n);case 2:return-yt(n);default:return vt(n)}}var St=[.4636476090008061,.7853981633974483,.982793723247329,1.5707963267948966],Ct=[22698777452961687e-33,3061616997868383e-32,13903311031230998e-33,6123233995736766e-32],wt=[.3333333333333293,-.19999999999876483,.14285714272503466,-.11111110405462356,.09090887133436507,-.0769187620504483,.06661073137387531,-.058335701337905735,.049768779946159324,-.036531572744216916,.016285820115365782];function Tt(e){if(e!==e)return e;let t=e<0,n=t?-e:e,r;if(n>=7378697629483821e4)return t?-1.5707963267948966:et;if(n<.4375){if(n<1.862645149230957e-9)return e;r=-1}else n<1.1875?n<.6875?(r=0,n=(2*n-1)/(2+n)):(r=1,n=(n-1)/(n+1)):n<2.4375?(r=2,n=(n-1.5)/(1+1.5*n)):(r=3,n=-1/n);let i=n*n,a=i*i,o=i*(wt[0]+a*(wt[2]+a*(wt[4]+a*(wt[6]+a*(wt[8]+a*wt[10]))))),s=a*(wt[1]+a*(wt[3]+a*(wt[5]+a*(wt[7]+a*wt[9])))),c;return c=r<0?n-n*(o+s):St[r]-(n*(o+s)-Ct[r]-n),t?-c:c}function Et(e,t){return t>0?Tt(e/t):t<0?e>=0?Tt(e/t)+R:Tt(e/t)-R:e>0?et:e<0?-1.5707963267948966:0}function en(e,t){return Math.sqrt(e*e+t*t)}var tn=new Float64Array(2100),nn=1075;tn[nn]=1;for(let e=1;e<=1023;e++)tn[nn+e]=tn[nn+e-1]*2;for(let e=1;e<=1074;e++)tn[nn-e]=tn[nn-e+1]*.5;var e=new Float64Array(1),t=new Uint32Array(e.buffer);e[0]=1,+(t[1]===0x3ff00000);function on(e,t,n){let r=1/0,i=0;for(let a=0;a<t;a++){let o=a,s=Math.abs(e[a*t+a]);for(let n=a+1;n<t;n++){let r=Math.abs(e[n*t+a]);r>s&&(s=r,o=n)}if(n[a]=o,s===0||s!==s)return 0;if(s<r&&(r=s),s>i&&(i=s),o!==a)for(let n=0;n<t;n++){let r=e[a*t+n];e[a*t+n]=e[o*t+n],e[o*t+n]=r}let c=1/e[a*t+a];for(let n=a+1;n<t;n++){let r=e[n*t+a]*c;if(r!==0){e[n*t+a]=r;for(let i=a+1;i<t;i++)e[n*t+i]-=r*e[a*t+i]}}}return r/i}function sn(e,t,n,r){for(let e=0;e<t;e++){let t=n[e];if(t!==e){let n=r[e];r[e]=r[t],r[t]=n}}for(let n=0;n<t;n++){let i=r[n];if(i!==0)for(let a=n+1;a<t;a++)r[a]-=e[a*t+n]*i}for(let n=t-1;n>=0;n--){let i=r[n];for(let a=n+1;a<t;a++)i-=e[n*t+a]*r[a];r[n]=i/e[n*t+n]}}var cn=`frame`,ln=`pbl.suspension.bike`,un={29:375,"27.5":357},dn=[`frame`,`links`,`fork`,`cockpit`,`saddle`,`wheels`,`cranks`,`shock`],fn=[`frame`,`link`,`hardware`,`bolt`,`rim`,`stanchion`,`shock`,`spring`,`chain`,`saddle`,`fork`,`cockpit`,`cranks`],pn={width:[700,820,780],rise:[0,60,25],sweep:[0,12,5],stem:[35,90,60]},mn=/^#[0-9a-f]{6}$/i,hn=/^[a-z][a-z0-9-]{0,39}$/,gn=e=>!!e&&typeof e==`object`&&!Array.isArray(e),_n=e=>typeof e==`number`&&Number.isFinite(e)?Math.min(Math.max(e,0),1):void 0,vn=1.01325;function yn(e,t,n){return e.type===`coil`?e.rate*(t+e.preload)+e.rate*e.progression*t*t/(2*n):function(e,t){let n=R/4*e.bore*e.bore,r=n-R/4*e.shaft*e.shaft,i=(e.posVolume-e.spacers*e.spacerVolume)*1e3,a=e.negVolume*1e3,o=e=>Math.max(i-n*e,1e-6*i),s=e=>a+r*e,c=e.pressure+vn,l=c*o(0)/o(e.portPosition),u=c*o(0)/o(t),d=l*s(e.portPosition)/s(t);return{pPos:u,pNeg:d,force:.1*(u*n-d*r-vn*(n-r))}}(e,t).force}vn*1e5;var bn=[{id:`single-pivot`,name:`Single pivot`,blurb:`One swingarm on one pivot, driving the shock directly. The axle moves on a simple arc.`},{id:`linkage-single-pivot`,name:`Linkage-driven single pivot`,blurb:`Axle still swings on one pivot, but a pushrod and rocker shape how the shock is compressed.`},{id:`horst-four-bar`,name:`Horst-link four-bar`,blurb:`A pivot on the chainstay ahead of the axle puts the wheel on the seatstay, separating braking from the main pivot.`},{id:`split-pivot`,name:`Split pivot`,blurb:`The chainstay-seatstay pivot sits on the axle. Single-pivot axle path, with the brake on the seatstay.`},{id:`dual-short-link`,name:`Dual short link`,blurb:`A rigid rear triangle on two short links. The virtual pivot moves through the travel.`},{id:`six-bar`,name:`Six-bar`,blurb:`A four-bar wheel linkage plus two extra links that drive the shock, tuning leverage independently.`},{id:`high-single-pivot-idler`,name:`High single pivot with idler`,blurb:`A high main pivot gives a rearward axle path. The idler routes the chain past the pivot to control kickback.`},{id:`high-pivot-four-bar-idler`,name:`High-pivot four-bar with idler`,blurb:`High main pivot and idler for a rearward path, with a Horst link to tune braking separately. The shock stands low, in front of the seat tube, as on many downhill bikes.`}],xn={type:`air`,pressure:11.5,bore:46,shaft:31,posVolume:150,negVolume:12,portPosition:10,spacers:0,spacerVolume:5},Sn=[10,12,14,16,18,21,24,28,32,36,44,52];function Cn(){return{damper:{compression:{low:3200,high:1200,knee:.15},rebound:{low:7500,high:3e3,knee:.25},hbo:{start:.8,coeff:4e3}},friction:{breakaway:60,coulomb:40,viscous:0,sideLoad:0},bumper:{length:6,force:2500}}}function wn(e){return{spring:{type:`air`,pressure:6.4,bore:34,shaft:10,posVolume:Math.round(.908*(e+110)),negVolume:30,portPosition:10,spacers:0,spacerVolume:8},damper:{compression:{low:320,high:130,knee:.3},rebound:{low:700,high:320,knee:.4},hbo:{start:.85,coeff:600}},friction:{breakaway:40,coulomb:25,viscous:0,sideLoad:.03},bumper:{length:10,force:1500}}}function Tn(){return{front:{pressure:1.5,casing:`trail`,insert:!1,width:61},rear:{pressure:1.7,casing:`trail`,insert:!1,width:61}}}var En={mass:80,height:1780,handsShare:.15,position:`standing`},er={frame:8.2,rear:1.7,wheelRear:2.7,wheelFront:2.3,forkLowers:1},tr=1.3;function nr(e,t,n){let r=e.x-t.x,i=e.y-t.y,a=Math.sqrt(r*r+i*i)||1;return{x:t.x+r*n/a,y:t.y+i*n/a}}function rr(e,t,n,r,i){let a=bn.find(t=>t.id===e),o={bodies:t.map(([e,t])=>({id:e,name:t})),nodes:n.map(([e,t,n,r,i])=>({id:e,name:t,x:n,y:r,bodies:i})),...r},s=i.forkTravel??160,c=o.nodes.find(e=>e.id===r.shock[0]),l=nr(c,o.nodes.find(e=>e.id===r.shock[1]),i.eyeToEye);return c.x=l.x,c.y=l.y,{format:ln,version:1,name:a.name,template:e,wheels:{front:{size:`29`,radius:un[29]},rear:{size:`29`,radius:un[29]}},front:{reach:480,stack:630,headAngle:64,seatAngle:77,forkLength:411+s,forkOffset:44,forkTravel:s},linkage:o,shock:{stroke:i.stroke,spring:{...xn,pressure:i.pressures[0],posVolume:i.posVolume??Math.round(1.662*(i.stroke+30))},...Cn()},fork:function(e,t){return e.spring.type===`air`?{...e,spring:{...e.spring,pressure:t}}:e}(wn(s),i.pressures[1]),tires:Tn(),rider:{...En},masses:{...er,rear:i.rear??er.rear},gasExponent:tr,drivetrain:{chainrings:[32],cassette:[...Sn],refGear:[0,11],idler:i.idler??null},com:{x:-30,y:775},sag:{rearPct:30,frontPct:20}}}var ir=cn;function ar(e){switch(e){case`single-pivot`:return rr(e,[[`swingarm`,`Swingarm`]],[[`main`,`Main pivot`,33,74,[ir,`swingarm`]],[`axle`,`Rear axle`,-440,30,[`swingarm`]],[`shock-r`,`Shock mount (swingarm)`,0,328,[`swingarm`]],[`shock-f`,`Shock mount (frame)`,166,207.5,[ir]]],{axle:`axle`,shock:[`shock-f`,`shock-r`],brake:`swingarm`},{stroke:60,pressures:[9.35,6.55],eyeToEye:205});case`linkage-single-pivot`:return rr(e,[[`swingarm`,`Swingarm`],[`pushrod`,`Seatstay link`],[`rocker`,`Rocker`]],[[`main`,`Main pivot`,2.5,76,[ir,`swingarm`]],[`axle`,`Rear axle`,-440,30,[`swingarm`]],[`ss-lower`,`Seatstay pivot`,-395,70,[`swingarm`,`pushrod`]],[`ss-upper`,`Rocker pivot (rear)`,-143,326.5,[`pushrod`,`rocker`]],[`rocker`,`Rocker pivot (frame)`,-38,335,[ir,`rocker`]],[`shock-r`,`Shock mount (rocker)`,-21,394.5,[`rocker`]],[`shock-f`,`Shock mount (frame)`,66.5,182,[ir]]],{axle:`axle`,shock:[`shock-f`,`shock-r`],brake:`swingarm`},{stroke:60,pressures:[10.55,6.55],eyeToEye:230});case`horst-four-bar`:return rr(e,[[`chainstay`,`Chainstay`],[`seatstay`,`Seatstay`],[`rocker`,`Rocker`]],[[`main`,`Main pivot`,-.5,61.5,[ir,`chainstay`]],[`horst`,`Horst pivot`,-395,4.5,[`chainstay`,`seatstay`]],[`axle`,`Rear axle`,-440,30,[`seatstay`]],[`ss-upper`,`Rocker pivot (rear)`,-162.5,379.5,[`seatstay`,`rocker`]],[`rocker`,`Rocker pivot (frame)`,-38,335,[ir,`rocker`]],[`shock-r`,`Shock mount (rocker)`,8,387.5,[`rocker`]],[`shock-f`,`Shock mount (frame)`,84,170.5,[ir]]],{axle:`axle`,shock:[`shock-f`,`shock-r`],brake:`seatstay`},{stroke:65,pressures:[9.85,6.5],eyeToEye:230});case`split-pivot`:return rr(e,[[`chainstay`,`Chainstay`],[`seatstay`,`Seatstay`],[`rocker`,`Rocker`]],[[`main`,`Main pivot`,4,75.5,[ir,`chainstay`]],[`axle`,`Rear axle / split pivot`,-440,30,[`chainstay`,`seatstay`]],[`ss-upper`,`Rocker pivot (rear)`,-135.5,329,[`seatstay`,`rocker`]],[`rocker`,`Rocker pivot (frame)`,-32,338.5,[ir,`rocker`]],[`shock-r`,`Shock mount (rocker)`,-16,394.5,[`rocker`]],[`shock-f`,`Shock mount (frame)`,68.5,202.5,[ir]]],{axle:`axle`,shock:[`shock-f`,`shock-r`],brake:`seatstay`},{stroke:55,pressures:[11,6.95],eyeToEye:210,forkTravel:150});case`dual-short-link`:return rr(e,[[`rear`,`Rear triangle`],[`lower`,`Lower link`],[`upper`,`Upper link`]],[[`lower-f`,`Lower link (frame)`,40.5,67,[ir,`lower`]],[`lower-r`,`Lower link (rear)`,-32.5,59,[`lower`,`rear`]],[`upper-f`,`Upper link (frame)`,-44.5,272,[ir,`upper`]],[`upper-r`,`Upper link (rear)`,-133.5,372,[`upper`,`rear`]],[`axle`,`Rear axle`,-440,30,[`rear`]],[`shock-r`,`Shock mount (upper link)`,3.5,326.5,[`upper`]],[`shock-f`,`Shock mount (frame)`,104.5,120,[ir]]],{axle:`axle`,shock:[`shock-f`,`shock-r`],brake:`rear`},{stroke:60,pressures:[10.2,6.55],eyeToEye:230});case`six-bar`:return rr(e,[[`chainstay`,`Chainstay`],[`seatstay`,`Seatstay`],[`rocker`,`Rocker`],[`pull`,`Pull link`],[`bellcrank`,`Shock link`]],[[`main`,`Main pivot`,-10,60.5,[ir,`chainstay`]],[`horst`,`Horst pivot`,-395,2,[`chainstay`,`seatstay`]],[`axle`,`Rear axle`,-440,30,[`seatstay`]],[`ss-upper`,`Rocker pivot (rear)`,-124,303.5,[`seatstay`,`rocker`]],[`rocker`,`Rocker pivot (frame)`,-35,290,[ir,`rocker`]],[`rocker-f`,`Rocker to pull link`,14,335,[`rocker`,`pull`]],[`pull-b`,`Pull link to shock link`,51.5,193.5,[`pull`,`bellcrank`]],[`bell`,`Shock link pivot (frame)`,-25,165,[ir,`bellcrank`]],[`shock-r`,`Shock mount (shock link)`,-63.5,215,[`bellcrank`]],[`shock-f`,`Shock mount (frame)`,166,229,[ir]]],{axle:`axle`,shock:[`shock-f`,`shock-r`],brake:`seatstay`},{stroke:65,pressures:[11.1,6.2],eyeToEye:230,forkTravel:170,rear:2.4});case`high-single-pivot-idler`:return rr(e,[[`swingarm`,`Swingarm`]],[[`main`,`Main pivot`,-38.5,182.5,[ir,`swingarm`]],[`axle`,`Rear axle`,-440,30,[`swingarm`]],[`shock-r`,`Shock mount (swingarm)`,-.5,358,[`swingarm`]],[`shock-f`,`Shock mount (frame)`,177,212,[ir]]],{axle:`axle`,shock:[`shock-f`,`shock-r`],brake:`swingarm`},{stroke:65,pressures:[8.8,6.6],eyeToEye:230,idler:{body:ir,x:13,y:172,teeth:16}});case`high-pivot-four-bar-idler`:return rr(e,[[`chainstay`,`Chainstay`],[`seatstay`,`Seatstay`],[`rocker`,`Rocker`]],[[`main`,`Main pivot`,-54,167,[ir,`chainstay`]],[`horst`,`Horst pivot`,-396,11.5,[`chainstay`,`seatstay`]],[`axle`,`Rear axle`,-440,30,[`seatstay`]],[`ss-upper`,`Rocker pivot (rear)`,-128,291.5,[`seatstay`,`rocker`]],[`rocker`,`Rocker pivot (frame)`,-23,266.5,[ir,`rocker`]],[`shock-r`,`Shock mount (rocker)`,61.5,325,[`rocker`]],[`shock-f`,`Shock mount (frame)`,70,95,[ir]]],{axle:`axle`,shock:[`shock-f`,`shock-r`],brake:`seatstay`},{stroke:65,pressures:[9.8,6.28],rear:1.95,eyeToEye:230,forkTravel:170,idler:{body:ir,x:8,y:167,teeth:16}})}}var or=e=>typeof e==`object`&&!!e&&!Array.isArray(e),sr={bodies:12,nodes:40,nodeBodies:6,chainrings:3,cassette:14,name:120,dynoPoints:2001};function cr(e,t){if(!or(e))return t??e;if(!or(t))return e;let n={};for(let r of Object.keys(e))n[r]=cr(e[r],t[r]);for(let e of Object.keys(t))e in n||(n[e]=t[e]);return n}function lr(e){let t=[],n=e=>{t.length<8&&t.push(e)};if(!or(e))return{design:null,problems:[`The file does not contain a bike.`]};if(e.format!==`pbl.suspension.bike`)return{design:null,problems:[`The file's "format" is not "${ln}", so it is not a Suspension Lab bike.`]};if(e.version!==1)return{design:null,problems:[`The file is format version ${String(e.version).slice(0,20)}; this app reads version 1.`]};let r=(e,t,r,i,a)=>{let o=or(e)?e[t]:void 0;return typeof o!=`number`||!Number.isFinite(o)?(n(`${r}: "${t}" is missing or is not a number.`),i):o<i||o>a?(n(`${r}: "${t}" is ${Number(o.toPrecision(6))}, outside the accepted range ${i} to ${a}.`),i):o},i=(t,r)=>{let i=e[t];return or(i)?i:(n(`${r} is missing.`),null)},a=(e,t)=>typeof e==`string`&&e.length>0?e.slice(0,t):null,o=i(`wheels`,`Wheel sizes`),s=e=>{let t=o?.[e];return!or(t)||t.size!==`29`&&t.size!==`27.5`?(n(`The ${e} wheel size must be "29" or "27.5".`),{size:`29`,radius:375}):{size:t.size,radius:r(t,`radius`,`${e} wheel`,200,450)}},c={front:s(`front`),rear:s(`rear`)},l=i(`front`,`Front geometry`),u={reach:r(l,`reach`,`Front geometry`,100,1e3),stack:r(l,`stack`,`Front geometry`,200,1e3),headAngle:r(l,`headAngle`,`Front geometry`,45,85),seatAngle:r(l,`seatAngle`,`Front geometry`,45,90),forkLength:r(l,`forkLength`,`Front geometry`,200,900),forkOffset:r(l,`forkOffset`,`Front geometry`,0,150),forkTravel:r(l,`forkTravel`,`Front geometry`,20,300)},d=i(`linkage`,`The linkage (bodies and points)`),f=[],p=[],m=``,h=[``,``],g=``;if(d){let e=Array.isArray(d.bodies)?d.bodies:null,t=Array.isArray(d.nodes)?d.nodes:null;(!e||e.length<1||e.length>sr.bodies)&&n(`The linkage needs between 1 and ${sr.bodies} moving parts.`),(!t||t.length<3||t.length>sr.nodes)&&n(`The linkage needs between 3 and ${sr.nodes} points.`);let i=new Set([cn]);for(let t of(e??[]).slice(0,sr.bodies)){let e=or(t)?a(t.id,40):null;!e||i.has(e)?n(`A linkage part has no id, or two parts share one.`):(i.add(e),f.push({id:e,name:a(t.name,60)??e}))}let o=new Set;for(let e of(t??[]).slice(0,sr.nodes)){let t=or(e)?a(e.id,40):null;if(!t||o.has(t)||!or(e)){n(`A linkage point has no id, or two points share one.`);continue}let s=Array.isArray(e.bodies)?e.bodies:[];s.length<1||s.length>sr.nodeBodies||s.some(e=>typeof e!=`string`||!i.has(e))||new Set(s).size!==s.length?n(`Linkage point "${t}" must list between 1 and ${sr.nodeBodies} different parts that exist.`):(o.add(t),p.push({id:t,name:a(e.name,60)??t,x:r(e,`x`,`Linkage point "${t}"`,-3e3,3e3),y:r(e,`y`,`Linkage point "${t}"`,-3e3,3e3),bodies:s,...e.locked===!0?{locked:!0}:{}}))}(m=typeof d.axle==`string`&&o.has(d.axle)?d.axle:``)||n(`The rear axle point is not named, or names a point that does not exist.`);let s=Array.isArray(d.shock)?d.shock:[];s.length!==2||typeof s[0]!=`string`||typeof s[1]!=`string`||!o.has(s[0])||!o.has(s[1])||s[0]===s[1]?n(`The two shock mounts are not named, or name points that do not exist.`):h=[s[0],s[1]],(g=typeof d.brake==`string`&&i.has(d.brake)?d.brake:``)||n(`The part that carries the rear brake is not named, or does not exist.`)}let _=(e,t,i,a)=>{if(or(e)&&e.type===`coil`)return{type:`coil`,rate:r(e,`rate`,t,.5,400),preload:r(e,`preload`,t,0,60),progression:r(e,`progression`,t,0,1e3)};or(e)&&e.type===`air`||(n(`${t}: the spring "type" must be "air" or "coil".`),e={});let o=r(e,`bore`,t,8,120);return{type:`air`,pressure:r(e,`pressure`,t,0,i?25:40),bore:o,shaft:r(e,`shaft`,t,0,Math.max(o-.5,0)),posVolume:r(e,`posVolume`,t,1,3e3),negVolume:r(e,`negVolume`,t,.1,3e3),portPosition:r(e,`portPosition`,t,0,a),spacers:Math.round(r(e,`spacers`,t,0,20)),spacerVolume:r(e,`spacerVolume`,t,0,200)}},v=(e,t)=>({low:r(e,`low`,t,0,5e5),high:r(e,`high`,t,0,5e5),knee:r(e,`knee`,t,.005,10)}),y=(e,t)=>{let n=or(e)?e:{},i=n.dyno;return{compression:v(n.compression,`${t}, compression`),rebound:v(n.rebound,`${t}, rebound`),dyno:function(e){if(!e||!Array.isArray(e.v)||!Array.isArray(e.f)||e.v.length!==e.f.length||e.v.length<2||e.v.length>2001)return!1;for(let t=0;t<e.v.length;t++)if(typeof e.v[t]!=`number`||typeof e.f[t]!=`number`||!Number.isFinite(e.v[t])||!Number.isFinite(e.f[t])||t>0&&!(e.v[t]>e.v[t-1])||e.v[t]*e.f[t]<0)return!1;let t=e.v.indexOf(0);return t>=0&&e.f[t]===0}(i)&&i.v.length<=sr.dynoPoints?{name:a(i.name,80)??`Measured curve`,v:i.v.slice(),f:i.f.slice()}:null,hbo:{start:r(n.hbo,`start`,`${t}, bottom-out`,0,.999),coeff:r(n.hbo,`coeff`,`${t}, bottom-out`,0,1e6)}}},b=(e,t)=>({breakaway:r(e,`breakaway`,t,0,5e3),coulomb:r(e,`coulomb`,t,0,5e3),viscous:r(e,`viscous`,t,0,1e5),sideLoad:r(e,`sideLoad`,t,0,1)}),x=(e,t)=>({length:r(e,`length`,t,0,60),force:r(e,`force`,t,0,1e5)}),S=i(`shock`,`The shock`),C=r(S,`stroke`,`Shock`,10,150),w=cr({...Cn()},S??{}),T={stroke:C,spring:_(S?.spring,`Shock spring`,!1,C),damper:y(w.damper,`Shock damper`),friction:b(w.friction,`Shock friction`),bumper:x(w.bumper,`Shock bumper`)},E=cr(wn(u.forkTravel),e.fork),D={spring:_(E.spring,`Fork spring`,!0,u.forkTravel),damper:y(E.damper,`Fork damper`),friction:b(E.friction,`Fork friction`),bumper:x(E.bumper,`Fork bumper`)},O=cr(Tn(),e.tires),k=e=>{let t=O[e],i=or(t)?t.casing:null;return i!==`light`&&i!==`trail`&&i!==`enduro`&&i!==`dh`&&n(`The ${e} tire casing must be light, trail, enduro or dh.`),{pressure:r(t,`pressure`,`${e} tire`,.3,6),casing:i===`light`||i===`trail`||i===`enduro`||i===`dh`?i:`trail`,insert:or(t)&&t.insert===!0,width:r(t,`width`,`${e} tire`,20,130)}},A={front:k(`front`),rear:k(`rear`)},j=cr({...En},e.rider),M={mass:r(j,`mass`,`Rider`,20,250),height:r(j,`height`,`Rider`,1e3,2300),handsShare:r(j,`handsShare`,`Rider`,0,.9),position:j.position===`seated`?`seated`:`standing`},N=cr({...er},e.masses),P={frame:r(N,`frame`,`Masses`,.5,40),rear:r(N,`rear`,`Masses`,.1,20),wheelRear:r(N,`wheelRear`,`Masses`,.3,15),wheelFront:r(N,`wheelFront`,`Masses`,.3,15),forkLowers:r(N,`forkLowers`,`Masses`,.1,10)},ee=e.gasExponent===void 0?1.3:r(e,`gasExponent`,`Air springs`,1,1.67),te=i(`drivetrain`,`The drivetrain`),ne=(e,t,r,i)=>{let a=te&&Array.isArray(te[e])?te[e]:null;return!a||a.length<1||a.length>t||a.some(e=>typeof e!=`number`||!Number.isInteger(e)||e<r||e>i)?(n(`Drivetrain: "${e}" must be a list of 1 to ${t} whole tooth counts between ${r} and ${i}.`),[r]):a},re=ne(`chainrings`,sr.chainrings,10,80),ie=ne(`cassette`,sr.cassette,6,70),F=te&&Array.isArray(te.refGear)?te.refGear:[],ae=[0,0];F.length!==2||!Number.isInteger(F[0])||!Number.isInteger(F[1])||F[0]<0||F[0]>=re.length||F[1]<0||F[1]>=ie.length?n(`Drivetrain: "refGear" must name a chainring and a cog that exist.`):(ae[0]=F[0],ae[1]=F[1]);let oe=null;if(te&&te.idler!==null&&te.idler!==void 0){let e=te.idler,t=or(e)&&typeof e.body==`string`&&(e.body===`frame`||f.some(t=>t.id===e.body))?e.body:``;t||n(`The idler must be mounted on the frame or on a part that exists.`),oe={body:t||`frame`,x:r(e,`x`,`Idler`,-3e3,3e3),y:r(e,`y`,`Idler`,-3e3,3e3),teeth:Math.round(r(e,`teeth`,`Idler`,8,40))}}let se=i(`com`,`The centre of mass`),ce={x:r(se,`x`,`Centre of mass`,-3e3,3e3),y:r(se,`y`,`Centre of mass`,-3e3,3e3)},le=i(`sag`,`Reference sag`),ue={rearPct:r(le,`rearPct`,`Reference sag`,0,80),frontPct:r(le,`frontPct`,`Reference sag`,0,80)};if(t.length)return{design:null,problems:t};let de=function(e){if(!gn(e))return;let t={};if(gn(e.paint)){let n={};for(let t of fn){let r=e.paint[t];if(!gn(r)||typeof r.color!=`string`||!mn.test(r.color))continue;let[i,a]=[_n(r.rough),_n(r.metal)],o=t===`frame`&&typeof r.fade==`string`&&mn.test(r.fade)?r.fade.toLowerCase():void 0;n[t]={color:r.color.toLowerCase(),...o&&{fade:o},...i!==void 0&&{rough:i},...a!==void 0&&{metal:a}}}Object.keys(n).length&&(t.paint=n)}if(gn(e.parts)){let n={};for(let t of dn){let r=e.parts[t];typeof r==`string`&&hn.test(r)&&(n[t]=r)}Object.keys(n).length&&(t.parts=n)}if(gn(e.bar)){let n={};for(let t of Object.keys(pn)){let r=e.bar[t],[i,a]=pn[t];typeof r==`number`&&Number.isFinite(r)&&(n[t]=Math.min(Math.max(r,i),a))}Object.keys(n).length&&(t.bar=n)}return Object.keys(t).length?t:void 0}(e.look),fe=typeof e.template==`string`&&/^[a-z0-9-]{1,40}$/.test(e.template)?e.template:`single-pivot`;return{design:{format:ln,version:1,name:a(e.name,sr.name)??`Imported bike`,template:fe,wheels:c,front:u,linkage:{bodies:f,nodes:p,axle:m,shock:h,brake:g},shock:T,fork:D,tires:A,rider:M,masses:P,gasExponent:ee,drivetrain:{chainrings:re,cassette:ie,refGear:ae,idler:oe},com:ce,sag:ue,...de&&{look:de}},problems:[]}}var ur=12.7;function dr(e){return ur/(2*bt(R/e))}function fr(e,t,n,r){let i=en(e,t),a=n/i;if(!(a>-1&&a<1))return!1;let o=Math.sqrt(1-a*a);return r[0]=(e*o+t*a)/i,r[1]=(-e*a+t*o)/i,!0}function pr(e,t){let n=e.front,r=[],i=n.headAngle*tt,a=xt(i),o=-bt(i),s=t-e.wheels.rear.radius+e.wheels.front.radius,c=(n.stack+n.forkOffset*a-s)/-o,l=n.reach+c*a+n.forkOffset*-o,u=c-n.forkLength;return(u<70||u>190)&&r.push({level:`warn`,code:`head-tube`,message:`These numbers imply a ${u.toFixed(0)} mm head tube (including the lower headset). Check stack, fork length and BB drop.`}),{headTopX:n.reach,headTopY:n.stack,steerX:a,steerY:o,axleX:l,axleY:s,crownX:n.reach+u*a,crownY:n.stack+u*o,headTubeLength:u,issues:r}}var mr=0,hr=1,gr=1e-9,_r=class{constructor(e){this.c=e,this.n=3*e.nb,this.q=new Float64Array(this.n),this.dq=new Float64Array(this.n),this.F=new Float64Array(this.n),this.J=new Float64Array(this.n*this.n),this.piv=new Int32Array(this.n),this.cs=new Float64Array(2*e.nb),this.axleY0=e.axle.y,this.shockL0=en(e.shockA.x-e.shockB.x,e.shockA.y-e.shockB.y)}reset(){this.q.fill(0)}trig(){for(let e=0;e<this.c.nb;e++){let t=this.q[3*e+2];this.cs[2*e]=xt(t),this.cs[2*e+1]=bt(t)}}rx(e,t,n){return e<0?t:this.cs[2*e]*t-this.cs[2*e+1]*n}ry(e,t,n){return e<0?n:this.cs[2*e+1]*t+this.cs[2*e]*n}assemble(e,t){let{c:n,n:r,F:i,J:a,q:o}=this;i.fill(0),a.fill(0),this.trig();for(let e=0;e<n.nj;e++){let t=n.ja[e],s=n.jb[e],c=n.jx[e],l=n.jy[e],u=2*e,d=u+1,f=this.rx(t,c,l),p=this.ry(t,c,l),m=this.rx(s,c,l),h=this.ry(s,c,l);i[u]=f-m,i[d]=p-h,t>=0&&(i[u]+=o[3*t],i[d]+=o[3*t+1],a[u*r+3*t]=1,a[u*r+3*t+2]=-p,a[d*r+3*t+1]=1,a[d*r+3*t+2]=f),s>=0&&(i[u]-=o[3*s],i[d]-=o[3*s+1],a[u*r+3*s]=-1,a[u*r+3*s+2]=h,a[d*r+3*s+1]=-1,a[d*r+3*s+2]=-m)}let s=2*n.nj;if(e===mr){let e=n.axle.body,c=this.rx(e,n.axle.x,n.axle.y);i[s]=this.ry(e,n.axle.x,n.axle.y)+o[3*e+1]-this.axleY0-t,a[s*r+3*e+1]=1,a[s*r+3*e+2]=c}else{let e=n.shockA,c=n.shockB,l=this.rx(e.body,e.x,e.y),u=this.ry(e.body,e.x,e.y),d=this.rx(c.body,c.x,c.y),f=this.ry(c.body,c.x,c.y),p=l-d,m=u-f;e.body>=0&&(p+=o[3*e.body],m+=o[3*e.body+1]),c.body>=0&&(p-=o[3*c.body],m-=o[3*c.body+1]);let h=en(p,m),g=p/h,_=m/h;i[s]=h-t,e.body>=0&&(a[s*r+3*e.body]+=g,a[s*r+3*e.body+1]+=_,a[s*r+3*e.body+2]+=-g*u+_*l),c.body>=0&&(a[s*r+3*c.body]-=g,a[s*r+3*c.body+1]-=_,a[s*r+3*c.body+2]-=-g*f+_*d)}}solve(e,t){let{n,F:r,J:i,q:a,dq:o,piv:s}=this;for(let c=0;c<30;c++){this.assemble(e,t);let c=0;for(let e=0;e<n;e++){let t=Math.abs(r[e]);t<=c||(c=t)}if(c!==c||on(i,n,s)<gr)return!1;if(c<1e-10)return o.fill(0),o[n-1]=1,sn(i,n,s,o),!0;for(let e=0;e<n;e++)r[e]=-r[e];sn(i,n,s,r);let l=1;for(let e=0;e<this.c.nb;e++){let t=Math.abs(r[3*e+2]);t*l>.2&&(l=.2/t)}for(let e=0;e<n;e++)a[e]+=l*r[e]}return!1}solveTravel(e){return this.solve(mr,e)}solveShock(e){return this.solve(hr,this.shockL0-e)}point(e,t,n=0){e.body<0?(t[n]=e.x,t[n+1]=e.y):(t[n]=this.rx(e.body,e.x,e.y)+this.q[3*e.body],t[n+1]=this.ry(e.body,e.x,e.y)+this.q[3*e.body+1])}shockLength(){let e=new Float64Array(4);return this.point(this.c.shockA,e,0),this.point(this.c.shockB,e,2),en(e[0]-e[2],e[1]-e[3])}},vr=(e,t=0)=>({ok:!1,issues:e,n:0,nb:t,travel:new Float64Array,pose:new Float64Array,rate:new Float64Array,travelMax:0,strokeReached:0});function yr(e,t,n=.5){let r=[],i=new _r(e),a=new Float64Array(2);if(!(t>0))return vr([{level:`error`,code:`stroke`,message:`Shock stroke must be greater than zero.`}],e.nb);if(i.shockL0<=t)return vr([{level:`error`,code:`shock-short`,message:`The shock mounts are closer together than the shock stroke.`}],e.nb);if(i.reset(),!i.solveTravel(0))return vr([{level:`error`,code:`singular`,message:`The linkage is locked at full extension: two links are in line, or a part is not properly located.`}],e.nb);if(i.solveTravel(.01),i.shockLength()>=i.shockL0)return vr([{level:`error`,code:`shock-extends`,message:`The shock gets longer as the wheel moves up. Move a shock mount so that it is compressed instead.`}],e.nb);i.reset();let o=0,s=0,c=Math.max(1,Math.ceil(t));for(let n=1;n<=c;n++){let l=t*n/c,u=Float64Array.from(i.q);if(!i.solveShock(l)){i.q.set(u),r.push({level:`error`,code:`binds`,message:`The linkage locks up after ${o.toFixed(1)} mm of shock stroke (${s.toFixed(0)} mm of wheel travel). The curves stop there.`});break}i.point(e.axle,a);let d=a[1]-i.axleY0;if(d<s){i.q.set(u),r.push({level:`error`,code:`reverses`,message:`The wheel starts moving back down after ${s.toFixed(0)} mm of travel. The curves stop there.`});break}o=l,s=d}if(s<1)return vr(r.length?r:[{level:`error`,code:`no-travel`,message:`The shock compresses but the wheel barely moves.`}],e.nb);let l=Math.max(2,Math.round(s/n))+1,u=new Float64Array(l),d=new Float64Array(l*i.n),f=new Float64Array(l*i.n);i.reset();let p=0;for(let e=0;e<l;e++){let t=s*e/(l-1);if(!i.solveTravel(t)){r.length||r.push({level:`error`,code:`binds`,message:`The linkage locks up at ${t.toFixed(0)} mm of wheel travel. The curves stop there.`});break}u[e]=t,d.set(i.q,e*i.n),f.set(i.dq,e*i.n),p=e+1}return p<2?vr(r,e.nb):{ok:!r.some(e=>e.level===`error`),issues:r,n:p,nb:e.nb,travel:u.subarray(0,p),pose:d.subarray(0,p*i.n),rate:f.subarray(0,p*i.n),travelMax:u[p-1],strokeReached:o}}function br(e,t,n,r,i=0){if(n.body<0){r[i]=n.x,r[i+1]=n.y;return}let a=(t*e.nb+n.body)*3,o=e.pose[a+2],s=xt(o),c=bt(o);r[i]=s*n.x-c*n.y+e.pose[a],r[i+1]=c*n.x+s*n.y+e.pose[a+1]}function xr(e,t,n,r,i,a,o=0){if(n<0){a[o]=0,a[o+1]=0;return}let s=(t*e.nb+n)*3,c=e.rate[s+2];a[o]=e.rate[s]-c*(i-e.pose[s+1]),a[o+1]=e.rate[s+1]+c*(r-e.pose[s])}var Sr=new Float64Array(8);function Cr(e,t,n,r=t.forkComp[n]){let i=t.front,a=t.axleX[n],o=t.axleY[n],s=i.axleX-r*i.steerX,c=i.axleY-r*i.steerY,l=e.wheels.rear.radius,u=e.wheels.front.radius,d=new Float64Array(2);fr(s-a,c-o,u-l,d);let f=d[0],p=d[1],m=-p,h=a-l*m,g=o-l*f,_=s-u*m,v=c-u*f;return{rearX:a,rearY:o,frontX:s,frontY:c,gx:f,gy:p,ux:m,uy:f,crX:h,crY:g,cfX:_,cfY:v,wheelbase:(_-h)*f+(v-g)*p,comHeight:(e.com.x-h)*m+(e.com.y-g)*f,comX:e.com.x,comY:e.com.y}}function wr(e,t,n,r){let i=t.compiled,a=dr(r.cog),o=dr(r.ring),s=t.axleX[n],c=t.axleY[n],l={cogX:0,cogY:0,aheadX:0,aheadY:0,cx:1,cy:0,idlerOutX:0,idlerOutY:0,ringX:0,ringY:0,c2x:0,c2y:0,hasIdler:!!i.idler,valid:!0},u=new Float64Array(2);if(i.idler){br(t,n,i.idler,Sr,0);let e=Sr[0],r=Sr[1],d=i.idler.r;fr(e-s,r-c,a-d,u)||(l.valid=!1),l.cx=u[0],l.cy=u[1],l.cogX=s-a*u[1],l.cogY=c+a*u[0],l.aheadX=e-d*u[1],l.aheadY=r+d*u[0],fr(-e,-r,d-o,u)||(l.valid=!1),l.c2x=u[0],l.c2y=u[1],l.idlerOutX=e-d*u[1],l.idlerOutY=r+d*u[0],l.ringX=-o*u[1],l.ringY=o*u[0]}else fr(-s,-c,a-o,u)||(l.valid=!1),l.cx=u[0],l.cy=u[1],l.cogX=s-a*u[1],l.cogY=c+a*u[0],l.aheadX=-o*u[1],l.aheadY=o*u[0],l.ringX=l.aheadX,l.ringY=l.aheadY;return l}function Tr(e,t,n){let r=e.compiled,i=-(e.axleDx[t]*n.cx+1*n.cy);return r.idler&&r.idler.body>=0&&(br(e,t,r.idler,Sr,0),xr(e,t,r.idler.body,Sr[0],Sr[1],Sr,2),i+=Sr[2]*(n.cx-n.c2x)+Sr[3]*(n.cy-n.c2y)),i}function Er(e,t,n,r,i,a){let o=t.compiled,s=e.wheels.rear.radius/dr(a.cog),c=t.axleDx[n],l=(r.gx+s*i.cx)*c+(r.gy+s*i.cy)*1;return o.idler&&o.idler.body>=0&&(br(t,n,o.idler,Sr,0),xr(t,n,o.idler.body,Sr[0],Sr[1],Sr,2),l+=s*((i.c2x-i.cx)*Sr[2]+(i.c2y-i.cy)*Sr[3])),-l/(r.ux*c+r.uy*1)*r.wheelbase/r.comHeight*100}function ei(e,t,n){xr(e,t,e.compiled.brake,n.crX,n.crY,Sr,0);let r=Sr[0]*n.gx+Sr[1]*n.gy,i=Sr[0]*n.ux+Sr[1]*n.uy;return-r/i*n.wheelbase/n.comHeight*100}function ti(e,t,n){let r=new Float64Array;return{ok:!1,issues:e,compiled:n,front:t,n:0,nb:n?.nb??0,travel:r,shockComp:r,shockLen:r,leverage:r,axleX:r,axleY:r,axleDx:r,icX:r,icY:r,antiRise:r,gears:[],refGear:0,antiSquat:[],chainGrowth:[],chainGrowthRate:[],kickback:[],springForce:r,wheelForce:r,wheelRate:r,forkComp:r,headAngle:r,seatAngle:r,bbHeight:r,wheelbase:r,reach:r,stack:r,pose:r,rate:r,sagIndex:0,summary:null}}function ni(e,t,n){let r=e.sag.rearPct/100*n,i=e.sag.frontPct/100*e.front.forkTravel;return t<=r?r>0?i*t/r:0:i+(e.front.forkTravel-i)*(t-r)/(n-r)}function ri(e,t=.5){let n=e.linkage.nodes.find(t=>t.id===e.linkage.axle),r=pr(e,n?n.y:0),{compiled:i,issues:a}=function(e){let t=[],n=(e,n)=>t.push({level:`error`,code:e,message:n}),{linkage:r}=e,i=r.bodies.map(e=>e.id),a=new Map([[cn,-1]]);i.forEach((e,t)=>a.set(e,t));let o=i.length;o===0&&n(`no-bodies`,`The linkage has no moving parts.`);let s=[],c=[],l=[],u=[],d=Array(o).fill(0);for(let e of r.nodes){let t=[];for(let r of e.bodies){let i=a.get(r);i===void 0?n(`unknown-body`,`Point "${e.name}" refers to a part that does not exist (${r}).`):(t.includes(i)||t.push(i),i>=0&&d[i]++)}for(let n=1;n<t.length;n++)s.push(t[0]),c.push(t[n]),l.push(e.x),u.push(e.y)}d.forEach((e,t)=>{e<2&&n(`loose-body`,`"${r.bodies[t].name}" needs at least two points to be located.`)});let f=(e,t,i)=>{let o=r.nodes.find(t=>t.id===e);if(!o)return n(`missing-node`,`The ${t} point is missing.`),null;let s=o.bodies.map(e=>a.get(e)).filter(e=>e!==void 0);if(s.length===0)return null;let c=s[0];return i?c=s.find(e=>e>=0)??s[0]:s.includes(-1)&&(c=-1),{body:c,x:o.x,y:o.y}},p=f(r.axle,`rear axle`,!0),m=f(r.shock[0],`shock mount`,!1),h=f(r.shock[1],`shock mount`,!1);p&&p.body<0&&n(`axle-on-frame`,`The rear axle is fixed to the front triangle, so the wheel cannot move.`);let g=a.get(r.brake);(g===void 0||g<0)&&n(`brake-body`,`The brake caliper must be mounted on a moving part.`);let _=s.length,v=3*o-2*_;o>0&&v!==1&&n(`mobility`,v>1?`The linkage is under-constrained (${v} degrees of freedom instead of 1). A pivot is missing.`:`The linkage is over-constrained (${v} degrees of freedom instead of 1). It has one pivot too many and cannot move.`);let y=null,b=e.drivetrain.idler;if(b){let e=a.get(b.body);e===void 0?n(`idler-body`,`The idler is mounted on a part that does not exist.`):y={body:e,x:b.x,y:b.y,r:dr(b.teeth)}}return t.some(e=>e.level===`error`)||!p||!m||!h||g===void 0?{compiled:null,issues:t}:{compiled:{nb:o,bodyIds:i,ja:Int32Array.from(s),jb:Int32Array.from(c),jx:Float64Array.from(l),jy:Float64Array.from(u),nj:_,axle:p,shockA:m,shockB:h,brake:g,idler:y},issues:t}}(e);if(!i)return ti(a,r,null);let o=yr(i,e.shock.stroke,t),s=[...a,...o.issues,...r.issues];if(o.n<2)return ti(s,r,i);let c=o.n,l=o.nb,{gears:u,ref:d}=function(e){let t=[],n=e.drivetrain,r=0;return n.chainrings.forEach((e,i)=>{n.cassette.forEach((a,o)=>{i===n.refGear[0]&&o===n.refGear[1]&&(r=t.length),t.push({ring:e,cog:a,label:`${e}/${a}`})})}),{gears:t,ref:r}}(e),f={...ti(s,r,i),ok:o.ok,n:c,nb:l,travel:o.travel,pose:o.pose,rate:o.rate,gears:u,refGear:d},p=()=>new Float64Array(c);f.shockComp=p(),f.shockLen=p(),f.leverage=p(),f.axleX=p(),f.axleY=p(),f.axleDx=p(),f.icX=p(),f.icY=p(),f.antiRise=p(),f.springForce=p(),f.wheelForce=p(),f.wheelRate=p(),f.forkComp=p(),f.headAngle=p(),f.seatAngle=p(),f.bbHeight=p(),f.wheelbase=p(),f.reach=p(),f.stack=p(),f.antiSquat=u.map(p),f.chainGrowth=u.map(p),f.chainGrowthRate=u.map(p),f.kickback=u.map(p);let m=new Float64Array(8),h=en(i.shockA.x-i.shockB.x,i.shockA.y-i.shockB.y),g=e.shock.stroke;for(let t=0;t<c;t++){br(f,t,i.axle,m,0),f.axleX[t]=m[0],f.axleY[t]=m[1],xr(f,t,i.axle.body,m[0],m[1],m,2),f.axleDx[t]=m[2];let n=(t*l+i.axle.body)*3,r=f.rate[n+2];Math.abs(r)>1e-12?(f.icX[t]=f.pose[n]-f.rate[n+1]/r,f.icY[t]=f.pose[n+1]+f.rate[n]/r):(f.icX[t]=NaN,f.icY[t]=NaN),br(f,t,i.shockA,m,0),br(f,t,i.shockB,m,2),xr(f,t,i.shockA.body,m[0],m[1],m,4),xr(f,t,i.shockB.body,m[2],m[3],m,6);let a=m[0]-m[2],s=m[1]-m[3],c=en(a,s),u=(a*(m[4]-m[6])+s*(m[5]-m[7]))/c;f.shockLen[t]=c,f.shockComp[t]=h-c,f.leverage[t]=-1/u;let d=yn(e.shock.spring,f.shockComp[t],g);f.springForce[t]=d,f.wheelForce[t]=d/f.leverage[t],f.forkComp[t]=ni(e,f.travel[t],o.travelMax)}let _=f.travel[1]-f.travel[0];for(let e=0;e<c;e++)e===0?f.wheelRate[e]=(f.wheelForce[1]-f.wheelForce[0])/_:e===c-1?f.wheelRate[e]=(f.wheelForce[e]-f.wheelForce[e-1])/_:f.wheelRate[e]=(f.wheelForce[e+1]-f.wheelForce[e-1])/(2*_);let v=e.front,y=new Float64Array(u.length);for(let t=0;t<c;t++){let n=Cr(e,f,t),i=Et(n.gy,n.gx)*nt;f.headAngle[t]=v.headAngle+i,f.seatAngle[t]=v.seatAngle+i,f.bbHeight[t]=-(n.crX*n.ux+n.crY*n.uy),f.wheelbase[t]=n.wheelbase,f.reach[t]=r.headTopX*n.gx+r.headTopY*n.gy,f.stack[t]=r.headTopX*n.ux+r.headTopY*n.uy,f.antiRise[t]=ei(f,t,n);for(let r=0;r<u.length;r++){let i=wr(e,f,t,u[r]);f.antiSquat[r][t]=i.valid?Er(e,f,t,n,i,u[r]):NaN;let a=i.valid?Tr(f,t,i):0;f.chainGrowthRate[r][t]=a,t>0&&(f.chainGrowth[r][t]=f.chainGrowth[r][t-1]+.5*(a+y[r])*(f.travel[t]-f.travel[t-1]),f.kickback[r][t]=f.chainGrowth[r][t]/dr(u[r].ring)*nt),y[r]=a}}let b=e.sag.rearPct/100*o.travelMax,x=0;for(let e=0;e<c;e++)Math.abs(f.travel[e]-b)<Math.abs(f.travel[x]-b)&&(x=e);f.sagIndex=x;let S=0;for(let e=0;e<c;e++)S=Math.max(S,f.axleX[0]-f.axleX[e]);let C=f.shockComp[c-1];return f.summary={travel:o.travelMax,stroke:C,leverageStart:f.leverage[0],leverageEnd:f.leverage[c-1],leverageAvg:o.travelMax/C,progressionPct:(f.leverage[0]-f.leverage[c-1])/f.leverage[0]*100,rearwardMax:S,sagTravel:f.travel[x],leverageSag:f.leverage[x],antiSquatSag:f.antiSquat[d]?.[x]??NaN,antiRiseSag:f.antiRise[x],kickbackTotal:f.kickback[d]?.[c-1]??NaN,chainGrowthTotal:f.chainGrowth[d]?.[c-1]??NaN,wheelRateSag:f.wheelRate[x]},f}var ii={x:98,y:332},ai={x:-54,y:858},n=[10,12,14,16,18,21,24,28,32,36,44,52],r=[10,12,14,16,18,21,24],ci=(e,t,n)=>({type:`air`,pressure:t,bore:46,shaft:31,posVolume:Math.round(1.662*(e+n)),negVolume:12,portPosition:10,spacers:0,spacerVolume:5}),li=[{id:`downhill`,name:`Downhill`,layout:`high-pivot-four-bar-idler`,blurb:`203 mm at both ends, a dual crown fork and a coil shock. Slack, long and heavy: calm at speed, slow to pedal and slow to turn.`,front:{reach:465,stack:640,headAngle:62.7,seatAngle:77,forkLength:602,forkOffset:52,forkTravel:203},rearWheel:`27.5`,points:{main:[-54,154],horst:[-410,3.5],axle:[-447,12],"ss-upper":[-139,270],rocker:[-18,257.5],"shock-r":[55.3,328.5],"shock-f":[74,79.2]},shock:{eyeToEye:250,stroke:75,spring:{type:`coil`,rate:68.5,preload:1,progression:0},compression:{low:3300,high:1600,knee:.15},rebound:{low:7600,high:3e3,knee:.25},hbo:7e3},fork:{bore:36,shaft:10,volume:316,negative:34,pressure:4.7,compression:{low:330,high:165,knee:.3},rebound:{low:690,high:320,knee:.4},hbo:900,friction:[40,25,.02]},tires:{front:{pressure:1.6,casing:`dh`,insert:!1,width:64},rear:{pressure:1.8,casing:`dh`,insert:!1,width:62}},masses:{frame:8.6,rear:1.95,wheelRear:2.8,wheelFront:2.55,forkLowers:1.15},gears:{ring:36,cassette:r,idler:{x:9,y:146,teeth:18}},sag:[30,20],look:{bar:{width:800,rise:25,sweep:5,stem:50},parts:{frame:`shaped`,links:`shaped`,fork:`dual`,saddle:`shaped`,wheels:`deep`,cranks:`forged`},paint:{frame:{color:`#c81e1e`,rough:.22,metal:.25},bolt:{color:`#e9edf0`},stanchion:{color:`#b98a3e`,rough:.14,metal:1},spring:{color:`#ff7a1a`}}}},{id:`enduro`,name:`Enduro`,layout:`horst-four-bar`,blurb:`170 mm at both ends. Made for rough descents, and light enough to pedal back up to them.`,front:{reach:480,stack:636,headAngle:63.7,seatAngle:77.5,forkLength:581,forkOffset:44,forkTravel:170},rearWheel:`29`,points:{main:[5,56],horst:[-413,-5],axle:[-440,27],"ss-upper":[-167,327],rocker:[-28,326.5],"shock-r":[6,388.5],"shock-f":[81.5,171.5]},shock:{eyeToEye:230,stroke:65,spring:ci(65,10.55,30),compression:{low:3300,high:1300,knee:.15},rebound:{low:7600,high:3e3,knee:.25},hbo:4500},fork:{bore:34,shaft:10,volume:254,negative:30,pressure:6.05,compression:{low:330,high:140,knee:.3},rebound:{low:700,high:320,knee:.4},hbo:700,friction:[40,25,.03]},tires:{front:{pressure:1.5,casing:`enduro`,insert:!1,width:63},rear:{pressure:1.7,casing:`enduro`,insert:!1,width:61}},masses:{frame:8,rear:1.7,wheelRear:2.9,wheelFront:2.3,forkLowers:.95},gears:{ring:32,cassette:n},sag:[30,20],look:{bar:{width:790,rise:30,sweep:5,stem:45},parts:{frame:`shaped`,links:`shaped`,saddle:`shaped`,wheels:`deep`,cranks:`forged`},paint:{frame:{color:`#2f4a36`,rough:.6,metal:.15},bolt:{color:`#c79a4b`},stanchion:{color:`#1b1d20`,rough:.12,metal:1}}}},{id:`all-mountain`,name:`All mountain`,layout:`dual-short-link`,blurb:`150 mm at both ends. The one for everything: quicker to turn and to pedal than an enduro bike, with less in hand when it gets rough.`,front:{reach:478,stack:626,headAngle:64.8,seatAngle:77.3,forkLength:561,forkOffset:44,forkTravel:150},rearWheel:`29`,points:{"lower-f":[77.5,85],"lower-r":[22,68.5],"upper-f":[-34.5,277],"upper-r":[-112.5,373],axle:[-437,34],"shock-r":[18,314.5],"shock-f":[108.5,124.5]},shock:{eyeToEye:210,stroke:55,spring:ci(55,12,30),compression:{low:3700,high:1250,knee:.15},rebound:{low:7800,high:3100,knee:.25},hbo:4e3},fork:{bore:34,shaft:10,volume:236,negative:26,pressure:7.35,compression:{low:350,high:130,knee:.3},rebound:{low:700,high:320,knee:.4},hbo:600,friction:[38,24,.03]},tires:{front:{pressure:1.5,casing:`trail`,insert:!1,width:61},rear:{pressure:1.7,casing:`trail`,insert:!1,width:60}},masses:{frame:7.4,rear:1.8,wheelRear:2.55,wheelFront:2.05,forkLowers:.85},gears:{ring:32,cassette:n},sag:[28,18],look:{bar:{width:780,rise:25,sweep:5,stem:50},parts:{frame:`shaped`,links:`shaped`,saddle:`shaped`,wheels:`deep`,cranks:`forged`},paint:{frame:{color:`#1f6fa8`,fade:`#0f2a44`,rough:.24,metal:.4},bolt:{color:`#ff5a1f`},stanchion:{color:`#1b1d20`,rough:.12,metal:1}}}},{id:`cross-country`,name:`Cross country`,layout:`linkage-single-pivot`,blurb:`120 mm at both ends. Light, firm and quick: it climbs and speeds up best, and feels the most of the trail.`,front:{reach:470,stack:604,headAngle:66.8,seatAngle:76,forkLength:531,forkOffset:44,forkTravel:120},rearWheel:`29`,points:{main:[15.5,81],axle:[-431,42],"ss-lower":[-394,81.5],"ss-upper":[-5.5,271.5],rocker:[-48.5,367.5],"shock-r":[16.5,302],"shock-f":[161,425.5]},shock:{eyeToEye:190,stroke:45,spring:ci(45,15.25,24),compression:{low:6e3,high:1250,knee:.12},rebound:{low:8600,high:3400,knee:.25},hbo:3500},fork:{bore:34,shaft:9,volume:186,negative:12,pressure:8,compression:{low:520,high:120,knee:.25},rebound:{low:740,high:330,knee:.4},hbo:500,friction:[32,20,.035]},tires:{front:{pressure:1.35,casing:`light`,insert:!1,width:59},rear:{pressure:1.5,casing:`light`,insert:!1,width:58}},masses:{frame:6,rear:1.4,wheelRear:2,wheelFront:1.6,forkLowers:.65},gears:{ring:34,cassette:n},sag:[23,17],look:{bar:{width:760,rise:8,sweep:7,stem:65},parts:{frame:`shaped`,links:`shaped`,saddle:`shaped`,wheels:`deep`,cranks:`forged`},paint:{frame:{color:`#eef1f2`,fade:`#8f9ba4`,rough:.2,metal:.2},bolt:{color:`#d3222a`},stanchion:{color:`#1b1d20`,rough:.12,metal:1}}}}],ui=e=>lr(JSON.parse(JSON.stringify(function(e){let t=ar(e.layout),n={...t.linkage,nodes:t.linkage.nodes.map(t=>({...t,x:e.points[t.id][0],y:e.points[t.id][1]}))},r=n.nodes.find(e=>e.id===n.shock[0]),i=nr(r,n.nodes.find(e=>e.id===n.shock[1]),e.shock.eyeToEye);r.x=i.x,r.y=i.y;let a=e.masses.frame+e.masses.rear+e.masses.wheelRear+e.masses.wheelFront+e.masses.forkLowers,o=(e,t)=>Math.round((e*En.mass+t*a)/(En.mass+a)),[s,c,l]=e.fork.friction;return{...t,name:e.name,wheels:{front:{size:`29`,radius:un[29]},rear:{size:e.rearWheel,radius:un[e.rearWheel]}},front:{...e.front},linkage:n,shock:{...t.shock,stroke:e.shock.stroke,spring:{...e.shock.spring},damper:{compression:{...e.shock.compression},rebound:{...e.shock.rebound},hbo:{start:.8,coeff:e.shock.hbo}}},fork:{spring:{type:`air`,pressure:e.fork.pressure,bore:e.fork.bore,shaft:e.fork.shaft,posVolume:e.fork.volume,negVolume:e.fork.negative,portPosition:10,spacers:0,spacerVolume:8},damper:{compression:{...e.fork.compression},rebound:{...e.fork.rebound},hbo:{start:.85,coeff:e.fork.hbo}},friction:{breakaway:s,coulomb:c,viscous:0,sideLoad:l},bumper:{...t.fork.bumper}},tires:{front:{...e.tires.front},rear:{...e.tires.rear}},rider:{...En},masses:{...e.masses},gasExponent:tr,drivetrain:{chainrings:[e.gears.ring],cassette:[...e.gears.cassette],refGear:[0,e.gears.cassette.length-1],idler:e.gears.idler?{body:cn,...e.gears.idler}:null},com:{x:o(ai.x,ii.x),y:o(ai.y,ii.y)},sag:{rearPct:e.sag[0],frontPct:e.sag[1]},look:e.look}}(e)))).design,di=li.map(e=>({id:e.id,name:e.name,blurb:e.blurb,design:ui(e)})),fi=e=>ui(li.find(t=>t.id===e));function pi(e){let t=bn.find(t=>t.id===e.template)?.name;return t?function(e){let t=e=>JSON.stringify([e.linkage.bodies.map(e=>e.id).sort(),e.linkage.nodes.map(e=>[e.id,[...e.bodies].sort()]).sort()]);return[...bn.filter(t=>t.id===e.template).map(e=>ar(e.id)),...di.map(e=>e.design).filter(t=>t.template===e.template)].some(n=>t(n)===t(e))}(e)?t:`${t}, with links of its own`:`Own layout`}var mi={light:.88,trail:1,enduro:1.05,dh:1.1};function hi(e){let t=ri(e,2).summary?.travel??e.front.forkTravel,n=e.linkage.nodes.find(t=>t.id===e.linkage.axle),r=pr(e,n?.y??0),[i,a]=[xt(e.front.headAngle*tt),bt(e.front.headAngle*tt)],o=(e.wheels.front.radius*i-e.front.forkOffset)/a,s=function(e){return{...Object.fromEntries(Object.entries(pn).map(([e,t])=>[e,t[2]])),...e?.bar}}(e.look);return{travel:.5*(t+e.front.forkTravel),base:r.axleX-(n?.x??0),flop:Math.max(o*i,5),spin:e.masses.wheelFront*e.wheels.front.radius**2+e.masses.wheelRear*e.wheels.rear.radius**2,drag:Math.sqrt(s.width)*e.front.stack**.7}}var gi,_i=(e,t,n)=>Math.min(Math.max(e,t),n),vi=(e,t)=>.5*(e[t.tires.front.casing]+e[t.tires.rear.casing]);function yi(e){gi??=hi(ar(`horst-four-bar`));let t=hi(e),n=t.travel/gi.travel,r=t.base/gi.base,i=e.look?.parts?.fork===`dual`?.88:1,a=_i(1/r**2.5*Math.sqrt(gi.flop/t.flop)*(gi.spin/t.spin)**.25*i,.75,1.35),o=e.wheels.front.radius/375;return{pedal:_i(1-.0015*(t.travel-gi.travel)-(e.drivetrain.idler?.02:0),.85,1.1),brakes:vi(mi,e),air:_i(t.drag/gi.drag,.92,1.08),quick:a,turn:Math.sqrt(a),tightest:_i(r**1.5,.85,1.2),landing:_i(n,.7,1.35),knock:_i(n**-1.2*a**.2,.6,1.6),strike:_i(Math.sqrt(n)*o,.8,1.2)}}var bi={light:-.004,trail:0,enduro:.003,dh:.006},xi={light:.94,trail:1,enduro:1.03,dh:1.06},Si={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Ci={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},wi=1e3,Ti=1001,Ei=1002,ea=1003,ta=1004,na=1005,ra=1006,ia=1007,aa=1008,oa=1009,sa=1010,ca=1011,la=1012,ua=1013,da=1014,fa=1015,pa=1016,ma=1017,ha=1018,ga=1020,_a=35902,va=35899,ya=1021,ba=1022,xa=1023,Sa=1026,Ca=1027,wa=1028,Ta=1029,Ea=1030,eo=1031,to=1033,no=33776,ro=33777,io=33778,ao=33779,oo=35840,so=35841,co=35842,lo=35843,uo=36196,fo=37492,po=37496,mo=37488,ho=37489,go=37490,_o=37491,vo=37808,yo=37809,bo=37810,xo=37811,So=37812,Co=37813,wo=37814,To=37815,Eo=37816,es=37817,ts=37818,ns=37819,rs=37820,is=37821,as=36492,os=36494,ss=36495,cs=36283,ls=36284,us=36285,ds=36286,fs=2300,ps=2301,ms=2302,hs=2303,gs=2400,_s=2401,vs=2402,ys=3200,bs=`srgb`,xs=`srgb-linear`,Ss=`linear`,Cs=`srgb`,ws=7680,Ts=35044,Es=35048,ec=2e3;function tc(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}var nc={};function rc(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function ic(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function z(...e){e=ic(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function B(...e){e=ic(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function ac(...e){let t=e.join(` `);t in nc||(nc[t]=!0,z(...e))}var oc={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},sc=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},cc=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),lc=1234567,uc=Math.PI/180,dc=180/Math.PI;function fc(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(cc[e&255]+cc[e>>8&255]+cc[e>>16&255]+cc[e>>24&255]+`-`+cc[t&255]+cc[t>>8&255]+`-`+cc[t>>16&15|64]+cc[t>>24&255]+`-`+cc[n&63|128]+cc[n>>8&255]+`-`+cc[n>>16&255]+cc[n>>24&255]+cc[r&255]+cc[r>>8&255]+cc[r>>16&255]+cc[r>>24&255]).toLowerCase()}function pc(e,t,n){return Math.max(t,Math.min(n,e))}function mc(e,t){return(e%t+t)%t}function hc(e,t,n){return(1-n)*e+n*t}function gc(e){return 2**Math.floor(Math.log2(e))}function _c(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}function vc(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=_c(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function yc(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=_c(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var bc={DEG2RAD:uc,RAD2DEG:dc,generateUUID:fc,clamp:pc,euclideanModulo:mc,mapLinear:function(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)},inverseLerp:function(e,t,n){return e===t?0:(n-e)/(t-e)},lerp:hc,damp:function(e,t,n,r){return hc(e,t,1-Math.exp(-n*r))},pingpong:function(e,t=1){return t-Math.abs(mc(e,t*2)-t)},smoothstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*(3-2*e)},smootherstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*e*(e*(e*6-15)+10)},randInt:function(e,t){return e+Math.floor(Math.random()*(t-e+1))},randFloat:function(e,t){return e+Math.random()*(t-e)},randFloatSpread:function(e){return e*(.5-Math.random())},seededRandom:function(e){e!==void 0&&(lc=e);let t=lc+=0x6d2b79f5;return t=Math.imul(t^t>>>15,t|1),(((t^=t+Math.imul(t^t>>>7,t|61))^t>>>14)>>>0)/4294967296},degToRad:function(e){return e*uc},radToDeg:function(e){return e*dc},isPowerOfTwo:function(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e},ceilPowerOfTwo:function(e){return 2**Math.ceil(Math.log2(e))},floorPowerOfTwo:gc,setQuaternionFromProperEuler:function(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),p=a((r-t)/2),m=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*m,c*p,s*l);break;case`YXY`:e.set(c*p,s*u,c*m,s*l);break;case`ZYZ`:e.set(c*m,c*p,s*u,s*l);break;default:z(`MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}},normalize:yc,denormalize:vc},V=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=pc(this.x,e.x,t.x),this.y=pc(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=pc(this.x,e,t),this.y=pc(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(pc(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(pc(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},xc=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:z(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0):(this._x=0,this._y=-e.z,this._z=e.y)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x),this._w=n,this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(pc(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},H=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Cc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Cc.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=pc(this.x,e.x,t.x),this.y=pc(this.y,e.y,t.y),this.z=pc(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=pc(this.x,e,t),this.y=pc(this.y,e,t),this.z=pc(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(pc(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Sc.copy(this).projectOnVector(e),this.sub(Sc)}reflect(e){return this.sub(Sc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(pc(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Sc=new H,Cc=new xc,wc=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return ac(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(Tc.makeScale(e,t)),this}rotate(e){return ac(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(Tc.makeRotation(-e)),this}translate(e,t){return ac(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(Tc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Tc=new wc,Ec=new wc().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),el=new wc().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),tl=function(){let e={enabled:!0,workingColorSpace:xs,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=nl(e.r),e.g=nl(e.g),e.b=nl(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=rl(e.r),e.g=rl(e.g),e.b=rl(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?Ss:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[xs]:{primaries:t,whitePoint:r,transfer:Ss,toXYZ:Ec,fromXYZ:el,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:bs},outputColorSpaceConfig:{drawingBufferColorSpace:bs}},[bs]:{primaries:t,whitePoint:r,transfer:Cs,toXYZ:Ec,fromXYZ:el,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:bs}}}),e}();function nl(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function rl(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var il,al=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{il===void 0&&(il=tc(`canvas`)),il.width=e.width,il.height=e.height;let t=il.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=il}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=tc(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=nl(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(nl(t[e]/255)*255):t[e]=nl(t[e]);return{data:t,width:e.width,height:e.height}}return z(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},ol=0,sl=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:ol++}),this.uuid=fc(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(cl(r[t].image)):e.push(cl(r[t]))}else e=cl(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function cl(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?al.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(z(`Texture: Unable to serialize Texture.`),{})}var ll=0,ul=new H,dl=class e extends sc{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=Ti,i=Ti,a=ra,o=aa,s=xa,c=oa,l=e.DEFAULT_ANISOTROPY,u=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ll++}),this.uuid=fc(),this.name=``,this.source=new sl(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=l,this.format=s,this.internalFormat=null,this.type=c,this.offset=new V(0,0),this.repeat=new V(1,1),this.center=new V(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new wc,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ul).x}get height(){return this.source.getSize(ul).y}get depth(){return this.source.getSize(ul).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){z(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?z(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case wi:e.x-=Math.floor(e.x);break;case Ti:e.x=e.x<0?0:1;break;case Ei:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case wi:e.y-=Math.floor(e.y);break;case Ti:e.y=e.y<0?0:1;break;case Ei:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};dl.DEFAULT_IMAGE=null,dl.DEFAULT_MAPPING=300,dl.DEFAULT_ANISOTROPY=1;var fl=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=pc(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=e.elements,o=a[0],s=a[4],c=a[8],l=a[1],u=a[5],d=a[9],f=a[2],p=a[6],m=a[10];if(Math.abs(s-l)<.01&&Math.abs(c-f)<.01&&Math.abs(d-p)<.01){if(Math.abs(s+l)<.1&&Math.abs(c+f)<.1&&Math.abs(d+p)<.1&&Math.abs(o+u+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let e=(o+1)/2,a=(u+1)/2,h=(m+1)/2,g=(s+l)/4,_=(c+f)/4,v=(d+p)/4;return e>a&&e>h?e<.01?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=g/n,i=_/n):a>h?a<.01?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(a),n=g/r,i=v/r):h<.01?(r=n=.707106781,i=0):(i=Math.sqrt(h),n=_/i,r=v/i),this.set(n,r,i,t),this}let h=Math.sqrt((p-d)*(p-d)+(c-f)*(c-f)+(l-s)*(l-s));return Math.abs(h)<.001&&(h=1),this.x=(p-d)/h,this.y=(c-f)/h,this.z=(l-s)/h,this.w=Math.acos((o+u+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=pc(this.x,e.x,t.x),this.y=pc(this.y,e.y,t.y),this.z=pc(this.z,e.z,t.z),this.w=pc(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=pc(this.x,e,t),this.y=pc(this.y,e,t),this.z=pc(this.z,e,t),this.w=pc(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(pc(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},pl=class extends sc{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ra,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new fl(0,0,e,t),this.scissorTest=!1,this.viewport=new fl(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new dl({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:ra,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++){let i=this.textures[r],a=i.images?i.images[0]:i.image;a.width=e,a.height=t,a.depth=n,i.isData3DTexture!==!0&&(i.isArrayTexture=a.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new sl(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},ml=class extends pl{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},hl=class extends dl{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=ea,this.minFilter=ea,this.wrapR=Ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},gl=class extends dl{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=ea,this.minFilter=ea,this.wrapR=Ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},_l=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1)):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2)),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/vl.setFromMatrixColumn(e,0).length(),i=1/vl.setFromMatrixColumn(e,1).length(),a=1/vl.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(bl,e,xl)}lookAt(e,t,n){let r=this.elements;return wl.subVectors(e,t),wl.lengthSq()===0&&(wl.z=1),wl.normalize(),Sl.crossVectors(n,wl),Sl.lengthSq()===0&&(Math.abs(n.z)===1?wl.x+=1e-4:wl.z+=1e-4,wl.normalize(),Sl.crossVectors(n,wl)),Sl.normalize(),Cl.crossVectors(wl,Sl),r[0]=Sl.x,r[4]=Cl.x,r[8]=wl.x,r[1]=Sl.y,r[5]=Cl.y,r[9]=wl.y,r[2]=Sl.z,r[6]=Cl.z,r[10]=wl.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],M=r[14],N=r[3],P=r[7],ee=r[11],te=r[15];return i[0]=a*x+o*T+s*k+c*N,i[4]=a*S+o*E+s*A+c*P,i[8]=a*C+o*D+s*j+c*ee,i[12]=a*w+o*O+s*M+c*te,i[1]=l*x+u*T+d*k+f*N,i[5]=l*S+u*E+d*A+f*P,i[9]=l*C+u*D+d*j+f*ee,i[13]=l*w+u*O+d*M+f*te,i[2]=p*x+m*T+h*k+g*N,i[6]=p*S+m*E+h*A+g*P,i[10]=p*C+m*D+h*j+g*ee,i[14]=p*w+m*O+h*M+g*te,i[3]=_*x+v*T+y*k+b*N,i[7]=_*S+v*E+y*A+b*P,i[11]=_*C+v*D+y*j+b*ee,i[15]=_*w+v*O+y*M+b*te,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=vl.set(r[0],r[1],r[2]).length(),o=vl.set(r[4],r[5],r[6]).length(),s=vl.set(r[8],r[9],r[10]).length();i<0&&(a=-a),yl.copy(this);let c=1/a,l=1/o,u=1/s;return yl.elements[0]*=c,yl.elements[1]*=c,yl.elements[2]*=c,yl.elements[4]*=l,yl.elements[5]*=l,yl.elements[6]*=l,yl.elements[8]*=u,yl.elements[9]*=u,yl.elements[10]*=u,t.setFromRotationMatrix(yl),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=ec,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=ec,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},vl=new H,yl=new _l,bl=new H(0,0,0),xl=new H(1,1,1),Sl=new H,Cl=new H,wl=new H,Tl=new _l,El=new xc,eu=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(pc(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-pc(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(pc(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-pc(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(pc(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-pc(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:z(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Tl.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Tl,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return El.setFromEuler(this),this.setFromQuaternion(El,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};eu.DEFAULT_ORDER=`XYZ`;var tu=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},nu=0,ru=new H,iu=new xc,au=new _l,ou=new H,su=new H,cu=new H,lu=new xc,uu=new H(1,0,0),du=new H(0,1,0),fu=new H(0,0,1),pu={type:`added`},mu={type:`removed`},hu={type:`childadded`,child:null},gu={type:`childremoved`,child:null},_u=!0,vu=!0,yu=class e extends sc{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:nu++}),this.uuid=fc(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new H,n=new eu,r=new xc,i=new H(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new _l},normalMatrix:{value:new wc}}),this.matrix=new _l,this.matrixWorld=new _l,this.matrixAutoUpdate=_u,this.matrixWorldAutoUpdate=vu,this.matrixWorldNeedsUpdate=!1,this.layers=new tu,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return iu.setFromAxisAngle(e,t),this.quaternion.multiply(iu),this}rotateOnWorldAxis(e,t){return iu.setFromAxisAngle(e,t),this.quaternion.premultiply(iu),this}rotateX(e){return this.rotateOnAxis(uu,e)}rotateY(e){return this.rotateOnAxis(du,e)}rotateZ(e){return this.rotateOnAxis(fu,e)}translateOnAxis(e,t){return ru.copy(e).applyQuaternion(this.quaternion),this.position.add(ru.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(uu,e)}translateY(e){return this.translateOnAxis(du,e)}translateZ(e){return this.translateOnAxis(fu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(au.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ou.copy(e):ou.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),su.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?au.lookAt(su,ou,this.up):au.lookAt(ou,su,this.up),this.quaternion.setFromRotationMatrix(au),r&&(au.extractRotation(r.matrixWorld),iu.setFromRotationMatrix(au),this.quaternion.premultiply(iu.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?B(`Object3D.add: object can't be added as a child of itself.`,e):e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(pu),hu.child=e,this.dispatchEvent(hu),hu.child=null):B(`Object3D.add: object not an instance of THREE.Object3D.`,e),this}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(mu),gu.child=e,this.dispatchEvent(gu),gu.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),au.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),au.multiply(e.parent.matrixWorld)),e.applyMatrix4(au),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(pu),hu.child=e,this.dispatchEvent(hu),hu.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(su,e,cu),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(su,lu,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return ac(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),_u}static set DEFAULT_MATRIX_AUTO_UPDATE(e){ac(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),_u=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return ac(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),vu}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){ac(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),vu=e}};yu.DEFAULT_UP=new H(0,1,0);var bu=class extends yu{constructor(){super(),this.isGroup=!0,this.type=`Group`}},xu={type:`move`},Su=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new bu,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new bu,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new bu,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(xu)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new bu;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Cu={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},wu={h:0,s:0,l:0},Tu={h:0,s:0,l:0};function Eu(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var U=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){return t===void 0&&n===void 0?e&&e.isColor?this.copy(e):typeof e==`number`?this.setHex(e):typeof e==`string`&&this.setStyle(e):this.setRGB(e,t,n),this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=bs){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,tl.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=tl.workingColorSpace){return this.r=e,this.g=t,this.b=n,tl.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=tl.workingColorSpace){if(e=mc(e,1),t=pc(t,0,1),n=pc(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=Eu(i,r,e+1/3),this.g=Eu(i,r,e),this.b=Eu(i,r,e-1/3)}return tl.colorSpaceToWorking(this,r),this}setStyle(e,t=bs){function n(t){t!==void 0&&parseFloat(t)<1&&z(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:z(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);z(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=bs){let n=Cu[e.toLowerCase()];return n===void 0?z(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=nl(e.r),this.g=nl(e.g),this.b=nl(e.b),this}copyLinearToSRGB(e){return this.r=rl(e.r),this.g=rl(e.g),this.b=rl(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=bs){return tl.workingToColorSpace(ed.copy(this),e),Math.round(pc(ed.r*255,0,255))*65536+Math.round(pc(ed.g*255,0,255))*256+Math.round(pc(ed.b*255,0,255))}getHexString(e=bs){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=tl.workingColorSpace){tl.workingToColorSpace(ed.copy(this),t);let n=ed.r,r=ed.g,i=ed.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=tl.workingColorSpace){return tl.workingToColorSpace(ed.copy(this),t),e.r=ed.r,e.g=ed.g,e.b=ed.b,e}getStyle(e=bs){tl.workingToColorSpace(ed.copy(this),e);let t=ed.r,n=ed.g,r=ed.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(wu),this.setHSL(wu.h+e,wu.s+t,wu.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(wu),e.getHSL(Tu),wu.s===0&&(wu.h=Tu.h),Tu.s===0&&(Tu.h=wu.h);let n=hc(wu.h,Tu.h,t),r=hc(wu.s,Tu.s,t),i=hc(wu.l,Tu.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ed=new U;U.NAMES=Cu;var td=class extends yu{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new eu,this.environmentIntensity=1,this.environmentRotation=new eu,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},nd=new H,rd=new H,id=new H,ad=new H,od=new H,sd=new H,cd=new H,ld=new H,ud=new H,dd=new H,fd=new fl,pd=new fl,md=new fl,hd=class e{constructor(e=new H,t=new H,n=new H){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),nd.subVectors(e,t),r.cross(nd);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){nd.subVectors(r,t),rd.subVectors(n,t),id.subVectors(e,t);let a=nd.dot(nd),o=nd.dot(rd),s=nd.dot(id),c=rd.dot(rd),l=rd.dot(id),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,ad)!==null&&ad.x>=0&&ad.y>=0&&ad.x+ad.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,ad)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,ad.x),s.addScaledVector(a,ad.y),s.addScaledVector(o,ad.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return fd.setScalar(0),pd.setScalar(0),md.setScalar(0),fd.fromBufferAttribute(e,t),pd.fromBufferAttribute(e,n),md.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(fd,i.x),a.addScaledVector(pd,i.y),a.addScaledVector(md,i.z),a}static isFrontFacing(e,t,n,r){return nd.subVectors(n,t),rd.subVectors(e,t),nd.cross(rd).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return nd.subVectors(this.c,this.b),rd.subVectors(this.a,this.b),nd.cross(rd).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;od.subVectors(r,n),sd.subVectors(i,n),ld.subVectors(e,n);let s=od.dot(ld),c=sd.dot(ld);if(s<=0&&c<=0)return t.copy(n);ud.subVectors(e,r);let l=od.dot(ud),u=sd.dot(ud);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(od,a);dd.subVectors(e,i);let f=od.dot(dd),p=sd.dot(dd);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(sd,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return cd.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(cd,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(od,a).addScaledVector(sd,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},gd=class{constructor(e=new H(1/0,1/0,1/0),t=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(vd.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(vd.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=vd.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,vd):vd.fromBufferAttribute(r,t),vd.applyMatrix4(e.matrixWorld),this.expandByPoint(vd);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),yd.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),yd.copy(e.boundingBox)),yd.applyMatrix4(e.matrixWorld),this.union(yd)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return!e.isEmpty()&&(this.clampPoint(e.center,vd),vd.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Ed),ef.subVectors(this.max,Ed),bd.subVectors(e.a,Ed),xd.subVectors(e.b,Ed),Sd.subVectors(e.c,Ed),!af(rf,bd,xd,Sd,ef)))return!1;Cd.subVectors(xd,bd),wd.subVectors(Sd,xd),Td.subVectors(bd,Sd);let t=[0,-Cd.z,Cd.y,0,-wd.z,wd.y,0,-Td.z,Td.y,Cd.z,0,-Cd.x,wd.z,0,-wd.x,Td.z,0,-Td.x,-Cd.y,Cd.x,0,-wd.y,wd.x,0,-Td.y,Td.x,0];return af(t,bd,xd,Sd,ef)?(tf.crossVectors(Cd,wd),t=[tf.x,tf.y,tf.z],af(t,bd,xd,Sd,ef)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,vd).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(vd).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(_d[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),_d[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),_d[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),_d[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),_d[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),_d[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),_d[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),_d[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(_d)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},_d=[new H,new H,new H,new H,new H,new H,new H,new H],vd=new H,yd=new gd,bd=new H,xd=new H,Sd=new H,Cd=new H,wd=new H,Td=new H,Ed=new H,ef=new H,tf=new H,nf=new H,rf=[1,0,0,0,1,0,0,0,1];function af(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){nf.fromArray(e,a);let o=i.x*Math.abs(nf.x)+i.y*Math.abs(nf.y)+i.z*Math.abs(nf.z),s=t.dot(nf),c=n.dot(nf),l=r.dot(nf);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var of=new H,sf=new V,cf=0,lf=class extends sc{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:cf++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=Ts,this.updateRanges=[],this.gpuType=fa,this.version=0,this._normalizationScale=e===void 0?void 0:_c(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)sf.fromBufferAttribute(this,t),sf.applyMatrix3(e),this.setXY(t,sf.x,sf.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)of.fromBufferAttribute(this,t),of.applyMatrix3(e),this.setXYZ(t,of.x,of.y,of.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)of.fromBufferAttribute(this,t),of.applyMatrix4(e),this.setXYZ(t,of.x,of.y,of.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)of.fromBufferAttribute(this,t),of.applyNormalMatrix(e),this.setXYZ(t,of.x,of.y,of.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)of.fromBufferAttribute(this,t),of.transformDirection(e),this.setXYZ(t,of.x,of.y,of.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?vc(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?yc(e,this.array):Math.round(e*t)}},uf=class extends lf{constructor(e,t,n){super(new Uint16Array(e),t,n)}},df=class extends lf{constructor(e,t,n){super(new Uint32Array(e),t,n)}},ff=class extends lf{constructor(e,t,n){super(new Float32Array(e),t,n)}},pf=new gd,mf=new H,hf=new H,gf=class{constructor(e=new H,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?pf.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?e.makeEmpty():(e.set(this.center,this.center),e.expandByScalar(this.radius)),e}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;mf.subVectors(e,this.center);let t=mf.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(mf,n/e),this.radius+=n}return this}union(e){return e.isEmpty()||(this.isEmpty()?this.copy(e):this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(hf.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(mf.copy(e.center).add(hf)),this.expandByPoint(mf.copy(e.center).sub(hf)))),this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},_f=0,vf=new _l,yf=new yu,bf=new H,xf=new gd,Sf=new gd,Cf=new H,wf=new H,Tf=new H,Ef=class e extends sc{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:_f++}),this.uuid=fc(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(function(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}(e)?df:uf)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new wc().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return vf.makeRotationFromQuaternion(e),this.applyMatrix4(vf),this}rotateX(e){return vf.makeRotationX(e),this.applyMatrix4(vf),this}rotateY(e){return vf.makeRotationY(e),this.applyMatrix4(vf),this}rotateZ(e){return vf.makeRotationZ(e),this.applyMatrix4(vf),this}translate(e,t,n){return vf.makeTranslation(e,t,n),this.applyMatrix4(vf),this}scale(e,t,n){return vf.makeScale(e,t,n),this.applyMatrix4(vf),this}lookAt(e){return yf.lookAt(e),yf.updateMatrix(),this.applyMatrix4(yf.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(bf).negate(),this.translate(bf.x,bf.y,bf.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new ff(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&z(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new gd);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)B(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];xf.setFromBufferAttribute(n),this.morphTargetsRelative?(wf.addVectors(this.boundingBox.min,xf.min),Tf.addVectors(this.boundingBox.max,xf.max),this.boundingBox.expandByPoint(wf),this.boundingBox.expandByPoint(Tf)):(this.boundingBox.expandByPoint(xf.min),this.boundingBox.expandByPoint(xf.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&B(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new gf);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)B(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new H,1/0);else if(e){let n=this.boundingSphere.center;if(xf.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];Sf.setFromBufferAttribute(n),this.morphTargetsRelative?(wf.addVectors(xf.min,Sf.min),Tf.addVectors(xf.max,Sf.max),xf.expandByPoint(wf),xf.expandByPoint(Tf)):(xf.expandByPoint(Sf.min),xf.expandByPoint(Sf.max))}xf.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)Cf.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(Cf));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)Cf.fromBufferAttribute(a,t),o&&(bf.fromBufferAttribute(e,t),Cf.add(bf)),r=Math.max(r,n.distanceToSquared(Cf))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&B(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){B(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new lf(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new H,s[e]=new H;let l=new H,u=new H,d=new H,f=new V,p=new V,m=new V,h=new H,g=new H;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=Math.min(e.count,r+i);t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new H,b=new H,x=new H,S=new H;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),y.lengthSq()===0&&(Math.abs(S.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(S,y).normalize()),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new lf(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new H,i=new H,a=new H,o=new H,s=new H,c=new H,l=new H,u=new H;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Cf.fromBufferAttribute(e,t),Cf.normalize(),e.setXYZ(t,Cf.x,Cf.y,Cf.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new lf(a,r,i)}if(this.index===null)return z(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},ep=new H,tp=new H,np=new wc,rp=class{constructor(e=new H(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=ep.subVectors(n,t).cross(tp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(ep),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||np.getNormalMatrix(e),r=this.coplanarPoint(ep).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},ip=0,ap=class extends sc{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ip++}),this.uuid=fc(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new U(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ws,this.stencilZFail=ws,this.stencilZPass=ws,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){z(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?z(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new U().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new rp().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new V().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new V().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},op=new H,sp=new H,cp=new H,lp=new H,up=class{constructor(e=new H,t=new H(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,op)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=op.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(op.copy(this.origin).addScaledVector(this.direction,t),op.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){sp.copy(e).add(t).multiplyScalar(.5),cp.copy(t).sub(e).normalize(),lp.copy(this.origin).sub(sp);let i=e.distanceTo(t)*.5,a=-this.direction.dot(cp),o=lp.dot(this.direction),s=-lp.dot(cp),c=lp.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(sp).addScaledVector(cp,d),f}intersectSphere(e,t){if(e.radius<0)return null;op.subVectors(e.center,this.origin);let n=op.dot(this.direction),r=op.dot(op)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,op)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,j,M,N;if(y>=b&&y>=x?(w=s,D=u,A=p,N=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,j=_,M=v):(S=l,C=c,T=f,E=d,O=h,k=m,j=v,M=_)):b>=x?(w=c,D=d,A=m,N=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,j=v,M=g):(S=s,C=l,T=u,E=f,O=p,k=h,j=g,M=v)):(w=l,D=f,A=h,N=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,j=g,M=_):(S=c,C=s,T=d,E=u,O=m,k=p,j=_,M=g)),w===0)return null;let P=S/w,ee=C/w,te=1/w,ne=T-P*D,re=E-ee*D,ie=O-P*A,F=k-ee*A,ae=j-P*N,oe=M-ee*N,se=ae*F-oe*ie,ce=ne*oe-re*ae,le=ie*re-F*ne;if(r){if(se<0||ce<0||le<0)return null}else if((se<0||ce<0||le<0)&&(se>0||ce>0||le>0))return null;let ue=se+ce+le;if(ue===0)return null;let de=te*(se*D+ce*A+le*N);return(ue>0?de<0:de>0)?null:this.at(de/ue,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},dp=class extends ap{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new U(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new eu,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},fp=new _l,pp=new up,mp=new gf,hp=new H,gp=new H,_p=new H,vp=new H,yp=new H,bp=new H,xp=new H,Sp=new V,Cp=new V,wp=new V,Tp=new fl,Ep=new fl,em=new H,tm=new H,nm=class extends yu{constructor(e=new Ef,t=new dp){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){return this.getVertexAttribute(`position`,e,t)}getVertexAttribute(e,t,n){let r=this.geometry,i=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;n.fromBufferAttribute(i,t);let s=this.morphTargetInfluences;if(a&&s){Ep.setScalar(0);for(let e=0,r=a.length;e<r;e++){let r=s[e];r!==0&&(Tp.fromBufferAttribute(a[e],t),o?Ep.addScaledVector(Tp,r):Ep.addScaledVector(Tp.sub(n),r))}n.add(Ep)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),mp.copy(n.boundingSphere),mp.applyMatrix4(i),pp.copy(e.ray).recast(e.near),mp.containsPoint(pp.origin)===!1&&(pp.intersectSphere(mp,hp)===null||pp.origin.distanceToSquared(hp)>(e.far-e.near)**2)||(fp.copy(i).invert(),pp.copy(e.ray).applyMatrix4(fp),(n.boundingBox===null||pp.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,pp)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=rm(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=rm(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=rm(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=rm(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function rm(e,t,n,r,i,a,o,s,c,l){e.getVertexAttribute(`position`,s,gp),e.getVertexAttribute(`position`,c,_p),e.getVertexAttribute(`position`,l,vp);let u=function(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;tm.copy(s),tm.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(tm);return c<n.near||c>n.far?null:{distance:c,point:tm.clone(),object:e}}(e,t,n,r,gp,_p,vp,em);if(u){let t=new H;hd.getBarycoord(em,gp,_p,vp,t),i&&(e.getVertexAttribute(`uv`,s,Sp),e.getVertexAttribute(`uv`,c,Cp),e.getVertexAttribute(`uv`,l,wp),u.uv=new V().addScaledVector(Sp,t.x).addScaledVector(Cp,t.y).addScaledVector(wp,t.z)),a&&(e.getVertexAttribute(`uv1`,s,Sp),e.getVertexAttribute(`uv1`,c,Cp),e.getVertexAttribute(`uv1`,l,wp),u.uv1=new V().addScaledVector(Sp,t.x).addScaledVector(Cp,t.y).addScaledVector(wp,t.z)),o&&(e.getVertexAttribute(`normal`,s,yp),e.getVertexAttribute(`normal`,c,bp),e.getVertexAttribute(`normal`,l,xp),u.normal=new H().addScaledVector(yp,t.x).addScaledVector(bp,t.y).addScaledVector(xp,t.z),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let n={a:s,b:c,c:l,normal:new H,materialIndex:0};hd.getNormal(gp,_p,vp,n.normal),u.face=n,u.barycoord=t}return u}var im=class extends dl{constructor(e=null,t=1,n=1,r,i,a,o,s,c=ea,l=ea,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},am=class extends lf{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},om=new _l,sm=new _l,cm=[],lm=new gd,um=new _l,dm=new nm,fm=new gf,pm=class extends nm{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new am(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,um)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new gd),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,om),lm.copy(e.boundingBox).applyMatrix4(om),this.boundingBox.union(lm)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new gf),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,om),fm.copy(e.boundingSphere).applyMatrix4(om),this.boundingSphere.union(fm)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(dm.geometry=this.geometry,dm.material=this.material,dm.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),fm.copy(this.boundingSphere),fm.applyMatrix4(n),e.ray.intersectsSphere(fm)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,om),sm.multiplyMatrices(n,om),dm.matrixWorld=sm,dm.raycast(e,cm);for(let e=0,n=cm.length;e<n;e++){let n=cm[e];n.instanceId=i,n.object=this,t.push(n)}cm.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new am(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new im(new Float32Array(r*this.count),r,this.count,wa,fa));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},mm=new gf,hm=new V(.5,.5),gm=new H,_m=class{constructor(e=new rp,t=new rp,n=new rp,r=new rp,i=new rp,a=new rp){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ec,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),mm.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),mm.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(mm)}intersectsSprite(e){return mm.center.set(0,0,0),mm.radius=.7071067811865476+hm.distanceTo(e.center),mm.applyMatrix4(e.matrixWorld),this.intersectsSphere(mm)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(gm.x=r.normal.x>0?e.max.x:e.min.x,gm.y=r.normal.y>0?e.max.y:e.min.y,gm.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(gm)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},vm=new _l,ym=class e{constructor(){this.coordinateSystem=ec,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];vm.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new _m),n[e].setFromProjectionMatrix(vm,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new _m),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},bm=class extends dl{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},xm=class extends dl{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Sm=class extends dl{constructor(e,t,n=da,r,i,a,o=ea,s=ea,c,l=Sa,u=1){if(l!==1026&&l!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:u},r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new sl(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Cm=class extends Sm{constructor(e,t=da,n=301,r,i,a=ea,o=ea,s,c=Sa){let l={width:e,height:e,depth:1},u=[l,l,l,l,l,l];super(e,e,t,n,r,i,a,o,s,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},wm=class extends dl{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Tm=class e extends Ef{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new ff(c,3)),this.setAttribute(`normal`,new ff(l,3)),this.setAttribute(`uv`,new ff(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new H;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Em=class e extends Ef{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new H,l=new V;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new ff(a,3)),this.setAttribute(`normal`,new ff(o,3)),this.setAttribute(`uv`,new ff(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},eh=class e extends Ef{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;(function(){let a=new H,_=new H,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v})(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(l),this.setAttribute(`position`,new ff(u,3)),this.setAttribute(`normal`,new ff(d,3)),this.setAttribute(`uv`,new ff(f,2));function _(n){let i=p,a=new V,m=new H,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},th=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){z(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),(c=n[r]-a)<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=e-1e-4,r=e+1e-4;n<0&&(n=0),r>1&&(r=1);let i=this.getPoint(n),a=this.getPoint(r),o=t||(i.isVector2?new V:new H);return o.copy(a).sub(i).normalize(),o}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new H,r=[],i=[],a=[],o=new H,s=new _l;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new H)}i[0]=new H,a[0]=new H;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(pc(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(pc(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},nh=class extends th{constructor(e=0,t=0,n=1,r=1,i=0,a=Math.PI*2,o=!1,s=0){super(),this.isEllipseCurve=!0,this.type=`EllipseCurve`,this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=i,this.aEndAngle=a,this.aClockwise=o,this.aRotation=s}getPoint(e,t=new V){let n=Math.PI*2,r=this.aEndAngle-this.aStartAngle,i=Math.abs(r)<2**-52;for(;r<0;)r+=n;for(;r>n;)r-=n;r<2**-52&&(r=i?0:n),this.aClockwise===!0&&!i&&(r===n?r=-n:r-=n);let a=this.aStartAngle+e*r,o=this.aX+this.xRadius*Math.cos(a),s=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let e=Math.cos(this.aRotation),t=Math.sin(this.aRotation),n=o-this.aX,r=s-this.aY;o=n*e-r*t+this.aX,s=n*t+r*e+this.aY}return t.set(o,s)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},rh=class extends nh{constructor(e,t,n,r,i,a){super(e,t,n,n,r,i,a),this.isArcCurve=!0,this.type=`ArcCurve`}};function ih(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var ah=new H,oh=new H,sh=new ih,ch=new ih,lh=new ih,uh=class extends th{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new H){let n=this.points,r=n.length,i=(r-+!this.closed)*e,a=Math.floor(i),o=i-a,s,c;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:o===0&&a===r-1&&(a=r-2,o=1),this.closed||a>0?s=n[(a-1)%r]:(oh.subVectors(n[0],n[1]).add(n[0]),s=oh);let l=n[a%r],u=n[(a+1)%r];if(this.closed||a+2<r?c=n[(a+2)%r]:(ah.subVectors(n[r-1],n[r-2]).add(n[r-1]),c=ah),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=s.distanceToSquared(l)**+e,n=l.distanceToSquared(u)**+e,r=u.distanceToSquared(c)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),sh.initNonuniformCatmullRom(s.x,l.x,u.x,c.x,t,n,r),ch.initNonuniformCatmullRom(s.y,l.y,u.y,c.y,t,n,r),lh.initNonuniformCatmullRom(s.z,l.z,u.z,c.z,t,n,r)}else this.curveType===`catmullrom`&&(sh.initCatmullRom(s.x,l.x,u.x,c.x,this.tension),ch.initCatmullRom(s.y,l.y,u.y,c.y,this.tension),lh.initCatmullRom(s.z,l.z,u.z,c.z,this.tension));return t.set(sh.calc(o),ch.calc(o),lh.calc(o)),t}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new H().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function dh(e,t,n,r,i){let a=(r-t)*.5,o=(i-n)*.5,s=e*e,c=e*s;return(2*n-2*r+a+o)*c+(-3*n+3*r-2*a-o)*s+a*e+n}function fh(e,t,n,r){return function(e,t){let n=1-e;return n*n*t}(e,t)+2*(1-e)*e*n+e*e*r}function ph(e,t,n,r,i){return function(e,t){let n=1-e;return n*n*n*t}(e,t)+function(e,t){let n=1-e;return 3*n*n*e*t}(e,n)+3*(1-e)*e*e*r+e*e*e*i}var mh=class extends th{constructor(e=new V,t=new V,n=new V,r=new V){super(),this.isCubicBezierCurve=!0,this.type=`CubicBezierCurve`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new V){let n=this.v0,r=this.v1,i=this.v2,a=this.v3;return t.set(ph(e,n.x,r.x,i.x,a.x),ph(e,n.y,r.y,i.y,a.y)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},hh=class extends th{constructor(e=new H,t=new H,n=new H,r=new H){super(),this.isCubicBezierCurve3=!0,this.type=`CubicBezierCurve3`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new H){let n=this.v0,r=this.v1,i=this.v2,a=this.v3;return t.set(ph(e,n.x,r.x,i.x,a.x),ph(e,n.y,r.y,i.y,a.y),ph(e,n.z,r.z,i.z,a.z)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},gh=class extends th{constructor(e=new V,t=new V){super(),this.isLineCurve=!0,this.type=`LineCurve`,this.v1=e,this.v2=t}getPoint(e,t=new V){return e===1?t.copy(this.v2):(t.copy(this.v2).sub(this.v1),t.multiplyScalar(e).add(this.v1)),t}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new V){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},_h=class extends th{constructor(e=new H,t=new H){super(),this.isLineCurve3=!0,this.type=`LineCurve3`,this.v1=e,this.v2=t}getPoint(e,t=new H){return e===1?t.copy(this.v2):(t.copy(this.v2).sub(this.v1),t.multiplyScalar(e).add(this.v1)),t}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new H){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},vh=class extends th{constructor(e=new V,t=new V,n=new V){super(),this.isQuadraticBezierCurve=!0,this.type=`QuadraticBezierCurve`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new V){let n=this.v0,r=this.v1,i=this.v2;return t.set(fh(e,n.x,r.x,i.x),fh(e,n.y,r.y,i.y)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},yh=class extends th{constructor(e=new H,t=new H,n=new H){super(),this.isQuadraticBezierCurve3=!0,this.type=`QuadraticBezierCurve3`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new H){let n=this.v0,r=this.v1,i=this.v2;return t.set(fh(e,n.x,r.x,i.x),fh(e,n.y,r.y,i.y),fh(e,n.z,r.z,i.z)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},bh=Object.freeze({__proto__:null,ArcCurve:rh,CatmullRomCurve3:uh,CubicBezierCurve:mh,CubicBezierCurve3:hh,EllipseCurve:nh,LineCurve:gh,LineCurve3:_h,QuadraticBezierCurve:vh,QuadraticBezierCurve3:yh,SplineCurve:class extends th{constructor(e=[]){super(),this.isSplineCurve=!0,this.type=`SplineCurve`,this.points=e}getPoint(e,t=new V){let n=this.points,r=(n.length-1)*e,i=Math.floor(r),a=r-i,o=n[i===0?i:i-1],s=n[i],c=n[i>n.length-2?n.length-1:i+1],l=n[i>n.length-3?n.length-1:i+2];return t.set(dh(a,o.x,s.x,c.x,l.x),dh(a,o.y,s.y,c.y,l.y)),t}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new V().fromArray(n))}return this}}});function xh(e,t,n=2){let r=t&&t.length,i=r?t[0]*n:e.length,a=Sh(e,0,i,n,!0),o=[],s,c,l;if(!a||a.next===a.prev)return o;if(r&&(a=function(e,t,n,r){let i=[];for(let n=0,a=t.length;n<a;n++){let o=Sh(e,t[n]*r,n<a-1?t[n+1]*r:e.length,r,!1);o===o.next&&(o.steiner=!0),i.push(og(o))}i.sort(ng);for(let e=0;e<i.length;e++)n=rg(i[e],n);return n}(e,t,a,n)),e.length>80*n){s=e[0],c=e[1];let t=s,r=c;for(let a=n;a<i;a+=n){let n=e[a],i=e[a+1];n<s&&(s=n),i<c&&(c=i),n>t&&(t=n),i>r&&(r=i)}l=Math.max(t-s,r-c),l=l===0?0:32767/l}return wh(a,o,n,s,c,l,0),o}function Sh(e,t,n,r,i){let a;if(i===function(e,t,n,r){let i=0;for(let a=t,o=n-r;a<n;a+=r)i+=(e[o]-e[a])*(e[a+1]+e[o+1]),o=a;return i}(e,t,n,r)>0)for(let i=t;i<n;i+=r)a=_g(i/r|0,e[i],e[i+1],a);else for(let i=n-r;i>=t;i-=r)a=_g(i/r|0,e[i],e[i+1],a);return a&&dg(a,a.next)&&(vg(a),a=a.next),a}function Ch(e,t){if(!e)return e;t||=e;let n=e,r;do if(r=!1,!n.steiner&&(dg(n,n.next)||ug(n.prev,n,n.next)===0)){if(vg(n),(n=t=n.prev)===n.next)break;r=!0}else n=n.next;while(r||n!==t);return t}function wh(e,t,n,r,i,a,o){if(!e)return;!o&&a&&function(e,t,n,r){let i=e;do i.z===0&&(i.z=ag(i.x,i.y,t,n,r)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==e);i.prevZ.nextZ=null,i.prevZ=null,function(e){let t,n=1;do{let r=e,i;e=null;let a=null;for(t=0;r;){t++;let o=r,s=0;for(let e=0;e<n&&(s++,o=o.nextZ);e++);let c=n;for(;s>0||c>0&&o;)s!==0&&(c===0||!o||r.z<=o.z)?(i=r,r=r.nextZ,s--):(i=o,o=o.nextZ,c--),a?a.nextZ=i:e=i,i.prevZ=a,a=i;r=o}a.nextZ=null,n*=2}while(t>1);return e}(i)}(e,r,i,a);let s=e;for(;e.prev!==e.next;){let c=e.prev,l=e.next;if(a?Eh(e,r,i,a):Th(e))t.push(c.i,e.i,l.i),vg(e),e=l.next,s=l.next;else if((e=l)===s){o?o===1?(e=eg(Ch(e),t),wh(e,t,n,r,i,a,2)):o===2&&tg(e,t,n,r,i,a):wh(Ch(e),t,n,r,i,a,1);break}}}function Th(e){let t=e.prev,n=e.next;if(ug(t,e,n)>=0)return!1;let r=t.x,i=e.x,a=n.x,o=t.y,s=e.y,c=n.y,l=Math.min(r,i,a),u=Math.min(o,s,c),d=Math.max(r,i,a),f=Math.max(o,s,c),p=n.next;for(;p!==t;){if(p.x>=l&&p.x<=d&&p.y>=u&&p.y<=f&&cg(r,o,i,s,a,c,p.x,p.y)&&ug(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Eh(e,t,n,r){let i=e.prev,a=e.next;if(ug(i,e,a)>=0)return!1;let o=i.x,s=e.x,c=a.x,l=i.y,u=e.y,d=a.y,f=Math.min(o,s,c),p=Math.min(l,u,d),m=Math.max(o,s,c),h=Math.max(l,u,d),g=ag(f,p,t,n,r),_=ag(m,h,t,n,r),v=e.prevZ,y=e.nextZ;for(;v&&v.z>=g&&y&&y.z<=_;){if(v.x>=f&&v.x<=m&&v.y>=p&&v.y<=h&&v!==i&&v!==a&&cg(o,l,s,u,c,d,v.x,v.y)&&ug(v.prev,v,v.next)>=0||(v=v.prevZ,y.x>=f&&y.x<=m&&y.y>=p&&y.y<=h&&y!==i&&y!==a&&cg(o,l,s,u,c,d,y.x,y.y)&&ug(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;v&&v.z>=g;){if(v.x>=f&&v.x<=m&&v.y>=p&&v.y<=h&&v!==i&&v!==a&&cg(o,l,s,u,c,d,v.x,v.y)&&ug(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;y&&y.z<=_;){if(y.x>=f&&y.x<=m&&y.y>=p&&y.y<=h&&y!==i&&y!==a&&cg(o,l,s,u,c,d,y.x,y.y)&&ug(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function eg(e,t){let n=e;do{let r=n.prev,i=n.next.next;!dg(r,i)&&fg(r,n,n.next,i)&&hg(r,i)&&hg(i,r)&&(t.push(r.i,n.i,i.i),vg(n),vg(n.next),n=e=i),n=n.next}while(n!==e);return Ch(n)}function tg(e,t,n,r,i,a){let o=e;do{let e=o.next.next;for(;e!==o.prev;){if(o.i!==e.i&&lg(o,e)){let s=gg(o,e);o=Ch(o,o.next),s=Ch(s,s.next),wh(o,t,n,r,i,a,0),wh(s,t,n,r,i,a,0);return}e=e.next}o=o.next}while(o!==e)}function ng(e,t){let n=e.x-t.x;return n===0&&(n=e.y-t.y)===0&&(n=(e.next.y-e.y)/(e.next.x-e.x)-(t.next.y-t.y)/(t.next.x-t.x)),n}function rg(e,t){let n=function(e,t){let n=t,r=e.x,i=e.y,a=-1/0,o;if(dg(e,n))return n;do{if(dg(e,n.next))return n.next;if(i<=n.y&&i>=n.next.y&&n.next.y!==n.y){let e=n.x+(i-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(e<=r&&e>a&&(a=e,o=n.x<n.next.x?n:n.next,e===r))return o}n=n.next}while(n!==t);if(!o)return null;let s=o,c=o.x,l=o.y,u=1/0;n=o;do{if(r>=n.x&&n.x>=c&&r!==n.x&&sg(i<l?r:a,i,c,l,i<l?a:r,i,n.x,n.y)){let t=Math.abs(i-n.y)/(r-n.x);hg(n,e)&&(t<u||t===u&&(n.x>o.x||n.x===o.x&&ig(o,n)))&&(o=n,u=t)}n=n.next}while(n!==s);return o}(e,t);if(!n)return t;let r=gg(n,e);return Ch(r,r.next),Ch(n,n.next)}function ig(e,t){return ug(e.prev,e,t.prev)<0&&ug(t.next,e,e.next)<0}function ag(e,t,n,r,i){return e=(e-n)*i|0,t=(t-r)*i|0,e=(e|e<<8)&0xff00ff,e=(e|e<<4)&0xf0f0f0f,e=(e|e<<2)&858993459,e=(e|e<<1)&0x55555555,t=(t|t<<8)&0xff00ff,t=(t|t<<4)&0xf0f0f0f,t=(t|t<<2)&858993459,t=(t|t<<1)&0x55555555,e|t<<1}function og(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function sg(e,t,n,r,i,a,o,s){return(i-o)*(t-s)>=(e-o)*(a-s)&&(e-o)*(r-s)>=(n-o)*(t-s)&&(n-o)*(a-s)>=(i-o)*(r-s)}function cg(e,t,n,r,i,a,o,s){return(e!==o||t!==s)&&sg(e,t,n,r,i,a,o,s)}function lg(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!function(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&fg(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}(e,t)&&(hg(e,t)&&hg(t,e)&&function(e,t){let n=e,r=!1,i=(e.x+t.x)/2,a=(e.y+t.y)/2;do n.y>a!=n.next.y>a&&n.next.y!==n.y&&i<(n.next.x-n.x)*(a-n.y)/(n.next.y-n.y)+n.x&&(r=!r),n=n.next;while(n!==e);return r}(e,t)&&(ug(e.prev,e,t.prev)||ug(e,t.prev,t))||dg(e,t)&&ug(e.prev,e,e.next)>0&&ug(t.prev,t,t.next)>0)}function ug(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function dg(e,t){return e.x===t.x&&e.y===t.y}function fg(e,t,n,r){let i=mg(ug(e,t,n)),a=mg(ug(e,t,r)),o=mg(ug(n,r,e)),s=mg(ug(n,r,t));return!!(i!==a&&o!==s||i===0&&pg(e,n,t)||a===0&&pg(e,r,t)||o===0&&pg(n,e,r)||s===0&&pg(n,t,r))}function pg(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function mg(e){return e>0?1:e<0?-1:0}function hg(e,t){return ug(e.prev,e,e.next)<0?ug(e,t,e.next)>=0&&ug(e,e.prev,t)>=0:ug(e,t,e.prev)<0||ug(e,e.next,t)<0}function gg(e,t){let n=yg(e.i,e.x,e.y),r=yg(t.i,t.x,t.y),i=e.next,a=t.prev;return e.next=t,t.prev=e,n.next=i,i.prev=n,r.next=n,n.prev=r,a.next=r,r.prev=a,r}function _g(e,t,n,r){let i=yg(e,t,n);return r?(i.next=r.next,i.prev=r,r.next.prev=i,r.next=i):(i.prev=i,i.next=i),i}function vg(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function yg(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}var bg=class{static triangulate(e,t,n=2){return xh(e,t,n)}},xg=class e{static area(e){let t=e.length,n=0;for(let r=t-1,i=0;i<t;r=i++)n+=e[r].x*e[i].y-e[i].x*e[r].y;return n*.5}static isClockWise(t){return e.area(t)<0}static triangulateShape(e,t){let n=[],r=[],i=[];Sg(e),Cg(n,e);let a=e.length;t.forEach(Sg);for(let e=0;e<t.length;e++)r.push(a),a+=t[e].length,Cg(n,t[e]);let o=bg.triangulate(n,r);for(let e=0;e<o.length;e+=3)i.push(o.slice(e,e+3));return i}};function Sg(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function Cg(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}var wg=class e extends Ef{constructor(e=[new V(0,-.5),new V(.5,0),new V(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type=`LatheGeometry`,this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=pc(r,0,Math.PI*2);let i=[],a=[],o=[],s=[],c=[],l=1/t,u=new H,d=new V,f=new H,p=new H,m=new H,h=0,g=0;for(let t=0;t<=e.length-1;t++)switch(t){case 0:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,m.copy(f),f.normalize(),s.push(f.x,f.y,f.z);break;case e.length-1:m.normalize(),s.push(m.x,m.y,m.z);break;default:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,p.copy(f),f.x+=m.x,f.y+=m.y,f.z+=m.z,f.normalize(),s.push(f.x,f.y,f.z),m.copy(p)}for(let i=0;i<=t;i++){let f=n+i*l*r,p=Math.sin(f),m=Math.cos(f);for(let n=0;n<=e.length-1;n++){u.x=e[n].x*p,u.y=e[n].y,u.z=e[n].x*m,a.push(u.x,u.y,u.z),d.x=i/t,d.y=n/(e.length-1),o.push(d.x,d.y);let r=s[3*n+0]*p,l=s[3*n+1],f=s[3*n+0]*m;c.push(r,l,f)}}for(let n=0;n<t;n++)for(let t=0;t<e.length-1;t++){let r=t+n*e.length,a=r+e.length,o=r+e.length+1,s=r+1;i.push(r,a,s),i.push(o,s,a)}this.setIndex(i),this.setAttribute(`position`,new ff(a,3)),this.setAttribute(`uv`,new ff(o,2)),this.setAttribute(`normal`,new ff(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.points,t.segments,t.phiStart,t.phiLength)}},Tg=class e extends Ef{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new ff(p,3)),this.setAttribute(`normal`,new ff(m,3)),this.setAttribute(`uv`,new ff(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},Eg=class e extends Ef{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new H,d=new H,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new ff(p,3)),this.setAttribute(`normal`,new ff(m,3)),this.setAttribute(`uv`,new ff(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},e_=class e extends Ef{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2,a=0,o=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let s=[],c=[],l=[],u=[],d=new H,f=new H,p=new H;for(let s=0;s<=n;s++){let m=a+s/n*o;for(let a=0;a<=r;a++){let o=a/r*i;f.x=(e+t*Math.cos(m))*Math.cos(o),f.y=(e+t*Math.cos(m))*Math.sin(o),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(o),d.y=e*Math.sin(o),p.subVectors(f,d).normalize(),l.push(p.x,p.y,p.z),u.push(a/r),u.push(s/n)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,a=(r+1)*(e-1)+t,o=(r+1)*e+t;s.push(n,i,o),s.push(i,a,o)}this.setIndex(s),this.setAttribute(`position`,new ff(c,3)),this.setAttribute(`normal`,new ff(l,3)),this.setAttribute(`uv`,new ff(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}},t_=class e extends Ef{constructor(e=new yh(new H(-1,-1,0),new H(-1,1,0),new H(1,1,0)),t=64,n=1,r=8,i=!1){super(),this.type=`TubeGeometry`,this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:i};let a=e.computeFrenetFrames(t,i);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new H,s=new H,c=new V,l=new H,u=[],d=[],f=[],p=[];(function(){for(let e=0;e<t;e++)m(e);m(i===!1?t:0),function(){for(let e=0;e<=t;e++)for(let n=0;n<=r;n++)c.x=e/t,c.y=n/r,f.push(c.x,c.y)}(),function(){for(let e=1;e<=t;e++)for(let t=1;t<=r;t++){let n=(r+1)*(e-1)+(t-1),i=(r+1)*e+(t-1),a=(r+1)*e+t,o=(r+1)*(e-1)+t;p.push(n,i,o),p.push(i,a,o)}}()})(),this.setIndex(p),this.setAttribute(`position`,new ff(u,3)),this.setAttribute(`normal`,new ff(d,3)),this.setAttribute(`uv`,new ff(f,2));function m(i){l=e.getPointAt(i/t,l);let c=a.normals[i],f=a.binormals[i];for(let e=0;e<=r;e++){let t=e/r*Math.PI*2,i=Math.sin(t),a=-Math.cos(t);s.x=a*c.x+i*f.x,s.y=a*c.y+i*f.y,s.z=a*c.z+i*f.z,s.normalize(),d.push(s.x,s.y,s.z),o.x=l.x+n*s.x,o.y=l.y+n*s.y,o.z=l.z+n*s.z,u.push(o.x,o.y,o.z)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(t){return new e(new bh[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function n_(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(i_(i))i.isRenderTargetTexture?(z(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(i_(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function r_(e){let t={};for(let n=0;n<e.length;n++){let r=n_(e[n]);for(let e in r)t[e]=r[e]}return t}function i_(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function a_(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:tl.workingColorSpace}var o_={clone:n_,merge:r_},s_=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,c_=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,l_=class extends ap{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=s_,this.fragmentShader=c_,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=n_(e.uniforms),this.uniformsGroups=function(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new U().setHex(r.value);break;case`v2`:this.uniforms[n].value=new V().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new H().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new fl().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new wc().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new _l().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},u_=class extends l_{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},d_=class extends ap{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new U(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new U(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new V(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new eu,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},f_=class extends d_{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:``,PHYSICAL:``},this.type=`MeshPhysicalMaterial`,this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new V(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new U(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new U(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new U(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return pc(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return ac(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){ac(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:``,PHYSICAL:``},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},p_=class extends ap{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type=`MeshLambertMaterial`,this.color=new U(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new U(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new V(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new eu,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},m_=class extends ap{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=ys,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},h_=class extends ap{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function g_(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function __(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var v_=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},y_=class extends v_{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:gs,endingEnd:gs}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case _s:i=e,o=2*t-n;break;case vs:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case _s:a=e,s=2*n-t;break;case vs:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},b_=class extends v_{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},x_=class extends v_{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},S_=class extends v_{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=T_(n,t,g,y,r);i[p]=C_(x,o,_,b,m)}return i}};function C_(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function w_(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function T_(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=C_(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=w_(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var E_=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=g_(t,this.TimeBufferType),this.values=g_(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:g_(e.times,Array),values:g_(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),__(e.settings)&&(n.settings={inTangents:g_(e.settings.inTangents,Array),outTangents:g_(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new x_(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new b_(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new y_(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new S_(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case fs:t=this.InterpolantFactoryMethodDiscrete;break;case ps:t=this.InterpolantFactoryMethodLinear;break;case ms:t=this.InterpolantFactoryMethodSmooth;break;case hs:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return z(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return fs;case this.InterpolantFactoryMethodLinear:return ps;case this.InterpolantFactoryMethodSmooth:return ms;case this.InterpolantFactoryMethodBezier:return hs}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;__(this.settings)&&(e1(this.settings.inTangents,e),e1(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;__(this.settings)&&(t1(this.settings.inTangents,e),t1(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(B(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(B(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){B(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){B(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&ArrayBuffer.isView(r)&&!(r instanceof DataView))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){B(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===ms,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,__(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function e1(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function t1(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}E_.prototype.ValueTypeName=``,E_.prototype.TimeBufferType=Float32Array,E_.prototype.ValueBufferType=Float32Array,E_.prototype.DefaultInterpolation=ps;var n1=class extends E_{constructor(e,t,n){super(e,t,n)}};n1.prototype.ValueTypeName=`bool`,n1.prototype.ValueBufferType=Array,n1.prototype.DefaultInterpolation=fs,n1.prototype.InterpolantFactoryMethodLinear=void 0,n1.prototype.InterpolantFactoryMethodSmooth=void 0;var r1=class extends E_{constructor(e,t,n,r){super(e,t,n,r)}};r1.prototype.ValueTypeName=`color`;var i1=class extends E_{constructor(e,t,n,r){super(e,t,n,r)}};i1.prototype.ValueTypeName=`number`;var a1=class extends v_{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)xc.slerpFlat(i,0,a,c-o,a,c,s);return i}},o1=class extends E_{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new a1(this.times,this.values,this.getValueSize(),e)}};o1.prototype.ValueTypeName=`quaternion`,o1.prototype.InterpolantFactoryMethodSmooth=void 0;var s1=class extends E_{constructor(e,t,n){super(e,t,n)}};s1.prototype.ValueTypeName=`string`,s1.prototype.ValueBufferType=Array,s1.prototype.DefaultInterpolation=fs,s1.prototype.InterpolantFactoryMethodLinear=void 0,s1.prototype.InterpolantFactoryMethodSmooth=void 0;var c1=class extends E_{constructor(e,t,n,r){super(e,t,n,r)}};c1.prototype.ValueTypeName=`vector`;var l1=class extends yu{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new U(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},u1=new _l,d1=new H,f1=new H,p1=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new V(512,512),this.mapType=oa,this.map=null,this.mapPass=null,this.matrix=new _l,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new _m,this._frameExtents=new V(1,1),this._viewportCount=1,this._viewports=[new fl(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;d1.setFromMatrixPosition(e.matrixWorld),t.position.copy(d1),f1.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(f1),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){u1.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(u1,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(u1)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},m1=new H,h1=new xc,g1=new H,_1=class extends yu{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new _l,this.projectionMatrix=new _l,this.projectionMatrixInverse=new _l,this.coordinateSystem=ec,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(m1,h1,g1),g1.x===1&&g1.y===1&&g1.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(m1,h1,g1.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let r=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(m1,h1,g1),g1.x===1&&g1.y===1&&g1.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(m1,h1,g1.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},v1=new H,y1=new V,b1=new V,x1=class extends _1{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=dc*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(uc*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return dc*2*Math.atan(Math.tan(uc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){v1.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(v1.x,v1.y).multiplyScalar(-e/v1.z),v1.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(v1.x,v1.y).multiplyScalar(-e/v1.z)}getViewSize(e,t){return this.getViewBounds(e,y1,b1),t.subVectors(b1,y1)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(uc*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},S1=class extends p1{constructor(){super(new x1(90,1,.5,500)),this.isPointLightShadow=!0}},C1=class extends l1{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type=`PointLight`,this.distance=n,this.decay=r,this.shadow=new S1}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},w1=class extends _1{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},T1=class extends p1{constructor(){super(new w1(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},E1=class extends l1{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(yu.DEFAULT_UP),this.updateMatrix(),this.target=new yu,this.shadow=new T1}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},e0=-90,t0=1,n0=class extends yu{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new x1(e0,t0,e,t);r.layers=this.layers,this.add(r);let i=new x1(e0,t0,e,t);i.layers=this.layers,this.add(i);let a=new x1(e0,t0,e,t);a.layers=this.layers,this.add(a);let o=new x1(e0,t0,e,t);o.layers=this.layers,this.add(o);let s=new x1(e0,t0,e,t);s.layers=this.layers,this.add(s);let c=new x1(e0,t0,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},r0=class extends x1{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},i0=RegExp(`[\\[\\]\\.:\\/]`,`g`),a0=`[^\\[\\]\\.:\\/]`,o0=`((?:WC+[\\/:])*)`.replace(`WC`,a0),s0=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,a0),c0=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,a0),l0=RegExp(`^`+o0+`([^\\[\\]:\\/]+)?`+s0+c0+`$`),u0=[`material`,`materials`,`bones`,`map`],d0=[`__proto__`,`constructor`,`prototype`],f0=class{constructor(e,t,n){let r=n||p0.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},p0=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(i0,``)}static parseTrackName(e){let t=l0.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);u0.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){z(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(d0.includes(r)||d0.includes(n.objectIndex)||d0.includes(i)||d0.includes(a)){B(`PropertyBinding: Can not bind to unsafe property for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){B(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){B(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){B(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){B(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){B(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){B(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){B(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){B(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){B(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){B(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}if(o[a]===void 0){B(`PropertyBinding: Trying to update property index for track: `+this.path+` but it wasn't found.`,t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};p0.Composite=f0,p0.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},p0.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},p0.prototype.GetterByBindingType=[p0.prototype._getValue_direct,p0.prototype._getValue_array,p0.prototype._getValue_arrayElement,p0.prototype._getValue_toArray],p0.prototype.SetterByBindingTypeAndVersioning=[[p0.prototype._setValue_direct,p0.prototype._setValue_direct_setNeedsUpdate,p0.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[p0.prototype._setValue_array,p0.prototype._setValue_array_setNeedsUpdate,p0.prototype._setValue_array_setMatrixWorldNeedsUpdate],[p0.prototype._setValue_arrayElement,p0.prototype._setValue_arrayElement_setNeedsUpdate,p0.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[p0.prototype._setValue_fromArray,p0.prototype._setValue_fromArray_setNeedsUpdate,p0.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var m0=new _l,h0=class{constructor(e,t,n=0,r=1/0){this.ray=new up(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new tu,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):B(`Raycaster: Unsupported camera type: `+t.type)}setFromXRController(e){return m0.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(m0),this}intersectObject(e,t=!0,n=[]){return _0(e,this,n,t),n.sort(g0),n}intersectObjects(e,t=!0,n=[]){for(let r=0,i=e.length;r<i;r++)_0(e[r],this,n,t);return n.sort(g0),n}};function g0(e,t){return e.distance-t.distance}function _0(e,t,n,r){let i=!0;if(e.layers.test(t.layers)&&e.raycast(t,n)===!1&&(i=!1),i===!0&&r===!0){let r=e.children;for(let e=0,i=r.length;e<i;e++)_0(r[e],t,n,!0)}}var v0=class{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=pc(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(pc(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};(class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}});var y0=class extends sc{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};function b0(e,t,n,r){let i=function(e){switch(e){case oa:case sa:return{byteLength:1,components:1};case la:case ca:case pa:return{byteLength:2,components:1};case ma:case ha:return{byteLength:2,components:4};case da:case ua:case fa:return{byteLength:4,components:1};case _a:case va:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}(r);switch(n){case ya:return e*t;case wa:case Ta:return e*t/i.components*i.byteLength;case Ea:case eo:return e*t*2/i.components*i.byteLength;case ba:return e*t*3/i.components*i.byteLength;case xa:case to:return e*t*4/i.components*i.byteLength;case no:case ro:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case io:case ao:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case so:case lo:return Math.max(e,16)*Math.max(t,8)/4;case oo:case co:return Math.max(e,8)*Math.max(t,8)/2;case uo:case fo:case mo:case ho:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case po:case go:case _o:case vo:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case yo:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case bo:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case xo:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case So:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case Co:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case wo:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case To:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case Eo:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case es:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case ts:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case ns:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case rs:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case is:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case as:case os:case ss:return Math.ceil(e/4)*Math.ceil(t/4)*16;case cs:case ls:return Math.ceil(e/4)*Math.ceil(t/4)*8;case us:case ds:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`188`}})),typeof window<`u`&&(window.__THREE__?z(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`188`);function x0(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function S0(e){let t=new WeakMap;function n(e,t){return e.start-t.start}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(r,i){if(r.isInterleavedBufferAttribute&&(r=r.data),r.isGLBufferAttribute){let e=t.get(r);(!e||e.version<r.version)&&t.set(r,{buffer:r.buffer,type:r.type,bytesPerElement:r.elementSize,version:r.version});return}let a=t.get(r);if(a===void 0)t.set(r,function(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}(r,i));else if(a.version<r.version){if(a.size!==r.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);(function(t,r,i){let a=r.array,o=r.updateRanges;if(e.bindBuffer(i,t),o.length===0)e.bufferSubData(i,0,a);else{o.sort(n);let t=0;for(let e=1;e<o.length;e++){let n=o[t],r=o[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,o[t]=r)}o.length=t+1;for(let t=0,n=o.length;t<n;t++){let n=o[t];e.bufferSubData(i,n.start*a.BYTES_PER_ELEMENT,a,n.start,n.count)}r.clearUpdateRanges()}r.onUploadCallback()})(a.buffer,r,i),a.version=r.version}}}}var C0={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ANISOTROPY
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
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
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
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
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
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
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
}`},w0=class extends ml{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new bm(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Tm(5,5,5),i=new l_({name:`CubemapFromEquirect`,uniforms:n_(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new nm(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=ra),new n0(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},T0=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new n0(1,10,null),this._boxMesh=new nm(new Tm(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=nv(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=tv(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=nv(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=tv(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function E0(e,t,n){return new w0(e,{minFilter:aa,generateMipmaps:t,type:pa,colorSpace:xs,depthBuffer:n})}function ev(e,t,n){return new l_({name:e,uniforms:t,vertexShader:C0.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function tv(e){return ev(e+`EquirectangularToCubemap`,{envMap:{value:null}},`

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
	`)}function nv(e){return ev(e+`CubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var rv=256,iv=256,av=512,ov=class{constructor(e){this._cubeMapGenerator=new T0(e,`BackgroundBlur`),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,i=(r<0?Math.max(r+1,0):2**r)/64,a=Math.min(Math.max(gc(6/i),16),rv),o=Math.min(2*a,iv),s=2/o,c=2/a,l=Math.max(Math.sqrt(Math.max(i*i-c*c/3-s*s/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=E0(a,!1,!1),n.texture.minFilter=ra);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=ev(`BackgroundBlur`,{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`));let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(l*l),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*l/s):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(gc(n),iv),av);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=E0(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}},W={common:{diffuse:{value:new U(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new wc},alphaMap:{value:null},alphaMapTransform:{value:new wc},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new wc}},envmap:{envMap:{value:null},envMapRotation:{value:new wc},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new wc}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new wc}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new wc},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new wc},normalScale:{value:new V(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new wc},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new wc}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new wc}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new wc}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new U(0xffffff)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new U(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new wc},alphaTest:{value:0},uvTransform:{value:new wc}},sprite:{diffuse:{value:new U(0xffffff)},opacity:{value:1},center:{value:new V(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new wc},alphaMap:{value:null},alphaMapTransform:{value:new wc},alphaTest:{value:0}}},sv={basic:{uniforms:r_([W.common,W.specularmap,W.envmap,W.aomap,W.lightmap,W.fog]),vertexShader:C0.meshbasic_vert,fragmentShader:C0.meshbasic_frag},lambert:{uniforms:r_([W.common,W.specularmap,W.envmap,W.aomap,W.lightmap,W.emissivemap,W.bumpmap,W.normalmap,W.displacementmap,W.fog,W.lights,{emissive:{value:new U(0)},envMapIntensity:{value:1}}]),vertexShader:C0.meshlambert_vert,fragmentShader:C0.meshlambert_frag},phong:{uniforms:r_([W.common,W.specularmap,W.envmap,W.aomap,W.lightmap,W.emissivemap,W.bumpmap,W.normalmap,W.displacementmap,W.fog,W.lights,{emissive:{value:new U(0)},specular:{value:new U(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:C0.meshphong_vert,fragmentShader:C0.meshphong_frag},standard:{uniforms:r_([W.common,W.envmap,W.aomap,W.lightmap,W.emissivemap,W.bumpmap,W.normalmap,W.displacementmap,W.roughnessmap,W.metalnessmap,W.fog,W.lights,{emissive:{value:new U(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:C0.meshphysical_vert,fragmentShader:C0.meshphysical_frag},toon:{uniforms:r_([W.common,W.aomap,W.lightmap,W.emissivemap,W.bumpmap,W.normalmap,W.displacementmap,W.gradientmap,W.fog,W.lights,{emissive:{value:new U(0)}}]),vertexShader:C0.meshtoon_vert,fragmentShader:C0.meshtoon_frag},matcap:{uniforms:r_([W.common,W.bumpmap,W.normalmap,W.displacementmap,W.fog,{matcap:{value:null}}]),vertexShader:C0.meshmatcap_vert,fragmentShader:C0.meshmatcap_frag},points:{uniforms:r_([W.points,W.fog]),vertexShader:C0.points_vert,fragmentShader:C0.points_frag},dashed:{uniforms:r_([W.common,W.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:C0.linedashed_vert,fragmentShader:C0.linedashed_frag},depth:{uniforms:r_([W.common,W.displacementmap]),vertexShader:C0.depth_vert,fragmentShader:C0.depth_frag},normal:{uniforms:r_([W.common,W.bumpmap,W.normalmap,W.displacementmap,{opacity:{value:1}}]),vertexShader:C0.meshnormal_vert,fragmentShader:C0.meshnormal_frag},sprite:{uniforms:r_([W.sprite,W.fog]),vertexShader:C0.sprite_vert,fragmentShader:C0.sprite_frag},background:{uniforms:{uvTransform:{value:new wc},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:C0.background_vert,fragmentShader:C0.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new wc}},vertexShader:C0.backgroundCube_vert,fragmentShader:C0.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:C0.cube_vert,fragmentShader:C0.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:C0.equirect_vert,fragmentShader:C0.equirect_frag},distance:{uniforms:r_([W.common,W.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:C0.distance_vert,fragmentShader:C0.distance_frag},shadow:{uniforms:r_([W.lights,W.fog,{color:{value:new U(0)},opacity:{value:1}}]),vertexShader:C0.shadow_vert,fragmentShader:C0.shadow_frag}};sv.physical={uniforms:r_([sv.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new wc},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new wc},clearcoatNormalScale:{value:new V(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new wc},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new wc},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new wc},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new wc},sheen:{value:0},sheenColor:{value:new U(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new wc},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new wc},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new wc},transmissionSamplerSize:{value:new V},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new wc},attenuationDistance:{value:0},attenuationColor:{value:new U(0)},specularColor:{value:new U(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new wc},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new wc},anisotropyVector:{value:new V},anisotropyMap:{value:null},anisotropyMapTransform:{value:new wc}}]),vertexShader:C0.meshphysical_vert,fragmentShader:C0.meshphysical_frag};var cv={r:0,b:0,g:0},lv=new _l,uv=new wc;uv.set(-1,0,0,0,1,0,0,0,1);function dv(e,t,n,r,i,a){let o=new U(0),s=i===!0?0:1,c,l,u=null,d=0,f=null,p=new WeakMap,m=null;function h(n){let r=n.isScene===!0?n.background:null;if(r&&r.isTexture){let i=r.mapping;r=(i===301||i===302||i===303||i===304)&&n.backgroundBlurriness>0&&r.isPMREMTexture===!1?function(t){let n=t.background,r=p.get(t);r===void 0&&(r={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){r.texture.removeEventListener(`dispose`,r.onTextureDispose),r.texture=null,r.renderTarget.dispose(),r.renderTarget=null}},p.set(t,r));let i=t.backgroundBlurriness;if(r.texture!==n||r.version!==n.pmremVersion||r.blurriness!==i){let t=n.image;if(!(t&&(n.isCubeTexture===!0?t.length===6&&t.includes(void 0)===!1:t.height>0)))return null;m===null&&(m=new ov(e)),r.renderTarget=m.fromTexture(n,i,r.renderTarget),r.texture!==n&&(r.texture!==null&&r.texture.removeEventListener(`dispose`,r.onTextureDispose),n.addEventListener(`dispose`,r.onTextureDispose),r.texture=n),r.version=n.pmremVersion,r.blurriness=i}return r.renderTarget.texture}(n):t.get(r)}return r}function g(t,r){t.getRGB(cv,a_(e)),n.buffers.color.setClear(cv.r,cv.g,cv.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:function(t){let r=!1,i=h(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=h(n);i&&i.isCubeTexture?(l===void 0&&(l=new nm(new Tm(1,1,1),new l_({name:`BackgroundCubeMaterial`,uniforms:n_(sv.backgroundCube.uniforms),vertexShader:sv.backgroundCube.vertexShader,fragmentShader:sv.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(lv.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(uv),l.material.toneMapped=tl.getTransfer(i.colorSpace)!==Cs,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new nm(new Tg(2,2),new l_({name:`BackgroundMaterial`,uniforms:n_(sv.background.uniforms),vertexShader:sv.background.vertexShader,fragmentShader:sv.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=tl.getTransfer(i.colorSpace)!==Cs,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}}}function fv(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=l(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function u(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function d(e){f(e,0)}function f(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function p(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function m(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function h(){g(),o=!0,a!==i&&(a=i,s(a.object))}function g(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,i,c,h,g){let _=!1,v=function(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,u=s[c];u===void 0&&(u={},s[c]=u);let d=u[i.id];d===void 0&&(d={},u[i.id]=d);let f=d[o];return f===void 0&&(f=l(e.createVertexArray()),d[o]=f),f}(n,h,c,i);a!==v&&(a=v,s(a.object)),(_=function(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}(n,h,c,g))&&function(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}(n,h,c,g),g!==null&&t.update(g,e.ELEMENT_ARRAY_BUFFER),(_||o)&&(o=!1,function(n,r,i,a){u();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,p=c.bytesPerElement,h=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,g=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,c*p,(g+o/i.locationSize*e)*p,h)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,o*p,o/i.locationSize*e*p,h)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}p()}(n,i,c,h),g!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(g).buffer))},reset:h,resetDefaultState:g,dispose:function(){h();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:u,enableAttribute:d,disableUnusedAttributes:p}}function pv(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function mv(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(z(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&z(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&z(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function hv(e){let t=this,n=null,r=0,i=!1,a=!1,o=new rp,s=new wc,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var gv=256,_v=3,vv=20,yv=256,bv=16,xv=3,Sv=new H,Cv=new U,wv=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new T0(e,`PMREM`),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=Sv}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(Cv));let h=new n0(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(gv,gc(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?gv:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=E0(e,!1,!1),n=Math.log2(e)-_v;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=E0(t,!0,e)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=ev(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${yv}u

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
	`),this._integrationMaterial=ev(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:bv}},`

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
	`));let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/bv);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-xv)a.roughness.value=s,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(yv*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=ev(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${vv}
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
	`));let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(i,0,n)}};function Tv(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function a(e){let n=e.target;n.removeEventListener(`dispose`,a);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function o(e){let t=e.target;t.removeEventListener(`dispose`,o);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(s,c=!1){return s==null?null:c?function(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,s=i===301||i===302;if(a||s){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new wv(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||s&&c&&function(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}(c)?(r===null&&(r=new wv(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,o),i.texture):null}}}return t}(s):function(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return i(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let o=new w0(r.height);return o.fromEquirectangularTexture(e,n),t.set(n,o),n.addEventListener(`dispose`,a),i(o.texture,n.mapping)}return null}}}return n}(s)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function Ev(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&ac(`WebGLRenderer: `+e+` extension not supported.`),t}}}function ey(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.count-1:n.count,s=new(r.count>=65535?df:uf)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function ty(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function ny(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:B(`WebGLInfo: Unknown draw mode:`,r)}}}}function ry(e,t,n){let r=new WeakMap,i=new fl;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new hl(h,p,m,u);g.type=fa,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}d={count:u,texture:g,size:new V(p,m)},r.set(o,d),o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function iy(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var ay={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function oy(e,t,n,r,i,a){let o=new ml(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new Ef;u.setAttribute(`position`,new ff([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new ff([0,2,0,0,2,0],2));let d=new u_({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new nm(u,d),p=new w1(-1,1,1,-1,0,1),m=null,h=null,g=!1,_,v=null,y=[],b=!1,x=performance.now();this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<y.length;n++){let r=y[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){y=e,b=y.length>0&&y[0].isRenderPass===!0;let t=o.width,n=o.height;y.length>0&&s===null&&(s=new ml(t,n,{type:pa,depthBuffer:!1,stencilBuffer:!1}),c=new ml(t,n,{type:pa,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&y.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new Sm(t,n),a===!0&&(l.format=Ca,l.type=ga)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<y.length;e++){let i=y[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&y.length===0)return!1;if(v=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return b===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return b},this.end=function(e){e.toneMapping=_,g=!0;let t=performance.now(),n=(t-x)/1e3;x=t;let r=o,i=s;for(let t=0;t<y.length;t++){let a=y[t];a.enabled!==!1&&(a.render(e,i,r,n),a.needsSwap!==!1&&(r=i,i=i===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},tl.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=ay[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=r.texture,e.setRenderTarget(v),e.render(f,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var sy=new dl,cy=new Sm(1,1),ly=new Cm(1),uy=new hl,dy=new gl,fy=new bm,py=[],my=[],hy=new Float32Array(16),gy=new Float32Array(9),_y=new Float32Array(4);function vy(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=py[i];if(a===void 0&&(a=new Float32Array(i),py[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function yy(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function by(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function xy(e,t){let n=my[t];n===void 0&&(n=new Int32Array(t),my[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function Sy(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function Cy(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(yy(n,t))return;e.uniform2fv(this.addr,t),by(n,t)}}function wy(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(yy(n,t))return;e.uniform3fv(this.addr,t),by(n,t)}}function Ty(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(yy(n,t))return;e.uniform4fv(this.addr,t),by(n,t)}}function Ey(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(yy(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),by(n,t)}else{if(yy(n,r))return;_y.set(r),e.uniformMatrix2fv(this.addr,!1,_y),by(n,r)}}function e2(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(yy(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),by(n,t)}else{if(yy(n,r))return;gy.set(r),e.uniformMatrix3fv(this.addr,!1,gy),by(n,r)}}function t2(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(yy(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),by(n,t)}else{if(yy(n,r))return;hy.set(r),e.uniformMatrix4fv(this.addr,!1,hy),by(n,r)}}function n2(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function r2(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(yy(n,t))return;e.uniform2iv(this.addr,t),by(n,t)}}function i2(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(yy(n,t))return;e.uniform3iv(this.addr,t),by(n,t)}}function a2(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(yy(n,t))return;e.uniform4iv(this.addr,t),by(n,t)}}function o2(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function s2(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(yy(n,t))return;e.uniform2uiv(this.addr,t),by(n,t)}}function c2(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(yy(n,t))return;e.uniform3uiv(this.addr,t),by(n,t)}}function l2(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(yy(n,t))return;e.uniform4uiv(this.addr,t),by(n,t)}}function u2(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function d2(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?u2(cy):sy,n.setTexture2D(t||a,i)}function f2(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||dy,i)}function p2(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?u2(ly):fy,n.setTextureCube(t||a,i)}function m2(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||uy,i)}function h2(e,t){e.uniform1fv(this.addr,t)}function g2(e,t){let n=vy(t,this.size,2);e.uniform2fv(this.addr,n)}function _2(e,t){let n=vy(t,this.size,3);e.uniform3fv(this.addr,n)}function v2(e,t){let n=vy(t,this.size,4);e.uniform4fv(this.addr,n)}function y2(e,t){let n=vy(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function b2(e,t){let n=vy(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function x2(e,t){let n=vy(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function S2(e,t){e.uniform1iv(this.addr,t)}function C2(e,t){e.uniform2iv(this.addr,t)}function w2(e,t){e.uniform3iv(this.addr,t)}function T2(e,t){e.uniform4iv(this.addr,t)}function E2(e,t){e.uniform1uiv(this.addr,t)}function e4(e,t){e.uniform2uiv(this.addr,t)}function t4(e,t){e.uniform3uiv(this.addr,t)}function n4(e,t){e.uniform4uiv(this.addr,t)}function r4(e,t,n){let r=this.cache,i=t.length,a=xy(n,i),o;yy(r,a)||(e.uniform1iv(this.addr,a),by(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?u2(cy):sy;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function i4(e,t,n){let r=this.cache,i=t.length,a=xy(n,i);yy(r,a)||(e.uniform1iv(this.addr,a),by(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||dy,a[e])}function a4(e,t,n){let r=this.cache,i=t.length,a=xy(n,i),o;yy(r,a)||(e.uniform1iv(this.addr,a),by(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?u2(ly):fy;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function o4(e,t,n){let r=this.cache,i=t.length,a=xy(n,i);yy(r,a)||(e.uniform1iv(this.addr,a),by(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||uy,a[e])}var s4=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=function(e){switch(e){case 5126:return Sy;case 35664:return Cy;case 35665:return wy;case 35666:return Ty;case 35674:return Ey;case 35675:return e2;case 35676:return t2;case 5124:case 35670:return n2;case 35667:case 35671:return r2;case 35668:case 35672:return i2;case 35669:case 35673:return a2;case 5125:return o2;case 36294:return s2;case 36295:return c2;case 36296:return l2;case 35678:case 36198:case 36298:case 36306:case 35682:return d2;case 35679:case 36299:case 36307:return f2;case 35680:case 36300:case 36308:case 36293:return p2;case 36289:case 36303:case 36311:case 36292:return m2}}(t.type)}},c4=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=function(e){switch(e){case 5126:return h2;case 35664:return g2;case 35665:return _2;case 35666:return v2;case 35674:return y2;case 35675:return b2;case 35676:return x2;case 5124:case 35670:return S2;case 35667:case 35671:return C2;case 35668:case 35672:return w2;case 35669:case 35673:return T2;case 5125:return E2;case 36294:return e4;case 36295:return t4;case 36296:return n4;case 35678:case 36198:case 36298:case 36306:case 35682:return r4;case 35679:case 36299:case 36307:return i4;case 35680:case 36300:case 36308:case 36293:return a4;case 36289:case 36303:case 36311:case 36292:return o4}}(t.type)}},l4=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},u4=/(\w+)(\])?(\[|\.)?/g;function d4(e,t){e.seq.push(t),e.map[t.id]=t}function f4(e,t,n){let r=e.name,i=r.length;for(u4.lastIndex=0;;){let a=u4.exec(r),o=u4.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){d4(n,l===void 0?new s4(s,e,t):new c4(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new l4(s),d4(n,e)),n=e}}}var p4=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);f4(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function m4(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var h4=37297,g4=0,_4=new wc;function v4(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+function(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}(e.getShaderSource(t),r)}return i}var y4={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},b4=new H;function x4(e){return e!==``}function S4(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function C4(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var w4=/^[ \t]*#include +<([\w\d./]+)>/gm;function T4(e){return e.replace(w4,E4)}function E4(e,t){let n=C0[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return T4(n)}var e3=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function t3(e){return e.replace(e3,n3)}function n3(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function r3(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`),t}var i3={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},a3={302:`ENVMAP_MODE_REFRACTION`},o3={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function s3(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return i3[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:a3[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:o3[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(x4).join(`
`),p=function(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(x4).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(x4).join(`
`)).length>0&&(g+=`
`)):(h=[r3(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(x4).join(`
`),g=[r3(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:C0.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=y4[t];return n===void 0?(z(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,C0.colorspace_pars_fragment,function(e,t){let n=function(e){tl._getMatrix(_4,tl.workingColorSpace,e);let t=`mat3( ${_4.elements.map(e=>e.toFixed(4))} )`;switch(tl.getTransfer(e)){case Ss:return[t,`LinearTransferOETF`];case Cs:return[t,`sRGBTransferOETF`];default:return z(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(tl.getLuminanceCoefficients(b4),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${b4.x.toFixed(4)}, ${b4.y.toFixed(4)}, ${b4.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(x4).join(`
`)),o=T4(o),o=S4(o,n),o=C4(o,n),s=T4(s),s=S4(s,n),s=C4(s,n),o=t3(o),s=t3(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=m4(i,i.VERTEX_SHADER,v),x=m4(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=v4(i,b,`vertex`),n=v4(i,x,`fragment`);B(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):z(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new p4(i,m),w=function(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,h4)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=g4++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var c3=0,l3=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new u3(e),t.set(e,n)),n}},u3=class{constructor(e){this.id=c3++,this.code=e,this.usedTimes=0}};function d3(e,t,n,r,i,a){let o=new tu,s=new l3,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&z(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,O,k,A;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=sv[S];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),k=e.id,A=t.id}let j=e.getRenderTarget(),M=e.state.buffers.depth.getReversed(),N=m.isInstancedMesh===!0,P=m.isBatchedMesh===!0,ee=!!i.map,te=!!i.matcap,ne=!!x,re=ne&&x.isPMREMTexture===!0,ie=!!i.aoMap,F=!!i.lightMap,ae=!!i.bumpMap&&i.wireframe===!1,oe=!!i.normalMap,se=!!i.displacementMap,ce=!!i.emissiveMap,le=!!i.metalnessMap,ue=!!i.roughnessMap,de=i.anisotropy>0,fe=i.clearcoat>0,pe=i.diffuseRoughness>0,me=i.dispersion>0,he=i.retroreflectivity>0,ge=i.iridescence>0,_e=i.sheen>0,ve=i.transmission>0,ye=de&&!!i.anisotropyMap,be=fe&&!!i.clearcoatMap,xe=fe&&!!i.clearcoatNormalMap,Se=fe&&!!i.clearcoatRoughnessMap,I=pe&&!!i.diffuseRoughnessMap,Ce=ge&&!!i.iridescenceMap,we=ge&&!!i.iridescenceThicknessMap,Te=_e&&!!i.sheenColorMap,L=_e&&!!i.sheenRoughnessMap,Ee=!!i.specularMap,R=!!i.specularColorMap,et=!!i.specularIntensityMap,tt=ve&&!!i.transmissionMap,nt=ve&&!!i.thicknessMap,rt=!!i.gradientMap,it=!!i.alphaMap,at=i.alphaTest>0,ot=!!i.alphaHash,st=!!i.extensions,ct=0;i.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(ct=e.toneMapping);let lt=re?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,ut={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:k,customFragmentShaderID:A,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:P,batchingColor:P&&m._colorsTexture!==null,instancing:N,instancingColor:N&&m.instanceColor!==null,instancingMorph:N&&m.morphTexture!==null,outputColorSpace:j===null?e.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:tl.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:ee,matcap:te,envMap:ne,envMapMode:ne&&x.mapping,envMapPMREM:re,envMapMaxLod:re?lt.length-1:null,envMapSize:re?lt[0].width:null,aoMap:ie,lightMap:F,bumpMap:ae,normalMap:oe,displacementMap:se,emissiveMap:ce,normalMapObjectSpace:oe&&i.normalMapType===1,normalMapTangentSpace:oe&&i.normalMapType===0,packedNormalMap:oe&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:le,roughnessMap:ue,anisotropy:de,anisotropyMap:ye,clearcoat:fe,clearcoatMap:be,clearcoatNormalMap:xe,clearcoatRoughnessMap:Se,diffuseRoughness:pe,diffuseRoughnessMap:I,dispersion:me,retroreflection:he,iridescence:ge,iridescenceMap:Ce,iridescenceThicknessMap:we,sheen:_e,sheenColorMap:Te,sheenRoughnessMap:L,specularMap:Ee,specularColorMap:R,specularIntensityMap:et,transmission:ve,transmissionMap:tt,thicknessMap:nt,gradientMap:rt,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:it,alphaTest:at,alphaHash:ot,combine:i.combine,mapUv:ee&&p(i.map.channel),aoMapUv:ie&&p(i.aoMap.channel),lightMapUv:F&&p(i.lightMap.channel),bumpMapUv:ae&&p(i.bumpMap.channel),normalMapUv:oe&&p(i.normalMap.channel),displacementMapUv:se&&p(i.displacementMap.channel),emissiveMapUv:ce&&p(i.emissiveMap.channel),metalnessMapUv:le&&p(i.metalnessMap.channel),roughnessMapUv:ue&&p(i.roughnessMap.channel),anisotropyMapUv:ye&&p(i.anisotropyMap.channel),clearcoatMapUv:be&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:xe&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Se&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:I&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:Ce&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:we&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:Te&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:L&&p(i.sheenRoughnessMap.channel),specularMapUv:Ee&&p(i.specularMap.channel),specularColorMapUv:R&&p(i.specularColorMap.channel),specularIntensityMapUv:et&&p(i.specularIntensityMap.channel),transmissionMapUv:tt&&p(i.transmissionMap.channel),thicknessMapUv:nt&&p(i.thicknessMap.channel),alphaMapUv:it&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(oe||de),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(ee||it),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&oe===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:M,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:ct,decodeVideoTexture:ee&&i.map.isVideoTexture===!0&&tl.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:ce&&i.emissiveMap.isVideoTexture===!0&&tl.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:st&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(st&&i.extensions.multiDraw===!0||P)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return ut.vertexUv1s=c.has(1),ut.vertexUv2s=c.has(2),ut.vertexUv3s=c.has(3),c.clear(),ut},getProgramCacheKey:function(e){let t=[];if(e.shaderID?t.push(e.shaderID):(t.push(e.customVertexShaderID),t.push(e.customFragmentShaderID)),e.defines!==void 0)for(let n in e.defines)t.push(n),t.push(e.defines[n]);return e.isRawShaderMaterial===!1&&(t.push(e.precision),t.push(e.outputColorSpace),t.push(e.envMapMode),t.push(e.envMapPMREM),t.push(e.envMapMaxLod),t.push(e.envMapSize),t.push(e.mapUv),t.push(e.alphaMapUv),t.push(e.lightMapUv),t.push(e.aoMapUv),t.push(e.bumpMapUv),t.push(e.normalMapUv),t.push(e.displacementMapUv),t.push(e.emissiveMapUv),t.push(e.metalnessMapUv),t.push(e.roughnessMapUv),t.push(e.anisotropyMapUv),t.push(e.clearcoatMapUv),t.push(e.clearcoatNormalMapUv),t.push(e.clearcoatRoughnessMapUv),t.push(e.diffuseRoughnessMapUv),t.push(e.iridescenceMapUv),t.push(e.iridescenceThicknessMapUv),t.push(e.sheenColorMapUv),t.push(e.sheenRoughnessMapUv),t.push(e.specularMapUv),t.push(e.specularColorMapUv),t.push(e.specularIntensityMapUv),t.push(e.transmissionMapUv),t.push(e.thicknessMapUv),t.push(e.combine),t.push(e.fogExp2),t.push(e.sizeAttenuation),t.push(e.morphTargetsCount),t.push(e.numSunLights),t.push(e.numDirLights),t.push(e.numPointLights),t.push(e.numSpotLights),t.push(e.numSpotLightMaps),t.push(e.numHemiLights),t.push(e.numRectAreaLights),t.push(e.numSunLightShadows),t.push(e.numDirLightShadows),t.push(e.numPointLightShadows),t.push(e.numSpotLightShadows),t.push(e.numSpotLightShadowsWithMaps),t.push(e.numLightProbeGrids),t.push(e.shadowMapType),t.push(e.toneMapping),t.push(e.numClippingPlanes),t.push(e.numClipIntersection),t.push(e.depthPacking),o.disableAll(),e.instancing&&o.enable(0),e.instancingColor&&o.enable(1),e.instancingMorph&&o.enable(2),e.matcap&&o.enable(3),e.envMap&&o.enable(4),e.normalMapObjectSpace&&o.enable(5),e.normalMapTangentSpace&&o.enable(6),e.clearcoat&&o.enable(7),e.iridescence&&o.enable(8),e.alphaTest&&o.enable(9),e.vertexColors&&o.enable(10),e.vertexAlphas&&o.enable(11),e.vertexUv1s&&o.enable(12),e.vertexUv2s&&o.enable(13),e.vertexUv3s&&o.enable(14),e.vertexTangents&&o.enable(15),e.anisotropy&&o.enable(16),e.alphaHash&&o.enable(17),e.batching&&o.enable(18),e.dispersion&&o.enable(19),e.retroreflection&&o.enable(24),e.diffuseRoughness&&o.enable(25),e.batchingColor&&o.enable(20),e.gradientMap&&o.enable(21),e.packedNormalMap&&o.enable(22),e.vertexNormals&&o.enable(23),t.push(o.mask),o.disableAll(),e.fog&&o.enable(0),e.useFog&&o.enable(1),e.flatShading&&o.enable(2),e.logarithmicDepthBuffer&&o.enable(3),e.reversedDepthBuffer&&o.enable(4),e.skinning&&o.enable(5),e.morphTargets&&o.enable(6),e.morphNormals&&o.enable(7),e.morphColors&&o.enable(8),e.premultipliedAlpha&&o.enable(9),e.shadowMapEnabled&&o.enable(10),e.doubleSided&&o.enable(11),e.flipSided&&o.enable(12),e.useDepthPacking&&o.enable(13),e.dithering&&o.enable(14),e.transmission&&o.enable(15),e.sheen&&o.enable(16),e.opaque&&o.enable(17),e.pointsUvs&&o.enable(18),e.decodeVideoTexture&&o.enable(19),e.decodeVideoTextureEmissive&&o.enable(20),e.alphaToCoverage&&o.enable(21),e.numLightProbeGrids>0&&o.enable(22),e.hasPositionAttribute&&o.enable(23),t.push(o.mask)),t.push(e.customProgramCacheKey),t.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=sv[t];n=o_.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new s3(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function f3(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function p3(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function m3(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function h3(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||p3),r.length>1&&r.sort(t||m3),i.length>1&&i.sort(t||m3)}}}function g3(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new h3,e.set(t,[i])):n>=r.length?(i=new h3,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function _3(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new H,color:new U};break;case`SpotLight`:n={position:new H,direction:new H,color:new U,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new H,color:new U,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new H,skyColor:new U,groundColor:new U};break;case`RectAreaLight`:n={color:new U,position:new H,halfWidth:new H,halfHeight:new H}}return e[t.id]=n,n}}}var v3=0;function y3(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function b3(e){let t=new _3,n=function(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new V};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new V,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new H,a=new _l,o=new _l;return{setup:function(i){let a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;i.sort(y3);for(let e=0,x=i.length;e<x;e++){let x=i[e],S=x.color,C=x.intensity,w=x.distance,T=null;if(x.shadow&&x.shadow.map&&(T=x.shadow.map.texture.format===1030?x.shadow.map.texture:x.shadow.map.depthTexture||x.shadow.map.texture),x.isAmbientLight)a+=S.r*C,o+=S.g*C,s+=S.b*C;else if(x.isSunLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=T;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(x.isDirectionalLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=T,r.directionalShadowMatrix[d]=x.shadow.matrix,g++}r.directional[d]=e,d++}else if(x.isSpotLight){let e=t.get(x);e.position.setFromMatrixPosition(x.matrixWorld),e.color.copy(S).multiplyScalar(C),e.distance=w,e.coneCos=Math.cos(x.angle),e.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),e.decay=x.decay,r.spot[p]=e;let i=x.shadow;if(x.map&&(r.spotLightMap[y]=x.map,y++,i.updateMatrices(x),x.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,x.castShadow){let e=n.get(x);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=T,v++}p++}else if(x.isRectAreaLight){let e=t.get(x);e.color.copy(S).multiplyScalar(C),e.halfWidth.set(x.width*.5,0,0),e.halfHeight.set(0,x.height*.5,0),r.rectArea[m]=e,m++}else if(x.isPointLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),e.distance=x.distance,e.decay=x.decay,x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=T,r.pointShadowMatrix[f]=x.shadow.matrix,_++}r.point[f]=e,f++}else if(x.isHemisphereLight){let e=t.get(x);e.skyColor.copy(x.color).multiplyScalar(C),e.groundColor.copy(x.groundColor).multiplyScalar(C),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=W.LTC_FLOAT_1,r.rectAreaLTC2=W.LTC_FLOAT_2):(r.rectAreaLTC1=W.LTC_HALF_1,r.rectAreaLTC2=W.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let x=r.hash;(x.sunLength!==c||x.directionalLength!==d||x.pointLength!==f||x.spotLength!==p||x.rectAreaLength!==m||x.hemiLength!==h||x.numSunShadows!==l||x.numDirectionalShadows!==g||x.numPointShadows!==_||x.numSpotShadows!==v||x.numSpotMaps!==y)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,x.sunLength=c,x.directionalLength=d,x.pointLength=f,x.spotLength=p,x.rectAreaLength=m,x.hemiLength=h,x.numSunShadows=l,x.numDirectionalShadows=g,x.numPointShadows=_,x.numSpotShadows=v,x.numSpotMaps=y,r.version=v3++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function x3(e){let t=new b3(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function S3(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new x3(e),t.set(n,[a])):r>=i.length?(a=new x3(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var C3=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,w3=`uniform sampler2D shadow_pass;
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
}`,T3=[new H(1,0,0),new H(-1,0,0),new H(0,1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1)],E3=[new H(0,-1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1),new H(0,-1,0),new H(0,-1,0)],e6=new _l,t6=new H,n6=new H;function r6(e,t,n){let r=new _m,i=new V,a=new V,o=new fl,s=new m_,c=new h_,l={},u=n.maxTextureSize,d={0:1,1:0,2:2},f=new l_({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new V},radius:{value:4}},vertexShader:C3,fragmentShader:w3}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let m=new Ef;m.setAttribute(`position`,new lf(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let h=new nm(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let _=this.type;this.render=function(t,n,s){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||t.length===0)return;this.type===2&&(z(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let c=e.getRenderTarget(),l=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.state;f.setBlending(0),f.buffers.depth.getReversed()===!0?f.buffers.color.setClear(0,0,0,0):f.buffers.color.setClear(1,1,1,1),f.buffers.depth.setTest(!0),f.setScissorTest(!1);let p=_!==this.type;p&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let c=0,l=t.length;c<l;c++){let l=t[c],d=l.shadow;if(d===void 0){z(`WebGLShadowMap:`,l,`has no shadow.`);continue}if(d.autoUpdate===!1&&d.needsUpdate===!1)continue;i.copy(d.mapSize);let m=d.getFrameExtents();i.multiply(m),a.copy(d.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(a.x=Math.floor(u/m.x),i.x=a.x*m.x,d.mapSize.x=a.x),i.y>u&&(a.y=Math.floor(u/m.y),i.y=a.y*m.y,d.mapSize.y=a.y));let h=e.state.buffers.depth.getReversed();if(d.camera._reversedDepth=h,d.map===null||p===!0){if(d.map!==null&&(d.map.depthTexture!==null&&(d.map.depthTexture.dispose(),d.map.depthTexture=null),d.map.dispose()),this.type===3){if(l.isPointLight){z(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}d.map=new ml(i.x,i.y,{format:Ea,type:pa,minFilter:ra,magFilter:ra,generateMipmaps:!1}),d.map.texture.name=l.name+`.shadowMap`,d.map.depthTexture=new Sm(i.x,i.y,fa),d.map.depthTexture.name=l.name+`.shadowMapDepth`,d.map.depthTexture.format=Sa,d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=ea,d.map.depthTexture.magFilter=ea}else l.isPointLight?(d.map=new w0(i.x),d.map.depthTexture=new Cm(i.x,da)):(d.map=new ml(i.x,i.y),d.map.depthTexture=new Sm(i.x,i.y,da)),d.map.depthTexture.name=l.name+`.shadowMap`,d.map.depthTexture.format=Sa,this.type===1?(d.map.depthTexture.compareFunction=h?518:515,d.map.depthTexture.minFilter=ra,d.map.depthTexture.magFilter=ra):(d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=ea,d.map.depthTexture.magFilter=ea);d.camera.updateProjectionMatrix()}d.map.isWebGLCubeRenderTarget!==!0&&(d.map.width!==i.x||d.map.height!==i.y)&&d.map.setSize(i.x,i.y);let g=d.map.isWebGLCubeRenderTarget?6:d.getViewportCount();l.isPointLight!==!0&&d.updateMatrices(l,s);let _=d.camera.layers.mask&0xfffffffe?d.camera.layers:s.layers;for(let t=0;t<g;t++){let i=d.getCamera(t);if(l.isPointLight){let e=d.camera,n=d.matrix,r=l.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),t6.setFromMatrixPosition(l.matrixWorld),e.position.copy(t6),n6.copy(e.position),n6.add(T3[t]),e.up.copy(E3[t]),e.lookAt(n6),e.updateMatrixWorld(),n.makeTranslation(-t6.x,-t6.y,-t6.z),e6.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),d._frustum.setFromProjectionMatrix(e6,e.coordinateSystem,e.reversedDepth)}if(d.map.isWebGLCubeRenderTarget)e.setRenderTarget(d.map,t),e.clear();else{t===0&&(e.setRenderTarget(d.map),e.clear());let n=d.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),f.viewport(o)}r=d.getFrustum(t),b(n,s,i,l,_,this.type)}d.isPointLightShadow!==!0&&this.type===3&&v(d,s),d.needsUpdate=!1}_=this.type,g.needsUpdate=!1,e.setRenderTarget(c,l,d)};function v(n,r){let a=t.update(h);f.defines.VSM_SAMPLES!==n.blurSamples&&(f.defines.VSM_SAMPLES=n.blurSamples,p.defines.VSM_SAMPLES=n.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),n.mapPass===null?n.mapPass=new ml(i.x,i.y,{format:Ea,type:pa}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),f.uniforms.shadow_pass.value=n.map.depthTexture,f.uniforms.resolution.value.set(n.map.width,n.map.height),f.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,f,h,null),p.uniforms.shadow_pass.value=n.mapPass.texture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,p,h,null)}function y(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=l[e];r===void 0&&(r={},l[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,x)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?d[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function b(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=y(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=y(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)b(l[e],i,a,o,s,c)}function x(e){e.target.removeEventListener(`dispose`,x);for(let t in l){let n=l[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function i6(e,t){let n=new function(){let t=!1,n=new fl,r=null,i=new fl(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?ae(e.DEPTH_TEST):oe(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=oc[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?ae(e.STENCIL_TEST):oe(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new U(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,k=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),A=!1,j=0,M=e.getParameter(e.VERSION);M.indexOf(`WebGL`)===-1?M.indexOf(`OpenGL ES`)!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(M)[1]),A=j>=2):(j=parseFloat(/^WebGL (\d)/.exec(M)[1]),A=j>=1);let N=null,P={},ee=e.getParameter(e.SCISSOR_BOX),te=e.getParameter(e.VIEWPORT),ne=new fl().fromArray(ee),re=new fl().fromArray(te);function ie(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let F={};F[e.TEXTURE_2D]=ie(e.TEXTURE_2D,e.TEXTURE_2D,1),F[e.TEXTURE_CUBE_MAP]=ie(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),F[e.TEXTURE_2D_ARRAY]=ie(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),F[e.TEXTURE_3D]=ie(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),ae(e.DEPTH_TEST),r.setFunc(3),ue(!1),de(1),ae(e.CULL_FACE),le(0);function ae(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function oe(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let se={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};se[103]=e.MIN,se[104]=e.MAX;let ce={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function le(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(oe(e.BLEND),p=!1);else if(p===!1&&(ae(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:B(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:B(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:B(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:B(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(se[n],se[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(ce[r],ce[i],ce[o],ce[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function ue(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function de(t){t===0?oe(e.CULL_FACE):(ae(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function fe(t,n,i){t?(ae(e.POLYGON_OFFSET_FILL),(D!==n||O!==i)&&(D=n,O=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):oe(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:ae,disable:oe,bindFramebuffer:function(t,n){return t===e.FRAMEBUFFER?l[e.DRAW_FRAMEBUFFER]===n&&l[e.READ_FRAMEBUFFER]===n?!1:(e.bindFramebuffer(e.FRAMEBUFFER,n),l[e.DRAW_FRAMEBUFFER]=n,l[e.READ_FRAMEBUFFER]=n,!0):l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,!0)},getBoundFramebuffer:function(t){return t===e.FRAMEBUFFER&&(t=e.DRAW_FRAMEBUFFER),l[t]||null},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:le,setMaterial:function(t,a){t.side===2?oe(e.CULL_FACE):ae(e.CULL_FACE);let o=t.side===1;a&&(o=!o),ue(o),t.blending===1&&t.transparent===!1?le(0):le(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),fe(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?ae(e.SAMPLE_ALPHA_TO_COVERAGE):oe(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:ue,setCullFace:de,setLineWidth:function(t){t!==E&&(A&&e.lineWidth(t),E=t)},setPolygonOffset:fe,setScissorTest:function(t){t?ae(e.SCISSOR_TEST):oe(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+k-1),N!==t&&(e.activeTexture(t),N=t)},bindTexture:function(t,n,r){r===void 0&&(r=N===null?e.TEXTURE0+k-1:N);let i=P[r];i===void 0&&(i={type:void 0,texture:void 0},P[r]=i),(i.type!==t||i.texture!==n)&&(N!==r&&(e.activeTexture(r),N=r),e.bindTexture(t,n||F[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=P[N];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){B(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){B(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){B(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){B(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){B(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){B(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){B(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){B(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){B(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){B(`WebGLState:`,e)}},scissor:function(t){ne.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),ne.copy(t))},viewport:function(t){re.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),re.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},N=null,P={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new U(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,ne.set(0,0,e.canvas.width,e.canvas.height),re.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function a6(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,c=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),l=new V,u=new WeakMap,d=new Set,f,p=new WeakMap,m=new Set,h=new FinalizationRegistry(e=>m.delete(e)),g=!1;try{g=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function _(e,t){return g?new OffscreenCanvas(e,t):tc(`canvas`)}function v(e,t,n){let r=1,i=me(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);f===void 0&&(f=_(n,a));let o=t?_(n,a):f;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),z(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&z(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function y(e){return e.type===1015&&(t.has(`OES_texture_float_linear`)===!1||t.has(`EXT_color_buffer_float`)===!1)?!1:e.generateMipmaps}function b(t){e.generateMipmap(t)}function x(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function S(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];z(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||z(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?Ss:tl.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function C(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,z(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function w(e,t){return y(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function T(e){let t=new WeakRef(e);r.get(e).__ref=t,m.add(t),h.register(e,t,t)}function E(e){let t=r.get(e).__ref;t!==void 0&&(m.delete(t),h.unregister(t))}function D(e){k(e.target)}function O(e){A(e.target)}function k(e){e.removeEventListener(`dispose`,D),E(e),function(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=p.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&j(e),Object.keys(i).length===0&&p.delete(n)}r.remove(e)}(e),e.isVideoTexture&&u.delete(e),e.isHTMLTexture&&d.delete(e)}function A(t){t.removeEventListener(`dispose`,O),E(t),function(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&k(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(a[t])}r.remove(t)}(t)}function j(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=p.get(i);delete a[n.__cacheKey],o.memory.textures--}let M=0;function N(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=o.render.frame;u.get(e)!==t&&(u.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)z(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)z(`WebGLRenderer: Texture marked for update but image is incomplete`);else{ae(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function P(t,o){let s=r.get(t);t.version>0&&s.__version!==t.version?function(t,o,s){if(o.image.length!==6)return;let c=ie(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=tl.getPrimaries(tl.workingColorSpace),r=o.colorSpace===``?null:tl.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=v(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=pe(o,m[e]);let h=m[0],g=a.convert(o.format,o.colorSpace),_=a.convert(o.type),x=S(o.internalFormat,g,_,o.normalized,o.colorSpace),T=o.isVideoTexture!==!0,E=u.__version===void 0||c===!0,D=l.dataReady,O=w(o,h),k;if(re(e.TEXTURE_CUBE_MAP,o),o.isDepthTexture){if(x=C(o.format===Ca,o.type),E){if(T)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,x,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,h.width,h.height,0,g,_,null)}}else if(f){T&&E&&n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,h.width,h.height);for(let t=0;t<6;t++){k=m[t].mipmaps;for(let r=0;r<k.length;r++){let i=k[r];o.format===1023?T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,g,_,i.data):g===null?z(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):T?D&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,i.data)}}}else{if(k=o.mipmaps,T&&E){k.length>0&&O++;let t=me(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,t.width,t.height)}for(let t=0;t<6;t++)if(p){T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<k.length;r++){let i=k[r].image[t].image;T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,i.width,i.height,0,g,_,i.data)}}else{T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,g,_,m[t]);for(let r=0;r<k.length;r++){let i=k[r];T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,g,_,i.image[t])}}}y(o)&&o.mipmapsAutoUpdate===!0&&b(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}(s,t,o):n.bindTexture(e.TEXTURE_CUBE_MAP,s.__webglTexture,e.TEXTURE0+o)}let ee={[wi]:e.REPEAT,[Ti]:e.CLAMP_TO_EDGE,[Ei]:e.MIRRORED_REPEAT},te={[ea]:e.NEAREST,[ta]:e.NEAREST_MIPMAP_NEAREST,[na]:e.NEAREST_MIPMAP_LINEAR,[ra]:e.LINEAR,[ia]:e.LINEAR_MIPMAP_NEAREST,[aa]:e.LINEAR_MIPMAP_LINEAR},ne={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function re(n,a){let o=a.magFilter,s=a.minFilter;if(a.type===1015&&a.format!==1026&&a.format!==1027&&t.has(`OES_texture_float_linear`)===!1&&((o!==1003||s!==1003&&s!==1004)&&ac(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.`),o=ea,s=s!==1003&&s!==1006&&a.mipmaps.length>0?ta:ea),e.texParameteri(n,e.TEXTURE_WRAP_S,ee[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,ee[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,ee[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,te[o]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,te[s]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,ne[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function ie(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,D),T(n));let i=n.source,a=p.get(i);a===void 0&&(a={},p.set(i,a));let s=function(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&j(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function F(e,t,n){return Math.floor(Math.floor(e/n)/t)}function ae(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=ie(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let f=r.get(u);if(u.version!==f.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=tl.getPrimaries(tl.workingColorSpace),r=o.colorSpace===``?null:tl.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let r=v(o.image,!1,i.maxTextureSize);r=pe(o,r);let p=a.convert(o.format,o.colorSpace),m=a.convert(o.type),h=S(o.internalFormat,p,m,o.normalized,o.colorSpace,o.isVideoTexture);re(c,o);let g,_=o.mipmaps,x=o.isVideoTexture!==!0,T=f.__version===void 0||l===!0,E=u.dataReady,D=w(o,r);if(o.isDepthTexture)h=C(o.format===Ca,o.type),T&&(x?n.texStorage2D(e.TEXTURE_2D,1,h,r.width,r.height):n.texImage2D(e.TEXTURE_2D,0,h,r.width,r.height,0,p,m,null));else if(o.isDataTexture){if(_.length>0){x&&T&&n.texStorage2D(e.TEXTURE_2D,D,h,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)g=_[t],x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,m,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,p,m,g.data);o.generateMipmaps=!1}else x?(T&&n.texStorage2D(e.TEXTURE_2D,D,h,r.width,r.height),E&&function(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=F(n.start,r.width,4),c=F(t.start,r.width,4);n.start<=i+1&&a===c&&F(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width);n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,l,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}(o,r,p,m)):n.texImage2D(e.TEXTURE_2D,0,h,r.width,r.height,0,p,m,r.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){x&&T&&n.texStorage3D(e.TEXTURE_2D_ARRAY,D,h,_[0].width,_[0].height,r.depth);for(let t=0,i=_.length;t<i;t++)if(g=_[t],o.format!==1023){if(p!==null){if(x){if(E){if(o.layerUpdates.size>0){let r=b0(g.width,g.height,o.format,o.type);for(let i of o.layerUpdates){let a=g.data.subarray(i*r/g.data.BYTES_PER_ELEMENT,(i+1)*r/g.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,i,g.width,g.height,1,p,a)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,g.width,g.height,r.depth,p,g.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,h,g.width,g.height,r.depth,0,g.data,0,0)}else z(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else x?E&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,g.width,g.height,r.depth,p,m,g.data):n.texImage3D(e.TEXTURE_2D_ARRAY,t,h,g.width,g.height,r.depth,0,p,m,g.data);o.layerUpdates.size>0&&o.clearLayerUpdates()}else{x&&T&&n.texStorage2D(e.TEXTURE_2D,D,h,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)g=_[t],o.format===1023?x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,m,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,p,m,g.data):p===null?z(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):x?E&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,g.data):n.compressedTexImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,g.data)}}else if(o.isDataArrayTexture){if(x){if(T&&n.texStorage3D(e.TEXTURE_2D_ARRAY,D,h,r.width,r.height,r.depth),E){if(o.layerUpdates.size>0){let t=b0(r.width,r.height,o.format,o.type);for(let i of o.layerUpdates){let a=r.data.subarray(i*t/r.data.BYTES_PER_ELEMENT,(i+1)*t/r.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,i,r.width,r.height,1,p,m,a)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,r.width,r.height,r.depth,p,m,r.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,h,r.width,r.height,r.depth,0,p,m,r.data)}else if(o.isData3DTexture)x?(T&&n.texStorage3D(e.TEXTURE_3D,D,h,r.width,r.height,r.depth),E&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,r.width,r.height,r.depth,p,m,r.data)):n.texImage3D(e.TEXTURE_3D,0,h,r.width,r.height,r.depth,0,p,m,r.data);else if(o.isFramebufferTexture){if(T){if(x)n.texStorage2D(e.TEXTURE_2D,D,h,r.width,r.height);else{let t=r.width,i=r.height;for(let r=0;r<D;r++)n.texImage2D(e.TEXTURE_2D,r,h,t,i,0,p,m,null),t>>=1,i>>=1}}}else if(o.isHTMLTexture){if(typeof e.texElementSubImage2D==`function`){let i=e.canvas,a;if(i.getAttribute(`content`)!==`drawable`&&i.setAttribute(`content`,`drawable`),r.hasAttribute(`drawable`)||r.setAttribute(`drawable`,``),r.parentNode!==i){i.appendChild(r),d.add(o),i.onpaint=e=>{let t=e.changedElements;for(let e of d)t.includes(e.image)&&(e.needsUpdate=!0)},i.requestPaint();return}try{a=i.getElementImageDefaultSize(r)}catch(e){if(e.name!==`InvalidStateError`)throw e;i.requestPaint();return}let s=Math.ceil(a.width),c=Math.ceil(a.height);if(s===0||c===0)return;(T||t.__width!==s||t.__height!==c)&&(n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,s,c,0,e.RGBA,e.UNSIGNED_BYTE,null),t.__width=s,t.__height=c),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,r,{width:s,height:c}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(_.length>0){if(x&&T){let t=me(_[0]);n.texStorage2D(e.TEXTURE_2D,D,h,t.width,t.height)}for(let t=0,r=_.length;t<r;t++)g=_[t],x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,p,m,g):n.texImage2D(e.TEXTURE_2D,t,h,p,m,g);o.generateMipmaps=!1}else if(x){if(T){let t=me(r);n.texStorage2D(e.TEXTURE_2D,D,h,t.width,t.height)}E&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,p,m,r)}else n.texImage2D(e.TEXTURE_2D,0,h,p,m,r);y(o)&&o.mipmapsAutoUpdate===!0&&b(c),f.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function oe(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=S(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),fe(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,de(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function se(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=C(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;fe(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,de(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,de(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=S(o.internalFormat,c,l,o.normalized,o.colorSpace);fe(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,de(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,de(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function ce(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let c=r.get(i.depthTexture);c.__renderTarget=i;let l=o?i.depthTexture.image[0]:i.depthTexture.image;c.__webglTexture&&l.width===i.width&&l.height===i.height||(l.width=i.width,l.height=i.height,i.depthTexture.needsUpdate=!0),o?P(i.depthTexture,0):N(i.depthTexture,0);let u=c.__webglTexture,d=de(i),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)fe(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)fe(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function le(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)ce(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?ce(i.__webglFramebuffer[0],t,0):ce(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),se(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),se(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let ue=[];function de(e){return Math.min(i.maxSamples,e.samples)}function fe(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function pe(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(tl.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&z(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):B(`WebGLTextures: Unsupported texture color space:`,n)),t}function me(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(l.width=e.naturalWidth||e.width,l.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(l.width=e.displayWidth,l.height=e.displayHeight):(l.width=e.width,l.height=e.height),l}this.allocateTextureUnit=function(){let e=M;return e>=i.maxTextures&&z(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),M+=1,e},this.resetTextureUnits=function(){M=0},this.getTextureUnits=function(){return M},this.setTextureUnits=function(e){M=e},this.setTexture2D=N,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?ae(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?ae(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=P,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&oe(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&le(t)},this.setupRenderTarget=function(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,O),T(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&fe(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=S(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=de(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),se(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),re(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)oe(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else oe(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);y(i)?b(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),re(c,a),oe(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),y(a)&&b(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),re(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)oe(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else oe(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);y(i)?b(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&le(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(y(a)&&a.mipmapsAutoUpdate===!0){let t=x(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),b(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(fe(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),c===!0&&(ue.length=0,ue.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&ue.push(l),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,ue))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&c){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=le,this.setupFrameBufferTexture=oe,this.useMultisampledRTT=fe,this.dispose=function(){for(let e of m){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?A(t):k(t))}m.clear(),d.clear()}}function o6(e,t){return{convert:function(n,r=``){let i,a=tl.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var s6=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,c6=`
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

}`,l6=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new wm(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new l_({vertexShader:s6,fragmentShader:c6,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new nm(new Tg(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},u6=class extends sc{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,p=null,m=typeof XRWebGLBinding<`u`,h=new l6,g={},_=t.getContextAttributes(),v=null,y=null,b=[],x=[],S=new V,C=null,w=null,T=new x1;T.viewport=new fl;let E=new x1;E.viewport=new fl;let D=[T,E],O=new r0,k=null,A=null;function j(e){let t=x.indexOf(e.inputSource);if(t===-1)return;let n=b[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function M(){r.removeEventListener(`select`,j),r.removeEventListener(`selectstart`,j),r.removeEventListener(`selectend`,j),r.removeEventListener(`squeeze`,j),r.removeEventListener(`squeezestart`,j),r.removeEventListener(`squeezeend`,j),r.removeEventListener(`end`,M),r.removeEventListener(`inputsourceschange`,N);for(let e=0;e<b.length;e++){let t=x[e];t!==null&&(x[e]=null,b[e].disconnect(t))}k=null,A=null,h.reset();for(let e in g)delete g[e];if(e.setRenderTarget(v),f=null,d=null,u=null,r=null,y=null,te.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(S.width,S.height,!1),w!==null){let e=w.camera;e.fov=w.fov,e.zoom=w.zoom,e.updateProjectionMatrix(),w=null}n.dispatchEvent({type:`sessionend`})}function N(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=x.indexOf(n);r>=0&&(x[r]=null,b[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=x.indexOf(n);if(r===-1){for(let e=0;e<b.length;e++)if(e>=x.length){x.push(n),r=e;break}else if(x[e]===null){x[e]=n,r=e;break}if(r===-1)break}let i=b[r];i&&i.connect(n)}}function P(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=b[e];return t===void 0&&(t=new Su,b[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=b[e];return t===void 0&&(t=new Su,b[e]=t),t.getGripSpace()},this.getHand=function(e){let t=b[e];return t===void 0&&(t=new Su,b[e]=t),t.getHandSpace()},this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&z(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&z(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(l){if((r=l)!==null){if(v=e.getRenderTarget(),r.addEventListener(`select`,j),r.addEventListener(`selectstart`,j),r.addEventListener(`selectend`,j),r.addEventListener(`squeeze`,j),r.addEventListener(`squeezestart`,j),r.addEventListener(`squeezeend`,j),r.addEventListener(`end`,M),r.addEventListener(`inputsourceschange`,N),_.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(S),m&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;_.depth&&(o=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=_.stencil?Ca:Sa,a=_.stencil?ga:da);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new ml(d.textureWidth,d.textureHeight,{format:xa,type:oa,depthTexture:new Sm(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new ml(f.framebufferWidth,f.framebufferHeight,{format:xa,type:oa,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),te.setContext(r),te.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()},this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;h.texture!==null&&(h.depthNear>0&&(t=h.depthNear),h.depthFar>0&&(n=h.depthFar)),O.near=E.near=T.near=t,O.far=E.far=T.far=n,(k!==O.near||A!==O.far)&&(r.updateRenderState({depthNear:O.near,depthFar:O.far}),k=O.near,A=O.far),O.layers.mask=e.layers.mask|6,T.layers.mask=O.layers.mask&-5,E.layers.mask=O.layers.mask&-3;let i=e.parent,a=O.cameras;P(O,i);for(let e=0;e<a.length;e++)P(a[e],i);O.projectionMatrix.copy(T.projectionMatrix),O.projectionMatrixInverse.copy(T.projectionMatrixInverse),w===null&&e.isPerspectiveCamera&&(w={camera:e,fov:e.fov,zoom:e.zoom}),function(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=dc*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}(e,O,i)},this.getCamera=function(){return O},this.getFoveation=function(){if(d!==null||f!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(O)},this.getCameraTexture=function(e){return g[e]};let ee=null,te=new x0;te.setAnimationLoop(function(t,i){if(l=i.getViewerPose(c||a),p=i,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let i=!1;t.length!==O.cameras.length&&(O.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(f!==null)a=f.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(y,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(y))}let o=D[n];o===void 0&&(o=new x1,o.layers.enable(n),o.viewport=new fl,D[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(O.matrix.copy(o.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),i===!0&&O.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&m){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&h.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&m){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=g[n];e||(e=new wm,g[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<b.length;e++){let t=x[e],n=b[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}ee&&ee(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),p=null}),this.setAnimationLoop=function(e){ee=e},this.dispose=function(){}}},d6=new _l,f6=new wc;f6.set(-1,0,0,0,1,0,0,0,1);function p6(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(d6.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(f6),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,a_(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,i,a,o,s){i.isNodeMaterial?i.uniformsNeedUpdate=!1:i.isMeshBasicMaterial?r(e,i):i.isMeshLambertMaterial?(r(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshToonMaterial?(r(e,i),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,i)):i.isMeshPhongMaterial?(r(e,i),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshStandardMaterial?(r(e,i),function(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}(e,i),i.isMeshPhysicalMaterial&&function(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}(e,i,s)):i.isMeshMatcapMaterial?(r(e,i),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,i)):i.isMeshDepthMaterial?r(e,i):i.isMeshDistanceMaterial?(r(e,i),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,i)):i.isMeshNormalMaterial?r(e,i):i.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,i),i.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,i)):i.isPointsMaterial?function(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i,a,o):i.isSpriteMaterial?function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i):i.isShadowMaterial?(e.color.value.copy(i.color),e.opacity.value=i.opacity):i.isShaderMaterial&&(i.uniformsNeedUpdate=!1)}}}function m6(e,t,n,r){let i={},a={};function o(t,n,r,i){if(function(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)c(i[n],e,n)===!0&&(t=!0);return t}return c(i,r,a)}(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=l(i,!0);s(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else s(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function s(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function c(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function l(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?z(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):z(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function u(t){let n=t.target;n.removeEventListener(`dispose`,u),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(function(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=l(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,u));let d=s.program;r.updateUBOMapping(n,d);let f=t.render.frame;a[n.id]!==f&&(function(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)o(t[n],e,n,a);else o(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}(n),a[n.id]=f)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var h6=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),g6=null,_6=class{constructor(e={}){let{canvas:t=function(){let e=tc(`canvas`);return e.style.display=`block`,e}(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=oa}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);p=n.getContextAttributes().alpha}else p=a;let m=f,h=new Set([to,eo,Ta]),g=new Set([oa,da,la,ga,ma,ha]),_=new Uint32Array(4),v=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},b=null,x=null,S=[],C=[],w=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,E=!1,D=null,O=null,k=null,A=null;this._outputColorSpace=bs;let j=0,M=0,N=null,P=-1,ee=null,te=new fl,ne=new fl,re=null,ie=new U(0),F=0,ae=t.width,oe=t.height,se=1,ce=null,le=null,ue=new fl(0,0,ae,oe),de=new fl(0,0,ae,oe),fe=!1,pe=new _m,me=new ym,he=!1,ge=!1,_e=new _l,ve=new H,ye=new fl,be={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},xe=!1;function Se(){return N===null?se:1}let I=n;function Ce(e,n){return t.getContext(e,n)}let we,Te,L,Ee,R,et,tt,nt,rt,it,at,ot,st,ct,lt,ut,dt,ft,pt,mt,ht,gt,_t;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r188`),t.addEventListener(`webglcontextlost`,bt,!1),t.addEventListener(`webglcontextrestored`,xt,!1),t.addEventListener(`webglcontextcreationerror`,St,!1),I===null){let t=`webgl2`;if((I=Ce(t,e))===null)throw Ce(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}vt()}catch(e){throw t.removeEventListener(`webglcontextlost`,bt,!1),t.removeEventListener(`webglcontextrestored`,xt,!1),t.removeEventListener(`webglcontextcreationerror`,St,!1),B(`WebGLRenderer: `+e.message),e}function vt(){we=new Ev(I),we.init(),ht=new o6(I,we),Te=new mv(I,we,e,ht),L=new i6(I,we),Te.reversedDepthBuffer&&d&&L.buffers.depth.setReversed(!0),O=I.createFramebuffer(),k=I.createFramebuffer(),A=I.createFramebuffer(),Ee=new ny(I),R=new f3,et=new a6(I,we,L,R,Te,ht,Ee),tt=new Tv(T),nt=new S0(I),gt=new fv(I,nt),rt=new ey(I,nt,Ee,gt),it=new iy(I,rt,nt,gt,Ee),ft=new ry(I,Te,et),lt=new hv(R),at=new d3(T,tt,we,Te,gt,lt),ot=new p6(T,R),st=new g3,ct=new S3(we),dt=new dv(T,tt,L,it,p,s),ut=new r6(T,it,Te),_t=new m6(I,Ee,Te,L),pt=new pv(I,we,Ee),mt=new ty(I,we,Ee),Ee.programs=at.programs,T.capabilities=Te,T.extensions=we,T.properties=R,T.renderLists=st,T.shadowMap=ut,T.state=L,T.info=Ee}m!==1009&&(w=new oy(m,t.width,t.height,o,r,i));let yt=new u6(T,I);function bt(e){e.preventDefault(),rc(`WebGLRenderer: Context Lost.`),E=!0}function xt(){rc(`WebGLRenderer: Context Restored.`),E=!1;let e=Ee.autoReset,t=ut.enabled,n=ut.autoUpdate,r=ut.needsUpdate,i=ut.type;vt(),Ee.autoReset=e,ut.enabled=t,ut.autoUpdate=n,ut.needsUpdate=r,ut.type=i}function St(e){B(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function Ct(e){let t=e.target;t.removeEventListener(`dispose`,Ct),function(e){(function(e){let t=R.get(e).programs;t!==void 0&&(t.forEach(function(e){at.releaseProgram(e)}),e.isShaderMaterial||e.isNodeMaterial)&&at.releaseShaderCache(e)})(e),R.remove(e)}(t)}function wt(e,t,n,r){D!==null&&e.isNodeMaterial&&D.setObject(r,e),he===!0&&lt.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,ln(e,t,r),e.side=0,e.needsUpdate=!0,ln(e,t,r),e.side=2):ln(e,t,r)}this.xr=yt,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let e=we.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=we.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return se},this.setPixelRatio=function(e){e!==void 0&&e!==se&&(se=e,this.setSize(ae,oe,!1))},this.getSize=function(e){return e.set(ae,oe)},this.setSize=function(e,n,r=!0){yt.isPresenting?z(`WebGLRenderer: Can't change size while VR device is presenting.`):(ae=e,oe=n,t.width=Math.floor(e*se),t.height=Math.floor(n*se),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(ae*se,oe*se).floor()},this.setDrawingBufferSize=function(e,n,r){ae=e,oe=n,se=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(m===1009)B(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){z(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}w.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(te)},this.getViewport=function(e){return e.copy(ue)},this.setViewport=function(e,t,n,r){e.isVector4?ue.set(e.x,e.y,e.z,e.w):ue.set(e,t,n,r),L.viewport(te.copy(ue).multiplyScalar(Se()).round())},this.getScissor=function(e){return e.copy(de)},this.setScissor=function(e,t,n,r){e.isVector4?de.set(e.x,e.y,e.z,e.w):de.set(e,t,n,r),L.scissor(ne.copy(de).multiplyScalar(Se()).round())},this.getScissorTest=function(){return fe},this.setScissorTest=function(e){L.setScissorTest(fe=e)},this.setOpaqueSort=function(e){ce=e},this.setTransparentSort=function(e){le=e},this.getClearColor=function(e){return e.copy(dt.getClearColor())},this.setClearColor=function(){dt.setClearColor(...arguments)},this.getClearAlpha=function(){return dt.getClearAlpha()},this.setClearAlpha=function(){dt.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(N!==null){let t=N.texture.format;e=h.has(t)}if(e){let e=N.texture.type,t=g.has(e),n=dt.getClearColor(),r=dt.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(_[0]=i,_[1]=a,_[2]=o,_[3]=r,I.clearBufferuiv(I.COLOR,0,_)):(v[0]=i,v[1]=a,v[2]=o,v[3]=r,I.clearBufferiv(I.COLOR,0,v))}else r|=I.COLOR_BUFFER_BIT}t&&(r|=I.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&I.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),D=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,bt,!1),t.removeEventListener(`webglcontextrestored`,xt,!1),t.removeEventListener(`webglcontextcreationerror`,St,!1),w!==null&&w.dispose(),dt.dispose(),st.dispose(),ct.dispose(),et.dispose(),R.dispose(),tt.dispose(),it.dispose(),rt.dispose(),gt.dispose(),_t.dispose(),at.dispose(),yt.dispose(),yt.removeEventListener(`sessionstart`,Et),yt.removeEventListener(`sessionend`,en),tn.stop()},this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=be);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=function(e,t,n,r,i){t.isScene!==!0&&(t=be),et.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=N===null?T.outputColorSpace:N.isXRRenderTarget===!0?N.texture.colorSpace:tl.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=tt.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(N===null||N.isXRRenderTarget===!0)&&(h=T.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=R.get(r),b=x.state.lights;if(he===!0&&(ge===!0||e!==ee)){let t=e===ee&&r.id===P;lt.setState(r,e,t)}let S=!1,C=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==b.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?S=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==lt.numPlanes||v.numIntersection!==lt.numIntersection)?S=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===cn(x.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(C=!0):S=!0:S=!0:(S=!0,v.__version=r.version);let w=v.currentProgram;(S===!0||C===!0)&&(w=C===!0?function(e,t,n,r,i){let a=R.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=ln(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}(r,t,i,s,h):ln(r,t,i),D&&r.isNodeMaterial&&D.onUpdateProgram(r,w,v));let E=!1,O=!1,k=!1,A=w.getUniforms(),j=v.uniforms;if(L.useProgram(w.program)&&(k=O=E=!0),r.id!==P&&(P=r.id,O=!0),E||ee!==e){L.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),A.setValue(I,`projectionMatrix`,e.projectionMatrix),A.setValue(I,`viewMatrix`,e.matrixWorldInverse);let t=A.map.cameraPosition;t!==void 0&&t.setValue(I,ve.setFromMatrixPosition(e.matrixWorld)),Te.logarithmicDepthBuffer&&A.setValue(I,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&A.setValue(I,`isOrthographic`,e.isOrthographicCamera===!0),ee!==e&&(ee=e,k=O=!0)}if(v.needsLights&&(b.state.sunShadowMap.length>0&&A.setValue(I,`sunShadowMap`,b.state.sunShadowMap,et),b.state.directionalShadowMap.length>0&&A.setValue(I,`directionalShadowMap`,b.state.directionalShadowMap,et),b.state.spotShadowMap.length>0&&A.setValue(I,`spotShadowMap`,b.state.spotShadowMap,et),b.state.pointShadowMap.length>0&&A.setValue(I,`pointShadowMap`,b.state.pointShadowMap,et)),i.isSkinnedMesh){A.setOptional(I,i,`bindMatrix`),A.setOptional(I,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),A.setValue(I,`boneTexture`,e.boneTexture,et))}i.isBatchedMesh&&(A.setOptional(I,i,`batchingTexture`),A.setValue(I,`batchingTexture`,i._matricesTexture,et),A.setOptional(I,i,`batchingIdTexture`),A.setValue(I,`batchingIdTexture`,i._indirectTexture,et),A.setOptional(I,i,`batchingColorTexture`),i._colorsTexture!==null&&A.setValue(I,`batchingColorTexture`,i._colorsTexture,et));let M=n.morphAttributes;if((M.position!==void 0||M.normal!==void 0||M.color!==void 0)&&ft.update(i,n,w),(O||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,A.setValue(I,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(j.envMapIntensity.value=t.environmentIntensity),j.dfgLUT!==void 0&&(j.dfgLUT.value=(g6===null&&(g6=new im(h6,16,16,Ea,pa),g6.name=`DFG_LUT`,g6.minFilter=ra,g6.magFilter=ra,g6.wrapS=Ti,g6.wrapT=Ti,g6.generateMipmaps=!1,g6.needsUpdate=!0),g6)),O){if(A.setValue(I,`toneMappingExposure`,T.toneMappingExposure),v.needsLights&&function(e,t){e.ambientLightColor.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}(j,k),a&&r.fog===!0&&ot.refreshFogUniforms(j,a),ot.refreshMaterialUniforms(j,r,se,oe,x.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=y,t=0;for(let n of x.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,e.intensity[t]=n.intensity,t++);for(let n in e)e[n].length=t;j.probesSH.value=e.textures,j.probesMin.value=e.min,j.probesMax.value=e.max,j.probesResolution.value=e.resolution,j.probesIntensity.value=e.intensity}p4.upload(I,un(v),j,et)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(p4.upload(I,un(v),j,et),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&A.setValue(I,`center`,i.center),A.setValue(I,`modelViewMatrix`,i.modelViewMatrix),A.setValue(I,`normalMatrix`,i.normalMatrix),A.setValue(I,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];_t.update(n,w),_t.bind(n,w)}}return w}(e,t,n,r,i);L.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if((c=rt.getWireframeAttribute(n))===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;gt.setup(i,r,s,n,c);let h,g=pt;if(c!==null&&(h=nt.get(c),(g=mt).setIndex(h)),i.isMesh)r.wireframe===!0?(L.setLineWidth(r.wireframeLinewidth*Se()),g.setMode(I.LINES)):g.setMode(I.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),L.setLineWidth(e*Se()),i.isLineSegments?g.setMode(I.LINES):i.isLineLoop?g.setMode(I.LINE_LOOP):g.setMode(I.LINE_STRIP)}else i.isPoints?g.setMode(I.POINTS):i.isSprite&&g.setMode(I.TRIANGLES);if(i.isBatchedMesh){if(we.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?nt.get(c).bytesPerElement:1,o=R.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(I,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)},this.compile=function(e,t,n=null){n===null&&(n=e),D!==null&&D.renderStart(e,t,n),x=ct.get(n),x.init(t),C.push(x),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),x.setupLights(),D!==null&&D.updateLights(x.state.lightsArray),ge=this.localClippingEnabled,(he=lt.init(this.clippingPlanes,ge))===!0&&lt.setGlobalState(this.clippingPlanes,t),D!==null&&ut.render(x.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];wt(o,n,t,e),r.add(o)}else wt(i,n,t,e),r.add(i)}}),x=C.pop(),D!==null&&D.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=R.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}we.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let Tt=null;function Et(){tn.stop()}function en(){tn.start()}let tn=new x0;function nn(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)x.pushLight(e),e.castShadow&&x.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?me:pe;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&ye.setFromMatrixPosition(e.matrixWorld).applyMatrix4(_e);let i=it.update(e),a=e.material;a.visible&&b.push(e,i,a,n,ye.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?me:pe;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=it.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),ye.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),ye.copy(e.boundingSphere.center)),ye.applyMatrix4(e.matrixWorld).applyMatrix4(_e)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&b.push(e,i,c,n,ye.z,s,t)}}else a.visible&&b.push(e,i,a,n,ye.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)nn(i[e],t,n,r)}function rn(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;x.setupLightsView(n),he===!0&&lt.setGlobalState(T.clippingPlanes,n),r&&L.viewport(te.copy(r)),i.length>0&&on(i,t,n),a.length>0&&on(a,t,n),o.length>0&&on(o,t,n),L.buffers.depth.setTest(!0),L.buffers.depth.setMask(!0),L.buffers.color.setMask(!0),L.setPolygonOffset(!1)}function an(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(x.state.transmissionRenderTarget[r.id]===void 0){let e=we.has(`EXT_color_buffer_half_float`)||we.has(`EXT_color_buffer_float`);x.state.transmissionRenderTarget[r.id]=new ml(1,1,{generateMipmaps:!0,type:e?pa:oa,minFilter:aa,samples:Math.max(4,Te.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:tl.workingColorSpace})}let a=x.state.transmissionRenderTarget[r.id],o=r.viewport||te;a.setSize(o.z*T.transmissionResolutionScale,o.w*T.transmissionResolutionScale);let s=T.getRenderTarget(),c=T.getActiveCubeFace(),l=T.getActiveMipmapLevel();T.setRenderTarget(a),T.getClearColor(ie),(F=T.getClearAlpha())<1&&T.setClearColor(0xffffff,.5),T.clear(),xe&&dt.render(n);let u=T.toneMapping;T.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),x.setupLightsView(r),he===!0&&lt.setGlobalState(T.clippingPlanes,r),on(e,n,r),et.updateMultisampleRenderTarget(a),et.updateRenderTargetMipmap(a),we.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,sn(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(et.updateMultisampleRenderTarget(a),et.updateRenderTargetMipmap(a))}T.setRenderTarget(s,c,l),T.setClearColor(ie,F),d!==void 0&&(r.viewport=d),T.toneMapping=u}function on(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&sn(o,t,n,s,l,c)}}function sn(e,t,n,r,i,a){D!==null&&i.isNodeMaterial&&D.setObject(e,i),e.onBeforeRender(T,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(T,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=2):T.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(T,t,n,r,i,a)}function cn(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function ln(e,t,n){t.isScene!==!0&&(t=be);let r=R.get(e),i=x.state.lights,a=x.state.shadowsArray,o=i.state.version,s=at.getParameters(e,i.state,a,t,n,x.state.lightProbeGridArray),c=at.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=tt.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,Ct),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return dn(e,s),d}else s.uniforms=at.getUniforms(e),D!==null&&e.isNodeMaterial&&D.build(e,n,s),e.onBeforeCompile(s,T),d=at.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=lt.uniform),dn(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=cn(x.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function un(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=p4.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function dn(e,t){let n=R.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function fn(e){let t=R.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=Te.textureFormatReadable(e.format),t.__typeReadable=Te.textureTypeReadable(e.type)),t}tn.setAnimationLoop(function(e){Tt&&Tt(e)}),typeof self<`u`&&tn.setContext(self),this.setAnimationLoop=function(e){Tt=e,yt.setAnimationLoop(e),e===null?tn.stop():tn.start()},yt.addEventListener(`sessionstart`,Et),yt.addEventListener(`sessionend`,en),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){B(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(E===!0)return;D!==null&&D.renderStart(e,t);let n=yt.enabled===!0&&yt.isPresenting===!0,r=w!==null&&(N===null||n)&&w.begin(T,N);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),yt.enabled===!0&&yt.isPresenting===!0&&(w===null||w.isCompositing()===!1)&&(yt.cameraAutoUpdate===!0&&yt.updateCamera(t),t=yt.getCamera()),e.isScene===!0&&e.onBeforeRender(T,e,t,N),x=ct.get(e,C.length),x.init(t),x.state.textureUnits=et.getTextureUnits(),C.push(x),_e.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?me.setFromArrayCamera(t):pe.setFromProjectionMatrix(_e,ec,t.reversedDepth),ge=this.localClippingEnabled,he=lt.init(this.clippingPlanes,ge),b=st.get(e,S.length),b.init(),S.push(b),this.info.render.frame++,yt.enabled===!0&&yt.isPresenting===!0){let e=T.xr.getDepthSensingMesh();e!==null&&nn(e,t,-1/0,T.sortObjects)}nn(e,t,0,T.sortObjects),b.finish(),D!==null&&D.updateLights(x.state.lightsArray),T.sortObjects===!0&&b.sort(ce,le),(xe=yt.enabled===!1||yt.isPresenting===!1||yt.hasDepthSensing()===!1)&&dt.addToRenderList(b,e),this.info.autoReset===!0&&this.info.reset(),he===!0&&lt.beginShadows();let i=x.state.shadowsArray;if(ut.render(i,e,t),he===!0&&lt.endShadows(),(r&&w.hasRenderPass())===!1){let n=b.opaque,r=b.transmissive;if(x.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)an(n,r,e,i[t]);xe&&dt.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];rn(b,e,n,n.viewport)}}else r.length>0&&an(n,r,e,t),xe&&dt.render(e),rn(b,e,t)}N!==null&&M===0&&(et.updateMultisampleRenderTarget(N),et.updateRenderTargetMipmap(N)),r&&w.end(T),e.isScene===!0&&e.onAfterRender(T,e,t),gt.resetDefaultState(),P=-1,ee=null,C.pop(),C.length>0?(x=C[C.length-1],et.setTextureUnits(x.state.textureUnits),he===!0&&lt.setGlobalState(T.clippingPlanes,x.state.camera)):x=null,S.pop(),b=S.length>0?S[S.length-1]:null,D!==null&&D.renderEnd()},this.getActiveCubeFace=function(){return j},this.getActiveMipmapLevel=function(){return M},this.getRenderTarget=function(){return N},this.setRenderTargetTextures=function(e,t,n){let r=R.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),R.get(e.texture).__webglTexture=t,R.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=R.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){N=e,j=t,M=n;let r=null,i=!1,a=!1;if(e){let o=R.get(e);if(o.__useDefaultFramebuffer!==void 0){L.bindFramebuffer(I.FRAMEBUFFER,o.__webglFramebuffer),te.copy(e.viewport),ne.copy(e.scissor),re=e.scissorTest,L.viewport(te),L.scissor(ne),L.setScissorTest(re),P=-1;return}if(o.__webglFramebuffer===void 0)et.setupRenderTarget(e);else if(o.__hasExternalTextures)et.rebindTextures(e,R.get(e.texture).__webglTexture,R.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&R.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);et.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=R.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&et.useMultisampledRTT(e)===!1?R.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,te.copy(e.viewport),ne.copy(e.scissor),re=e.scissorTest}else te.copy(ue).multiplyScalar(se).round(),ne.copy(de).multiplyScalar(se).round(),re=fe;if(n!==0&&(r=O),L.bindFramebuffer(I.FRAMEBUFFER,r)&&L.drawBuffers(e,r),L.viewport(te),L.scissor(ne),L.setScissorTest(re),i){let r=R.get(e.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a)for(let r=0;r<e.textures.length;r++){let i=R.get(e.textures[r]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+r,i.__webglTexture,n,t)}else if(e!==null&&n!==0){let t=R.get(e.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,t.__webglTexture,n)}P=-1},this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){B(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=R.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){let o=L.getBoundFramebuffer(I.READ_FRAMEBUFFER);L.bindFramebuffer(I.READ_FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+s);let u=fn(o);if(u.__formatReadable===!1){B(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){B(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&I.readPixels(t,n,r,i,ht.convert(c),ht.convert(l),a)}finally{L.bindFramebuffer(I.READ_FRAMEBUFFER,o)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=R.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){let o=L.getBoundFramebuffer(I.READ_FRAMEBUFFER);L.bindFramebuffer(I.READ_FRAMEBUFFER,c);let l=e.textures[s],u=l.format,d=l.type;e.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+s);let f=fn(l);if(f.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(f.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let p=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,p),I.bufferData(I.PIXEL_PACK_BUFFER,a.byteLength,I.STREAM_READ),I.readPixels(t,n,r,i,ht.convert(u),ht.convert(d),0),I.bindBuffer(I.PIXEL_PACK_BUFFER,null),L.bindFramebuffer(I.READ_FRAMEBUFFER,o);let m=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await function(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}(I,m,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,p),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,a),I.bindBuffer(I.PIXEL_PACK_BUFFER,null),I.deleteBuffer(p),I.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;et.setTexture2D(e,0),L.activeTexture(I.TEXTURE0),I.copyTexSubImage2D(I.TEXTURE_2D,n,0,0,o,s,i,a),L.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(e.width*t),s=Math.floor(e.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=ht.convert(t.format),_=ht.convert(t.type),v;t.isData3DTexture?(et.setTexture3D(t,0),v=I.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(et.setTexture2DArray(t,0),v=I.TEXTURE_2D_ARRAY):(et.setTexture2D(t,0),v=I.TEXTURE_2D),L.activeTexture(I.TEXTURE0),L.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,t.flipY),L.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),L.pixelStorei(I.UNPACK_ALIGNMENT,t.unpackAlignment);let y=L.getParameter(I.UNPACK_ROW_LENGTH),b=L.getParameter(I.UNPACK_IMAGE_HEIGHT),x=L.getParameter(I.UNPACK_SKIP_PIXELS),S=L.getParameter(I.UNPACK_SKIP_ROWS),C=L.getParameter(I.UNPACK_SKIP_IMAGES);L.pixelStorei(I.UNPACK_ROW_LENGTH,h.width),L.pixelStorei(I.UNPACK_IMAGE_HEIGHT,h.height),L.pixelStorei(I.UNPACK_SKIP_PIXELS,l),L.pixelStorei(I.UNPACK_SKIP_ROWS,u),L.pixelStorei(I.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=R.get(e),r=R.get(t),h=R.get(n.__renderTarget),g=R.get(r.__renderTarget);L.bindFramebuffer(I.READ_FRAMEBUFFER,h.__webglFramebuffer),L.bindFramebuffer(I.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,R.get(e).__webglTexture,i,d+n),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,R.get(t).__webglTexture,a,m+n)),I.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,I.DEPTH_BUFFER_BIT,I.NEAREST);L.bindFramebuffer(I.READ_FRAMEBUFFER,null),L.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||R.has(e)){let n=R.get(e),r=R.get(t);L.bindFramebuffer(I.READ_FRAMEBUFFER,k),L.bindFramebuffer(I.DRAW_FRAMEBUFFER,A);for(let e=0;e<c;e++)w?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,n.__webglTexture,i),T?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,r.__webglTexture,a),i===0?T?I.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):I.copyTexSubImage2D(v,a,f,p,l,u,o,s):I.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,I.COLOR_BUFFER_BIT,I.NEAREST);L.bindFramebuffer(I.READ_FRAMEBUFFER,null),L.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?I.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?I.compressedTexSubImage3D(v,a,f,p,m,h.width,h.height,c,g,h.data):I.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):I.texSubImage2D(I.TEXTURE_2D,a,f,p,o,s,g,_,h);L.pixelStorei(I.UNPACK_ROW_LENGTH,y),L.pixelStorei(I.UNPACK_IMAGE_HEIGHT,b),L.pixelStorei(I.UNPACK_SKIP_PIXELS,x),L.pixelStorei(I.UNPACK_SKIP_ROWS,S),L.pixelStorei(I.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&I.generateMipmap(v),L.unbindTexture()},this.initRenderTarget=function(e){R.get(e).__webglFramebuffer===void 0&&et.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?et.setTextureCube(e,0):e.isData3DTexture?et.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?et.setTexture2DArray(e,0):et.setTexture2D(e,0),L.unbindTexture()},this.resetState=function(){j=0,M=0,N=null,L.reset(),gt.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return ec}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=tl._getDrawingBufferColorSpace(e),t.unpackColorSpace=tl._getUnpackColorSpace()}},v6=new H(0,1,0),y6=new H(1,0,0);new H(0,0,1);var b6=new H,x6=new xc,G=(e,t,n=0)=>new H(e,t,n);function S6(e,t=v6){let n=e.getAttribute(`normal`),r=new Float32Array(n.count*4),i=new H,a=new H;for(let e=0;e<n.count;e++)i.fromBufferAttribute(n,e),a.crossVectors(t,i),a.lengthSq()<1e-6&&a.crossVectors(i,Math.abs(i.x)<.9?y6:v6),a.normalize(),r.set([a.x,a.y,a.z,1],e*4);return e.setAttribute(`tangent`,new lf(r,4)),e}var C6=S6(new eh(1,1,1,20,1)),w6=S6(new eh(1,1,1,10,1));S6(new Tm(1,1,1)),S6(new Eg(1,20,14));function T6(e,t,n,r,i=r){b6.subVectors(n,t);let a=b6.length();e.position.addVectors(t,n).multiplyScalar(.5),a>1e-9&&(x6.setFromUnitVectors(v6,b6.multiplyScalar(1/a)),e.quaternion.copy(x6)),e.scale.set(r,Math.max(a,1e-6),i)}function E6(e,t,n,r,i=!1){let a=new nm(i?w6:C6,r);return T6(a,e,t,n),a.castShadow=!0,a.receiveShadow=!0,a}function eb(e,t,n,r,i,a=0){let o=new nm(C6,i);return o.rotation.x=Math.PI/2,o.scale.set(n,r,n),o.position.set(e,t,a),o.castShadow=!0,o.receiveShadow=!0,o}function tb(e=1862264,t=!1){let n=(n,r,i,a={})=>new f_({color:t?e:n,roughness:t?.5:r,metalness:t?0:i,transparent:t,opacity:t?.32:1,depthWrite:!t,...t?{}:a});return{frame:n(e,.3,.38,{clearcoat:1,clearcoatRoughness:.05}),frameAccent:n(0xff5a1f,.36,.25,{clearcoat:1,clearcoatRoughness:.1}),link:n(2764597,.4,.85),hardware:n(9410463,.3,1),bolt:n(0xff5a1f,.35,.9),rubber:n(1184790,.92,0),rim:n(1711393,.4,.75),steel:n(0xc8cdd2,.27,1),stanchion:n(9072458,.16,1),shock:n(1974823,.35,.8),spring:n(0xff5a1f,.36,.5,{clearcoat:.8,clearcoatRoughness:.15}),chain:n(0x9aa1a8,.36,1),saddle:n(1382170,.75,0),body:n(0xd6dade,.62,0,{sheen:.4,sheenRoughness:.6}),kit:n(2830390,.7,0)}}var nb=[`frame`,`links`,`fork`,`cockpit`,`saddle`,`wheels`,`cranks`,`shock`],rb=[`frame`,`link`,`hardware`,`bolt`,`rim`,`stanchion`,`shock`,`spring`,`chain`,`saddle`,`fork`,`cockpit`,`cranks`],ib={width:[700,820,780],rise:[0,60,25],sweep:[0,12,5],stem:[35,90,60]},ab=.17;function ob(e){return{...Object.fromEntries(Object.entries(ib).map(([e,t])=>[e,t[2]])),...e?.bar}}var sb=e=>ab*e.rise-Math.tan(e.sweep*Math.PI/180)*(e.width/2-60-120),cb=/^#[0-9a-f]{6}$/i,lb=/^[a-z][a-z0-9-]{0,39}$/,ub=e=>!!e&&typeof e==`object`&&!Array.isArray(e),db=e=>typeof e==`number`&&Number.isFinite(e)?Math.min(Math.max(e,0),1):void 0,K=.001,fb=Math.PI/180,pb=`frame`,mb=.066,hb=e=>12.7/(2*Math.sin(Math.PI/e)),gb=(e,t)=>e.seatFoot.clone().addScaledVector(e.seatDir,t),_b=(e,t,n)=>{let[r,i]=[t-e.seatFoot.x,n-e.seatFoot.y];return{up:r*e.seatDir.x+i*e.seatDir.y,ahead:r*e.seatDir.y-i*e.seatDir.x}};function vb(e){let t=e.spec.nodes.filter(t=>t.bodies.length===1&&t.id!==e.spec.axleNode).map(t=>_b(e,t.x*K,t.y*K));if(t.length!==2||t[0].ahead*t[1].ahead>0)return null;let[n,r]=t,i=n.up+(r.up-n.up)*n.ahead/(n.ahead-r.ahead);return i>.09&&i<.3&&Math.min(Math.abs(n.ahead),Math.abs(r.ahead))>.03?{low:i-.03,high:i+.04}:null}function yb(e,t,n,r=0){let{up:i,ahead:a}=_b(e,t,n);return i>(vb(e)?.high??.16)-.01-r&&i<.45+r&&Math.abs(a)<.025+r}var bb=.7;function xb(e){let t=e.front,n=e.headAngle*fb,r=e.seatAngle*fb,i=G(Math.cos(n),-Math.sin(n)),a=G(-i.y,i.x),o=G(t.headTopX*K,t.headTopY*K),s=G(t.crownX*K,t.crownY*K),c=G(-Math.cos(r),Math.sin(r)).multiplyScalar(bb),l=c.clone().addScaledVector(G(Math.sin(r),Math.cos(r)),-.05).normalize(),u=c.clone().addScaledVector(l,-.7),d=s.clone().addScaledVector(i,-.012),f=o.clone().addScaledVector(i,-.03),p=G(t.axleX*K,t.axleY*K),m=function(e,t,n){let r=ob(e),i=ob(),a=r.stem+sb(r)-(i.stem+sb(i)),o=r.rise-i.rise,s=e=>Math.round(e*100)/100;return{x:42+s(-n*a-t*o),y:18+s(t*a-n*o),half:r.width/2-60}}(e.look,t.steerX,t.steerY);return{half:m.half/1e3,size:ob(e.look),spec:e,steer:i,fwd:a,headTop:o,headLow:d,crown:s,seatDir:l,stemBase:f,axle:p,seatFoot:u,bb:G(0,0),seatTop:u.clone().addScaledVector(l,.44),dtTop:d.clone().lerp(o,.22),ttFront:o.clone().lerp(d,.22),ttRear:u.clone().addScaledVector(l,.415),bar:f.clone().add(G(m.x/1e3,m.y/1e3)),foot:p.clone().addScaledVector(a,-e.forkOffset*K)}}var Sb={};function Cb(e,t,n){let r=t.look?.parts?.[n]??`usual`;if(Object.hasOwn(e,r))return e[r];let i=Sb[n];return i&&Object.hasOwn(i,r)?{...e.usual,...i[r]}:e.usual}function wb(e){return e.userData.own=!0,e}function Tb(e){e.traverse(e=>{e.isMesh&&e.userData.own&&(e.isInstancedMesh&&e.dispose(),e.geometry.dispose())})}function Eb(e,t,n,r,i,a){let o=new Ef;o.setAttribute(`position`,new ff(e,3)),o.setAttribute(`normal`,new ff(t,3)),o.setAttribute(`uv`,new ff(n,2)),o.setAttribute(`tangent`,new ff(r,4)),o.setIndex(i);let s=wb(new nm(o,a));return s.castShadow=s.receiveShadow=!0,s}var e8=(e,t=24)=>new uh(e,!1,`centripetal`).getSpacedPoints(t);function q(e,t,n,r,i=20,a){let o=e.length,s=i+1,[c,l,u,d,f]=[[],[],[],[],[]],p=e.map((t,n)=>e[Math.min(n+1,o-1)].clone().sub(e[Math.max(n-1,0)]).normalize()),m=e.map((e,r)=>{let s=n.clone().addScaledVector(p[r],-n.dot(p[r])).normalize(),c=p[r].clone().cross(s),[l,u,d=2]=t(o>1?r/(o-1):0);return Array.from({length:i},(t,n)=>{let f=n/i*Math.PI*2,[p,m]=[Math.cos(f),Math.sin(f)],h=e=>Math.sign(e)*Math.abs(e)**(2/d),g=e.clone().addScaledVector(s,l*h(p)).addScaledVector(c,u*h(m));return a?.(g,o>1?r/(o-1):0,n/i),g})}),[h,g,_,v]=[new H,new H,new H,new H];for(let t=0;t<o;t++)for(let r=0;r<s;r++){let a=m[t],y=a[r%i];if(h.subVectors(a[(r+1)%i],a[(r-1+i)%i]),g.subVectors(m[Math.min(t+1,o-1)][r%i],m[Math.max(t-1,0)][r%i]),_.crossVectors(h,g),_.lengthSq()<1e-20&&_.subVectors(y,e[t]),_.lengthSq()<1e-20&&_.copy(p[t]),_.normalize(),v.crossVectors(p[t],_),v.lengthSq()<1e-8&&v.crossVectors(_,n),v.normalize(),c.push(y.x,y.y,y.z),l.push(_.x,_.y,_.z),u.push(r/i,t/(o-1)),d.push(v.x,v.y,v.z,1),t<o-1&&r<i){let e=t*s+r;f.push(e,e+1,e+s,e+1,e+s+1,e+s)}}for(let[t,r]of[[0,-1],[o-1,1]]){let a=c.length/3,o=p[t].clone().multiplyScalar(r);v.crossVectors(o,n).normalize();for(let n of[e[t],...m[t]])c.push(n.x,n.y,n.z),l.push(o.x,o.y,o.z),u.push(.5,+!!t),d.push(v.x,v.y,v.z,1);for(let e=0;e<i;e++){let[t,n]=[a+1+e,a+1+(e+1)%i];r>0?f.push(a,t,n):f.push(a,n,t)}}return Eb(c,l,u,d,f,r)}function J(e,t,n,r,i=28,a=!1){let o=t.clone().sub(e).normalize(),s=new H(Math.abs(o.z)<.9?0:1,0,+(Math.abs(o.z)<.9));s.addScaledVector(o,-s.dot(o)).normalize();let c=o.clone().cross(s),[l,u,d,f,p]=[[],[],[],[],[]],m=a?n:[[n[0][0],0],...n,[n[n.length-1][0],0]];for(let t=0;t<m.length-1;t++){let[[n,r],[a,h]]=[m[t],m[t+1]];if(Math.hypot(a-n,h-r)<1e-7)continue;let g=Math.hypot(a-n,h-r),[_,v]=[(a-n)/g,(r-h)/g],y=l.length/3;for(let t=0;t<=i;t++){let m=t/i*Math.PI*2,g=s.clone().multiplyScalar(Math.cos(m)).addScaledVector(c,Math.sin(m)),b=g.clone().multiplyScalar(_).addScaledVector(o,v),x=o.clone().cross(g);for(let[s,c,p]of[[n,r,0],[a,h,1]]){let n=e.clone().addScaledVector(o,s).addScaledVector(g,c);l.push(n.x,n.y,n.z),u.push(b.x,b.y,b.z),d.push(t/i,p),f.push(x.x,x.y,x.z,1)}if(t<i){let e=y+t*2;r>1e-9&&p.push(e,e+2,e+1),h>1e-9&&p.push(e+2,e+3,e+1)}}}return Eb(l,u,d,f,p,r)}function t8(e){return t=>{let n=0;for(;n<e.length-2&&t>e[n+1][0];)n++;let[[r,i],[a,o]]=[e[n],e[n+1]],s=Math.min(Math.max((t-r)/(a-r||1),0),1);return i+(o-i)*s*s*(3-2*s)}}function n8(e){let t=[],n=new Map;for(let r of e)r.name?t.push(r):(r.updateMatrixWorld(!0),r.traverse(e=>{if(!e.isMesh)return;let t=e.material,r=n.get(t)??[];if(r.length||n.set(t,r),!e.isInstancedMesh)r.push({m:e,at:e.matrixWorld});else for(let t=0;t<e.count;t++){let n=new _l;e.getMatrixAt(t,n),r.push({m:e,at:n.premultiply(e.matrixWorld)})}}));let[r,i]=[new H,new wc];for(let[e,a]of n){let[n,o]=[0,0];for(let{m:e}of a){let t=e.geometry.getAttribute(`position`).count;n+=t,o+=e.geometry.getIndex()?.count??t}let[s,c,l,u]=[new Float32Array(n*3),new Float32Array(n*3),new Float32Array(n*2),new Float32Array(n*4)],d=n>65535?new Uint32Array(o):new Uint16Array(o),[f,p]=[0,0];for(let{m:e,at:t}of a){let n=e.geometry;n.getAttribute(`tangent`)||S6(n);let[a,o,m,h,g]=[n.getAttribute(`position`),n.getAttribute(`normal`),n.getAttribute(`uv`),n.getAttribute(`tangent`),n.getIndex()];i.getNormalMatrix(t);for(let e=0;e<a.count;e++){let n=f+e;r.fromBufferAttribute(a,e).applyMatrix4(t).toArray(s,n*3),r.fromBufferAttribute(o,e).applyMatrix3(i).normalize().toArray(c,n*3),r.fromBufferAttribute(h,e).transformDirection(t).toArray(u,n*4),u[n*4+3]=1,l[n*2]=m.getX(e),l[n*2+1]=m.getY(e)}let _=g?g.count:a.count;for(let e=0;e<_;e++)d[p+e]=f+(g?g.getX(e):e);f+=a.count,p+=_}for(let{m:e}of a)e.userData.own&&e.geometry.dispose();let m=new Ef;m.setAttribute(`position`,new lf(s,3)),m.setAttribute(`normal`,new lf(c,3)),m.setAttribute(`uv`,new lf(l,2)),m.setAttribute(`tangent`,new lf(u,4)),m.setIndex(new lf(d,1));let h=wb(new nm(m,e));h.castShadow=h.receiveShadow=!0,t.push(h)}return t}var r8=G(0,0,1);function i8(e,t,n,r,i){return J(e,e.clone().addScaledVector(t,r),[[0,n],[r*.72,n],[r,n*.8],[r,n*.48],[r*.3,n*.44]],i,12)}function a8(e,t,n,r,i,a,o,s=24,c=8e-4){let l=r-n;return J(G(e,t,n),G(e,t,r),[[0,a],[0,i-c],[c,i],[l-c,i],[l,i-c],[l,a],[0,a]],o,s,!0)}function o8(e,t,n,r,i,a=1){let o=G(0,0,Math.sign(n)),s=G(e,t,n);return[J(s.clone().addScaledVector(o,-.001),s.clone().addScaledVector(o,6e-4),[[0,r],[.0011,r],[.0016,r-6e-4]],i.hardware,24),J(s,s.clone().addScaledVector(o,.0034*a),[[0,r*.78],[.0021*a,r*.78],[.0034*a,r*.62],[.0034*a,r*.36],[.0012*a,r*.33]],i.bolt,24)]}var s8=(e,t,n,r=12,i=0)=>Array.from({length:r},(a,o)=>{let s=i+o/r*Math.PI*2;return[e+n*Math.cos(s),t+n*Math.sin(s)]});function c8(e,t,n,r,i,a=6e-4){let o=[e,...t].map((e,t)=>(e=>e.reduce((t,[n,r],i)=>{let[a,o]=e[(i+1)%e.length];return t+n*o-a*r},0))(e)>0==(t===0)?[...e]:[...e].reverse()),[s,c,l,u,d]=[[],[],[],[],[]],f=(e,t,n,i,a,o)=>{s.push(e,t,r+n),c.push(i,a,o),l.push(e*10,t*10);let d=Math.hypot(i,a);return d>.1?u.push(-a/d,i/d,0,1):u.push(1,0,0,1),s.length/3-1},p=n/2,m=[];for(let e of o){let t=e.length,n=e.map(([n,r],i)=>{let[a,o]=e[(i+1)%t],s=Math.hypot(a-n,o-r)||1;return[(o-r)/s,(n-a)/s]}),r=e.map((e,r)=>{let[i,a]=[n[(r-1+t)%t],n[r]],o=Math.hypot(i[0]+a[0],i[1]+a[1])||1;return{m:[(i[0]+a[0])/o,(i[1]+a[1])/o],soft:i[0]*a[0]+i[1]*a[1]>.7}}),i=e.map(([e,t],n)=>[e-r[n].m[0]*a,t-r[n].m[1]*a]);m.push(i);for(let o=0;o<t;o++){let s=(o+1)%t,[c,l]=[r[o].soft?r[o].m:n[o],r[s].soft?r[s].m:n[o]],u=(e,t,n,r,i,a,o)=>{let s=Math.sqrt(1-o*o),u=[f(e[0],e[1],n,c[0]*s,c[1]*s,o),f(t[0],t[1],n,l[0]*s,l[1]*s,o),f(r[0],r[1],a,c[0]*s,c[1]*s,o),f(i[0],i[1],a,l[0]*s,l[1]*s,o)];d.push(u[0],u[1],u[2],u[1],u[3],u[2])};a>0&&u(i[o],i[s],-p,e[o],e[s],-p+a,-Math.SQRT1_2),u(e[o],e[s],-p+a,e[o],e[s],p-a,0),a>0&&u(e[o],e[s],p-a,i[o],i[s],p,Math.SQRT1_2)}}let h=m.map(e=>e.map(([e,t])=>new V(e,t))),g=xg.triangulateShape(h[0],h.slice(1)),_=m.flat();for(let e of[-1,1]){let t=s.length/3;for(let[t,n]of _)f(t,n,e*p,0,0,e);for(let[n,r,i]of g)e>0?d.push(t+n,t+r,t+i):d.push(t+n,t+i,t+r)}return Eb(s,c,l,u,d,i)}function l8(e,t,n){let r=e.length,i=[],a=e.map((t,n)=>{let i=e[(n+1)%r];return Math.atan2(-(i.x-t.x),i.y-t.y)});for(let o=0;o<r;o++){let[s,c]=[e[o],e[(o+1)%r]],l=a[(o-1+r)%r],u=a[o]-l;for(;u<-1e-6;)u+=Math.PI*2;let d=Math.max(2,Math.ceil(u/.32));for(let e=0;e<=d;e++){let n=l+u*e/d;i.push([s.x+t*Math.cos(n),s.y+t*Math.sin(n)])}let f=Math.hypot(c.x-s.x,c.y-s.y),p=Math.min(n,f*.12);for(let e of[.15,.3,.5,.7,.85]){let n=t-p*Math.sin(Math.PI*e)**1.4;i.push([s.x+(c.x-s.x)*e+n*Math.cos(a[o]),s.y+(c.y-s.y)*e+n*Math.sin(a[o])])}}return i}var u8=(e,t,n,r=5)=>{let i=Math.atan2(t[1]-e[1],t[0]-e[0]),a=(e,t)=>Array.from({length:r+1},(i,a)=>{let o=t+a/r*Math.PI;return[e[0]+n*Math.cos(o),e[1]+n*Math.sin(o)]});return[...a(t,i-Math.PI/2),...a(e,i+Math.PI/2)]};function d8(e,t=1){let n=hb(e)*K,r=[],i=Math.PI*2/e;for(let a=0;a<e;a++)for(let[e,o]of[[0,-.0037],[.2,-.0018],[.39,.0021*t],[.61,.0021*t],[.8,-.0018]]){let t=(a+e)*i;r.push([(n+o)*Math.cos(t),(n+o)*Math.sin(t)])}return r}function f8(e,t,n,r=28,i=7){let a=wb(new nm(S6(new t_(new uh(e,!1,`centripetal`),r,t,i)),n));return a.castShadow=a.receiveShadow=!0,a}function p8(e,t,n){let r=t.clone().sub(e),i=r.length();r.normalize();let a=G(0,0);return t=>{a.subVectors(t,e);let o=a.dot(r);return o>0&&o<i&&a.addScaledVector(r,-o).lengthSq()<n*n}}function m8(e,t,n,r,i,a,o,s=!1){let c=e.length-1,[l,u,d,f]=[G(0,0),G(0,0),G(0,0),G(0,0)],p=(r,i,a)=>{let o=Math.min(Math.max(r,0),1)*c,s=Math.min(Math.floor(o),c-1);l.lerpVectors(e[s],e[s+1],o-s),u.subVectors(e[Math.min(s+2,c)],e[Math.max(s-1,0)]).normalize(),d.copy(n).addScaledVector(u,-n.dot(u)).normalize(),f.crossVectors(u,d);let[p,m,h=2]=t(r),g=e=>Math.sign(e)*Math.abs(e)**(2/h);return a.copy(l).addScaledVector(d,p*g(Math.cos(i))).addScaledVector(f,m*g(Math.sin(i)))},m=[],h=G(0,0);for(let e=0;e<36;e++){let t=e/36*Math.PI*2,n=e=>r?1-e:e,a=.45;for(;a>0&&!i(p(n(a),t,h));)a-=.0125;if(a<=0){m.push(p(n(0),t,G(0,0)));continue}let[o,s]=[a,a+.0125];for(let e=0;e<6;e++){let e=(o+s)/2;i(p(n(e),t,h))?o=e:s=e}m.push(p(n(s),t,G(0,0)))}let g=new uh(m,!0,`centripetal`),_=g.getLength(),v=s?Math.min(Math.round(_/.0016),150):56,y=g.getSpacedPoints(v),b=m.reduce((e,t)=>e.add(t),G(0,0)).divideScalar(36),[x,S,C,w,T]=[[],[],[],[],[]],[E,D,O,k]=[G(0,0),G(0,0),G(0,0),G(0,0)];for(let e=0;e<=v;e++){E.subVectors(y[(e+1)%v],y[(e-1+v)%v]).normalize(),D.subVectors(y[e],b).addScaledVector(E,-D.dot(E)).normalize(),O.crossVectors(E,D);let t=a*(s?.86+e%2*.24:1);for(let n=0;n<=6;n++){let r=n/6*Math.PI*2;if(k.copy(D).multiplyScalar(Math.cos(r)).addScaledVector(O,Math.sin(r)),x.push(y[e].x+k.x*t,y[e].y+k.y*t,y[e].z+k.z*t),S.push(k.x,k.y,k.z),C.push(e/v,n/6),w.push(E.x,E.y,E.z,1),e<v&&n<6){let t=e*7+n;T.push(t,t+6+1,t+1,t+1,t+6+1,t+6+2)}}}return[Eb(x,S,C,w,T,o)]}var h8=e=>e<.0595?.09:.1,g8=(e,t)=>-(e/2-(t?.0155:.0145));function _8(e,t,n,r,i){let a=G(Math.cos(t),Math.sin(t)),o=G(-a.y,a.x),s=(t,i,s)=>e.clone().addScaledVector(a,r+t).addScaledVector(o,i).setZ(n+s),c=[];for(let e of[-1,1]){c.push(q([s(-.011,-.027,e*.0092),s(-.011,-.02,e*.0092),s(-.011,.02,e*.0092),s(-.011,.027,e*.0092)],e=>e===0||e===1?[.0045,.011,4]:[.0068,.0165,4],r8,i.link,16));for(let t of[-.0115,.0115])c.push(a8(...v8(s(-.013,t,0)),n+e*.0155-.0012,n+e*.0155+.0012,.0088,.002,i.link,20));for(let t of[0,.0035,.007])c.push(q([s(.006+t,-.012,e*.0045),s(.006+t,.012,e*.0045)],()=>[.0032,6e-4,4],r8,i.hardware,8))}c.push(q([s(.0065,-.029,0),s(.0065,-.021,0),s(.0065,-.0145,0)],()=>[.0135,.0052,4],r8,i.link,14),q([s(.0065,.0145,0),s(.0065,.021,0),s(.0065,.029,0)],()=>[.0135,.0052,4],r8,i.link,14));let l=[s(.002,-.037,-.004),s(.002,.037,-.004)];for(let[e,t]of l.entries())c.push(q([s(.002,e?.024:-.024,-.003),t],()=>[.0075,.0068,3],r8,i.link,14)),c.push(i8(t.clone().addScaledVector(a,-.0065),a.clone().negate(),.0045,.005,i.hardware));let u=s(-.004,.03,-.0095);return c.push(J(s(-.004,.02,-.0095),u,[[0,.0045],[.006,.0045],[.006,.0034],[.01,.003]],i.hardware,12)),{pieces:c,inlet:u,ends:l}}var v8=e=>[e.x,e.y],y8=(e,t,n,r,i)=>t.clone().addScaledVector(e.fwd,n).addScaledVector(e.steer,-r).add(new H(0,0,i)),b8=.35,x8=.009,S8=(e,t)=>y8(e,e.crown,-.0305,t,-.0735),C8=.085;function w8(e,t,n,r,i){let a=t=>y8(e,n,0,t,0),o=[J(a(0),a(.004),[[0,i*.86],[.0025,i*.86],[.004,i*.78]],t.link,32),J(a(.0038),a(.0075),[[0,i*.66],[.003,i*.66],[.0037,i*.6]],t.hardware,6)];if(r)o.push(J(a(.007),a(.0165),[[0,.0062],[.007,.0062],[.0095,.0048]],t.bolt,20));else{o.push(J(a(.007),a(.0145),[[0,.0098],[.0012,.0106],[.0055,.0106],[.0075,.0086]],t.bolt,32)),o.push(J(a(.0143),a(.0185),[[0,.0062],[.0034,.0062],[.0042,.0052]],t.hardware,20));for(let r=0;r<12;r++){let i=r/12*Math.PI*2,a=y8(e,n,.0104*Math.cos(i),.0085,.0104*Math.sin(i));o.push(E6(a,a.clone().addScaledVector(e.steer,-.0036),9e-4,t.bolt,!0))}}return o}function T8(e,t,n){let r=(t,n,r)=>y8(e,e.foot,t,n,r),i=[],a=new H(0,0,1),o=t8([[0,n.low],[.12,n.low],[.3,n.mid],[.78,n.mid+6e-4],[1,n.top]]);for(let s of[-1,1]){let c=s*mb,l=Array.from({length:25},(e,t)=>r(0,-.02+t/24*.344,c));i.push(q(l,e=>[o(e),o(e)*(1.04-.04*e),2.15],a,t.link,28)),i.push(J(r(0,.32199999999999995,c),r(0,b8,c),[[0,n.top-8e-4],[.004,n.top+.0014],[.0245,n.top+.0014],[.028,n.top-8e-4]],t.link,36)),i.push(J(r(0,b8,c),r(0,.357,c),[[0,n.stanchion+.0052],[.0022,n.stanchion+.0052],[.0028,n.stanchion+.0042],[.0042,n.stanchion+.0042],[.007,n.stanchion+8e-4]],t.rubber,32)),s>0&&i.push(J(r(0,.35719999999999996,c),r(0,.35919999999999996,c),[[0,n.stanchion+4e-4],[5e-4,n.stanchion+.0013],[.0015,n.stanchion+.0013],[.002,n.stanchion+4e-4]],t.bolt,28));let u=e8([r(0,.062,c),r(.007,.02,c),e.axle.clone().setZ(c)],12),d=t8([[0,.0185],[.5,.0205],[1,.0168]]);i.push(q(u,e=>[d(e),.0142-.0012*e,3],e.fwd,t.link,20));let f=e.axle;i.push(J(new H(f.x,f.y,c-.0115),new H(f.x,f.y,c+.0115),[[0,.0138],[.0015,.0152],[.0215,.0152],[.023,.0138]],t.link,32));let p=r(0,-.0195,c);s<0?i.push(i8(p,e.steer,.0078,.0045,t.hardware)):i.push(J(p,p.clone().addScaledVector(e.steer,.011),[[0,.0088],[.0022,.0088],[.0022,.007],[.009,.007],[.011,.0055]],t.bolt,14))}let s=e.spec.wheelF*K+x8+.0075,c=e.spec.forkOffset*K,l=[[.012,s-.074,mb],[.026,s-.047,mb-6e-4],[c-.006,s-.0205,mb-.0095],[c+.004,s-.0045,.037]],u=(e,t)=>e8([...e.map(([e,t,n])=>r(e,t,-n)),r(t[0],t[1],0),...[...e].reverse().map(([e,t,n])=>r(e,t,n))],56),d=e=>1-Math.abs(2*e-1),f=t8([[0,.0205],[.3,.0142],[.7,.0122],[1,.0135]]),p=t8([[0,.0105],[.35,.0072],[1,.0066]]);i.push(q(u(l,[c+.007,s]),e=>[f(d(e)),p(d(e)),3.4],e.fwd,t.link,22));let m=l.map(([e,t,n])=>[e-.012,t+.003,n]);i.push(q(u(m,[c-.003,s+.0035]),e=>[.0032,.0088-.0018*d(e),3],e.fwd,t.link,12));let h=e.axle;i.push(eb(h.x,h.y,.0075,.15,t.hardware)),i.push(J(new H(h.x,h.y,mb+.0105),new H(h.x,h.y,mb+.0165),[[0,.0108],[.0044,.0108],[.006,.0094],[.006,.0052],[.002,.0048]],t.hardware,24));let g=Math.PI/180*70,_=e.steer.clone().negate().multiplyScalar(Math.cos(g)).addScaledVector(e.fwd,-Math.sin(g)),v=h8(e.spec.tireF*K),y=_8(h.clone(),Math.atan2(_.y,_.x),g8(.11,!1),v,t);i.push(...y.pieces);for(let n of y.ends){let o=-n.clone().sub(e.foot).dot(e.steer);i.push(q([r(-.004,o-.004,-mb+.006),n.clone().add(new H(0,0,-.004)),n.clone().add(new H(0,0,-.004)).addScaledVector(e.fwd,-.004)],e=>[.0098-.002*e,.0102-.0022*e,3],a,t.link,14))}let b=e.crown.distanceTo(e.foot),x=t=>S8(e,t-b);return i.push(f8([y.inlet,y.inlet.clone().addScaledVector(e.steer,-.022).add(new H(0,0,-.012)),x(.19),x(.23),x(.3),x(b-.12)],.0025,t.rubber,44,8)),i.push(J(x(.262),x(.272),[[0,.0042],[.0012,.0048],[.0088,.0048],[.01,.0042]],t.link,14)),n8(i)}var E8=(e,t)=>E6(S8(e,-.125),S8(e,C8),.0025,t.rubber,!0);function ex(e,t,n,r,i,a,o=0){let[s,c,l]=[t8(r),t8(i),t8(a)],u=e=>1-Math.abs(2*e-1);return q(Array.from({length:41},(e,t)=>t/40).map(t=>y8(e,n,o*(1-u(t)),l(u(t)),(2*t-1)*mb)),e=>[s(u(e)),c(u(e)),3.4],e.fwd,t.link,28)}var tx={stanchion:.0178,low:.0205,mid:.0222,top:.0258},nx={stanchion:.02,low:.0218,mid:.0242,top:.0275},rx={usual:{upper(e,t){let n=(t,n,r)=>y8(e,e.crown,t,n,r),r=[ex(e,t,e.crown,[[0,.0255],[.42,.0205],[.72,.0225],[1,.029]],[[0,.0175],[.45,.0128],[1,.0142]],[[0,-5e-4],[.5,-.0032],[1,-.0042]]),J(n(0,.0065,0),e.headLow,[[0,.0272],[.0018,.0292],[.0038,.0292],[.0042,.028],[.0055,.028]],t.hardware,32),J(n(0,-.021,0),n(0,-.012,0),[[0,.0135],[0,.0172],[.0015,.0188],[.009,.0188],[.009,.0135],[0,.0135]],t.link,28,!0),E8(e,t)];for(let i of[-1,1]){let a=i*mb;r.push(J(n(0,-.0225,a),n(0,.0205,a),[[0,.0202],[.0035,.0236],[.0395,.0236],[.043,.0205]],t.link,36)),r.push(...w8(e,t,n(0,.0205,a),i<0,.0205)),r.push(J(n(0,-.3,a),n(0,0,a),[[0,.0165],[.0015,.0178],[.3,.0178]],t.stanchion,36))}return n8(r)},lowers:(e,t)=>T8(e,t,tx)},dual:{upper(e,t){let n=(t,n,r)=>y8(e,e.crown,t,n,r),r=e.headTop.distanceTo(e.crown)+.012,i=nx.stanchion,a=n(0,r,0),o=[ex(e,t,e.crown,[[0,.0215],[.4,.0175],[.7,.022],[1,.03]],[[0,.0125],[.45,.0098],[1,.0112]],[[0,-.002],[.5,-.0032],[1,-.0038]]),J(n(0,.005,0),e.headLow,[[0,.0278],[.0025,.0296],[.0052,.0296],[.0058,.028],[.007,.028]],t.hardware,32),J(n(0,-.018,0),n(0,-.01,0),[[0,.0135],[0,.0172],[.0015,.0188],[.008,.0188],[.008,.0135],[0,.0135]],t.link,28,!0),ex(e,t,a,[[0,.0195],[.42,.0135],[.72,.0185],[1,.0255]],[[0,.0092],[.45,.0068],[1,.0082]],[[0,0],[1,0]]),J(e.headTop,n(0,r-.0075,0),[[0,.0262],[.0028,.0262],[.0045,.024]],t.hardware,32),E8(e,t)];for(let a of[-1,1]){let s=a*mb;o.push(J(n(0,-.3,s),n(0,r+.013,s),[[0,i-.0012],[.0015,i],[r+.313,i]],t.stanchion,36));for(let[c,l,u]of[[-.002,.034,i+.0052],[r,.021,i+.0046]]){o.push(J(n(0,c-l/2,s),n(0,c+l/2,s),[[0,u-.0016],[.0016,u],[l-.0016,u],[l,u-.0016]],t.link,36));for(let r of l>.03?[-.0085,.0085]:[0]){let i=e=>n(-u-.0025,c+r,s+e);o.push(q([i(-.0098),i(-.0012)],()=>[.0062,.0058,3.4],e.fwd,t.link,14),q([i(.0012),i(.0098)],()=>[.0062,.0058,3.4],e.fwd,t.link,14)),o.push(i8(i(a*.0096),new H(0,0,a),.0044,.0042,t.hardware))}}o.push(J(n(0,r*.42,s),n(0,r*.42+.034,s),[[0,i+6e-4],[.003,i+.0042],[.013,i+.0042],[.015,i+.0032],[.019,i+.0032],[.021,i+.0042],[.031,i+.0042],[.034,i+6e-4]],t.rubber,32)),o.push(...w8(e,t,n(0,r+.013,s),a<0,i+.0012))}return n8(o)},lowers:(e,t)=>T8(e,t,nx)}},ix=e=>e.bar.clone().addScaledVector(e.fwd,-sb(e.size)/1e3).addScaledVector(e.steer,e.size.rise/1e3);function ax(e,t){let n=Math.abs(t),r=e.size.rise/1e3,i=t8([[.042,0],[.12-.008,1]])(n),a=n-.12,o=a>.03?a:a>-.03?(a+.03)**2/.12:0;return ix(e).addScaledVector(e.fwd,ab*r*i-Math.tan(e.size.sweep*Math.PI/180)*o).addScaledVector(e.steer,-r*i).setZ(t)}var ox=e=>e.half-.06,sx={usual:{bar(e,t,n){let r=e.half+.06-(.78-n)/2,i=t8([[.035,.0159],[.13,.0111]]),a=Array.from({length:73},(t,n)=>{let i=n/36-1;return ax(e,Math.sign(i)*Math.abs(i)**1.5*r)}),o=e.steer.clone().negate();return[...n8([...e.spec.look?.parts?.fork===`dual`?function(e,t){let n=ix(e),r=e.steer.clone().negate(),i=e.headTop.clone().addScaledVector(r,.0285),a=[J(e.headTop.clone().addScaledVector(r,.019),e.headTop.clone().addScaledVector(r,.0275),[[0,.0168],[.0055,.0168],[.0075,.0148],[.0075,.0062]],t.hardware,32),i8(e.headTop.clone().addScaledVector(r,.0255),r,.0058,.0038,t.bolt)];for(let o of[-1,1]){let s=o*.0235,c=e8([i.clone().addScaledVector(e.fwd,-.0135).addScaledVector(r,-.002).setZ(s),i.clone().addScaledVector(e.fwd,.006).addScaledVector(r,-.002).setZ(s),i.clone().addScaledVector(e.fwd,.018).lerp(n,.35).setZ(s),n.clone().addScaledVector(e.fwd,-.006).setZ(s)],18);a.push(q(c,e=>[.0088-.0022*Math.sin(Math.PI*e),.0068+.0062*e*e,3.4],G(0,0,1),t.link,20));for(let n of[-.0095,.0085])a.push(i8(i.clone().addScaledVector(e.fwd,n).addScaledVector(r,.0042).setZ(s),r,.0044,.0032,t.hardware))}let o=i.clone().lerp(n,.52);return a.push(q([o.clone().setZ(-.0235),o.clone().setZ(.0235)],()=>[.0068,.0042,3.2],e.fwd,t.link,16)),a}(e,t):function(e,t){let n=ix(e),r=e.steer.clone().negate(),i=e.headTop.clone().lerp(e.stemBase,.56),a=n.clone().sub(i),o=G(0,0,1),s=e.stemBase.clone().addScaledVector(r,.007),c=t8([[0,.0182],[.42,.0152],[.82,.0198],[1,.0225]]),l=t8([[0,.0138],[.45,.0112],[1,.0148]]),u=Array.from({length:21},(e,t)=>i.clone().addScaledVector(a,t/20*.9)),d=[J(e.headTop,e.headTop.clone().addScaledVector(r,.0062),[[0,.0285],[.0016,.0285],[.0038,.0236],[.0062,.0205]],t.link,36),J(e.headTop.clone().addScaledVector(r,.0048),e.stemBase,[[0,.0188],[4e-4,.0194],[.0022,.0194],[.0024,.0208],[.0238,.0208],[.0252,.0194]],t.link,36),J(e.stemBase,s,[[0,.0178],[.0024,.0178],[.0042,.0158],[.0042,.0062]],t.hardware,32),i8(e.stemBase.clone().addScaledVector(r,.0026),r,.0058,.0038,t.bolt),q(u,e=>[c(e),l(e),3.6],o,t.link,28)];for(let n of[.009,.0215]){let i=e.headTop.clone().addScaledVector(r,n+.003).addScaledVector(e.fwd,-.0222);for(let n of[-1,1])d.push(q([i.clone().setZ(n*.0012),i.clone().setZ(n*.0115)],()=>[.0052,.0058,3.2],e.fwd,t.link,14));d.push(i8(i.clone().setZ(.0113),o,.0038,.0028,t.hardware))}return d}(e,t),...function(e,t){let n=ix(e),r=[];for(let i of[-1,1]){r.push(J(n.clone().setZ(i*.0125),n.clone().setZ(i*.0285),[[0,.0182],[.0014,.0198],[.0146,.0198],[.016,.0182]],t.link,32));for(let a of[-1,1]){let o=n.clone().setZ(i*.0205).addScaledVector(e.fwd,.0035).addScaledVector(e.steer,-.0188*a);r.push(q([o.clone().addScaledVector(e.fwd,-.012),o.clone().addScaledVector(e.fwd,.0058)],()=>[.0062,.0048,3.2],G(0,0,1),t.link,14)),r.push(i8(o.clone().addScaledVector(e.fwd,.0056),e.fwd,.0037,.0032,t.hardware))}}return r.push(J(n.clone().setZ(-.0128),n.clone().setZ(.0128),[[0,.0172],[.0256,.0172]],t.link,28)),r}(e,t),q(a,e=>{let t=i(Math.abs(a[Math.round(e*72)].z));return[t,t]},o,t.link,20),...function(e,t){let n=(t,n=0,r=0)=>ax(e,t).addScaledVector(e.fwd,n).addScaledVector(e.steer,-r),r=G(0,0,1),i=e.steer.clone().negate(),a=ox(e),o=[],s=(e,t,r,i,o)=>J(n(e*(a+t)),n(e*(a+r)),[[0,i-.0012],[.001,i],[Math.abs(r-t)-.001,i],[Math.abs(r-t),i-.0012]],o,28);for(let e of[-1,1]){let c=(t,r,i)=>n(e*(a+t),r,i);o.push(s(e,5e-4,.0078,.0174,t.bolt),s(e,.1132,.1198,.0174,t.bolt)),o.push(J(n(e*(a+.1195)),n(e*(a+.1225)),[[0,.0152],[.0015,.0148],[.003,.0115]],t.rubber,24)),o.push(s(e,-.0215,-.0105,.0162,t.link)),o.push(q([c(-.016,.006,-.001),c(-.018,.019,-.004),c(-.02,.028,-.006)],e=>[.0062+.002*e,.0078,3],r,t.link,16));let l=e8([c(.004,.033,-.008),c(-.01,.031,-.007),c(-.045,.0285,-.006),c(-.076,.0262,-.005)],18),u=t8([[0,.0072],[.2,.0098],[.75,.0092],[1,.0068]]);o.push(q(l,e=>[u(e),u(e)*.94,2.6],i,t.link,20)),o.push(q(e8([c(-.0145,.03,.0035),c(-.036,.0285,.0045),c(-.058,.027,.0042)],10),e=>[.0062,.0085*(.72+.28*Math.sin(Math.PI*e)),3.6],i,t.link,18)),o.push(J(c(.001,.0345,-.0165),c(.001,.0345,.0022),[[0,.0042],[.0012,.0052],[.0175,.0052],[.0187,.0042]],t.bolt,18));let d=e8([c(-.002,.036,-.0085),c(.012,.0465,-.0095),c(.034,.0495,-.0105),c(.058,.0475,-.0112),c(.073,.0492,-.0115),c(.0795,.0535,-.0116)],26);o.push(q(d,e=>[.0066-.0012*Math.sin(Math.PI*e),.0033+6e-4*e,3],i,t.hardware,16));let f=c(-.0755,.0262,-.005),p=c(-.0885,.0252,-.0046);if(o.push(J(f,p,[[0,.0052],[.006,.0052],[.006,.0038],[.013,.0034]],t.hardware,8)),o.push(s(e,-.0345,-.0255,.0156,t.link)),e>0){o.push(q(e8([c(-.012,.012,-.021),c(-.03,.009,-.0235),c(-.052,.006,-.022)],12),e=>[.0085*(.75+.25*Math.sin(Math.PI*e)),.0145*(.7+.3*Math.sin(Math.PI*e)),3],i,t.shock,20));for(let[e,n,r]of[[.014,-.031,-.014],[.004,-.0215,.026]])o.push(q(e8([c(-.026,r*.3+.004,n+.004),c((e-.026)/2,r*.8,n),c(e,r,n+.001)],10),e=>[.0026,.0046+.0046*e,3],i,t.hardware,14))}else o.push(q([c(-.03,.002,-.012),c(-.03,0,-.022)],()=>[.0055,.006,3],r,t.link,14)),o.push(q(e8([c(-.034,0,-.0215),c(-.014,-.006,-.0225),c(.006,-.0135,-.0205)],12),e=>[.0032,.0055+.0058*e,3],i,t.hardware,16))}let c=ix(e),l=(t,n,r)=>c.clone().setZ(r).addScaledVector(e.fwd,t).addScaledVector(e.steer,-n),u=t=>e.headTop.clone().lerp(e.stemBase,.32).addScaledVector(e.fwd,.0135).setZ(t),d=(e,t,r,i)=>n(e*(a+i),t,r);return o.push(f8([d(-1,.0252,-.0046,-.0885),d(-1,.036,-.0055,-.108),l(.074,-.018,-.128),S8(e,C8+.052).addScaledVector(e.fwd,.052).add(G(0,0,-.046)),S8(e,C8+.03).addScaledVector(e.fwd,.006).add(G(0,0,-.012)),S8(e,C8+.004),S8(e,C8-.01)],.0025,t.rubber,48,6)),o.push(f8([d(1,.0252,-.0046,-.0885),d(1,.036,-.0055,-.108),l(.084,-.012,.118),l(.082,-.032,.044),u(.0095).addScaledVector(e.fwd,.03),u(.0085)],.0025,t.rubber,40,6)),o.push(f8([d(1,.0055,-.0215,-.052),d(1,.022,-.024,-.082),l(.068,-.034,.1),l(.066,-.046,.034),u(.003).addScaledVector(e.fwd,.026).addScaledVector(e.steer,.003),u(.0025)],.0021,t.rubber,36,6)),o.push(f8([d(-1,.002,-.0215,-.036),d(-1,.018,-.024,-.066),l(.066,-.036,-.096),l(.066,-.045,-.032),u(-.004).addScaledVector(e.fwd,.026).addScaledVector(e.steer,.003),u(-.0035)],.0021,t.rubber,36,6)),o}(e,t)]),...function(e,t){return[-1,1].map(n=>{let r=ax(e,n*e.half),[i,a]=[ax(e,n*(e.half-.0525)),ax(e,n*(e.half+.0535))],o=[[0,.0152],[.002,.0166]];for(let e=.006;e<.1;e+=.0069)o.push([e,.0168],[e+6e-4,.0159],[e+.0027,.0159],[e+.0033,.0168]);o.push([.104,.0168],[.106,.0152]);let s=J(i,a,o,t.rubber,22),c=a.clone().sub(i);return s.quaternion.setFromUnitVectors(G(0,1),c.multiplyScalar(Math.sign(c.z)).normalize()),s.geometry.translate(-r.x,-r.y,-r.z).applyQuaternion(s.quaternion.clone().invert()),s.position.copy(r),s.name=n>0?`Right grip`:`Left grip`,s})}(e,t)]},controls(e,t){let n=(t,n=0,r=0)=>ax(e,t).addScaledVector(e.fwd,n).addScaledVector(e.steer,-r).sub(e.bar),r=e.steer.clone().negate(),i=ox(e),a=[];for(let e of[-1,1]){for(let o of[-.0205,-.0525])a.push(i8(n(e*(i+o),.0278,.0098),r,.0024,.0014,t.hardware));a.push(J(n(e*(i+.0065),.0415,-.0092),n(e*(i+.0065),.0535,-.0098),[[0,.0036],[.0025,.0046],[.0095,.0046],[.012,.0036]],t.bolt,12))}return n8(a)}}},[cx,lx,ux,dx,fx,px]=[new H,new H,new H,new xc,new xc,new _l];function mx(e,t,n,r,i=1){if(!(!n.size.sweep||i<=0)){lx.subVectors(t[0],t[1]).normalize();for(let t of[1,-1]){let a=e.getObjectByName(t>0?`Right glove`:`Left glove`);a&&(ux.subVectors(ax(n,t*n.half+.06),ax(n,t*n.half-.06)).normalize().applyQuaternion(r),dx.setFromUnitVectors(lx,ux),i<1&&dx.slerp(fx,1-i),cx.set(-.004,.012,0).applyMatrix4(a.matrix),px.makeRotationFromQuaternion(dx).setPosition(ux.copy(cx).applyQuaternion(dx).negate().add(cx)),a.matrix.premultiply(px),a.matrixWorldNeedsUpdate=!0)}}}var hx=e=>{let t=e.spec.nodes.find(t=>t.id===e.spec.axleNode);return G(t.x*K,t.y*K)},gx=(e,t,n)=>Math.hypot(t,n)<hb(e.spec.ring)*K+.024;function _x(e,t,n){let r=hx(e),i=Math.hypot(t-r.x,n-r.y),a=t8([[.105,.0795],[.27,.055],[.35,e.spec.tireR/2*K+.0173]])(i),o=hb(e.spec.ring)*K;return t8([[o+.005,.0365],[o+.036,a]])(Math.hypot(t,n))}var vx=e=>e?{z:.0262,half:.0042}:{z:.0295,half:.0045},yx=(e,t)=>vx(t.some(t=>gx(e,t.x,t.y))).z,bx=e=>vx(e).z-vx(e).half-8e-4;function xx(e,t,n){let r=e.spec.nodes.find(e=>e.id===n.id).bodies.filter(e=>e!==pb),i=r.filter(t=>Tx(e,t).structural),a=e.spec.nodes.find(t=>t.id===e.spec.axleNode).bodies,o=i.find(e=>a.includes(e))??i[0],s=i.length<2?0:o===t?1:-1,c=gx(e,n.x,n.y);return{z:(c?r.length>i.length?.0395:.037:_x(e,n.x,n.y))+s*.0056,half:c?.0045:s?.0046:.0088,layer:s,near:c}}var Sx=.012,Cx=(e,t)=>!e.spec.nodes.some(e=>e.bodies.includes(t)&&(e.bodies.includes(`frame`)||e.bodies.length===1))&&!Tx(e,t).structural;function wx(e,t,n,r,i){let a=e.spec.nodes.find(e=>e.id===n.id);return a.bodies.length===1||!yb(e,n.x,n.y,a.bodies.includes(`frame`)?0:.13)?[E6(G(n.x,n.y,-i),G(n.x,n.y,i),.006,t.hardware,!0)]:[-1,1].map(e=>E6(G(n.x,n.y,e*r),G(n.x,n.y,e*i),.006,t.hardware,!0))}function Tx(e,t){let n=e.spec.nodes.filter(e=>e.bodies.includes(t)),r=n.map(e=>({x:e.x*K,y:e.y*K,id:e.id}));if(r.length>2){let e=r.reduce((e,t)=>e+t.x,0)/r.length,t=r.reduce((e,t)=>e+t.y,0)/r.length;r=[...r].sort((n,r)=>Math.atan2(n.y-t,n.x-e)-Math.atan2(r.y-t,r.x-e))}let i=0;for(let e=0;e<r.length;e++){let t=r[(e+1)%r.length];i=Math.max(i,Math.hypot(r[e].x-t.x,r[e].y-t.y))}return{pts:r,structural:i>.26||n.some(t=>t.id===e.spec.axleNode)}}function Ex(e){let t=[...e].sort((e,t)=>e.x-t.x||e.y-t.y),n=e=>{let t=[];for(let n of e){for(;t.length>1&&(t[t.length-1].x-t[t.length-2].x)*(n.y-t[t.length-2].y)-(t[t.length-1].y-t[t.length-2].y)*(n.x-t[t.length-2].x)<=1e-9;)t.pop();t.push(n)}return t.pop(),t};return[...n(t),...n([...t].reverse())]}var e5=e=>G(e.reduce((e,t)=>e+t.x,0)/e.length,e.reduce((e,t)=>e+t.y,0)/e.length);function t5(e,t,n,r){let i=[],a=G(0,0,1),{pts:o}=Tx(e,n),s=hx(e),c=o.map(t=>({q:t,...xx(e,n,t)})),l=e=>c.find(t=>t.q.id===e.id),u=(e,t,n)=>{let r=Math.min(Math.max((e-t)/(n-t),0),1);return 1-r*r*(3-2*r)},d=t=>c.reduce((n,r)=>n+(r.z-_x(e,r.q.x,r.q.y))*u(Math.hypot(r.q.x-t.x,r.q.y-t.y),r.layer?.045:.016,r.layer?.1:.055),_x(e,t.x,t.y)),f=(e,t)=>c.reduce((n,r)=>Math.min(n,t+(Math.min(r.half*.96,t)-t)*u(Math.hypot(r.q.x-e.x,r.q.y-e.y),r.layer?.045:.02,r.layer?.085:.042)),t),p=[];for(let e of o){let t=p.find(t=>t.some(t=>Math.hypot(t.x-e.x,t.y-e.y)<.095));t?t.push(e):p.push([e])}let m=t=>t.some(t=>t.id===e.spec.axleNode),h=(e,t)=>{let[n,r]=[e5(e),e5(t)],i=r.clone().sub(n).normalize(),a=e.length>1?e.reduce((e,t)=>(t.x-n.x)*i.x+(t.y-n.y)*i.y>(e.x-n.x)*i.x+(e.y-n.y)*i.y?t:e):e[0];return G(a.x,a.y).lerp(n,e.length>1?.35:0).addScaledVector(i,e.length>1||m(e)?.026:0)},g=p.length<2?[]:p.length===2?[[p[0],p[1]]]:p.map((e,t)=>[e,p[(t+1)%p.length]]),_=[];for(let[e,n]of g){let[o,s]=[h(e,n),h(n,e)],c=o.distanceTo(s),l=Math.abs(s.y-o.y)<Math.abs(s.x-o.x)*.45,u=G(-(s.y-o.y),s.x-o.x).normalize().multiplyScalar((s.x>o.x?1:-1)*(c>.2?l?-.004:.006:0)),p=e=>Array.from({length:9},(t,n)=>{let r=n/8,i=o.clone().lerp(s,r).addScaledVector(u,Math.sin(Math.PI*r));return i.setZ(e*d(i))}),m=c>.2,[g,v]=r?m?[t8([[0,.0088],[.5,.0082],[1,.0088]]),t8(l?[[0,.0152],[.5,.0128],[1,.0152]]:[[0,.0135],[.5,.0105],[1,.0135]])]:[()=>.0086,()=>.0118]:m?[t8([[0,.0088],[.18,.0095],[.82,.0095],[1,.0088]]),t8([[0,.0105],[.18,.0095],[.82,.0095],[1,.0105]])]:[()=>.0085,()=>.0085],y=m?26:12;for(let e of[-1,1]){let n=e8(p(e),y);i.push(q(n,e=>[f(n[Math.round(e*y)],g(e)),v(e),r?2.8:2],a,t.frame,18))}if(_.push(p(-1)),m&&l){let e=e8(p(1),26).slice(6,21);i.push(q(e.map(e=>e.clone().add(G(0,.0012,.0012))),e=>{let t=Math.min(1,Math.min(e,1-e)*10+.55);return[(g(.5)+6e-4)*t,(v(.5)+9e-4)*t,r?2.8:2]},a,t.rubber,18,(e,t,n)=>{n>.05&&n<.45&&Math.round(t*14)%2&&(e.y+=.0011)}))}}for(let n of p){let a=g.filter(e=>e.includes(n)).map(([e,t])=>e===n?t:e).map(e=>{let t=h(n,e);return t.addScaledVector(e5(e).sub(t).normalize(),.012)});for(let o of[-1,1]){if(n.length>1||m(n)){let s=Ex([...n,...a]),c=n.map(e=>l(e).layer).find(e=>e)??0,u=c||n.some(e=>l(e).near),f=o*(c?_x(e,e5(n).x,e5(n).y)+c*.0056:u?n.reduce((e,t)=>e+l(t).z,0)/n.length:d(e5(n)));if(s.length>1){let e=[...n.map(e=>({x:e.x,y:e.y,r:.0175}))],a=e5(s),o=Math.min(...e.map(e=>Math.hypot(e.x-a.x,e.y-a.y)-e.r))-.002;i.push(c8(l8(s,.0148,.0035),o>.005?[u8([a.x,a.y],[a.x+1e-4,a.y],Math.min(o,.011),8)]:[],u?.0084:r?.0105:.0075,f,t.frame,.0014))}}for(let r of n){let n=l(r),a=o*n.z,s=r.id===e.spec.axleNode?Math.min(n.half,.0065):n.half;i.push(J(G(r.x,r.y,a-s),G(r.x,r.y,a+s),[[0,.0144],[.0016,.0162],[2*s-.0016,.0162],[2*s,.0144]],t.frame,28)),r.id!==e.spec.axleNode&&n.layer>=0&&i.push(...o8(r.x,r.y,a+o*s,.0122,t,n.near?.5:1))}}}for(let n of o)n.id!==e.spec.axleNode&&i.push(...wx(e,t,n,Math.min(.0255,d(n)-.01),d(n)));let v=[...o].sort((e,t)=>t.x-e.x)[0];v.id!==e.spec.axleNode&&!yb(e,v.x,v.y,.13)&&Math.hypot(v.x-s.x,v.y-s.y)>e.spec.wheelR*.001+.012&&i.push(J(G(v.x,v.y,-d(v)),G(v.x,v.y,d(v)),[[0,.0135],[2*d(v),.0135]],t.frame));let y=e.spec.nodes.find(t=>t.id===e.spec.axleNode).bodies;if(n!==(y.find(t=>t===e.spec.brakeBody)??y.find(t=>!e.spec.nodes.some(e=>e.bodies.includes(t)&&e.bodies.includes(`frame`)))??y[0]))return i;let b=_x(e,s.x,s.y)+(l(o.find(t=>t.id===e.spec.axleNode)).layer?.004:0);i.push(E6(G(s.x,s.y,-b),G(s.x,s.y,b),.0075,t.hardware,!0)),i.push(J(G(s.x,s.y,-b-.0062),G(s.x,s.y,-b-.0112),[[0,.0118],[.0036,.0118],[.005,.0104],[.005,.0052],[.001,.0048]],t.link,24),J(G(s.x,s.y,b+.006),G(s.x,s.y,b+.0088),[[0,.0108],[.002,.0108],[.0028,.0095],[.0028,.005],[5e-4,.0048]],t.hardware,24));let x=[{x:s.x,y:s.y},{x:s.x-.009,y:s.y-.03}];i.push(c8(l8(x,.0118,.002),[],.0062,b-.0068,t.hardware,9e-4));let S=h8(e.spec.tireR*K),C=e.spec.nodes.filter(e=>e.bodies.length>1).map(e=>G(e.x*K,e.y*K).sub(s)).filter(e=>e.length()>.2&&e.x>.1).map(e=>Math.atan2(e.y,e.x)),w=e.spec.bodies.map(t=>Tx(e,t)).filter(e=>e.structural).flatMap(({pts:e})=>e.map((t,n)=>[t,e[(n+1)%e.length]])),[T,E]=[Math.min(...C),Math.max(...C)],D=e=>{let t=G(s.x+(S-.004)*Math.cos(e),s.y+(S-.004)*Math.sin(e));return Math.min(...w.map(([e,n])=>{let r=G(n.x-e.x,n.y-e.y),i=Math.min(Math.max(((t.x-e.x)*r.x+(t.y-e.y)*r.y)/r.lengthSq(),0),1);return Math.hypot(t.x-e.x-i*r.x,t.y-e.y-i*r.y)}))},O=(e,t)=>Array.from({length:41},(n,r)=>e+(t-e)*r/40).reduce((e,t)=>D(t)>D(e)+3e-4?t:e),k=O(T-.1,E+.6),A=e.spec.bodies.some(t=>{if(t===n||!Tx(e,t).structural)return!1;let[r,i]=[...Tx(e,t).pts].sort((e,t)=>Math.hypot(e.x-s.x,e.y-s.y)-Math.hypot(t.x-s.x,t.y-s.y)),a=Math.atan2(i.y-r.y,i.x-r.x);return Math.hypot(r.x-s.x,r.y-s.y)>.01&&a>T+.35&&(i.x-r.x)*(s.y+S*Math.sin(k)-r.y)-(i.y-r.y)*(s.x+S*Math.cos(k)-r.x)>0})?O(T-.9,T):k,j=g8(.148,!0),M=_8(s.clone(),A,j,S,t);i.push(...M.pieces);let N=_.filter(e=>Math.min(...e.map(e=>Math.hypot(e.x-s.x,e.y-s.y)))<.09).map(e=>({r:e,d:Math.atan2(e5(e).y-s.y,e5(e).x-s.x)})).sort((e,t)=>Math.abs(e.d-A)-Math.abs(t.d-A))[0];if(N){let e=M.ends.map(e=>N.r.flatMap((e,t,n)=>t?[e.clone().lerp(n[t-1],.5),e]:[e]).reduce((t,n)=>Math.hypot(n.x-e.x,n.y-e.y)<Math.hypot(t.x-e.x,t.y-e.y)?n:t));i.push(c8(l8(Ex([...M.ends,...e]),.0072,.003),[],.0062,j-.0088,t.frame,.001));let n=[...N.r].sort((e,t)=>e.x-t.x).filter(e=>e.x>M.inlet.x+.03).map(e=>e.clone().add(G(0,.0135,.0045)));n.length>1&&i.push(f8([M.inlet,M.inlet.clone().lerp(n[0],.5).add(G(0,.006)),...n],.0024,t.rubber,40,6))}return i}function n5(e,t,n,r){let i=[],{pts:a}=Tx(e,n),o=Cx(e,n),s=yx(e,a)+(o?Sx:0),c=t=>!o&&e.spec.nodes.find(e=>e.id===t.id).bodies.some(t=>t!==n&&t!==`frame`&&Cx(e,t)),[l,u]=r?[.0162,2*vx(a.some(t=>gx(e,t.x,t.y))).half]:[.0145,.0065],d=[];if(a.length===2){let[e,t]=a,n=Math.hypot(t.x-e.x,t.y-e.y);if(n>.062){let i=.0235/n,a=n=>[e.x+(t.x-e.x)*n,e.y+(t.y-e.y)*n];d.push(u8(a(i),a(1-i),r?.0062:.0045))}}else{let e=e5(a),t=Math.min(...a.map((t,n)=>{let r=a[(n+1)%a.length];return Math.abs((r.x-t.x)*(t.y-e.y)-(r.y-t.y)*(t.x-e.x))/(Math.hypot(r.x-t.x,r.y-t.y)||1)})),n=Math.min(...a.map(t=>Math.hypot(t.x-e.x,t.y-e.y)))-l,i=Math.min(t+(r?.0035:.002),n);i>.005&&d.push(u8([e.x,e.y],[e.x+1e-4,e.y],i,9));for(let[t,n]of a.entries()){let r=a[(t+1)%a.length],o=Math.hypot(r.x-n.x,r.y-n.y),s=.0245/o;if(o<.075)continue;let c=e=>[n.x+(r.x-n.x)*e,n.y+(r.y-n.y)*e];Math.min(...[c(s),c(1-s),c(.5)].map(([t,n])=>Math.hypot(t-e.x,n-e.y)))>Math.max(i,0)+.0095&&d.push(u8(c(s),c(1-s),.0045))}}for(let e of[-1,1]){i.push(c8(l8(a,l,r?.0052:.002),d,u,e*s,t.link,r?.0013:6e-4));for(let n of a){let[r,a]=[e*s-u/2-8e-4,e*s+u/2+8e-4];i.push(a8(n.x,n.y,r,a,.0142,.008,t.link,28,5e-4)),c(n)||i.push(...o8(n.x,n.y,e*(s+u/2+8e-4),.0116,t,.6))}}for(let n of a)i.push(...wx(e,t,n,Math.min(.0255,s-.004),s));return i}var r5={usual:{body:(e,t,n)=>n8(Tx(e,n).structural?t5(e,t,n,!1):n5(e,t,n,!1))},shaped:{body:(e,t,n)=>n8(Tx(e,n).structural?t5(e,t,n,!0):n5(e,t,n,!0))}};function i5(e){let t=e.headLow.clone().lerp(e.headTop,.5),n=e.fwd.clone().negate(),r=t.clone().addScaledVector(n,.062).addScaledVector(e.steer,.006),i=G(r.y,-r.x).normalize(),a=(t,n)=>e.bb.clone().lerp(r,t).addScaledVector(i,n);return{down:e8([e.bb.clone().add(G(-.004,-.004)),a(.1,.031),a(.24,.046),a(.5,.028),a(.76,.008),r,t],44),top:e8([gb(e,.415),gb(e,.415).lerp(e.ttFront,.42).add(G(0,-.006)),e.headLow.clone().lerp(e.headTop,.8)],24),seat:e8([gb(e,.028),e.seatTop],40)}}function a5(e,t){return Object.values(i5(e)).flatMap(e=>e.slice(1,-1)).reduce((e,n)=>n.distanceTo(t)<e.distanceTo(t)?n:e).clone()}var o5=e=>e.spec.nodes.some(t=>gx(e,t.x*.001,t.y*.001)&&t.bodies.some(t=>t!==`frame`&&!Tx(e,t).structural)),s5=t8([[0,.0168],[.3,.0168],[.48,.021],[.72,.021],[.86,.0172],[1,.0172]]);function c5(e,t,n,r){let i=G(0,0,1),{down:a,top:o,seat:s}=i5(e),c=e.headLow.distanceTo(e.headTop),l=e.steer.clone().negate(),u=[q(a,n.down,i,t.frame,28),q(o,n.top,i,t.frame,24)],d=vb(e);if(!d)u.push(q(s,n.seat,i,t.frame,24));else{let r=(r,a)=>{let[o,s]=[(r-.028)/.412,(a-.028)/.412];return q(e8([gb(e,r),gb(e,a)],20),e=>n.seat(o+(s-o)*e),i,t.frame,24)};u.push(r(.028,d.low-.004),r(d.high+.004,.44));for(let n of[-1,1]){let r=(t,r)=>gb(e,t).setZ(n*r);u.push(q(e8([r(.042,.01),r(.054,.034),r(.071,.053),r((d.low+d.high)/2,.0552),r(d.high-.002,.053),r(d.high+.024,.034),r(d.high+.045,.01)],36),e=>[.0045,s5(e),3],i,t.frame,18))}}u.push(J(e.headLow,e.headTop,[[.0025,.0302],[.004,.0315],[.014,.0315],[.028,.0282],[c*.55,.0264],[c-.02,.0272],[c-.011,.029],[c-.004,.029],[c-.003,.028]],t.frame,36)),u.push(J(e.headLow,e.headTop,[[0,.0285],[8e-4,.0298],[.0028,.0298],[.0028,.027]],t.hardware,36),J(e.headLow,e.headTop,[[c-.0034,.0262],[c-.0034,.0274],[c-8e-4,.0274],[c,.0255]],t.hardware,36));let f=e.headLow.clone().lerp(e.headTop,.53).addScaledVector(e.fwd,.0262);u.push(q(e8([f.clone().addScaledVector(l,-.0135),f,f.clone().addScaledVector(l,.0135)],8),e=>[.0035+.0065*Math.sin(Math.PI*(.12+.76*e))**.6,.0016,3],i,t.hardware,14));let p=a[a.length-1].clone().lerp(o[o.length-1],.5).addScaledVector(e.fwd,-.03);u.push(q([p.clone().addScaledVector(l,-.026),p,p.clone().addScaledVector(l,.026)],()=>[r?.0035:.007,.024,3],i,t.frame,16)),u.push(J(G(0,0,-.0365),G(0,0,.0365),[[0,.0272],[.0015,.0288],[.0715,.0288],[.073,.0272]],t.frame,36));let m=Array.from({length:64},(e,t)=>{let n=t/64*Math.PI*2,r=t%4<2?.0252:.0232;return[r*Math.cos(n),r*Math.sin(n)]});for(let e of[-1,1])u.push(c8(m,[s8(0,0,.0125,20)],.0052,e*.0391,t.link,7e-4),J(G(0,0,e*.0415),G(0,0,e*.0432),[[0,.0195],[8e-4,.0195],[.0017,.0175]],t.hardware,24));let h=p8(e.headLow.clone().addScaledVector(l,-.01),e.headTop.clone().addScaledVector(l,.01),.0274),g=p8(G(0,0,-.04),G(0,0,.04),.0287),_=function(e,t,n){let r=e.length-1,i=e.map((t,n)=>e[Math.min(n+1,r)].clone().sub(e[Math.max(n-1,0)]).normalize()),a=G(0,0),o=e.map((e,n)=>t(n/r)),s=e.map((e,t)=>n.clone().addScaledVector(i[t],-n.dot(i[t])).normalize()),c=e.map((e,t)=>i[t].clone().cross(s[t]));return t=>{let[n,l]=[0,1/0];for(let i=0;i<=r;i++){let r=t.distanceToSquared(e[i]);r<l&&(l=r,n=i)}a.subVectors(t,e[n]);let u=a.dot(i[n]);if(n===0&&u<-.001||n===r&&u>.001)return!1;let[d,f,p=2]=o[n];return Math.abs(a.dot(s[n])/d)**p+Math.abs(a.dot(c[n])/f)**p<1}}(s,n.seat,i),v=r?.0021:.0017;u.push(...m8(a,n.down,i,1,h,v,t.frame,r),...m8(o,n.top,i,1,h,v,t.frame,r),...m8(a,n.down,i,0,g,v,t.frame,r),...m8(s,n.seat,i,0,g,v,t.frame,r),...m8(o,n.top,i,0,_,v,t.frame,r));let y=t=>e.seatTop.clone().addScaledVector(e.seatDir,t);u.push(J(y(-.009),y(.003),[[0,.0182],[8e-4,.0192],[.0112,.0192],[.012,.0182]],t.link,32));let b=y(-.003).addScaledVector(G(e.seatDir.y,-e.seatDir.x),.0218);for(let n of[-1,1])u.push(q([b.clone().setZ(n*.0015),b.clone().setZ(n*.0075)],()=>[.0045,.0052,4],e.seatDir,t.link,12));u.push(i8(b.clone().setZ(.0075),G(0,0,1),.0036,.0032,t.hardware),E6(b.clone().setZ(-.0092),b.clone().setZ(.007),.0024,t.hardware,!0)),u.push(J(y(.002),y(.0165),[[0,.0172],[.0045,.0172],[.0052,.0166],[.0062,.0166],[.0069,.0172],[.0118,.0172],[.0145,.0152]],t.link,32));let x=a.length-1,S=e=>{let t=a[e+1].clone().sub(a[e-1]).normalize();return G(t.y,-t.x)},C=[];for(let e=Math.round(x*.1);e<=Math.round(x*.44);e++)C.push(a[e].clone().addScaledVector(S(e),n.down(e/x)[1]-.004));let[w,T]=[n.down(.25)[0]*.74,.0068];u.push(q(C,e=>{let t=Math.min(1,Math.min(e,1-e)*9+.35);return[w*(.55+.45*t),T*(.62+.38*t),3]},i,t.rubber,18,(e,t,n)=>{n>.5&&Math.round(t*60)%6==0&&e.addScaledVector(S(Math.round(x*(.1+.34*t))),-6e-4)}));for(let e of[.56,.7]){let r=Math.round(x*e),i=S(r).negate();u.push(J(a[r].clone().addScaledVector(i,n.down(e)[1]-.001),a[r].clone().addScaledVector(i,n.down(e)[1]+8e-4),[[0,.0062],[.0014,.0062],[.0018,.0056]],t.frame,16),i8(a[r].clone().addScaledVector(i,n.down(e)[1]+4e-4),i,.0042,.0026,t.hardware))}return n8(u)}function l5(e,t,n){let r=[],i=G(0,0,1),a=Object.values(i5(e)).map(e=>e.slice(1,-1));for(let o of e.spec.nodes){if(!o.bodies.includes(`frame`))continue;let s=G(o.x*K,o.y*K),c=a.reduce((e,t)=>Math.min(...t.map(e=>e.distanceTo(s)))<Math.min(...e.map(e=>e.distanceTo(s)))?t:e),l=c.reduce((e,t,n)=>t.distanceTo(s)<c[e].distanceTo(s)?n:e,0),u=c[l];if(o.bodies.length===1){let e=c[Math.min(l+1,c.length-1)].clone().sub(c[Math.max(l-1,0)]).normalize().multiplyScalar(.024),n=s.clone().sub(u).setLength(.008),i=[u.clone().sub(e).add(n),u.clone().add(e).add(n),s],[a,o,d]=i;(o.x-a.x)*(d.y-a.y)-(o.y-a.y)*(d.x-a.x)<0&&i.reverse();for(let e of[-1,1])r.push(c8(l8(i,.0135,.004),[],.0065,e*.0205,t.frame,.0012)),r.push(...o8(s.x,s.y,e*.0238,.0105,t));r.push(E6(G(s.x,s.y,-.024),G(s.x,s.y,.024),.005,t.hardware,!0));continue}let d=o.bodies.some(t=>t!==`frame`&&!Tx(e,t).structural),f=o.bodies.find(t=>t!==`frame`&&Tx(e,t).structural),p=!d&&f?xx(e,f,{id:o.id,x:s.x,y:s.y}):null,m=p?Math.min(p.z-p.half-.0015,.034):bx(gx(e,s.x,s.y))-.001;if(yb(e,s.x,s.y)){let n=e.seatDir.clone().multiplyScalar(.02),i=[u.clone().sub(n),s,u.clone().add(n)],[a,o,c]=i;(o.x-a.x)*(c.y-a.y)-(o.y-a.y)*(c.x-a.x)<0&&i.reverse();for(let e of[-1,1])r.push(c8(l8(i,.0135,.003),[],.0055,e*.0195,t.frame,.0014)),r.push(J(G(s.x,s.y,e*.0168),G(s.x,s.y,e*m),[[0,.0168],[m-.0183,.0168],[m-.0168,.0152]],t.frame,28),E6(G(s.x,s.y,e*.0172),G(s.x,s.y,e*(m+.004)),.0075,t.hardware,!0))}else{if(u.distanceTo(s)>.014){let e=t8([[0,.0225],[.6,.0172],[1,.0155]]);r.push(q(e8([u,u.clone().lerp(s,.5),s],10),t=>[Math.min(.0215-.003*t,m-.001),e(t),n?3:2.6],i,t.frame,20))}r.push(J(G(s.x,s.y,-m),G(s.x,s.y,m),[[0,.0152],[.0015,.0168],[2*m-.0015,.0168],[2*m,.0152]],t.frame,28),E6(G(s.x,s.y,-m-.004),G(s.x,s.y,m+.004),.0075,t.hardware,!0))}}return n8(r)}var u5={usual:{tubes:(e,t)=>c5(e,t,function(e){let t=t8([...o5(e)?[[0,.0195],[.14,.0195],[.3,.028]]:[[0,.0285]],[.6,.0275],[.88,.0252],[1,.0235]]),n=t8([[0,.0168],[.4,.0175],[1,.0195]]),r=t8([[0,.0205],[.2,.018],[.9,.0176],[1,.0176]]);return{down:e=>[t(e),t(e)],top:e=>[n(e),n(e)],seat:e=>[r(e),r(e)]}}(e),!0),mounts:(e,t)=>l5(e,t,!1)},shaped:{tubes:(e,t)=>c5(e,t,function(e){let t=t8([...o5(e)?[[0,.0195],[.14,.0195],[.3,.0335]]:[[0,.0365],[.2,.0355]],[.55,.0312],[.86,.0268],[.96,.0238],[1,.0245]]),n=t8([[0,.027],[.2,.0262],[.5,.0272],[.84,.0265],[.93,.0242],[1,.0235]]),r=t8([[0,.0178],[.12,.0168],[.45,.0212],[.9,.0222],[1,.0245]]),i=t8([[0,.0178],[.14,.0148],[.5,.0152],[.88,.018],[1,.0225]]),a=t8([[0,o5(e)?.0195:.0285],[.06,.0194],[.3,.0198],[.8,.0205],[1,.0185]]),o=t8([[0,.0215],[.2,.0176],[.5,.0172],[.9,.0172],[1,.0176]]);return{down:e=>[t(e),n(e),2.9],top:e=>[r(e),i(e),2.7],seat:e=>[a(e),o(e),2.4]}}(e),!1),mounts:(e,t)=>l5(e,t,!0)}},d5=.42,f5=(e,t,n,r)=>E6(gb(e,Math.max(t,d5)),gb(e,n),.0155,r.link);function p5(e,t,n,r,i,a){let o=gb(e,r),s=G(0,0,1),c=o.clone().add(G(-.002,.0045)),l=[f5(e,n,r,t)];l.push(J(o.clone().addScaledVector(e.seatDir,-.0125),o.clone().addScaledVector(e.seatDir,-.001),[[0,.0155],[.005,.0172],[.0085,.0172],[.0115,.0135]],t.link,32)),l.push(q(e8([c.clone().setZ(-.0275),c.clone().setZ(-.02),c.clone().setZ(.02),c.clone().setZ(.0275)],12),()=>[.0165,.0046,3.2],G(1,0),t.link,20));for(let e of[-1,1])l.push(q([c.clone().add(G(-.018,.0062,e*.022)),c.clone().add(G(.018,.0062,e*.022))],()=>[.0058,.0032,3.4],s,t.link,14));for(let e of[-1,1]){let n=c.clone().add(G(e*.0185,-.0045));l.push(E6(n,n.clone().add(G(0,.0125)),.0024,t.hardware,!0),i8(n,G(0,-1),.0042,.0042,t.hardware))}for(let e of[-.022,.022])l.push(q(e8([G(o.x+i,o.y+.0185,e*1.55),G(o.x+i+.016,o.y+.0125,e*1.35),G(o.x-.05,o.y+.0075,e),G(o.x+.045,o.y+.0075,e),G(o.x+a-.02,o.y+.0135,e*.55),G(o.x+a,o.y+.0185,e*.32)],34),()=>[.0035,.0035],s,t.hardware,12));return l}function m5(e,t,n,r){let i=gb(e,n).add(G(-.01,.0265)),a=G(0,0,1),o=e=>.3*e+.35*(1-Math.cos(Math.PI*e)),s=e8(r.spine.map(([e,t])=>i.clone().add(G(e,t))),300),c=Array.from({length:39},(e,t)=>s[Math.round(o(t/38)*300)]),l=e=>{let t=Math.min(e/.13,1),n=Math.min((1-e)/.055,1);return Math.max(Math.sqrt(1-(1-t)**2.6)*Math.sqrt(1-(1-n)**2),.06)},[u,d]=[t8(r.wide),t8(r.deep)],[f,p]=[e=>u(o(e))*l(o(e)),e=>d(o(e))*l(o(e))**.7];return[q(c,e=>[f(e),p(e),r.round],a,t.saddle,32,(e,t)=>{let n=c[Math.round(t*38)],i=Math.abs(e.z)/Math.max(f(t),.001);if(e.y>n.y){e.y-=.0062*i**2.2*Math.min(f(t)/.05,1);let n=Math.exp(-((e.z/.0072)**2))*r.channel*Math.sin(Math.PI*Math.min(Math.max((o(t)-.1)/.78,0),1))**.6;e.y-=n}}),q(c.map(e=>e.clone().add(G(0,-.0052))),e=>[f(e)*.975+4e-4,p(e)*.72,r.round],a,t.link,24)]}var h5={usual:{build:(e,t,n,r)=>n8([...p5(e,t,n,r,-.098,.088),...m5(e,t,r,{wide:[[0,.06],[.12,.066],[.3,.063],[.6,.032],[.92,.0215],[1,.019]],deep:[[0,.013],[.14,.014],[.6,.0142],[.92,.012],[1,.0115]],spine:[[-.13,8e-4],[-.06,0],[.02,-.0015],[.126,-.003]],channel:.0012,round:2.25})])},shaped:{build:(e,t,n,r)=>n8([...p5(e,t,n,r,-.1,.092),...m5(e,t,r,{wide:[[0,.064],[.12,.0705],[.28,.0665],[.55,.0315],[.92,.0205],[1,.018]],deep:[[0,.0115],[.14,.0122],[.6,.0132],[.92,.0115],[1,.011]],spine:[[-.136,.0045],[-.07,.0015],[.02,-.0025],[.13,-.0035]],channel:.0042,round:2.6})])}},g5=e=>Math.max(e.long-e.stroke-(e.coil?.04:.0225),e.long*.35),_5=.05,v5=.042,y5=.0049,b5=.0248,x5=6.6,S5=(e,t=0,n=0)=>G(t,e,n),C5=e=>[J(S5(0,0,-.0105),S5(0,0,.0105),[[0,.0108],[.0014,.0124],[.0196,.0124],[.021,.0108]],e.shock,28),J(S5(0,0,-.0155),S5(0,0,.0155),[[0,.0082],[.0052,.0082],[.0258,.0082],[.031,.0082]],e.hardware,24)],w5=(e,t,n=36,r=0)=>{let i=e[0][0];return J(S5(i,r),S5(i+1,r),e.map(([e,t])=>[e-i,t]),t,n)},T5={usual:{can(e,t){let n=g5(e),r=[...C5(t)];if(e.coil){r.push(w5([[.008,.0125],[.013,.0205],[.036,.0205],[.039,.0178],[n-.006,.0178],[n-.004,.019],[n-.001,.019],[n,.0165]],t.shock));for(let e=.0415;e<Math.min(.078,n-.02);e+=.0026)r.push(w5([[e,.0178],[e+8e-4,.0186],[e+.0016,.0178]],t.hardware,24));r.push(w5([[.0405,.0225],[.0415,.0299],[.048,.0299],[.049,.0235],[.054000000000000006,.0205]],t.link,40));for(let e=0;e<10;e++){let n=e/10*Math.PI*2;r.push(E6(S5(.0417,.0299*Math.cos(n),.0299*Math.sin(n)),S5(.0478,.0299*Math.cos(n),.0299*Math.sin(n)),.0017,t.link,!0))}}else{r.push(w5([[.008,.0125],[.012,.0195],[.03,.0195],[.0305,.0225],[.0325,.0242],[.0405,.0242],[.041,.0236],[n-.0125,.0236],[n-.012,.0243],[n-.002,.0243],[n,.0222]],t.shock,44));for(let e of[.0465,n-.017])r.push(w5([[e,.0236],[e+1e-4,.0239],[e+.0012,.0239],[e+.0013,.0236]],t.bolt,44));r.push(w5([[n-5e-4,.0205],[n+.0015,.0202],[n+.0032,.0174]],t.rubber,36));let e=S5(.0225,0,-.018);r.push(J(e,S5(.0225,0,-.0275),[[0,.0048],[.0075,.0048],[.0095,.0038]],t.hardware,14))}if(e.side){let i=e.side*(e.coil?.0485:.045),a=Math.min(n*.72,.088);for(let n of[.0165,.0235,.0305])r.push(J(S5(n,e.side*.008),S5(n,i),[[0,.0105],[Math.abs(i)-.008,.0105]],t.shock,16));r.push(w5([[.011,.0135],[.0125,.0155],[.0365,.0155],[.037,.0148],[a-.007,.0148],[a-.0065,.0156],[a-.001,.0156],[a,.0142]],t.shock,32,i)),r.push(w5([[a-5e-4,.0062],[a+.0035,.0062],[a+.0045,.005]],t.hardware,16,i)),r.push(w5([[.0425,.0148],[.0426,.0151],[.0436,.0151],[.0437,.0148]],t.bolt,32,i));let o=S5(.0115,i);r.push(J(o,S5(.0025,i),[[0,.0088],[.0055,.0088],[.0055,.0058],[.009,.0052]],t.bolt,14)),r.push(J(S5(.0235,i,-.0135),S5(.0235,i,-.0215),[[0,.0078],[.0062,.0078],[.008,.0062]],t.hardware,18),E6(S5(.0235,i,-.0205),S5(.0395,i+e.side*.004,-.0215),.0021,t.hardware,!0))}else r.push(J(S5(.0225,0,.018),S5(.0225,0,.0265),[[0,.0088],[.006,.0088],[.0085,.0072]],t.bolt,18),E6(S5(.0225,0,.0245),S5(.037,.004,.0262),.0019,t.hardware,!0));return n8(r)},shaft(e,t){let n=-(e.long-g5(e)+.018),r=[...C5(t)];return e.coil?(r.push(w5([[n,.0068],[-.012,.0068]],t.steel,24)),r.push(w5([[-.0415,.0205],[-.0408,.0299],[-.0362,.0299],[-.042+.0072,.0215],[-.042+.013,.0145],[-.0085,.0128]],t.link,40)),r.push(w5([[-.0585,.0095],[-.0565,.0125],[-.042-.01,.0125],[-.0505,.0108],[-.048,.0135],[-.0414,.0135]],t.rubber,28))):r.push(w5([[n,.0168],[-.0165,.0168]],t.stanchion,36),w5([[-.0185,.0168],[-.0175,.0202],[-.0135,.0202],[-.0085,.0128]],t.shock,36)),r.push(i8(S5(-.0125,0,.0108),G(0,0,1),.0034,.0022,t.bolt)),n8(r)}}},E5=class{mesh;long=-1;rows=Math.round(x5*22);around=9;constructor(e){let[t,n]=[this.rows+1,this.around+1],r=new Ef;for(let[e,i]of[[`position`,3],[`normal`,3],[`uv`,2]])r.setAttribute(e,new lf(new Float32Array(t*n*i),i));let i=[];for(let e=0;e<t-1;e++)for(let t=0;t<n-1;t++){let r=e*n+t;i.push(r,r+1,r+n,r+1,r+n+1,r+n)}r.setIndex(i),this.mesh=wb(new nm(r,e.spring)),this.mesh.castShadow=this.mesh.receiveShadow=!0,this.mesh.frustumCulled=!1,this.set(.15),S6(r)}set(e){if(Math.abs(e-this.long)<2e-5)return;this.long=e;let t=this.mesh.geometry,[n,r]=[t.getAttribute(`position`),t.getAttribute(`normal`)],i=Math.max(e-2*y5,.01),a=e=>e<.11?e*e/.22/.89:e>.89?1-(1-e)*(1-e)/.22/.89:(e-.055)/.89,o=0;for(let e=0;e<=this.rows;e++){let t=e/this.rows,s=t*x5*Math.PI*2,[c,l]=[Math.cos(s),Math.sin(s)],u=y5+i*a(t);for(let e=0;e<=this.around;e++,o++){let t=e/this.around*Math.PI*2,[i,a]=[Math.cos(t),Math.sin(t)];n.setXYZ(o,(b5+y5*i)*c,u+y5*a,(b5+y5*i)*l),r.setXYZ(o,i*c,a,i*l)}}n.needsUpdate=r.needsUpdate=!0}},e7=class{group=new bu;can=new bu;shaft=new bu;coil;ring;mouth;flipped;size;way=G(0,1);turn=new xc;constructor(e,t,n,r,i,a,o){let s=n.distanceTo(r),c=xb(t),l={room:-1,flipped:!1,side:1};for(let e of[!1,!0])for(let t of[1,-1]){let[i,o]=e?[r,n]:[n,r],s=o.clone().sub(i).normalize(),u=G(s.y,-s.x).multiplyScalar(t*(a?.0485:.045)),d=1/0;for(let e of[.012,.035,.06,.085]){let t=i.clone().addScaledVector(s,e).add(u);d=Math.min(d,a5(c,t).distanceTo(t))}d>l.room+(e?.012:0)&&(l={room:d,flipped:e,side:t})}this.flipped=l.flipped,this.size={long:s,stroke:i,coil:a,side:i>.046&&l.room>.036?l.side:0},this.mouth=g5(this.size),this.can.add(...e.can(this.size,o)),this.shaft.add(...e.shaft(this.size,o)),this.coil=a?new E5(o):null,this.ring=a?null:wb(new nm(S6(new e_(.0178,.0013,8,32).rotateX(Math.PI/2)),o.bolt)),this.group.add(this.can,this.shaft),this.coil&&this.can.add(this.coil.mesh),this.ring&&this.can.add(this.ring)}place(e,t,n=0){let[r,i]=this.flipped?[t,e]:[e,t];this.way.subVectors(i,r);let a=this.way.length();this.turn.setFromAxisAngle(t7,Math.atan2(this.way.y,this.way.x)-Math.PI/2),this.can.position.copy(r),this.shaft.position.copy(i),this.can.quaternion.copy(this.turn),this.shaft.quaternion.copy(this.turn),this.coil&&(this.coil.mesh.position.set(0,_5,0),this.coil.set(a-_5-v5)),this.ring&&this.ring.position.set(0,Math.min(this.mouth+.0046+Math.max(n-(this.size.long-a),0),a-.0195),0)}},t7=G(0,0,1),n7=.016,r7=.145,i7=.17,a7=.052;function o7(e,t){let n=[.05,.0475],r=.013,i=[[-n[0]+r,-n[1]],[n[0]-r,-n[1]],[n[0],-n[1]+r],[n[0]-.003,0],[n[0],n[1]-r],[n[0]-r,n[1]],[-n[0]+r,n[1]],[-n[0],n[1]-r],[-n[0]+.003,0],[-n[0],-n[1]+r]],a=[-1,1].flatMap(e=>[-1,1].map(t=>{let[n,r]=[e*.0145,e*.0405],[i,a]=[t*.0045,t*.0385];return[[n,i],[r,i],[r,a*.78],[r*.8,a],[n,a]]})),[o,s]=[new bu,new bu];o.add(c8(i,a,n7,0,e.link,.0014)),o.add(J(G(0,-n[1]-.0035),G(0,n[1]),[[0,.0066],[.0035,.0066],[.0035,.0078],[n[1]*2+.002,.0078],[n[1]*2+.0035,.0066]],e.link,20));for(let t of[-1,1])for(let[n,r]of[[.0455,.022],[.0455,-.022],[.032,.0425],[.032,-.0425],[.0455,.004],[-.0455,.022],[-.0455,-.022],[-.032,.0425],[-.032,-.0425],[-.0455,-.004]])s.add(J(G(n,r,t*.0072),G(n,r,t*.0099),[[0,.0021],[8e-4,.0021],[8e-4,.0016],[.0027,.0014]],e.link,7));for(let e of[o,s])e.rotation.x=Math.PI/2,t<0&&(e.rotation.y=Math.PI);let c=n8([o])[0];return c.add(...n8([s])),c.name=t>0?`Right pedal`:`Left pedal`,c.position.set(t*i7,0,t*r7),c}function s7(e,t,n,r){let i=[...function(e,t,n){let r=hb(e.spec.ring)*K,i=r-.0125,a=[],o=Math.PI*2/n,s=.0052;for(let e=0;e<n;e++){let[t,n]=[e*o,(e+1)*o],r=(e,t,n)=>Array.from({length:7},(r,i)=>{let a=t+(n-t)*i/6;return[e*Math.cos(a),e*Math.sin(a)]}),[c,l]=[i-.001,.0285];a.push([...r(c,t+s/c+.03,n-s/c-.03),...r(l,n-s/l,t+s/l)])}let c=[c8(d8(e.spec.ring,1.25),[s8(0,0,i,48)],.0021,a7,t.chain,4e-4),c8(s8(0,0,r-.0058,56),[s8(0,0,i-.001,48)],.0036,a7,t.chain,4e-4),c8(s8(0,0,i+.0015,56),a,.0042,.053399999999999996,t.link,9e-4)];for(let e=0;e<n;e++){let n=(e+.5)*o;for(let e of[-1,1]){let r=n+e*.5*o;e>0&&c.push(i8(G((i-.0035)*Math.cos(r),(i-.0035)*Math.sin(r),.0552),G(0,0,1),.0037,.0016,t.bolt))}}return c.push(J(G(0,0,a7),G(0,0,.074),[[0,.0245],[.004,.0245],[.0075,.0195],[.022,.0182]],t.link,36)),c}(e,t,r),eb(0,0,.0125,.182,t.hardware)],[a,o]=[t8(n.wide),t8(n.thick)],s=[];for(let e of[-1,1]){let r=t=>e*(.0825+.0075*t),c=Array.from({length:25},(t,n)=>G(e*(-.0175+n/24*.2015),0,r(n/24)));i.push(q(c,e=>[a(e),o(e),n.square],G(0,1,0),t.link,28));let l=t=>r((t+.0175)/.2015)+e*(o((t+.0175)/.2015)-2e-4);if(n.groove){let s=c8(u8([e*.044,0],[e*.133,0],.0062,6),[],.0011,l(.0885),t.shock,3e-4);s.rotation.y=-Math.atan2(.0075,i7)*e*.4,i.push(s);let c=Array.from({length:9},(t,n)=>G(e*(.1645+n/8*.0205),0,r(1)));i.push(q(c,e=>[(a(.94)+.0014)*(1-.42*e**4),o(.94)+.0012-.0022*e**4,n.square],G(0,1,0),t.rubber,28))}let u=G(0,0,e),d=G(0,0,l(0));i.push(J(d.clone().addScaledVector(u,-.002),d.clone().addScaledVector(u,.0016),[[0,.0122],[.003,.0122],[.0036,.0112]],t.hardware,28),J(d.clone().addScaledVector(u,.001),d.clone().addScaledVector(u,.0032),[[0,.0086],[.0015,.0086],[.0022,.0078],[.0022,.0046],[4e-4,.0042]],t.bolt,24)),i.push(J(G(e*i7,0,e*.078),G(e*i7,0,e*.098),[[0,.0062],[.0175,.0062],[.0175,.0084],[.02,.0084]],t.hardware,20));let f=o7(t,e);i.push(f),s.push(f)}return i.push(a8(0,0,.0445,.0508,.0225,.0125,t.hardware,32)),{all:n8(i),pedals:s}}var c7={usual:{build:(e,t)=>s7(e,t,{wide:[[0,.0145],[.1,.0182],[.3,.0138],[.8,.0115],[.92,.0138],[1,.0095]],thick:[[0,.0088],[.5,.0068],[1,.0072]],square:2.8,groove:!1},4)},forged:{build:(e,t)=>s7(e,t,{wide:[[0,.0165],[.1,.0212],[.32,.0162],[.78,.0132],[.92,.0152],[1,.0105]],thick:[[0,.0098],[.5,.0078],[1,.008]],square:3.4,groove:!0},8)}},l7=e=>{let t=e.compiled,n=({body:e,x:t,y:n})=>({body:e,x:t,y:n});return t&&e.n>1?{n:e.n,nb:e.nb,travel:e.travel,pose:e.pose,axle:n(t.axle),shock:[n(t.shockA),n(t.shockB)],...t.idler?{idler:{...n(t.idler),r:t.idler.r}}:{}}:null};function u7(e,t,n){if(n<0)return[0,0,0];let r=(e.travel[1]-e.travel[0])*K,i=Math.min(Math.max(t/r,0),e.n-1),a=Math.min(Math.floor(i),e.n-2),o=t=>e.pose[(a*e.nb+n)*3+t]*(1-(i-a))+e.pose[((a+1)*e.nb+n)*3+t]*(i-a);return[o(0)*K,o(1)*K,o(2)]}function d7(e,t,n,r,i){let[a,o,s]=u7(e,t,n),[c,l]=[Math.cos(s),Math.sin(s)];return[(c*r-l*i)*K+a,(l*r+c*i)*K+o]}var f7=(e,t)=>d7(e,t,e.axle.body,e.axle.x,e.axle.y),p7=(e,t)=>[e.front.axleX*K-t*e.front.steerX,e.front.axleY*K-t*e.front.steerY],m7=e=>e.travel[e.n-1]*K;function h7(e,t,n,r){let[i,a]=f7(t,n),[o,s]=p7(e,r),[c,l]=[o-i,s-a],u=Math.asin((e.wheelF-e.wheelR)*K/Math.hypot(c,l))-Math.atan2(l,c),[d,f]=[Math.cos(u),Math.sin(u)];return{x:-(d*(i+o)-f*(a+s))/2,y:e.wheelR*K-(f*i+d*a),pitch:u}}var g7=.6,_7=.0035,v7=.005,y7=.002,b7=.0015,x7=.18,S7={"rear-frame":`Rear tire to the frame`,"rear-links":`Rear tire to the moving parts`,"rear-saddle":`Rear tire to the lowered saddle`,"rear-shock":`Rear tire to the shock`,"front-fork":`Front tire to the fork`,"front-frame":`Front tire to the frame`,turn:`Bars and fork to the frame, turning`,post:`Room for the post in the seat tube`,"shock-frame":`Shock to the frame`,"shock-links":`Shock to the moving parts`,"links-frame":`Moving parts to the frame`,"links-links":`Moving parts to each other`,cranks:`Cranks to the frame and moving parts`,idler:`Idler to the shock and moving parts`},C7={"rear-frame":[`frame`],"rear-links":[`links`],"rear-saddle":[`saddle`],"front-fork":[`fork`,`cockpit`],"front-frame":[`frame`],turn:[`frame`,`fork`,`cockpit`],"rear-shock":[`shock`],post:[`frame`,`links`,`shock`],"shock-frame":[`frame`,`shock`],"shock-links":[`links`,`shock`],"links-frame":[`frame`,`links`],"links-links":[`links`],cranks:[`frame`,`links`,`cranks`],idler:[`links`,`shock`]},w7=[`turn`,`shock-frame`,`shock-links`,`links-frame`,`links-links`,`cranks`,`idler`],T7=e=>e===`turn`?_7:e===`post`?x7:e===`rear-links`?0:w7.includes(e)?b7:.003;function E7(e,t=v7){let n=[],[r,i,a,o,s,c]=Array.from({length:6},()=>new H),l=new _l,u=new Set,d=(e,t,r)=>{let i=(Math.round(e/y7)+4096)*67108864+(Math.round(t/y7)+4096)*8192+Math.round(r/y7)+4096;u.has(i)||(u.add(i),n.push(e,t,r))};for(let n of e)n.updateMatrixWorld(!0),n.traverse(e=>{if(!e.isMesh)return;let n=e.geometry.getAttribute(`position`),u=e.geometry.getIndex(),f=u?u.count:n.count;for(let p=0;p<(e.isInstancedMesh?e.count:1);p++){if(l.copy(e.matrixWorld),e.isInstancedMesh){let t=new _l;e.getMatrixAt(p,t),l.multiply(t)}for(let e=0;e+2<f;e+=3){let[f,p,m]=u?[u.getX(e),u.getX(e+1),u.getX(e+2)]:[e,e+1,e+2];r.fromBufferAttribute(n,f).applyMatrix4(l),i.fromBufferAttribute(n,p).applyMatrix4(l),a.fromBufferAttribute(n,m).applyMatrix4(l);let[h,g,_]=[r.distanceTo(i),i.distanceTo(a),a.distanceTo(r)],[v,y,b]=h>=g&&h>=_?[r,i,a]:g>=_?[i,a,r]:[a,r,i],x=Math.max(h,g,_),S=Math.max(1,Math.ceil(x/t));s.subVectors(y,v);let C=x>0?Math.min(Math.max(o.subVectors(b,v).dot(s)/(x*x),.001),.999):.5;for(let e=0;e<=S;e++){let n=e/S,r=o.copy(v).addScaledVector(s,n),i=n<C?n/C:(1-n)/(1-C);d(r.x,r.y,r.z),c.copy(v).addScaledVector(s,C),c.subVectors(b,c).multiplyScalar(i);let a=c.length(),l=Math.ceil(a/t);for(let e=1;e<=l;e++)d(r.x+c.x*e/l,r.y+c.y*e/l,r.z+c.z*e/l)}}}});return Float32Array.from(n)}var e9=.5687;function t9(e,t=tb()){let n=xb(e),r=Cb(u5,e,`frame`),i=Cb(rx,e,`fork`),a=Cb(r5,e,`links`),o=o9.get(e),s=e.nodes.filter(t=>t.id!==e.axleNode&&t.bodies.length===1).map(e=>new H(e.x*K,e.y*K,0)),c=o?.shock??(s.length===2?s:null),l={spec:e,points:n,metal:t.frame,frame:[...r.tubes(n,t),...r.mounts(n,t)],saddle:Cb(h5,e,`saddle`).build(n,t,.387-.15,e9),upper:i.upper(n,t),bar:Cb(sx,e,`cockpit`).bar(n,t,.78),lowers:i.lowers(n,t),links:e.bodies.map(e=>a.body(n,t,e)),cranks:Cb(c7,e,`cranks`).build(n,t).all,shock:o?.stroke&&c?new e7(Cb(T5,e,`shock`),e,c[0],c[1],o.stroke*K,!!o.coil,t):null};return{...l,free:()=>{for(let e of[l.frame,l.saddle,l.upper,l.bar,l.lowers,l.cranks,...l.links,l.shock?[l.shock.group]:[]].flat())Tb(e);for(let e of Object.values(t))e.dispose()}}}var n9=Array.from({length:17},(e,t)=>t/16),r9=[0,.25,.5,.75,1],i9=[0,.15,.3,.45,.6,.8,1].flatMap(e=>e?[e*g7,-e*g7]:[0]);function a9(e,t){let{spec:n,points:r}=e,i={s:0,f:0,steer:0},a=Object.fromEntries(Object.keys(S7).map(e=>[e,{id:e,gap:1/0,at:i}])),o=(e,t,n,r,i,o)=>{t<a[e].gap&&(a[e]={id:e,gap:t,at:{s:n,f:r,steer:i},...o?{spot:o}:{}})},s=0,c=e=>[e[s],e[s+1],e[s+2]],l=(e,t,n,r,i)=>{let a=i/2,o=r-a,c=1/0;for(let r=0;r<e.length;r+=3){let i=Math.hypot(Math.hypot(e[r]-t,e[r+1]-n)-o,e[r+2])-a;i<c&&(c=i,s=r)}return c},u=E7(e.frame),d=E7(e.saddle).reduce((e,t,n,i)=>(n%3==0&&(i[n]-r.seatTop.x)*r.seatDir.x+(i[n+1]-r.seatTop.y)*r.seatDir.y>0&&e.push(i[n],i[n+1],i[n+2]),e),[]),f=e.links.map(e=>E7(e)),p=m7(t),m=new Float32Array(Math.max(3,...f.map(e=>e.length)));for(let e of n9){let[r,i]=f7(t,e*p);o(`rear-frame`,l(u,r,i,n.wheelR*K,n.tireR*K),e,0,0,c(u)),o(`rear-saddle`,l(d,r,i,n.wheelR*K,n.tireR*K),e,0,0,c(d)),f.forEach((a,s)=>{let[u,d,f]=u7(t,e*p,s),[h,g]=[Math.cos(f),Math.sin(f)];for(let e=0;e<a.length;e+=3)m[e]=h*a[e]-g*a[e+1]+u,m[e+1]=g*a[e]+h*a[e+1]+d,m[e+2]=a[e+2];o(`rear-links`,l(m.subarray(0,a.length),r,i,n.wheelR*K,n.tireR*K),e,0,0,c(m))})}let h=E7(e.lowers),g=E7([...e.upper,...e.bar]),{axle:_,steer:v,headTop:y}=r,b=n.wheelF*K,x=n.tireF*K;o(`front-fork`,l(h,_.x,_.y,b,x),0,0,0);let S=s9(e);for(let e of r9)o(`front-fork`,l(g,_.x-v.x*e*S,_.y-v.y*e*S,b,x),0,e,0);let C=new H,w=new Float32Array(u.length),T=new xc;for(let e of i9){T.setFromAxisAngle(v,-e);for(let e=0;e<u.length;e+=3)C.set(u[e],u[e+1],u[e+2]).sub(y).applyQuaternion(T).add(y),w[e]=C.x,w[e+1]=C.y,w[e+2]=C.z;for(let t of r9)o(`front-frame`,l(w,_.x-v.x*t*S,_.y-v.y*t*S,b,x),0,t,e)}let{gap:E,turn:D,f:O}=function(e,t){let{steer:n,headTop:r,headLow:i}=e.points,a=r.distanceTo(i),o=new H,s=e=>{let t=[];for(let i=0;i<e.length;i+=3){o.set(e[i],e[i+1],e[i+2]).sub(r);let s=o.dot(n);o.addScaledVector(n,-s).length()<.036&&s>-.05&&s<a+.05||t.push(e[i],e[i+1],e[i+2])}return t},c=(e,t,n)=>(Math.floor(e/c9)+512)*1048576+(Math.floor(t/c9)+512)*1024+(Math.floor(n/c9)+512),l=new Map,u=s(E7(e.frame));for(let e=0;e<u.length;e+=3){let t=c(u[e],u[e+1],u[e+2]),n=l.get(t);n?n.push(e):l.set(t,[e])}let d=s(E7([...e.upper,...e.bar])),f=s(E7(e.lowers)),p={gap:c9,turn:0,f:0},m=new xc,h=(e,i,a)=>{for(let s=0;s<e.length;s+=3){o.set(e[s],e[s+1],e[s+2]).addScaledVector(n,-a*t).sub(r).applyQuaternion(m).add(r);for(let e=-1;e<=1;e++)for(let t=-1;t<=1;t++)for(let n=-1;n<=1;n++)for(let r of l.get(c(o.x+e*c9,o.y+t*c9,o.z+n*c9))??[]){let e=Math.hypot(u[r]-o.x,u[r+1]-o.y,u[r+2]-o.z);e<p.gap&&(p={gap:e,turn:i,f:a})}}};for(let e of i9){m.setFromAxisAngle(n,e),h(d,e,0);for(let t of[0,.5,1])h(f,e,t)}return p}(e,S);return o(`turn`,E,0,O,D),function(e,t,n){let{spec:r,points:i,shock:a}=e,o=m7(t),s=E7(e.frame,.004),c=e.links.map(e=>E7(e,.004)),l=(e,n,r)=>d7(t,n,r,e.x,e.y),u=(e,t)=>r.nodes.filter(n=>n.bodies.includes(e)&&n.bodies.includes(t)),d=(e,t,n,r=u9)=>e.every(([e,i])=>Math.hypot(e-t,i-n)>r),f=new l9(s),p=i.seatTop.distanceTo(i.seatFoot),m={up:vb(i)?.high??.16,s:0,spot:void 0},h=(e,t,r,a)=>{let o=_b(i,e,t);o.up>=p-.012&&o.up<.5186999999999999&&Math.hypot(o.ahead,r)<.0151?n(`post`,-.001,a,[e,t,r]):g(e,t,r,a)},g=(e,t,n,r)=>{let a=_b(i,e,t);a.up>m.up&&a.up<p-.012&&Math.hypot(a.ahead,n)<.0151&&(m.up=a.up,m.s=r,m.spot=[e,t,n])},_=E7(e.frame.filter(t=>t.material!==e.metal),.004);for(let e=0;e<_.length;e+=3)g(_[e],_[e+1],_[e+2],0);let v=new Set,y=E7(e.cranks,.0018),b=(e,t)=>Math.round(e/.002)*1024+Math.round(t/.002)+512;for(let e=0;e<y.length;e+=3){let t=Math.hypot(y[e],y[e+1]);t>.034&&v.add(b(t,y[e+2]))}let x=(e,t,r,i)=>{let a=Math.hypot(e,t);a>.034&&a<.19&&v.has(b(a,r))&&n(`cranks`,0,i,[e,t,r])};for(let e=0;e<s.length;e+=3)x(s[e],s[e+1],s[e+2],0);for(let e of d9){let i=e*o,s=c.map((e,n)=>{let[r,a,o]=u7(t,i,n),[s,c]=[Math.cos(o),Math.sin(o)],l=new Float32Array(e.length);for(let t=0;t<e.length;t+=3)l[t]=s*e[t]-c*e[t+1]+r,l[t+1]=c*e[t]+s*e[t+1]+a,l[t+2]=e[t+2];return l});s.forEach((t,i)=>{let a=r.bodies[i],o=u(a,pb).map(e=>[e.x*K,e.y*K]),s=c9,c=0;for(let n=0;n<t.length;n+=3){if(h(t[n],t[n+1],t[n+2],e),x(t[n],t[n+1],t[n+2],e),!d(o,t[n],t[n+1]))continue;let r=f.to(t[n],t[n+1],t[n+2],s);r<s&&(s=r,c=n)}n(`links-frame`,s,e,[t[c],t[c+1],t[c+2]])});let[p,m]=f7(t,i),g=s.map(e=>new l9(e));for(let t=0;t<s.length;t++)for(let a=t+1;a<s.length;a++){let o=[...u(r.bodies[t],r.bodies[a]).map(e=>l(e,i,t)),[p,m]],c=s[t],f=c9,h=0;for(let e=0;e<c.length;e+=3){if(!d(o,c[e],c[e+1]))continue;let t=g[a].to(c[e],c[e+1],c[e+2],f);t<f&&(f=t,h=e)}n(`links-links`,f,e,[c[h],c[h+1],c[h+2]])}let _=t.shock?.map(e=>({body:e.body,at:l(e,i,e.body)}))??[];a&&t.shock&&a.place(new H(..._[0].at,0),new H(..._[1].at,0));let v=a&&t.shock?E7([a.group],.004):new Float32Array;if(t.idler){let{body:a,x:o,y:c,r:f}=t.idler,[p,m]=l(t.idler,i,a),h=a<0?pb:r.bodies[a],g=(t,r,i=t.length)=>{for(let a=0;a<i;a+=3){let i=t[a+2];i<.018||i>.055999999999999994||Math.hypot(t[a]-p,t[a+1]-m)<(i>.048499999999999995?f*.001+.003:.0095)&&d(r,t[a],t[a+1])&&n(`idler`,0,e,[t[a],t[a+1],i])}};s.forEach((e,t)=>{t!==a&&g(e,u(r.bodies[t],h).filter(e=>Math.hypot(e.x-o,e.y-c)<25).map(e=>l(e,i,t)))}),g(v,[]),n(`idler`,c9,0)}if(!v.length)continue;let y=_.filter(e=>e.body<0).map(e=>e.at),b=g.map((e,t)=>_.filter(e=>e.body===t||e.body>=0&&r.nodes.some(n=>n.bodies.includes(r.bodies[t])&&Math.hypot(l(n,i,t)[0]-e.at[0],l(n,i,t)[1]-e.at[1])<.001)).map(e=>e.at)),[S,C]=[r.tireR*K/2,(r.wheelR-r.tireR/2)*K],[w,T,E]=[c9*9,c9,c9],[D,O]=[0,0];for(let t=0;t<v.length;t+=3){h(v[t],v[t+1],v[t+2],e),x(v[t],v[t+1],v[t+2],e),w=Math.min(w,Math.hypot(Math.hypot(v[t]-p,v[t+1]-m)-C,v[t+2])-S);let n=d(y,v[t],v[t+1])?f.to(v[t],v[t+1],v[t+2],T):T;n<T&&(T=n,D=t);for(let[e,n]of g.entries()){if(!d(b[e],v[t],v[t+1]))continue;let r=n.to(v[t],v[t+1],v[t+2],E);r<E&&(E=r,O=t)}}n(`rear-shock`,w,e),n(`shock-frame`,T,e,[v[D],v[D+1],v[D+2]]),n(`shock-links`,E,e,[v[O],v[O+1],v[O+2]])}v.size&&(n(`cranks`,c9,0),n(`post`,p-m.up,m.s,m.spot))}(e,t,(e,t,n,r)=>o(e,t,n,0,0,r)),Object.values(a).filter(e=>e.gap<1/0)}var o9=new WeakMap,s9=e=>(o9.get(e.spec)?.forkTravel??150)*K,c9=.012,l9=class e{cells=new Map;p;constructor(t){this.p=t;for(let n=0;n<t.length;n+=3){let r=e.key(t[n],t[n+1],t[n+2]),i=this.cells.get(r);i?i.push(n):this.cells.set(r,[n])}}static key(e,t,n){return(Math.floor(e/c9)+512)*1048576+(Math.floor(t/c9)+512)*1024+(Math.floor(n/c9)+512)}to(t,n,r,i){let a=i,{p:o}=this;for(let i=-1;i<=1;i++)for(let s=-1;s<=1;s++)for(let c=-1;c<=1;c++)for(let l of this.cells.get(e.key(t+i*c9,n+s*c9,r+c*c9))??[])a=Math.min(a,Math.hypot(o[l]-t,o[l+1]-n,o[l+2]-r));return a}},u9=.03,d9=[0,.2,.4,.6,.8,1];function f9(e){return e.gap>=T7(e.id)?`ok`:e.id===`turn`||(e.id===`post`?e.gap>=.12:!w7.includes(e.id)&&e.gap>=0)?`tight`:`bad`}var p9=e=>{if(e.id===`turn`)return` with the bars turned ${Math.round(Math.abs(e.at.steer)*57.3)}°`;let t=e.id.startsWith(`front`),n=t?e.at.f:e.at.s,r=Math.abs(e.at.steer)>.01?` and the bars turned`:``,i=t?`fork`:`suspension`;return n>.97?` with the ${i} all the way in${r}`:n<.03?` with the ${i} all the way out${r}`:` partway through the travel${r}`},m9={turn:`The bars or fork touch the frame`,"shock-frame":`The shock goes through the frame`,"shock-links":`The shock goes through a moving part`,"links-frame":`A moving part goes through the frame`,"links-links":`Two moving parts go through each other`,cranks:`The cranks hit the frame or a moving part`,idler:`The idler goes through the shock or a moving part`};function h9(e,t=null){let n=xb(e),r=t?.idler&&t.idler.body<0?[{id:`idler`,x:t.idler.x,y:t.idler.y,bodies:[pb]}]:[];return[...e.nodes.filter(e=>e.bodies.includes(pb)),...r].flatMap(e=>{let t=G(e.x*K,e.y*K),r=Math.round(a5(n,t).distanceTo(t)*1e3);return r>115?[{node:e,off:r}]:[]})}function g9(e){let t=xb(e);return e.nodes.flatMap(e=>{let n=e.bodies.filter(e=>e!==`frame`&&!Tx(t,e).structural);return n.flatMap((r,i)=>n.slice(i+1).filter(e=>Cx(t,r)===Cx(t,e)).map(t=>({node:e,links:[r,t]})))})}function _9(e,t){let{front:n,linkage:r,wheels:i,tires:a,drivetrain:o}=e;return{headAngle:n.headAngle,seatAngle:n.seatAngle,forkOffset:n.forkOffset,front:t.front,nodes:r.nodes,bodies:r.bodies.map(e=>e.id),axleNode:r.axle,brakeBody:r.brake,wheelR:i.rear.radius,wheelF:i.front.radius,tireR:a.rear.width??61,tireF:a.front.width??61,ring:o.chainrings[o.refGear[0]]??32,cassette:o.cassette,look:e.look}}var v9=(e,t)=>{let n=l7(t);if(!n)return[];let r=t9(function(e,t,n){return o9.set(e,{...n,shock:t?.shock?t.shock.map(e=>new H(...d7(t,0,e.body,e.x,e.y),0)):void 0}),e}(_9(e,t),n,{forkTravel:e.front.forkTravel,stroke:e.shock.stroke,coil:e.shock.spring.type===`coil`}));try{return a9(r,n)}finally{r.free()}};function y9(e,t){let n=t.issues.map((e,t)=>({id:`kin-${e.code}-${t}`,level:e.level===`error`?`bad`:`note`,text:e.message,parts:e.code===`head-tube`?[`frame`]:[`links`,`shock`]})),r=l7(t);if(!r)return n;let i=_9(e,t),a=t=>(e.linkage.bodies.find(e=>e.id===t)?.name??`link`).toLowerCase();for(let{node:e,links:[t,r]}of g9(i))n.push({id:`stack-${e.id}`,level:`bad`,text:`The ${a(t)} and the ${a(r)} fill the same space at the pivot they share.`,parts:[`links`]});for(let{node:t,off:a}of h9(i,r))n.push({id:`miss-${t.id}`,level:`bad`,text:`The frame doesn't reach the ${(e.linkage.nodes.find(e=>e.id===t.id)?.name??`idler`).toLowerCase()}: it is ${a} mm from the nearest tube.`,parts:[`frame`,`links`]});return n}var b9={frame:{name:`Frame`,inText:`the frame`},links:{name:`Stays and links`,inText:`the stays and links`},fork:{name:`Fork`,inText:`the fork`},cockpit:{name:`Bar and stem`,inText:`the bar and stem`},saddle:{name:`Saddle`,inText:`the saddle`},wheels:{name:`Wheels`,inText:`the wheels`},cranks:{name:`Cranks and pedals`,inText:`the cranks and pedals`},shock:{name:`Shock`,inText:`the shock`}},x9={frame:[{id:`usual`,name:`Straight tubes`},{id:`shaped`,name:`Shaped tubes`}],links:[{id:`usual`,name:`Round stays`},{id:`shaped`,name:`Shaped stays`}],fork:[{id:`usual`,name:`Forged crown`},{id:`dual`,name:`Dual crown`}],cockpit:[{id:`usual`,name:`Riser bar`}],saddle:[{id:`usual`,name:`Simple`},{id:`shaped`,name:`Shaped`}],wheels:[{id:`usual`,name:`Slim rims`},{id:`deep`,name:`Deep rims`}],cranks:[{id:`usual`,name:`Straight arms`},{id:`forged`,name:`Forged arms`}],shock:[{id:`usual`,name:`Slim can`}]},S9=/^(frame|links|fork|cockpit|saddle|wheels|cranks|shock)-[0-9a-f]{12}$/,C9=e=>nb.flatMap(t=>{let n=e?.parts?.[t];return n&&S9.test(n)?[{part:t,name:n}]:[]}),w9=[{id:`frame`,name:`Frame`,color:`#1c6a78`,rough:.3,metal:.38,group:`Frame`},{id:`link`,name:`Links and post`,color:`#2a2f35`,rough:.4,metal:.85,group:`Frame`},{id:`fork`,name:`Fork`,color:`#2a2f35`,rough:.4,metal:.85,group:`Parts`},{id:`stanchion`,name:`Fork tubes`,color:`#8a6f4a`,rough:.16,metal:1,group:`Parts`},{id:`cockpit`,name:`Bar and stem`,color:`#2a2f35`,rough:.4,metal:.85,group:`Parts`},{id:`cranks`,name:`Cranks and pedals`,color:`#2a2f35`,rough:.4,metal:.85,group:`Parts`},{id:`saddle`,name:`Saddle`,color:`#15171a`,rough:.75,metal:0,group:`Parts`},{id:`rim`,name:`Rims and hubs`,color:`#1a1d21`,rough:.4,metal:.75,group:`Parts`},{id:`shock`,name:`Shock`,color:`#1e2227`,rough:.35,metal:.8,group:`Parts`},{id:`spring`,name:`Coil spring`,color:`#ff5a1f`,rough:.36,metal:.5,group:`Parts`},{id:`bolt`,name:`Bolts and pivots`,color:`#ff5a1f`,rough:.35,metal:.9,group:`Small things`},{id:`hardware`,name:`Axles`,color:`#8f979f`,rough:.3,metal:1,group:`Small things`},{id:`chain`,name:`Chain and cogs`,color:`#9aa1a8`,rough:.36,metal:1,group:`Small things`}],T9=[{id:`gloss`,name:`Gloss`,rough:.16,metal:.2},{id:`satin`,name:`Satin`,rough:.45,metal:.25},{id:`matte`,name:`Matte`,rough:.8,metal:.05},{id:`metal`,name:`Metal`,rough:.28,metal:.95}],E9=[{name:`Teal`,paint:{frame:{color:`#1c6a78`}}},{name:`Ember`,paint:{frame:{color:`#d8431a`,fade:`#3a1220`,rough:.22,metal:.3},bolt:{color:`#e9edf0`},stanchion:{color:`#1b1d20`,rough:.12,metal:1}}},{name:`Glacier`,paint:{frame:{color:`#dfe6ea`,fade:`#5fa9c4`,rough:.24,metal:.2},bolt:{color:`#1f6f8c`},stanchion:{color:`#20242a`,rough:.12,metal:1}}},{name:`Pine`,paint:{frame:{color:`#2f4a36`,rough:.6,metal:.15},bolt:{color:`#c79a4b`},rim:{color:`#101214`},saddle:{color:`#4a3426`,rough:.7}}},{name:`Raw`,paint:{frame:{color:`#a9afb5`,rough:.34,metal:1},link:{color:`#16181b`},bolt:{color:`#ff5a1f`}}},{name:`Midnight`,paint:{frame:{color:`#141a2e`,fade:`#3d2c63`,rough:.2,metal:.45},bolt:{color:`#8fa7ff`},stanchion:{color:`#17191d`,rough:.12,metal:1},shock:{color:`#2a2540`}}}],eS=(e,t,n,r,i,a,o)=>({key:`front.${e}`,name:t,unit:n,min:r,max:i,step:a,hint:o,get:t=>t.front[e],set:(t,n)=>({...t,front:{...t.front,[e]:n}})}),tS=[eS(`reach`,`Reach`,`mm`,380,540,1,`From the pedals forward to the top of the head tube`),eS(`stack`,`Stack`,`mm`,560,700,1,`From the pedals up to the top of the head tube`),eS(`headAngle`,`Head angle`,`°`,61,70,.1,`Lower is slacker`),eS(`seatAngle`,`Seat angle`,`°`,71,81,.1)],nS=[{...eS(`forkTravel`,`Travel`,`mm`,100,210,1,`The fork gets longer by as much as its travel grows`),set:(e,t)=>({...e,front:{...e.front,forkTravel:t,forkLength:Math.min(Math.max(e.front.forkLength+t-e.front.forkTravel,470),640)}})},eS(`forkLength`,`Axle to crown`,`mm`,470,640,1,`A longer fork shortens the head tube, because reach and stack stay as they are`),eS(`forkOffset`,`Offset`,`mm`,34,56,1)],rS=(e,t,n)=>{let[r,i,a]=ib[e];return{key:`bar.${e}`,name:t,unit:e===`sweep`?`°`:`mm`,min:r,max:i,step:e===`sweep`?.5:e===`width`?5:1,hint:n,get:t=>t.look?.bar?.[e]??a,set:(t,n)=>sS(t,t=>({...t,bar:{...t.bar,[e]:n}}))}},iS=[rS(`width`,`Width`),rS(`rise`,`Rise`),rS(`sweep`,`Backsweep`),rS(`stem`,`Stem length`)],aS=(e,t)=>({key:`tire.${e}`,name:t,unit:`mm`,min:54,max:68,step:1,get:t=>t.tires[e].width,set:(t,n)=>({...t,tires:{...t.tires,[e]:{...t.tires[e],width:n}}})}),oS=[aS(`front`,`Front tire`),aS(`rear`,`Rear tire`)];Object.fromEntries([...tS,...nS,...iS,...oS].map(e=>[e.key,e]));function sS(e,t){let{look:n,...r}=e,i=function(e){if(!ub(e))return;let t={};if(ub(e.paint)){let n={};for(let t of rb){let r=e.paint[t];if(!ub(r)||typeof r.color!=`string`||!cb.test(r.color))continue;let[i,a]=[db(r.rough),db(r.metal)],o=t===`frame`&&typeof r.fade==`string`&&cb.test(r.fade)?r.fade.toLowerCase():void 0;n[t]={color:r.color.toLowerCase(),...o&&{fade:o},...i!==void 0&&{rough:i},...a!==void 0&&{metal:a}}}Object.keys(n).length&&(t.paint=n)}if(ub(e.parts)){let n={};for(let t of nb){let r=e.parts[t];typeof r==`string`&&lb.test(r)&&(n[t]=r)}Object.keys(n).length&&(t.parts=n)}if(ub(e.bar)){let n={};for(let t of Object.keys(ib)){let r=e.bar[t],[i,a]=ib[t];typeof r==`number`&&Number.isFinite(r)&&(n[t]=Math.min(Math.max(r,i),a))}Object.keys(n).length&&(t.bar=n)}return Object.keys(t).length?t:void 0}(t(n??{}));if(i?.parts){for(let e of nb)i.parts[e]===`usual`&&delete i.parts[e];Object.keys(i.parts).length||delete i.parts}return i&&Object.keys(i).length?{...r,look:i}:r}var cS=(e,t,n)=>sS(e,e=>({...e,parts:{...e.parts,[t]:n}})),lS=(e,t,n)=>sS(e,e=>{let r={...e.paint};return n?r[t]=n:delete r[t],{...e,paint:r}}),uS={frame:`shaped`,links:`shaped`,saddle:`shaped`,wheels:`deep`,cranks:`forged`};function dS(e,t){return{...ar(e),name:t,look:{parts:{...uS}}}}var fS=(e,t)=>JSON.stringify(e)===JSON.stringify(t),pS=e=>String(e??``).replace(/\s+/g,` `).trim().slice(0,60),mS=e=>e.toLowerCase().normalize(`NFKD`).replace(/[^a-z0-9]+/g,`-`).replace(/^-+|-+$/g,``).slice(0,40)||`bike`,hS=`modulepreload`,gS={},_S={},vS=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw delete e[t],n});return e[t]=i,i},yS=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);r=function(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}(t.map(t=>{var r;t=function(e){return`/village/ride/demo/mountain-biker-labs/app/bike/`+e}(t,n);let i=(r=t,import.meta.resolve?new URL(import.meta.resolve(r)):new URL(r,import.meta.url)),o=i.pathname.endsWith(`.css`);return vS(gS,i.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}let t=o?e.styles:e.all,n=o?_S[i.href]:void 0;if(!n&&t.has(i.href))return;let r=document.createElement(`link`);if(r.rel=o?`stylesheet`:hS,o||(r.as=`script`),r.crossOrigin=``,r.href=i.href,a&&r.setAttribute(`nonce`,a),n&&delete _S[i.href],n?.isConnected?n.replaceWith(r):document.head.appendChild(r),o)return new Promise((e,t)=>{let n=a=>{r.removeEventListener(`load`,n),r.removeEventListener(`error`,n),a.type===`error`?(_S[i.href]=r,t(Error(`Unable to preload CSS for ${i}`))):e(a)};r.addEventListener(`load`,n),r.addEventListener(`error`,n)})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},bS=new Map;function xS(e,t){if(!S9.test(t)||!t.startsWith(`${e}-`))return Promise.resolve(!1);let n=bS.get(t);return n||(n=Promise.resolve(!1),bS.set(t,n)),n}async function SS(e){return(await Promise.all(C9(e).map(async({part:e,name:t})=>await xS(e,t)?null:e))).filter(e=>!!e)}var CS=typeof location<`u`&&/^[a-f0-9]{16}$/.test(new URLSearchParams(location.search).get(`transfer`)||``),wS=(e,t)=>{try{return(CS?sessionStorage:localStorage).getItem(`bike-lab:${e}`)??t}catch{return t}},TS=(e,t)=>{try{(CS?sessionStorage:localStorage).setItem(`bike-lab:${e}`,t)}catch{}},ES=dS(`horst-four-bar`,`Trail bike`),Y={ready:!1,web:!1,bikes:[],id:``,design:ES,base:ES,past:[],future:[],versions:[],made:[],tab:`start`,part:null,view:`quarter`,rear:0,fork:0,steer:0,rider:null,playing:!1,gaps:null,file:`saved`,claude:null,apps:[],sending:null,turns:[],log:!1,asking:!1,brain:wS(`brain`,`claude-opus-5-6`),effort:wS(`effort`,`medium`),toast:null},eC=new Set,tC=()=>Y,nC=e=>(eC.add(e),()=>void eC.delete(e));function X(e){let t=Y;Y={...Y,...e},t.design!==Y.design&&cC();for(let e of[...eC])e()}function Z(e){let[,t]=ge(0),n=e(Y),r=ve({pick:e,value:n});return r.current={pick:e,value:n},_e(()=>nC(()=>{Object.is(r.current.pick(Y),r.current.value)||t(e=>e+1)}),[]),n}var rC=(e,t,n=!1)=>X({toast:{text:e,tone:t,undo:n}}),iC=new WeakMap;function aC(e){let t=iC.get(e);return t||iC.set(e,t=ri(e,2)),t}var oC=e=>[...y9(e.design,aC(e.design)),...e.gaps?e.gaps.flatMap(e=>{let t=f9(e)===`ok`?null:e.id===`post`&&e.gap<0?`The shock or a moving part goes through the seatpost${p9(e)}.`:e.id===`post`?`The seatpost can only slide ${Math.round(e.gap*1e3)} mm into the frame${e.at.s>.03?`, because a moving part comes into the seat tube`:`, because something crosses the seat tube`}. It needs ${Math.round(x7*1e3)} mm.`:m9[e.id]?`${m9[e.id]}${p9(e)}.`:`${S7[e.id]}: ${e.gap<0?`it goes ${Math.max(1,Math.round(-e.gap*1e3))} mm into it`:`only ${(e.gap*1e3).toFixed(1)} mm of room`}${p9(e)}.`;return t?[{id:e.id,level:f9(e)===`bad`?`bad`:`note`,parts:C7[e.id],text:t}]:[]}):[]],sC=0;function cC(){clearTimeout(sC),sC=window.setTimeout(()=>{let{design:e}=Y;try{let t=v9(e,aC(e));Y.design===e&&X({gaps:t})}catch{X({gaps:null})}},260)}async function lC(e,t=`GET`,n){let r=await fetch(`/village/ride/demo/mountain-biker-labs/app/bike/api/${e}`,{method:t,headers:{"x-bike-lab":`1`,...n!==void 0&&{"content-type":`application/json`}},...n!==void 0&&{body:JSON.stringify(n)}}),i=await r.json().catch(()=>null);if(!r.ok||!i)throw Error(i?.error??`The lab's server didn't answer.`);return i}async function uC(e,t,n,r){let i=await fetch(`/village/ride/demo/mountain-biker-labs/app/bike/api/${e}`,{method:`POST`,headers:{"x-bike-lab":`1`,"content-type":`application/json`},body:JSON.stringify(t),signal:r});if(!i.ok||!i.body)throw Error((await i.json().catch(()=>null))?.error??`The lab's server didn't answer.`);let a=i.body.pipeThrough(new TextDecoderStream).getReader(),o=``;for(;;){let{done:e,value:t}=await a.read(),r;for(t&&(o+=t);(r=o.indexOf(`
`))>=0;){let e=o.slice(0,r);o=o.slice(r+1),e.trim()&&await n(JSON.parse(e))}if(e)return}}var dC=CS?`village.bike.workspace`:`pbl.bikes.v1`,fC=()=>{try{return(CS?sessionStorage:localStorage).setItem(dC,JSON.stringify(Y.bikes)),!0}catch{return!1}},pC=0,mC=null;async function hC(){clearTimeout(pC);let e=mC;if(mC=null,e)try{if(Y.web){if(!fC())throw Error()}else await lC(`bikes/${e.id}`,`PUT`,e.design);mC||X({file:`saved`})}catch{mC??=e,X({file:`failed`})}}function gC(e){let{id:t}=Y;mC={id:t,design:e},X({design:e,file:`saving`,bikes:Y.bikes.map(n=>n.id===t?{...n,design:e,changed:new Date().toISOString()}:n)}),clearTimeout(pC),pC=window.setTimeout(hC,450)}var _C=0,vC=()=>`g${++_C}`;function yC(e,t,n=vC()){let r=Y.design,i=t(r);if(i===r||fS(r,i))return;let a=Y.past.at(-1);X({past:a?.gesture===n?[...Y.past.slice(0,-1),{...a,after:i}]:[...Y.past,{label:e,before:r,after:i,gesture:n}].slice(-200),future:[]}),gC(i)}function bC(){let e=Y.past.at(-1);e&&!Y.asking&&(X({past:Y.past.slice(0,-1),future:[e,...Y.future],turns:Y.turns.map(t=>t.id===e.gesture?{...t,undone:!0}:t)}),SS(e.before.look).then(()=>gC(e.before)))}function xC(){let e=Y.future[0];e&&!Y.asking&&(X({past:[...Y.past,e],future:Y.future.slice(1),turns:Y.turns.map(t=>t.id===e.gesture?{...t,undone:!1}:t)}),SS(e.after.look).then(()=>gC(e.after)))}async function SC(e){let t=Y.bikes.find(t=>t.id===e);if(!t||Y.asking)return;await hC();let n=await SS(t.design.look);X({id:e,design:t.design,base:t.design,past:[],future:[],turns:[],log:!1,versions:[],gaps:null,part:null}),TS(`open`,e),n.length&&rC(`A shape this bike had is gone, so the usual one is shown: ${n.join(`, `)}.`,`bad`),await EC()}async function CC(e,t=!0){await hC();let n={...e,name:function(e,t){let n=new Set(t.map(e=>e.toLowerCase()));if(!n.has(e.toLowerCase()))return e;let r=e.replace(/ \d+$/,``);for(let e=2;;e++)if(!n.has(`${r} ${e}`.toLowerCase()))return`${r} ${e}`}(pS(e.name)||`Bike`,Y.bikes.map(e=>e.design.name))},r;if(Y.web){let e=mS(n.name),t=e;for(let n=2;Y.bikes.some(e=>e.id===t);n++)t=`${e}-${n}`;r={id:t,design:n,changed:new Date().toISOString()}}else r=await lC(`bikes`,`POST`,n);return X({bikes:[r,...Y.bikes]}),Y.web&&fC(),t&&await SC(r.id),r.id}async function wC(e){if(await hC(),Y.bikes.length<2)return rC(`This is the only bike here. Make another one first.`,`bad`);Y.web||await lC(`bikes/${e}`,`DELETE`),X({bikes:Y.bikes.filter(t=>t.id!==e)}),Y.web&&fC(),Y.id===e&&await SC(Y.bikes[0].id)}var TC=e=>`pbl.bikes.versions.${e}`;async function EC(){let{id:e}=Y;try{let t=Y.web?JSON.parse((CS?sessionStorage:localStorage).getItem(TC(e))??`[]`):await lC(`bikes/${e}/versions`);Y.id===e&&X({versions:t})}catch{}}async function ew(e){let{id:t,design:n}=Y;if(Y.web){let r=[{at:new Date().toISOString(),label:e,design:n},...Y.versions].slice(0,20);(CS?sessionStorage:localStorage).setItem(TC(t),JSON.stringify(r)),X({versions:r})}else{let r=await lC(`bikes/${t}/versions`,`POST`,{label:e,design:n});Y.id===t&&X({versions:r})}}async function tw(e){await SS(e.design.look),yC(`Back to “${e.label}”`,t=>({...e.design,name:t.name}))}var nw=async()=>{Y.web||X({apps:await lC(`apps`)})},rw=async()=>{Y.web||X({made:await lC(`shapes`)})},iw=e=>{X(e);for(let[t,n]of Object.entries(e))TS(t,n)};addEventListener(`pagehide`,()=>{if(!mC||Y.web)return void(mC&&fC());fetch(`/village/ride/demo/mountain-biker-labs/app/bike/api/bikes/${mC.id}`,{method:`PUT`,keepalive:!0,headers:{"x-bike-lab":`1`,"content-type":`application/json`},body:JSON.stringify(mC.design)})});var aw={side:{name:`the right`,to:[0,.03,1]},left:{name:`the left`,to:[0,.03,-1]},quarter:{name:`the front right`,to:[.72,.24,.8]},front:{name:`the front`,to:[1,.1,.001]},rear_quarter:{name:`the back right`,to:[-.72,.3,.8]},back:{name:`behind`,to:[-1,.12,.001]},above:{name:`above`,to:[1e-4,1,0]},below:{name:`below`,to:[1e-4,-1,0]},first_person:{name:`the rider's eyes`,to:[0,0,0]}};Object.keys(aw);var ow=[{id:`side`,name:`Side`},{id:`quarter`,name:`Three-quarter`},{id:`front`,name:`Front`},{id:`back`,name:`Back`},{id:`first_person`,name:`First person`}],sw=null,cw=e=>sw=e,lw=null,uw=()=>{};function dw(e){let t=e.filter(e=>e!==`first_person`).map(e=>aw[e].name),n=t.length>1?`${t.slice(0,-1).join(`, `)} and ${t.at(-1)}`:t[0];return[...n?[`from ${n}`]:[],...e.includes(`first_person`)?[`through the rider's eyes`]:[]].join(` and `)}async function fw(e,t){return await xS(e,t)?sw?.attempt(cS(tC().design,e,t))??null:`The page couldn't load it.`}async function pw(e,t=[]){let n=e.trim();if(!n||tC().asking||tC().web)return;let r=`ask ${vC()}`,i=n.length>48?n.slice(0,46)+`…`:n,a=performance.now(),o=tC().design,{part:s}=tC(),c=e=>X({turns:tC().turns.map(t=>t.id===r?{...t,...e(t)}:t)}),l=e=>c(t=>({steps:[...t.steps,e]})),u=tC().turns.at(-1),d=t.length?t:u?.question&&u.pictures||[],f=tC().turns.map(e=>({you:e.you,claude:e.question?.text??e.reply??e.failed??``,undone:!!e.undone})),p=(e,t)=>lC(`ask/answer`,`POST`,{run:lw?.run,id:e,answer:t}).catch(()=>{});X({asking:!0,playing:!1,turns:[...tC().turns,{id:r,you:n,steps:[],changed:!1,...d.length&&{pictures:d}}]}),lw={stop:new AbortController,run:``};try{await hC(),await ew(`Before “${i}”`),await uC(`ask`,{text:n,pictures:d,design:o,part:s,history:f,brain:tC().brain,effort:tC().effort},async e=>{let t=()=>c(()=>({changed:!fS(o.look,tC().design.look)}));switch(e.t){case`run`:lw&&(lw.run=e.id);break;case`say`:case`problem`:l({kind:e.t,text:e.text});break;case`read`:c(t=>t.steps.at(-1)?.text===e.text?{}:{steps:[...t.steps,{kind:`read`,text:e.text}]});break;case`change`:{let{look:n}=e;yC(i,({look:e,...t})=>n?{...t,look:n}:t,r),l({kind:`change`,text:e.label}),t();break}case`shape`:{let n=await fw(e.part,e.shape);!n&&lw&&(yC(i,t=>cS(t,e.part,e.shape),r),l({kind:`shape`,text:e.label}),t(),rw().catch(()=>{})),await p(e.id,{ok:!n,...n&&{why:n}});break}case`look`:{let t,n;try{t=sw?.sheet(tC().design,{sides:e.sides,part:e.part,alone:e.alone,pose:e.pose})}catch(e){n=e.message}l({kind:`look`,text:`Looked at ${e.part?b9[e.part].inText:`the bike`} ${dw(e.sides)}`,picture:t}),await p(e.id,{picture:t??null,...n&&{why:n}});break}case`show`:uw(e),l({kind:`show`,text:`Showing ${e.part?b9[e.part].inText:`the bike`}`});break;case`save`:await ew(e.name).then(()=>l({kind:`save`,text:`Saved this version as “${e.name}”`}),e=>l({kind:`problem`,text:`Couldn't save this version: ${e.message}`}));break;case`ask`:c(()=>({question:{text:e.text,options:e.options}}));break;case`done`:c(()=>({reply:e.text}));break;case`failed`:c(()=>({failed:e.text}))}},lw.stop.signal),c(e=>e.reply||e.failed||e.question?{}:{failed:`It ended without an answer. Any changes above are kept.`})}catch(e){let t=lw?.stop.signal.aborted;c(()=>({failed:t?`Stopped. Changes made so far are kept.`:`That didn't go through: ${e.message}`}))}finally{lw=null,c(()=>({seconds:Math.round((performance.now()-a)/1e3)})),X({asking:!1})}}var mw=()=>lw?.stop.abort(),hw=e=>tC().past.at(-1)?.gesture===e,gw=e=>{hw(e)&&bC()},_w=()=>X({turns:[]}),vw={type:`change`},yw={type:`start`},bw={type:`end`},xw=new up,Sw=new rp,Cw=Math.cos(70*bc.DEG2RAD),ww=new H,Tw=2*Math.PI,Ew={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},eT=1e-6,tT=class extends y0{constructor(e,t=null){super(e,t),this.state=Ew.NONE,this.target=new H,this.cursor=new H,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:`ArrowLeft`,UP:`ArrowUp`,RIGHT:`ArrowRight`,BOTTOM:`ArrowDown`},this.mouseButtons={LEFT:Si.ROTATE,MIDDLE:Si.DOLLY,RIGHT:Si.PAN},this.touches={ONE:Ci.ROTATE,TWO:Ci.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle=``,this._domElementKeyEvents=null,this._lastPosition=new H,this._lastQuaternion=new xc,this._lastTargetPosition=new H,this._quat=new xc().setFromUnitVectors(e.up,new H(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new v0,this._sphericalDelta=new v0,this._scale=1,this._panOffset=new H,this._rotateStart=new V,this._rotateEnd=new V,this._rotateDelta=new V,this._panStart=new V,this._panEnd=new V,this._panDelta=new V,this._dollyStart=new V,this._dollyEnd=new V,this._dollyDelta=new V,this._dollyDirection=new H,this._mouse=new V,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=rT.bind(this),this._onPointerDown=nT.bind(this),this._onPointerUp=iT.bind(this),this._onContextMenu=dT.bind(this),this._onMouseWheel=sT.bind(this),this._onKeyDown=cT.bind(this),this._onTouchStart=lT.bind(this),this._onTouchMove=uT.bind(this),this._onMouseDown=aT.bind(this),this._onMouseMove=oT.bind(this),this._interceptControlDown=fT.bind(this),this._interceptControlUp=pT.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e===`grab`?this.domElement.style.cursor=`grab`:this.domElement.style.cursor=``}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener(`pointerdown`,this._onPointerDown),this.domElement.addEventListener(`pointercancel`,this._onPointerUp),this.domElement.addEventListener(`contextmenu`,this._onContextMenu),this.domElement.addEventListener(`wheel`,this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener(`keydown`,this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction=`none`}disconnect(){this.state=Ew.NONE,this.domElement.removeEventListener(`pointerdown`,this._onPointerDown),this.domElement.ownerDocument.removeEventListener(`pointermove`,this._onPointerMove),this.domElement.ownerDocument.removeEventListener(`pointerup`,this._onPointerUp),this.domElement.removeEventListener(`pointercancel`,this._onPointerUp),this.domElement.removeEventListener(`wheel`,this._onMouseWheel),this.domElement.removeEventListener(`contextmenu`,this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener(`keydown`,this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener(`keyup`,this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction=``,this._cursorStyle===`grab`&&(this.domElement.style.cursor=``)}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener(`keydown`,this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener(`keydown`,this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0),this.object.updateProjectionMatrix(),this.dispatchEvent(vw),this.update(),this.state=Ew.NONE}pan(e,t){this._pan(e,t),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){let t=this.object.position;ww.copy(t).sub(this.target),ww.applyQuaternion(this._quat),this._spherical.setFromVector3(ww),this.autoRotate&&this.state===Ew.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,r=this.maxAzimuthAngle;isFinite(n)&&isFinite(r)&&(n<-Math.PI?n+=Tw:n>Math.PI&&(n-=Tw),r<-Math.PI?r+=Tw:r>Math.PI&&(r-=Tw),n<=r?this._spherical.theta=Math.max(n,Math.min(r,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+r)/2?Math.max(n,this._spherical.theta):Math.min(r,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let i=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let e=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),i=e!=this._spherical.radius}if(ww.setFromSpherical(this._spherical),ww.applyQuaternion(this._quatInverse),t.copy(this.target).add(ww),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let e=null;if(this.object.isPerspectiveCamera){let t=ww.length();e=this._clampDistance(t*this._scale);let n=t-e;this.object.position.addScaledVector(this._dollyDirection,n),this.object.updateMatrixWorld(),i=!!n}else if(this.object.isOrthographicCamera){let t=new H(this._mouse.x,this._mouse.y,0);t.unproject(this.object);let n=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),i=n!==this.object.zoom;let r=new H(this._mouse.x,this._mouse.y,0);r.unproject(this.object),this.object.position.sub(r).add(t),this.object.updateMatrixWorld(),e=ww.length()}else console.warn(`WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled.`),this.zoomToCursor=!1;e!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(e).add(this.object.position):(xw.origin.copy(this.object.position),xw.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(xw.direction))<Cw?this.object.lookAt(this.target):(Sw.setFromNormalAndCoplanarPoint(this.object.up,this.target),xw.intersectPlane(Sw,this.target))))}else if(this.object.isOrthographicCamera){let e=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),e!==this.object.zoom&&(this.object.updateProjectionMatrix(),i=!0)}return this._scale=1,this._performCursorZoom=!1,i||this._lastPosition.distanceToSquared(this.object.position)>eT||8*(1-this._lastQuaternion.dot(this.object.quaternion))>eT||this._lastTargetPosition.distanceToSquared(this.target)>eT?(this.dispatchEvent(vw),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e===null?Tw/60/60*this.autoRotateSpeed:Tw/60*this.autoRotateSpeed*e}_getZoomScale(e){let t=Math.abs(e*.01);return .95**(this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){ww.setFromMatrixColumn(t,0),ww.multiplyScalar(-e),this._panOffset.add(ww)}_panUp(e,t){this.screenSpacePanning===!0?ww.setFromMatrixColumn(t,1):(ww.setFromMatrixColumn(t,0),ww.crossVectors(this.object.up,ww)),ww.multiplyScalar(e),this._panOffset.add(ww)}_pan(e,t){let n=this.domElement;if(this.object.isPerspectiveCamera){let r=this.object.position;ww.copy(r).sub(this.target);let i=ww.length();i*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*i/n.clientHeight,this.object.matrix),this._panUp(2*t*i/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn(`WARNING: OrbitControls.js encountered an unknown camera type - pan disabled.`),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn(`WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled.`),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn(`WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled.`),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),r=e-n.left,i=t-n.top,a=n.width,o=n.height;this._mouse.x=r/a*2-1,this._mouse.y=-(i/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientY),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Tw*this._rotateDelta.x/t.clientHeight),this._rotateUp(Tw*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(Tw*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-Tw*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(Tw*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-Tw*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._rotateStart.set(n,r)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panStart.set(n,r)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,r=e.pageY-t.y,i=Math.sqrt(n*n+r*r);this._dollyStart.set(0,i)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._rotateEnd.set(n,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Tw*this._rotateDelta.x/t.clientHeight),this._rotateUp(Tw*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panEnd.set(n,r)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,r=e.pageY-t.y,i=Math.sqrt(n*n+r*r);this._dollyEnd.set(0,i),this._dollyDelta.set(0,(this._dollyEnd.y/this._dollyStart.y)**+this.zoomSpeed),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(e.pageX+t.x)*.5,o=(e.pageY+t.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new V,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function nT(e){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(e.pointerId),this.domElement.ownerDocument.addEventListener(`pointermove`,this._onPointerMove),this.domElement.ownerDocument.addEventListener(`pointerup`,this._onPointerUp)),this._isTrackingPointer(e)||(this._addPointer(e),e.pointerType===`touch`?this._onTouchStart(e):this._onMouseDown(e),this._cursorStyle===`grab`&&(this.domElement.style.cursor=`grabbing`)))}function rT(e){this.enabled!==!1&&(e.pointerType===`touch`?this._onTouchMove(e):this._onMouseMove(e))}function iT(e){switch(this._removePointer(e),this._pointers.length){case 0:this.domElement.releasePointerCapture(e.pointerId),this.domElement.ownerDocument.removeEventListener(`pointermove`,this._onPointerMove),this.domElement.ownerDocument.removeEventListener(`pointerup`,this._onPointerUp),this.dispatchEvent(bw),this.state=Ew.NONE,this._cursorStyle===`grab`&&(this.domElement.style.cursor=`grab`);break;case 1:let t=this._pointers[0],n=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:n.x,pageY:n.y})}}function aT(e){let t;switch(e.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Si.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(e),this.state=Ew.DOLLY;break;case Si.ROTATE:if(e.ctrlKey||e.metaKey||e.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(e),this.state=Ew.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(e),this.state=Ew.ROTATE}break;case Si.PAN:if(e.ctrlKey||e.metaKey||e.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(e),this.state=Ew.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(e),this.state=Ew.PAN}break;default:this.state=Ew.NONE}this.state!==Ew.NONE&&this.dispatchEvent(yw)}function oT(e){switch(this.state){case Ew.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(e);break;case Ew.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(e);break;case Ew.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(e)}}function sT(e){this.enabled!==!1&&this.enableZoom!==!1&&this.state===Ew.NONE&&(e.preventDefault(),this.dispatchEvent(yw),this._handleMouseWheel(this._customWheelEvent(e)),this.dispatchEvent(bw))}function cT(e){this.enabled!==!1&&this._handleKeyDown(e)}function lT(e){switch(this._trackPointer(e),this._pointers.length){case 1:switch(this.touches.ONE){case Ci.ROTATE:if(this.enableRotate===!1){this.state=Ew.NONE;break}this._handleTouchStartRotate(e),this.state=Ew.TOUCH_ROTATE;break;case Ci.PAN:if(this.enablePan===!1){this.state=Ew.NONE;break}this._handleTouchStartPan(e),this.state=Ew.TOUCH_PAN;break;default:this.state=Ew.NONE}break;case 2:switch(this.touches.TWO){case Ci.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(e),this.state=Ew.TOUCH_DOLLY_PAN;break;case Ci.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(e),this.state=Ew.TOUCH_DOLLY_ROTATE;break;default:this.state=Ew.NONE}break;default:this.state=Ew.NONE}this.state!==Ew.NONE&&this.dispatchEvent(yw)}function uT(e){switch(this._trackPointer(e),this.state){case Ew.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(e),this.update();break;case Ew.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(e),this.update();break;case Ew.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(e),this.update();break;case Ew.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(e),this.update();break;default:this.state=Ew.NONE}}function dT(e){this.enabled!==!1&&e.preventDefault()}function fT(e){e.key===`Control`&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener(`keyup`,this._interceptControlUp,{passive:!0,capture:!0}))}function pT(e){e.key===`Control`&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener(`keyup`,this._interceptControlUp,{passive:!0,capture:!0}))}var mT={name:`Upright 3 fixed 2`,body:{height:1.78,torso:.534,neck:.15,upperArm:.32,forearm:.356,thigh:.44,shin:.47,shoulderWidth:.36,hipWidth:.18,head:.997,hands:1.043,feet:1.022,chest:1.002,waist:.999,hips:1,upperArms:1,forearms:1,thighs:1,calves:1},kit:{jersey:`#ff571f`,hem:`#ff581f`,panels:`#ff571f`,sleeves:`#ff571f`,cuffs:`#ffffff`,lettering:`#ffffff`,name:`PURPOSE BUILT`,number:``,gloves:`#1d1f25`,gloveBacks:`#3b404b`,pants:`#404040`,kneePanels:`#404040`,pantsCuffs:`#ff571f`,socks:`#404040`,shoes:`#ffffff`,heelStripe:`#ff571f`,soles:`#17171c`,helmet:`#ffffff`,helmetTrim:`#404040`,helmetStripe:`#404040`,strap:`#1b1b22`,strapLine:`#ff581f`,lens:`#ff8a3c`,skin:`#c79a78`,peak:.84},positions:{cruise:{fore:-.147,knee:57,elbow:40,flare:36,splay:10,chin:0,heel:-25,round:.026},attack:{fore:-.213,knee:61,elbow:77.7,flare:40,splay:14,chin:4,heel:8,round:.026},absorb:{fore:-.25,knee:90,elbow:61.6,flare:40,splay:16,chin:4,heel:9,round:.035},extend:{fore:-.08,knee:28,elbow:18,flare:24,splay:8,chin:0,heel:0,round:.026},corner:{fore:-.16,knee:72,elbow:50,flare:52,splay:30,chin:3,heel:9,round:.03},brake:{fore:-.27,knee:64,elbow:22,flare:28,splay:13,chin:5,heel:16,round:.026},stand:{fore:-.027,knee:58,elbow:32,flare:29.8,splay:3,chin:0,heel:-4,round:.03},seated:{fore:-.18,knee:62,elbow:22,flare:26,splay:6,chin:0,heel:-2,round:.035},load:{fore:-.22,knee:88,elbow:97.6,flare:42,splay:14,chin:5,heel:8,round:.035},air:{fore:-.14,knee:72,elbow:38.6,flare:38,splay:14,chin:3,heel:3,round:.028},land:{fore:-.17,knee:56,elbow:30,flare:32,splay:14,chin:4,heel:7,round:.026}},motion:{legs:1,arms:1,quick:5,damping:.7,balance:.55,bob:.012,look:30}},hT=1.78,gT=Math.PI/180,_T={up:.03,half:.33},vT={crank:.17,back:.02,thick:.016,half:.145},yT={behind:.42,above:.58,swing:.8},bT=class{tip=0;look=0;up=0;side=0;slope=0;lean=0;turn=0;step(e,t,n=!1){let r=t=>n?1:1-Math.exp(-e*t);this.up=TT(this.up,t.up,r(3)),this.slope=TT(this.slope,t.pitch,r(3)),this.lean=TT(this.lean,t.lean,r(3)),this.side=TT(this.side,yT.swing*t.side,r(6)),this.look=wT(this.slope*.6-.28,-.8,.4);let i=function(e,t){let n=Math.sign(t);return n*.17*ET(.1,.75,n*e)*ET(.05,.2,n*t)}(t.bank,this.lean);if(n)this.tip=i,this.turn=0;else for(let t=Math.ceil(e/.01),n=e/t;t>0;t--)this.turn+=(16*(i-this.tip)-8*this.turn)*n,this.tip+=this.turn*n}from(e,t=0){return[e-yT.behind,this.up+yT.above*Math.cos(this.tip)-.6*t,this.side+yT.above*Math.sin(this.tip)]}},xT=.02,ST=.015,CT=.01,wT=(e,t,n)=>Math.min(Math.max(e,t),n),TT=(e,t,n)=>e+(t-e)*n,ET=(e,t,n)=>{let r=wT((n-e)/(t-e),0,1);return r*r*(3-2*r)},eE=(e,t,n)=>e<=t-n?e:t-n*Math.exp(-(e-t+n)/n),tE=(e,t,n)=>Math.acos(wT((n*n-e*e-t*t)/(2*e*t),-1,1));function nE(e,t=1){return e/hT*.056*t}function rE(e,t,n,r,i=1){let a=e*vT.crank*Math.cos(t),o=e*vT.crank*Math.sin(t),s=Math.cos(n),c=Math.sin(n),l=vT.thick/2+nE(r,i);return[a-s*vT.back-c*l,o-c*vT.back+s*l]}function iE(e,t,n,r){let i=n/hT,a=vT.half-e.hipWidth/2*i,o=0;for(let s of[1,-1]){let c=rE(s,0,t*gT,n,e.feet);o+=tE(e.thigh*i,e.shin*i,Math.hypot(c[0]-r[0],c[1]-r[1]+xT*i,a))}return o/2/gT}var aE=(e=0,t=0,n=0)=>new H(e,t,n),oE=Math.PI*2,sE=new H(0,1,0),cE=new H(0,0,1),lE=e=>t=>{if(t<=e[0][0])return e[0][1];for(let n=1;n<e.length;n++)if(t<=e[n][0]){let[r,i]=e[n-1],[a,o]=e[n];return i+(o-i)*(t-r)/(a-r)}return e[e.length-1][1]},uE=class{rows;n;closed;geometry=new Ef;pos;nor;col;uv;cols;axis;cs;sn;flip;constructor(e,t,n,r={}){this.rows=e,this.n=t,this.closed=n,this.cols=n?t+1:t;let i=e*this.cols;this.pos=new Float32Array(i*3),this.nor=new Float32Array(i*3),this.col=new Float32Array(i*3).fill(1),this.uv=new Float32Array(i*2),this.axis=new Float32Array(e*3),this.flip=r.flip?-1:1,this.cs=new Float32Array(t),this.sn=new Float32Array(t);let a=2/(r.exp??2);for(let e=0;e<t;e++){let n=(r.phase??0)+oE*e/t,i=Math.cos(n),o=Math.sin(n);this.cs[e]=Math.sign(i)*Math.abs(i)**+a,this.sn[e]=Math.sign(o)*Math.abs(o)**+a}let o=[];for(let t=0;t<e-1;t++)for(let e=0;e<this.cols-1;e++){if(r.omit?.(t,e))continue;let n=t*this.cols+e,i=n+this.cols;r.flip?o.push(n,n+1,i,i,n+1,i+1):o.push(n,i,n+1,i,i+1,n+1)}for(let t=0;t<e;t++)for(let n=0;n<this.cols;n++)this.uv.set([1-n/(this.cols-1),t/(e-1)],(t*this.cols+n)*2);this.geometry.setIndex(o),this.geometry.userData={rows:e,cols:this.cols,flip:!!r.flip};let s=new lf(this.pos,3),c=new lf(this.nor,3);r.dynamic&&(s.setUsage(Es),c.setUsage(Es)),this.geometry.setAttribute(`position`,s),this.geometry.setAttribute(`normal`,c),this.geometry.setAttribute(`color`,new lf(this.col,3)),this.geometry.setAttribute(`uv`,new lf(this.uv,2))}put(e,t,n,r,i){let a=(e*this.cols+t)*3;this.pos[a]=n,this.pos[a+1]=r,this.pos[a+2]=i}paint(e,t,n){let r=(e*this.cols+t)*3;this.col[r]=n.r,this.col[r+1]=n.g,this.col[r+2]=n.b,this.closed&&t===0&&this.paint(e,this.n,n)}paintRow(e,t){for(let n=0;n<this.n;n++)this.paint(e,n,t)}face(e,t,n,r){this.axis.set([t,n,r],e*3)}ring(e,t,n,r,i,a,o=a,s=0,c=1,l=0){let u=e*this.cols*3;for(let e=0;e<this.n;e++){let d=s+i*(c*this.cs[e]-l*this.sn[e]),f=c*this.sn[e]+l*this.cs[e],p=f*(f>=0?a:o);this.pos[u++]=t.x+n.x*d+r.x*p,this.pos[u++]=t.y+n.y*d+r.y*p,this.pos[u++]=t.z+n.z*d+r.z*p}}finish(){let{pos:e,nor:t,rows:n,n:r,cols:i,closed:a,flip:o,axis:s}=this;for(let c=0;c<n;c++){let l=Math.max(c-1,0)*i,u=Math.min(c+1,n-1)*i,d=c*i;for(let n=0;n<r;n++){let i=a?(n+r-1)%r:Math.max(n-1,0),f=a?(n+1)%r:Math.min(n+1,r-1),p=(u+n)*3,m=(l+n)*3,h=(d+f)*3,g=(d+i)*3,_=e[p]-e[m],v=e[p+1]-e[m+1],y=e[p+2]-e[m+2],b=e[h]-e[g],x=e[h+1]-e[g+1],S=e[h+2]-e[g+2],C=(v*S-y*x)*o,w=(y*b-_*S)*o,T=(_*x-v*b)*o,E=Math.hypot(C,w,T);E<1e-10&&(C=s[c*3],w=s[c*3+1],T=s[c*3+2],E=Math.hypot(C,w,T)||1);let D=(d+n)*3;t[D]=C/E,t[D+1]=w/E,t[D+2]=T/E}if(a){let n=d*3,i=(d+r)*3;for(let r=0;r<3;r++)e[i+r]=e[n+r],t[i+r]=t[n+r]}}this.geometry.attributes.position.needsUpdate=!0,this.geometry.attributes.normal.needsUpdate=!0}};function dE(e,t,n){let r=new uE(e,t,!0);for(let i=0;i<e;i++){let a=-Math.PI/2+Math.PI*i/(e-1),o=Math.cos(a),s=Math.sin(a);r.face(i,0,i<e/2?-1:1,0);for(let e=0;e<t;e++){let a=oE*e/t,c=o*Math.cos(a),l=o*Math.sin(a),{r:u,color:d}=n(c,s,l);r.put(i,e,c*u,s*u,l*u),d&&r.paint(i,e,d)}}return r.finish(),r.geometry}function fE(e,t,n,r,i,a,o,s){let c=(e/a)**2+(t/o)**2+(n/s)**2,l=e*r/a**2+t*i/o**2,u=(r/a)**2+(i/o)**2-1;return(l+Math.sqrt(Math.max(l*l-c*u,0)))/c}function pE(e,t,n){let r=fE(e,t,n,-.01,.012,.14,.134,.12),i=fE(e,t,n,.036,-.052,.158,.07,.102);return .5*(r+i+Math.sqrt((r-i)**2+5e-5))}function mE(e,t,n,r){let i=0,a=.13;for(let n=0;n<5;n++)a=pE(Math.cos(i)*Math.cos(e),Math.sin(i),Math.cos(i)*Math.sin(e)),i=Math.asin(Math.min(Math.max(t/a,-.95),.95));return a+=n,r.set(a*Math.cos(i)*Math.cos(e),a*Math.sin(i),a*Math.cos(i)*Math.sin(e))}var hE={side:1.04,low:-.03,high:.056},gE=new Map;function _E(e,t,n){let r=e+`|`+t.join(`|`),i=gE.get(r)??n();gE.delete(r),gE.set(r,i);for(let[e,t]of gE){if(gE.size<=40)break;gE.delete(e);for(let e of t instanceof sc?[t]:Object.values(t))e.dispose?.()}return i}function vE(e){let t=function(e){let t=e=>new U(e);return{jersey:t(e.sleeves),cuff:t(e.cuffs),glove:t(e.gloves),gloveBack:t(e.gloveBacks),pants:t(e.pants),pantsPanel:t(e.kneePanels),pantsCuff:t(e.pantsCuffs),sock:t(e.socks),shoe:t(e.shoes),shoeTrim:t(e.heelStripe),sole:t(e.soles),shell:t(e.helmet),shellTrim:t(e.helmetTrim),hollow:new U(526346),strap:t(e.strap),strapLine:t(e.strapLine),skin:t(e.skin)}}(e);return{colors:t,head:_E(`head`,[e.helmet,e.helmetTrim,e.strap,e.strapLine,e.peak],()=>function(e,t){let n=dE(120,200,(t,n,r)=>{let i=pE(t,n,r),a=n*i,o=t*i,s=Math.abs(r*i),c=Math.abs(Math.atan2(r,t));if(a<-.118)return{r:-.118/n,color:e.hollow};let l=Math.max(ET(-.094,-.102,a),ET(.012,-.004,a+.55*(o+.075))*ET(-.02,-.04,o)),u=new U().lerpColors(e.shell,e.shellTrim,l),d=(1-ET(hE.side-.04,hE.side+.06,c))*ET(hE.low-.008,hE.low+.006,a)*(1-ET(hE.high-.006,hE.high+.008,a));i-=.042*d,u.lerp(e.hollow,ET(.25,.6,d));let f=(e,t,n,r,i,c)=>ET(e-.004,e+.004,o)*ET(t+.004,t-.004,o)*ET(n-.004,n+.004,a)*ET(r+.004,r-.004,a)*ET(i-.004,i+.004,s)*ET(c+.004,c-.004,s),p=Math.max(f(.1,1,-.086,-.064,-1,.045),f(-.02,.05,.085,1,.036,.056),f(-.13,-.07,.05,1,.032,.05));return i-=.005*p,u.lerp(e.hollow,p),{r:i,color:u}}),r=new H,i=e=>1/Math.hypot(Math.cos(e)/.109,Math.sin(e)/.106),a=(e,t,n,r,a,o,s,c,l,u)=>{let d=new uE(e,t,!1);for(let f=0;f<e;f++)for(let p=0;p<t;p++){let m=-n+2*n*p/(t-1),h=r+l*Math.exp(-((m/.17)**2)),g=h+(a-h)*f/(e-1),_=Math.min(Math.min(g-h,a-g)/c,(n-Math.abs(m))/(c*9),1),v=i(m)+o-s*(1-_)**2;d.put(f,p,v*Math.cos(m),g,v*Math.sin(m)),d.paint(f,p,u)}return d.finish(),d.geometry},o=a(12,44,1.07,-.04,.053,0,.016,.009,.02,e.strap),s=a(9,36,.93,-.026,.042,.003,.004,.006,.014,new U(1,1,1)),c=new uE(5,56,!1);for(let t=0;t<5;t++)for(let n=0;n<56;n++)mE(.98+(oE-1.96)*n/55,-.012+t/4*.04,t===0||t===4?5e-4:.0035,r),c.put(t,n,r.x,r.y,r.z),c.paint(t,n,t===2?e.strapLine:e.strap);c.finish();let l=new uE(5,48,!1,{flip:!0});for(let e=0;e<5;e++)for(let t=0;t<48;t++){let n=-.02+e/4*.04,i=.72+2.9*t/47,a=r.set(Math.cos(i),Math.sin(i),n/.13).normalize(),o=pE(a.x,a.y,a.z)+(e===0||e===4?3e-4:.002);l.put(e,t,a.x*o,a.y*o,a.z*o)}l.finish();let u=new uE(12,24,!0);for(let n=0;n<12;n++){let r=n/10,i=n===11,a=Math.min(r,1),o=.112-.012*a,s=.84-.2*a,c=.132+.006*a-.012*a*a,l=i?0:.007-.003*a;for(let r=0;r<24;r++){let d=r<12,f=d?1-2*r/11:2*(r-12)/11-1,p=f*s,m=.062+(.175*a-.045*a*a*f*f)*t+(i?.004:0),h=c+o*(Math.cos(p)-1)-(d?0:l)-(i?.002:0);u.put(n,r,m,h,o*Math.sin(p)),u.paint(n,r,d?e.shell:e.shellTrim)}}return u.finish(),{shell:n,frame:o,lens:s,strap:c.geometry,stripe:l.geometry,peak:u.geometry}}(t,e.peak)),fist:_E(`fist`,[e.gloves,e.gloveBacks],()=>function(e){return dE(18,28,(t,n,r)=>({r:((Math.abs(t)/.043)**3.2+(Math.abs(n)/.035)**3.2+(Math.abs(r)/.049)**3.2)**-.3125,color:n>.45&&t>-.5?e.gloveBack:e.glove}))}(t)),shoe:_E(`shoe`,[e.shoes,e.heelStripe,e.soles],()=>function(e){let t=aE(0,-1,0),n=new H,r=(e,r,i)=>{let a=new uE(e.length,26,!0,{exp:r});return e.forEach(([e,r,o,s],c)=>{a.ring(c,n.set(e,(o+s)/2,0),t,cE,(o-s)/2,r),a.face(c,c===0?-1:1,0,0);for(let e=0;e<26;e++)a.paint(c,e,i(c,e,26))}),a.finish(),a.geometry},i=r([[-.093,.003,-.028,-.034],[-.088,.028,-.012,-.05],[-.072,.04,.014,-.05],[-.045,.045,.036,-.05],[-.01,.047,.042,-.05],[.025,.049,.034,-.05],[.06,.052,.016,-.05],[.1,.054,0,-.05],[.14,.05,-.012,-.05],[.166,.038,-.02,-.05],[.18,.003,-.034,-.04]],2.8,t=>t===2?e.shoeTrim:e.shoe),a=-nE(hT);return{upper:i,sole:r([[-.097,.003,-.04,-.05],[-.092,.032,-.034,a],[-.07,.043,-.034,a],[0,.05,-.034,a],[.1,.057,-.034,a],[.15,.052,-.034,a],[.174,.038,-.034,-.055],[.185,.003,-.04,-.05]],5,()=>e.sole)}}(t)),neck:_E(`neck`,[],()=>new eh(.05,.057,1,18,1,!0))}}var yE=[[10,0],[10,-1],[10,-2],[10,-3],[9,-3],[8,-3],[7,-3],[6,-3],[6,-2],[6,-1],[6,0],[6,1],[6,2],[6,3],[7,3],[8,3],[9,3],[10,3],[10,2],[10,1]],bE=32,xE=[8,24].map(e=>yE.map(([t,n])=>3*(t*33+e+n))),SE=(e,t)=>e>=6&&e<10&&t%16>=5&&t%16<11,CE={u:[-.17,-.14,-.08,-.02,.06,.12,.18,.28,.4,.52,.68,.8,.88,.94,1,1.06,1.12,1.2,1.32,1.46,1.58,1.68,1.735,1.75,1.82,1.9,1.97],r:lE([[-.17,.003],[-.14,.028],[-.08,.046],[-.02,.054],[.06,.056],[.18,.054],[.4,.054],[.68,.046],[.9,.044],[1,.0445],[1.12,.046],[1.25,.046],[1.46,.042],[1.68,.038],[1.735,.0375],[1.75,.0335],[1.9,.031],[1.97,.033]]),out:lE([[.8,0],[1,.006],[1.2,0]]),wide:.96,color:(e,t,n)=>e>1.74?n.glove:e>1.6?n.cuff:n.jersey,round:.045,segs:yE.length},wE=CE.u.indexOf(.4),TE=Array.from({length:wE},(e,t)=>{let n=t/wE,r=1-n;return[r**4,4*n*r**3,6*n*n*r*r,4*r*n**3,n**4]}),EE=.44,eD={u:[-.24,-.2,-.12,-.03,.08,.22,.38,.54,.68,.79,.87,.94,1,1.06,1.13,1.21,1.32,1.44,1.57,1.7,1.82,1.9,1.915,1.96,2.03],r:lE([[-.24,.003],[-.2,.04],[-.12,.07],[-.03,.086],[.08,.09],[.22,.09],[.38,.086],[.54,.081],[.68,.076],[.87,.07],[1,.068],[1.13,.066],[1.32,.066],[1.44,.063],[1.57,.057],[1.7,.05],[1.82,.045],[1.9,.043],[1.915,.038],[2.03,.036]]),out:lE([[.3,.006],[.8,.003],[.9,.01],[1.02,.015],[1.16,.009],[1.24,-.004],[1.38,-.012],[1.7,-.004],[1.9,0]]),wide:.93,color:(e,t,n)=>e>1.91?n.sock:e>1.84?n.pantsCuff:e>.86&&e<1.2&&t>.35?n.pantsPanel:n.pants,round:.07,segs:18};function tD(e,t,n,r,i){let{up:a,level:o}=r;t.sub(e),t.lengthSq()<1e-10&&t.copy(a),t.clampLength(.18*n,n);let s=t.dot(a),c=Math.min(n,o+i-e.dot(a));s<c&&(t.addScaledVector(a,-s).clampLength(0,Math.sqrt(Math.max(0,n*n-c*c))),t.addScaledVector(a,c)),t.add(e)}var nD=class{shape;grid;root=new H;end=new H;joint=new H;d2=new H;rad;push;t={dir:new H,pole:new H,d1:new H,B:new H,N:new H,T:new H,c:new H,m:new H};constructor(e){this.shape=e,this.grid=new uE(e.u.length,e.segs,!0,{dynamic:!0}),this.rad=Float32Array.from(e.u,e.r),this.push=Float32Array.from(e.u,e.out)}dress(e){let{shape:t,grid:n}=this;t.u.forEach((r,i)=>{for(let a=0;a<t.segs;a++)n.paint(i,a,t.color(r,Math.cos(oE*a/t.segs),e))}),n.geometry.attributes.color.needsUpdate=!0}update(e,t,n,r,i,a,o,s,c,l,u=n){let{shape:d,grid:f,rad:p,push:m,joint:h,d2:g}=this,_=this.t;this.root.copy(e),this.end.copy(t);let v=_.dir.subVectors(t,e),y=v.length()||1e-6;v.multiplyScalar(1/y);let b=Math.min(Math.max(y,Math.abs(n-r)+1e-4),n+r-1e-4),x=_.pole.copy(i).addScaledVector(v,-i.dot(v));x.lengthSq()<1e-10&&x.set(0,0,1),x.normalize();let S=(n*n-r*r+b*b)/(2*b),C=Math.sqrt(Math.max(n*n-S*S,0));if(h.copy(e).addScaledVector(v,S),l){let e=_.N.copy(l.up).projectOnPlane(v),t=C*e.length(),n=l.level+(d===CE?.062:.085)*a-h.dot(l.up);if(t>1e-7&&C*x.dot(l.up)<n){e.normalize();let r=Math.min(1,n/t);x.projectOnPlane(e),x.lengthSq()<1e-10&&x.crossVectors(v,e),x.setLength(Math.sqrt(Math.max(0,1-r*r))).addScaledVector(e,r)}}h.addScaledVector(x,C),c&&!l&&o*(h.z-e.z)<.2*n&&(h.z=e.z+o*.2*n,h.sub(e).setLength(n).add(e));let w=_.d1.subVectors(h,e),T=w.length()||1e-6;w.multiplyScalar(1/T),g.subVectors(t,h);let E=g.length()||1e-6;g.multiplyScalar(1/E);let D=_.B.crossVectors(w,g);D.lengthSq()<1e-6&&D.crossVectors(x,v),D.normalize();let O=1,k=0;if(c){let e=_.m.copy(w).addScaledVector(cE,o).normalize(),t=_.T.copy(c.spine).reflect(e);O=t.dot(_.N.crossVectors(w,D)),k=t.dot(D)}let A=Math.min(d.round*a,.45*T,.45*E),j=1-A/T,M=1+A/E,N=_.m.addVectors(w,g),P=N.length()>.25;N.normalize();let{pos:ee,cols:te}=f;for(let t=c?wE:0;t<d.u.length;t++){let n=d.u[t],r=_.T,i=_.c;if(n<=j)i.copy(e).addScaledVector(w,n*(n<0?u:T)),r.copy(w);else if(n>=M)i.copy(h).addScaledVector(g,(n-1)*E),r.copy(g);else{let e=(n-j)/(M-j),t=(1-e)*(1-e),a=e*e;i.copy(h).addScaledVector(w,-A*t).addScaledVector(g,A*a),r.copy(w).multiplyScalar(1-e).addScaledVector(g,e).normalize()}let o=_.N.crossVectors(r,D),c=p[t]*a*bc.lerp(s[0],s[1],ET(.8,1.2,n));if(f.ring(t,i,o,D,c,c*d.wide,c*d.wide,m[t]*a,O,k),f.face(t,t<3?-r.x:r.x,t<3?-r.y:r.y,t<3?-r.z:r.z),P&&Math.abs(n-1)>.001&&n>.4&&n<1.6){let e=n<1?-1:1,r=t*te*3;for(let t=0;t<d.segs;t++,r+=3){let t=(ee[r]-h.x)*N.x+(ee[r+1]-h.y)*N.y+(ee[r+2]-h.z)*N.z;t*e<0&&(ee[r]-=N.x*t,ee[r+1]-=N.y*t,ee[r+2]-=N.z*t)}}}c&&this.shoulder(c,o,e,w,T,a),f.finish(),c&&this.joinNormals(c.grid,o)}shoulder(e,t,n,r,i,a){let{grid:o,t:s}=this,c=xE[t>0?0:1],l=i*CE.u[wE],u=s.c.copy(n).addScaledVector(r,l);for(let i=0;i<yE.length;i++){let d=s.N.fromArray(e.grid.pos,c[i]),f=s.T.fromArray(o.pos,3*(wE*o.cols+i)),p=(yE[i][0]-6)/4,m=s.B.copy(d).addScaledVector(cE,t*a*(.025+.055*p)).addScaledVector(e.spine,.008*a*p*p),h=s.m.subVectors(f,u).multiplyScalar(1.55).add(n).addScaledVector(r,.016*a),g=s.pole.copy(f).addScaledVector(r,-.4*l),_=ET(.13,.035,t*(f.z-d.z)/a);m.lerp(s.dir.lerpVectors(d,f,.25),_),h.lerp(s.dir.lerpVectors(d,f,.5),_),g.lerp(s.dir.lerpVectors(d,f,.75),_);for(let e=0;e<wE;e++){let t=TE[e],n=s.dir.copy(d).multiplyScalar(t[0]).addScaledVector(m,t[1]).addScaledVector(h,t[2]).addScaledVector(g,t[3]).addScaledVector(f,t[4]);o.put(e,i,n.x,n.y,n.z)}}}joinNormals(e,t){let{grid:n,t:r}=this,i=xE[t>0?0:1];for(let t=0;t<yE.length;t++){let a=r.N.fromArray(e.nor,i[t]).add(r.B.fromArray(n.nor,3*t)).normalize();a.toArray(e.nor,i[t]),a.toArray(n.nor,3*t),t===0&&a.toArray(n.nor,3*n.n)}}},rD=[[0,-.14,.004,.004,.004],[0,-.128,.07,.056,.05],[0,-.1,.13,.098,.086],[0,-.055,.164,.118,.1],[0,-.005,.172,.12,.104],[0,.05,.164,.116,.102],[0,.115,.15,.106,.098]],iD=[[0,.052,.158,.11,.098],[0,.056,.177,.129,.115],[0,.11,.172,.124,.113],[.36,0,.158,.113,.108],[.52,0,.162,.117,.113],[.65,0,.172,.122,.118],[.74,0,.174,.122,.118],[.84,0,.181,.122,.116],[.94,0,.185,.111,.107],[1,.012,.171,.096,.089],[1,.046,.124,.08,.073],[1,.074,.071,.065,.058],[1,.077,.056,.052,.047]],aD=class{sections;grid;spine=new H;t={c:new H,T:new H,B:new H};rim=new Float32Array(yE.length*3);constructor(e){this.sections=e;let t=this.grid=new uE(e.length,e===iD?bE:30,!0,{phase:-Math.PI/2,exp:2.5,dynamic:!0,omit:e===iD?SE:void 0}),n=e.map(([e,t])=>e*.52+t);e.forEach((e,r)=>{for(let e=0;e<t.cols;e++)t.uv[(r*t.cols+e)*2+1]=(n[r]-n[0])/(n[n.length-1]-n[0])})}dress(e){this.sections.forEach((t,n)=>this.grid.paintRow(n,e)),this.grid.geometry.attributes.color.needsUpdate=!0}update(e,t,n,r,i,a,o){let{c:s,T:c,B:l}=this.t;this.spine.set(t,n,0),this.spine.lengthSq()<1e-6&&this.spine.copy(sE);let u=-n,d=t;if(this.sections.forEach(([f,p,m,h,g],_)=>{let v=bc.lerp(bc.lerp(o.hips,o.waist,ET(.02,.38,f)),o.chest,ET(.42,.74,f)),y=bc.lerp(v,o.shoulderWidth/.36,ET(.62,.92,f)),b=Math.sin(Math.PI*f),x=i*b*b,S=f*r+p*a;s.set(e.x+t*S+u*x,e.y+n*S+d*x,e.z);let C=i*Math.PI*Math.sin(oE*f);c.set(t*r+u*C,n*r+d*C,0).normalize(),l.set(-c.y,c.x,0),this.grid.ring(_,s,cE,l,m*a*y,h*a*v,g*a*v),this.grid.face(_,_===0?-c.x:c.x,_===0?-c.y:c.y,0)}),this.sections===iD){let{pos:e}=this.grid;for(let t of xE){let n=t.length;for(let r=0;r<n;r++){let i=t[(r+n-2)%n],a=t[(r+n-1)%n],o=t[(r+1)%n],s=t[(r+2)%n];for(let n=0;n<3;n++)this.rim[r*3+n]=(e[i+n]+4*e[a+n]+6*e[t[r]+n]+4*e[o+n]+e[s+n])/16}for(let r=0;r<n;r++)for(let n=0;n<3;n++)e[t[r]+n]=this.rim[r*3+n]}}this.grid.finish()}};function oD(e){return _E(`print`,[e.jersey,e.hem,e.panels,e.lettering,e.name,e.number],()=>function(e){let t=document.createElement(`canvas`),n=t.width=512,r=t.height=256,i=t.getContext(`2d`);i.fillStyle=e.jersey,i.fillRect(0,0,n,r),i.fillStyle=e.hem,i.fillRect(0,r*.82,n,r*.18),i.fillStyle=e.panels,i.fillRect(n*.2,r*.36,n*.08,r),i.fillRect(n*.72,r*.36,n*.08,r),i.fillStyle=e.lettering,i.fillRect(0,r*.4,n*.2,r*.07),i.fillRect(n*.8,r*.4,n*.2,r*.07),i.fillRect(n*.3,r*.24,n*.4,r*.028),i.textAlign=`center`,i.textBaseline=`middle`,i.font=`italic 900 24px "Avenir Next Condensed","Arial Narrow",Arial,sans-serif`,i.fillText(e.name,n*.5,r*.35,n*.4),i.font=`italic 900 104px "Avenir Next Condensed","Arial Narrow",Arial,sans-serif`,i.fillText(e.number,n*.5,r*.62,n*.36),i.fillStyle=e.panels,i.fillRect(0,0,n,r*.045);let a=new xm(t);return a.colorSpace=bs,a.anisotropy=8,a}(e))}var sD=class{ghost;model;group=new bu;pelvis=new aD(rD);jersey=new aD(iD);materials;worn=[];dressed;torso;neck;head=new bu;bar=new H;stripe;last;scale=1;side=[];t={a:new H,b:new H,c:new H,x:new H,y:new H,m:new _l};constructor(e,t,n=mT){this.ghost=e,this.model=n;let r=this.materials=function(e,t,n){return e?{jersey:e,cloth:e,shell:e,lens:e,skin:e,stripe:e,band:e}:{jersey:new d_({map:oD(n),roughness:.86}),cloth:new d_({vertexColors:!0,roughness:.84}),shell:new f_({vertexColors:!0,roughness:.34,clearcoat:.7,clearcoatRoughness:.14}),lens:new f_({color:n.lens,roughness:.12,metalness:.85,clearcoat:1,clearcoatRoughness:.05}),skin:new d_({color:n.skin,roughness:.7}),stripe:t,band:new f_({color:n.helmetStripe||0xffffff,roughness:.34,clearcoat:.7,clearcoatRoughness:.14})}}(e,t,n.kit),i=vE(n.kit),a=!e,o=(e,t,n=this.group)=>{let r=new nm(e,t);return r.castShadow=a,n.add(r),r},s=(e,t,n)=>{let r=o(e(i),t,n);return this.worn.push([r,e]),r},c=(e,t)=>{let n=o(e.geometry,t);return n.frustumCulled=!1,n.receiveShadow=a,n.userData.own=!0,n};c(this.pelvis.grid,r.cloth).name=`Pelvis`,this.torso=c(this.jersey.grid,r.jersey),this.torso.name=`Jersey`,this.neck=s(e=>e.neck,r.skin),this.neck.name=`Neck`;for(let e=0;e<2;e++){let t=new nD(eD),n=new nD(CE);c(t.grid,r.cloth).name=e===0?`Right leg`:`Left leg`,c(n.grid,r.cloth).name=e===0?`Right sleeve`:`Left sleeve`;let i=new bu;i.name=e===0?`Right shoe`:`Left shoe`,s(e=>e.shoe.upper,r.cloth,i).name=`Upper`,s(e=>e.shoe.sole,r.cloth,i).name=`Sole`,this.group.add(i);let a=s(e=>e.fist,r.cloth);a.name=e===0?`Right glove`:`Left glove`,a.matrixAutoUpdate=!1,this.side.push({leg:t,arm:n,hand:a,foot:i})}s(e=>e.head.shell,r.shell,this.head).name=`Shell`,s(e=>e.head.peak,r.shell,this.head).name=`Peak`,s(e=>e.head.frame,r.cloth,this.head).name=`Frame`,s(e=>e.head.lens,r.lens,this.head).name=`Lens`,s(e=>e.head.strap,r.cloth,this.head).name=`Strap`,this.stripe=s(e=>e.head.stripe,n.kit.helmetStripe?r.band:r.stripe,this.head),this.stripe.name=`Stripe`,this.head.name=`Helmet`,this.group.add(this.head),this.dressed=n.kit,this.paint(i.colors)}paint(e){this.pelvis.dress(e.pants);for(let{leg:t,arm:n}of this.side)t.dress(e),n.dress(e)}dress(e){if(e===this.dressed)return;this.dressed=e,this.model={...this.model,kit:e};let t=vE(e);for(let[e,n]of this.worn)e.geometry=n(t);if(this.paint(t.colors),this.ghost)return;let{jersey:n,lens:r,skin:i,band:a}=this.materials;n.map=oD(e),r.color.set(e.lens),i.color.set(e.skin),e.helmetStripe&&a.color.set(e.helmetStripe),this.stripe.material=e.helmetStripe?a:this.materials.stripe}eyes(e){return this.head.updateWorldMatrix(!0,!1),this.head.localToWorld(e.set(.075,.012,0))}joints(e){let{arm:t,leg:n}=this.side[e];return{shoulder:t.root,elbow:t.joint,hand:t.end,hip:n.root,knee:n.joint,ankle:n.end,head:this.head.position}}setFirstPerson(e){this.head.visible=this.neck.visible=this.torso.visible=!e}update(e){let{body:t}=this.model,n=this.scale=e.height/hT;this.last=e;let{stand:r}=e,{a:i,b:a,c:o,x:s}=this.t,c=this.bar.subVectors(e.hands[0],e.hands[1]).normalize(),l=aE(Math.cos(e.pitch),Math.sin(e.pitch),0),u=Math.max(e.hip.distanceTo(e.shoulder),1e-4),d=(e.shoulder.x-e.hip.x)/u,f=(e.shoulder.y-e.hip.y)/u,p=aE(d,f,0),m=e.fall,h=bc.clamp(m?.release??0,0,1),g=m&&h?{up:aE(0,Math.cos(m.roll),-Math.sin(m.roll)),level:-m.clearance}:void 0,_=m?ET(0,1.6,Math.abs(m.turn)):0,v=g?aE(f,-d,0):l,y=g?Math.atan2(-d,f):0,b=y-.62-.24*_;g&&(c.lerp(cE,h),c.lengthSq()<1e-8?c.copy(cE):c.normalize());let x=Math.min(Math.max(1-f,0),1),S=bc.lerp(r?.round??.03+.05*x,.075,h)*n;this.pelvis.update(e.hip,d,f,u,S,n,t),this.jersey.update(e.hip,d,f,u,S,n,t);let C=.7*t.neck*n;if(this.head.position.copy(e.shoulder).addScaledVector(p,C).addScaledVector(sE,C),this.head.rotation.set(0,-(e.look??r?.look??0),-.06+.4*e.pitch+(r?.chin??0),`YXZ`),g){let t=i.copy(e.shoulder).addScaledVector(p,(.075+C/n)*n).addScaledVector(v,.055*n);this.head.position.lerp(t,h);let r=y-.2-.16*_-this.head.rotation.z;this.head.rotation.z+=h*Math.atan2(Math.sin(r),Math.cos(r))}this.head.scale.setScalar(1.1*n*t.head),i.copy(e.shoulder).addScaledVector(p,.03*n),a.copy(this.head.position).addScaledVector(sE,-.05*n).addScaledVector(l,-.025*n),g&&a.lerp(o.copy(this.head.position).addScaledVector(p,-.055*n),h),o.subVectors(a,i);let w=o.length()||1e-4;this.neck.position.copy(i).addScaledVector(o,.5),this.neck.quaternion.setFromUnitVectors(sE,o.multiplyScalar(1/w)),this.neck.scale.set(n,w,n);let T=(t.upperArm+t.forearm)/.676,E=e.bodyRoll??0,D=Math.cos(E),O=Math.sin(E);for(let c=0;c<2;c++){let u=c===0?1:-1,m=this.side[c];i.copy(e.hip),i.z+=u*t.hipWidth*n/2,i.y-=.02*n*(1-h);let y=g?e.feet[c].clone():e.feet[c],x=u*(r?Math.tan(r.splay[c])*1.03:.22+.34*ET(0,.4,u*E)),S=l.y+.25;if(o.set(l.x,S*D+x*O,x*D-S*O),g){let e=s.copy(i).addScaledVector(p,(-.65+.16*_+.04*u)*n).addScaledVector(v,(.25+.04*u)*n).addScaledVector(cE,u*.065*n);y.lerp(e,h);let r=g.up.y*Math.sin(b);tD(i,y,.989*(t.thigh+t.shin)*n,g,(.075+Math.max(.1*r,-.185*r))*n),o.lerp(s.copy(v).addScaledVector(cE,.21*u),h)}m.leg.update(i,y,t.thigh*n,t.shin*n,o,n,u,[t.thighs,t.calves],void 0,g,EE*n*Math.min(1,t.hips)),m.foot.position.copy(y),m.foot.rotation.set(-E,0,e.pitch+(r?.heel??0),`XYZ`),g&&m.foot.quaternion.slerp(new xc().setFromAxisAngle(cE,b),h),m.foot.scale.setScalar(n*t.feet),this.torso.visible||g?(a.copy(e.shoulder).addScaledVector(p,-.015*n),a.x+=f*.01*n,a.y-=d*.01*n):(a.copy(e.hands[0]).lerp(e.hands[1],.5).addScaledVector(l,-.6*T),a.x-=.25*T*l.y,a.y+=.25*T*l.x,a.z=e.shoulder.z),a.z+=u*(t.shoulderWidth/2+(this.torso.visible||g?0:.01))*n;let C=g?e.hands[c].clone():e.hands[c];if(e.elbow?o.set(e.elbow[0],e.elbow[1],u*e.elbow[2]):r?o.set(0,-Math.cos(r.flare[c]),u*Math.sin(r.flare[c])):o.set(-.15*l.x,.4,u),g){let e=s.copy(a).addScaledVector(v,(.43-.14*_)*n).addScaledVector(p,(.055+.08*_+.025*u)*n);C.lerp(e,h),tD(a,C,.665*T*n,g,.069*n),o.lerp(s.copy(p).negate().addScaledVector(cE,u*.52),h)}this.reach(c,a,C,o,l,g)}}reach(e,t,n,r,i,a){let{body:o}=this.model,{x:s,y:c,m:l}=this.t,{bar:u}=this,d=this.scale,f=this.side[e];f.arm.update(t,n,o.upperArm*d,o.forearm*d,r,d,e===0?1:-1,[o.upperArms,o.forearms],this.torso.visible?this.jersey:void 0,a),s.copy(f.arm.d2).projectOnPlane(u),s.lengthSq()<1e-8&&s.copy(i).projectOnPlane(u),s.normalize(),c.crossVectors(u,s),l.makeBasis(s,c,u),l.scale(r.setScalar(d*o.hands)),l.setPosition(r.copy(n).addScaledVector(s,.004*d*o.hands).addScaledVector(c,-.012*d*o.hands)),f.hand.matrix.copy(l),f.hand.matrixWorldNeedsUpdate=!0}see(e,t){let n=this.last;if(!n||n.fall||this.torso.visible)return;let{body:r}=this.model,{b:i,c:a,x:o}=this.t,s=this.scale,c=(r.upperArm+r.forearm)/.676,l=aE(Math.cos(n.pitch),Math.sin(n.pitch),0).projectOnPlane(t).normalize(),u=l.clone().cross(t),d=.985*(r.upperArm+r.forearm)*s;for(let f=0;f<2;f++){let p=f===0?1:-1;i.copy(e).addScaledVector(l,yT.behind-.6*c).addScaledVector(t,.25*c-yT.above).addScaledVector(u,p*(r.shoulderWidth/2+.01)*s);let m=o.subVectors(i,n.hands[f]).length();m>d&&i.copy(n.hands[f]).addScaledVector(o,d/m);let h=n.stand?.flare[f]??1.2;a.copy(t).multiplyScalar(-Math.cos(h)).addScaledVector(u,p*Math.sin(h)),this.reach(f,i,n.hands[f],a,l)}}},cD=.0127,lD=11,uD=13;function dD(e,t){let n=e.length,r=e.map((t,r)=>{let i=e[(r+1)%n],[a,o]=[i.x-t.x,i.y-t.y],s=Math.hypot(a,o)||1e-9,c=Math.min(Math.max((t.way*t.r-i.way*i.r)/s,-1),1),l=Math.atan2(o,a)-Math.asin(c),[u,d]=[-Math.sin(l),Math.cos(l)];return{x0:t.x+t.way*t.r*u,y0:t.y+t.way*t.r*d,x1:i.x+i.way*i.r*u,y1:i.y+i.way*i.r*d}}),i=0;for(let a=0;a<n;a++){let o=e[a],[s,c]=[r[(a-1+n)%n],r[a]],l=Math.atan2(s.y1-o.y,s.x1-o.x),u=(l-Math.atan2(c.y0-o.y,c.x0-o.x))*o.way;(u=(u%(Math.PI*2)+Math.PI*2)%(Math.PI*2))>Math.PI*1.9&&(u=0);let d=u*o.r,f=Math.hypot(c.x1-c.x0,c.y1-c.y0);i+=d+f,t&&(t.push({z0:o.z,z1:o.z,bit:{long:d,at:(e,t)=>{let n=l-o.way*e/o.r;t.x=o.x+o.r*Math.cos(n),t.y=o.y+o.r*Math.sin(n)}}}),t.push({z0:o.z,z1:e[(a+1)%n].z,bit:{long:f,at:(e,t)=>{let n=e/f;t.x=c.x0+(c.x1-c.x0)*n,t.y=c.y0+(c.y1-c.y0)*n}}}))}return i}function fD(e,t,n){let[r,i,a]=[t?.0039:.0042,.0029,.001],o=[];for(let e of[1,-1]){for(let t of[-70,-23,23,70]){let n=t*Math.PI/180;o.push([e*(cD/2+r*Math.cos(n)),e*r*Math.sin(n)])}o.push([0,e*i])}let s=[-1,1].map(t=>c8(o,[],a,t*e,n,0));for(let r of[-.00635,cD/2]){let i=t?e:e+.0011;s.push(J(G(r,0,-i),G(r,0,i),[[0,t?.0038:.0018],[2*i,t?.0038:.0018]],n,t?8:6,t))}return n8(s)[0]}function pD(e,t,n,r){let i=hb(e)*K,a=i>.02?Array.from({length:6},(e,t)=>{let n=t/6*Math.PI*2,r=(i+.0065)/2;return s8(r*Math.cos(n),r*Math.sin(n),Math.min((i-.0105)*.3,r*.4),9)}):[];return[c8(d8(e),[...a,s8(0,0,.0045,14)],.0022,t,r,3e-4),a8(0,0,t-.0032,t+.0032,.0072,.003,n.hardware,20)]}var mD=class{drive;group=new bu;links;mech=new bu;cage=new bu;wheels=[];idler=null;rounds;count;total;guide;arm;rest;angle;m=new _l;last=``;constructor(e,t,n){this.drive=e;let{ring:r,cog:i,cogZ:a,cassette:o}=e,[s,c,l,u]=[r,i,lD,uD].map(e=>hb(e)*K),d=c+l+.0095,f=Math.max(d,.062);this.guide={x:-.012+(f-d)*.1,y:-Math.sqrt(f*f-.012**2)};let p=Math.max(...o)>30;this.arm=p?.094:.066;let m=Math.max(...o),h=Math.min(...o);if(this.rest=this.angle=(-112+58*((i-h)/Math.max(m-h,1)))*Math.PI/180,this.rounds=[{x:t.x,y:t.y,r:c,way:1,z:a},...e.idler?[{x:0,y:0,r:hb(e.idler)*K,way:1,z:a7}]:[],{x:0,y:0,r:s,way:1,z:a7},{x:0,y:0,r:u,way:1,z:a},{x:0,y:0,r:l,way:-1,z:a}],this.put(t,this.rest),this.count=Math.round(dD(this.rounds)/cD/2)*2,this.total=this.count*cD,this.links=[fD(.0028,!1,n.chain),fD(.0017,!0,n.chain)].map(e=>{let t=wb(new pm(e.geometry,n.chain,this.count/2));return t.instanceMatrix.setUsage(Es),t.castShadow=t.receiveShadow=!0,t.frustumCulled=!1,t}),this.group.add(...this.links,this.mech),this.derailleur(n),e.idler){this.idler=new bu;let t=new bu;t.add(...n8(pD(e.idler,a7,n,n.link))),this.idler.add(t,...n8([...o8(0,0,a7+.0034,.0098,n),J(G(0,0,.018),G(0,0,a7-.0025),[[0,.0125],[a7-.0245,.0095],[a7-.0205,.0088]],n.frame,24)])),this.wheels.push({at:t,r:hb(e.idler)*K,way:1}),this.group.add(this.idler)}}derailleur(e){let{hangerZ:t,cogZ:n}=this.drive,r=this.guide,i=G(-.009,-.03,t-.003),a=G(r.x-.004,r.y+.004,n+.0235),o=G(0,0,1),s=[J(i.clone().add(G(0,0,-.004)),i.clone().add(G(0,0,.0145)),[[0,.0098],[.0015,.0112],[.017,.0112],[.0185,.0098]],e.link,24),i8(i.clone().add(G(0,0,.0143)),o,.0072,.0028,e.hardware),J(a.clone().add(G(0,0,-.0135)),a.clone().add(G(0,0,.0115)),[[0,.0135],[.0015,.0155],[.0215,.0155],[.025,.0125]],e.link,28),J(a.clone().add(G(0,0,.0112)),a.clone().add(G(0,0,.0132)),[[0,.0088],[.0012,.0088],[.002,.0078]],e.bolt,24)],[c,l]=[i.clone().add(G(-.004,-.012,.006)),a.clone().add(G(-.003,.0155,.001))];if(l.clone().sub(c).length()>.02){let t=G(-.012,0,.004);for(let[n,r]of[[-.006,.0065],[.006,-.0065]]){let u=G(n,0,r);s.push(q(e8([i.clone().add(G(n*.6,-.003,.005+r*.7)),c.clone().add(u),c.clone().lerp(l,.5).add(u).add(t),l.clone().add(u),a.clone().add(G(n*.6,.004,r*.7))],16),()=>[.0036,.0068,3.2],o,n<0?e.link:e.hardware,14))}s.push(J(c.clone().add(G(0,.001,-.0095)),c.clone().add(G(0,.001,.0095)),[[0,.0042],[.019,.0042]],e.hardware,14),J(l.clone().add(G(0,0,-.0095)),l.clone().add(G(0,0,.0095)),[[0,.0042],[.019,.0042]],e.hardware,14))}this.mech.add(...n8(s));let u=[{x:0,y:0},{x:0,y:-this.arm}],d=[{x:.0135,y:-.012},{x:.0125,y:-this.arm+.014}],f=[];for(let t of[-1,1]){let r=n+t*.0068;f.push(c8(l8(u,t>0?.0125:.0105,.0055),[hD(-.0215,-this.arm+.0215,.0036)],.0018,r,t>0?e.link:e.hardware,4e-4)),t>0&&f.push(c8(l8(d,.0045,.001),[],.0018,r,e.link,4e-4));for(let n of u)f.push(i8(G(n.x,n.y,r+t*8e-4),G(0,0,t),.0052,.0022,e.bolt))}this.cage.add(...n8(f));for(let[t,r,i]of[[lD,u[0],-1],[uD,u[1],1]]){let a=new bu;a.position.set(r.x,r.y,0),a.add(...n8(pD(t,n,e,e.shock))),this.wheels.push({at:a,r:hb(t)*K,way:i}),this.cage.add(a)}this.cage.position.set(r.x,r.y,0),this.mech.add(this.cage)}put(e,t){let{rounds:n,guide:r,drive:i}=this,[a,o]=[Math.cos(e.tilt),Math.sin(e.tilt)],s=n.length-1;n[0].x=e.x,n[0].y=e.y,i.idler&&e.idler&&([n[1].x,n[1].y]=e.idler);let c=n[s];c.x=e.x+a*r.x-o*r.y,c.y=e.y+o*r.x+a*r.y;let l=n[s-1];l.x=c.x+this.arm*Math.cos(t),l.y=c.y+this.arm*Math.sin(t)}place(e){let t=`${e.x},${e.y},${e.tilt},${e.crank},${e.idler}`;if(t===this.last)return;this.last=t;let[n,r]=[-Math.PI*.98,-.12];for(let t=0;t<22;t++){let t=(n+r)/2;this.put(e,t),dD(this.rounds)>this.total?n=t:r=t}this.angle=(n+r)/2,this.put(e,this.angle),this.mech.position.set(e.x,e.y,0),this.mech.rotation.z=e.tilt,this.cage.rotation.z=this.angle+Math.PI/2-e.tilt,this.idler&&e.idler&&this.idler.position.set(e.idler[0],e.idler[1],0);let i=[],a=dD(this.rounds,i),o=this.drive.idler?2:1,s=0;for(let e=0;e<o*2;e++)s+=i[e].bit.long;let c=this.rounds[o],l={x:0,y:0};i[o*2].bit.at(0,l);let u=a/this.count,d=((s+(Math.atan2(l.y,l.x)-e.crank)*c.r)%(2*u)+2*u)%(2*u),f=[],[p,m]=[0,0];for(let e=0;e<this.count;e++){let t=d+e*u,n=t>=a?t-a:t;for(n<m&&(m=p=0);p<i.length-1&&n>m+i[p].bit.long;)m+=i[p++].bit.long;let r=i[p],o=Math.max(r.bit.long,1e-9);r.bit.at(n-m,l),f.push({x:l.x,y:l.y,z:r.z0+(r.z1-r.z0)*Math.min((n-m)/o,1)})}let h=this.m.elements;for(let e=0;e<this.count;e++){let[t,n]=[f[e],f[(e+1)%this.count]],[r,i,a]=[n.x-t.x,n.y-t.y,n.z-t.z],o=Math.hypot(r,i,a)||1,s=Math.hypot(r,i)||1,[c,l,u]=[r/o,i/o,a/o],[d,p]=[-i/s,r/s];h[0]=o/cD*c,h[1]=o/cD*l,h[2]=o/cD*u,h[3]=0,h[4]=d,h[5]=p,h[6]=0,h[7]=0,h[8]=-u*p,h[9]=u*d,h[10]=c*p-l*d,h[11]=0,h[12]=(t.x+n.x)/2,h[13]=(t.y+n.y)/2,h[14]=(t.z+n.z)/2,h[15]=1,this.links[e%2].setMatrixAt(e>>1,this.m)}for(let e of this.links)e.instanceMatrix.needsUpdate=!0;let g=e.crank*c.r;for(let e of this.wheels)e.at.rotation.z=e.way*g/e.r}},hD=(e,t,n)=>{let r=[];for(let i=0;i<=6;i++){let a=i/6*Math.PI;r.push([n*Math.cos(a),Math.max(e,t)+n*Math.sin(a)])}for(let i=0;i<=6;i++){let a=Math.PI+i/6*Math.PI;r.push([n*Math.cos(a),Math.min(e,t)+n*Math.sin(a)])}return r},gD=new WeakMap,_D=[`fork`,`cockpit`,`cranks`];function vD(e,t,n){t?e.color.set(t.color):e.color.setHex(n.color),e.roughness=t?.rough??n.roughness,e.metalness=t?.metal??n.metalness}function yD(e,t,n=!1){if(n)return{of:()=>e,frame:e=>e};let r=gD.get(e);r||gD.set(e,r={usual:new Map,own:new Map});let{usual:i,own:a}=r,o=t?.paint??{},s=(e,t)=>(i.has(e)||i.set(e,{color:t.color.getHex(),roughness:t.roughness,metalness:t.metalness}),i.get(e));for(let t of[`frame`,`link`,`hardware`,`bolt`,`rim`,`stanchion`,`shock`,`spring`,`chain`,`saddle`])vD(e[t],o[t],s(t,e[t]));let c=(e,t)=>{let n=a.get(e);return n||a.set(e,n=t.clone()),n},l={};for(let t of _D)if(o[t]){let n=c(t,e.link);vD(n,o[t],i.get(`link`)),l[t]={...e,link:n}}let u=o.frame;if(!u?.fade)return{of:t=>l[t]??e,frame:e=>e};let d=c(`fade`,e.frame);vD(d,{...u,color:`#ffffff`},i.get(`frame`)),d.vertexColors=!0,l.frame={...e,frame:d},l.links={...e,frame:d};let[f,p,m]=[new U(u.color),new U(u.fade),new U],h=new H;return{of:t=>l[t]??e,frame(e){for(let t of e)t.updateMatrixWorld(!0),t.traverse(e=>{if(!e.isMesh||e.material!==d)return;e.userData.own||(e.geometry=e.geometry.clone(),wb(e));let t=e.geometry.getAttribute(`position`),n=new Float32Array(t.count*3);for(let r=0;r<t.count;r++){let i=h.fromBufferAttribute(t,r).applyMatrix4(e.matrixWorld).x,a=Math.min(Math.max((.36-i)/.62,0),1);m.copy(f).lerp(p,a*a*(3-2*a)).toArray(n,r*3)}e.geometry.setAttribute(`color`,new lf(n,3))});return e}}}function bD(e){for(let t of gD.get(e)?.own.values()??[])t.dispose();gD.delete(e)}var xD=e=>e.flatMap(([e,t,n,r,i,a])=>[[e,t,n,r,i,a],[e,t,-r,-n,i,a===void 0?void 0:-a]]),SD={fast:{every:.03,tall:.0024,knobs:[...xD([[.02,.4,2,11,.9],[.52,.9,13,24,.9,.12],[.06,.36,28,38,.95],[.56,.94,40,54,1],[.08,.44,46,58,1]]),[.52,.86,-8,8,.85]]},trail:{every:.04,tall:.0036,knobs:[...xD([[.05,.42,2.5,16,.9,.08],[.55,.86,21,32,.8],[.04,.46,41,57,1],[.54,.94,44,60,1]]),[.55,.92,-13,13,.9]]},gravity:{every:.045,tall:.0046,knobs:[...xD([[.05,.4,4,18,1,.07],[.56,.9,9,23,1,-.05],[.04,.34,27,36,.75],[.03,.45,43,60,1.05],[.53,.93,46,63,1.05]])]}},CD=e=>e<.0595?`fast`:e<.0615?`trail`:`gravity`,wD=64,TD=.0235,ED=.00385;function eO(e,t){let n=[...e].sort((e,t)=>t-e);return TD+Math.max(n.indexOf(t),0)*Math.min(ED,.0425/Math.max(n.length-1,1))}var tO=e=>e.rear?[-.0465,.0165]:[-.0255,.0345];function nO(e,t){let n=new pm(new eh(95e-5,95e-5,1,6,1),t,32),r=new _l,i=new xc,a=new H(0,1,0),[o,s]=tO(e);for(let t=0;t<32;t++){let c=t/32*Math.PI*2,l=t%2?s:o,u=c+(t%4<2?1.02:-1.02),d=G(.0262*Math.cos(u),.0262*Math.sin(u),l+(t%4<2?.0016:-.0016)),f=G((e.rim-.008)*Math.cos(c),(e.rim-.008)*Math.sin(c),Math.sign(l)*.0022),p=f.clone().sub(d),m=p.length();i.setFromUnitVectors(a,p.normalize()),r.compose(d.clone().add(f).multiplyScalar(.5),i,G(1,m,1)),n.setMatrixAt(t,r)}return n.instanceMatrix.needsUpdate=!0,wb(n)}function rO(e,t){let n=[],[r,i]=tO(e);for(let a=0;a<32;a++){let o=a/32*Math.PI*2,s=Math.sign(a%2?i:r),c=(e,t)=>G(e*Math.cos(o),e*Math.sin(o),s*t);n.push(E6(c(e.rim-.0195,.0029),c(e.rim-.0055,.002),.0019,t.hardware,!0))}let a=Math.PI/32,o=e=>G(e*Math.cos(a),e*Math.sin(a));return n.push(J(o(e.rim),o(e.rim-.05),[[0,.0055],[.0085,.0055],[.0105,.003],[.036,.003],[.036,.0036],[.047,.0036],[.05,.0026]],t.hardware,14)),n}function iO(e,t){let[n,r]=tO(e),i=e.hub/2-.0062,a=r-n,o=[J(G(0,0,n-.0045),G(0,0,r+.0045),[[0,.0192],[.0022,.0215],[.0024,.0288],[.003,.0294],[.0062,.0294],[.0068,.0288],[.0095,.0198],[a*.5,.0166],[a-5e-4,.0198],[a+.0022,.0288],[a+.0028,.0294],[a+.006,.0294],[a+.0066,.0288],[a+.0068,.0215],[a+.009,.0192]],t.rim,32),J(G(0,0,-i),G(0,0,n),[[0,.0098],[.0012,.0108],[.0055,.0108],[.006,.0142],[n+i,.0142]],t.hardware,28),...function(e,t){let n=h8(e.tire),r=g8(e.hub,e.rear),i=Array.from({length:120},(e,t)=>{let r=t/120*Math.PI*2,i=n-.0011*(.5-.5*Math.cos(r*12));return[i*Math.cos(r),i*Math.sin(r)]}),a=[];for(let e=0;e<36;e++){let t=e/36*Math.PI*2;for(let[r,i]of e%3==0?[[-.004,.0032],[.0036,.0032]]:[[(e%3==1?-1:1)*.0018,.0042]]){let e=n-.00825+r,[o,s]=[e*Math.cos(t),e*Math.sin(t)],c=t+.7,[l,u]=[Math.cos(c),Math.sin(c)],d=.0012;a.push([[o+l*i-u*d,s+u*i+l*d],[o-l*i-u*d,s-u*i+l*d],[o-l*(i+9e-4),s-u*(i+9e-4)],[o-l*i+u*d,s-u*i-l*d],[o+l*i+u*d,s+u*i-l*d],[o+l*(i+9e-4),s+u*(i+9e-4)]])}}let o=[c8(i,[Array.from({length:72},(e,t)=>{let r=t/72*Math.PI*2,i=n-.0165+.0016*Math.cos(r*6);return[i*Math.cos(r),i*Math.sin(r)]}),...a],.0018,r,t.steel,0)];for(let e=0;e<6;e++){let i=e/6*Math.PI*2,a=(e,t)=>[e*Math.cos(i+t),e*Math.sin(i+t)],s=n-.0165+.0038,[c,l]=[8,.0215],u=e=>Array.from({length:c+1},(t,n)=>{let r=n/c,i=l+(s-l)*r;return a(i,-.42*(1-r)**1.3+e*(.0062-.0026*Math.sin(Math.PI*r))/i)});o.push(c8([...u(-1),...u(1).reverse()],[],.0022,r,t.link,4e-4));let[d,f]=a(s-.0028,0);o.push(J(G(d,f,r-.0021),G(d,f,r+.0021),[[0,.0036],[5e-4,.0042],[.0037,.0042],[.0042,.0036]],t.hardware,14))}o.push(a8(0,0,r-.0024,r+.0024,.0245,.0125,t.link,32));let s=Array.from({length:48},(e,t)=>{let n=t/48*Math.PI*2,r=t%4<2?.0208:.0192;return[r*Math.cos(n),r*Math.sin(n)]});return o.push(c8(s,[s8(0,0,.0112,20)],.0026,r-.0036,t.hardware,5e-4)),o}(e,t)];e.rear?o.push(...function(e,t){let n=[],r=[...e.cogs].sort((e,t)=>t-e);r.forEach((i,a)=>{let o=eO(e.cogs,i),s=hb(i)*K,c=r[a+1]?hb(r[a+1])*K:0,l=Math.max(Math.min(c-.0052,s-.0098),Math.min(.0165,s-.0062)),u=a%2?t.hardware:t.shock;if(n.push(c8(d8(i),[s8(0,0,l,i>20?30:18)],.0018,o,u,0)),r[a+1]&&i>20)for(let i=0;i<9;i++){let s=i/9*Math.PI*2+a*.35,c=Math.max(l+.0022,.0185),u=eO(e.cogs,r[a+1])-o;n.push(E6(G(c*Math.cos(s),c*Math.sin(s),o),G(c*Math.cos(s),c*Math.sin(s),o+u),.0015,t.hardware,!0))}});let i=hb(r[0])*K;if(i>.05)for(let e=0;e<6;e++){let r=e/6*Math.PI*2,a=(e,t)=>[e*Math.cos(r+t),e*Math.sin(r+t)];n.push(c8([a(.0175,-.26),a(i*.55,-.1),a(i-.0125,-.075),a(i-.0125,.075),a(i*.55,.02),a(.0175,.22)],[],.0022,.0233,t.link,4e-4))}let a=eO(e.cogs,r[r.length-1]);return n.push(J(G(0,0,.0175),G(0,0,a),[[0,.0172],[a-.0175,.0165]],t.hardware,28),a8(0,0,a+6e-4,a+.0034,.0152,.0095,t.link,24)),n}(e,t),J(G(0,0,.055),G(0,0,i),[[0,.0092],[i-.056,.0092],[i-.055,.0084]],t.hardware,24)):o.push(J(G(0,0,r),G(0,0,i),[[0,.0152],[.0035,.0145],[i-r-.006,.0142],[i-r-.0055,.0108],[i-r-.001,.0108],[i-r,.0098]],t.hardware,28));for(let e=0;e<16;e++){let i=e/16*Math.PI*2;for(let[e,a]of[[n-.0021,-1],[r+.0021,1]])o.push(J(G(.0262*Math.cos(i),.0262*Math.sin(i),e),G(.0262*Math.cos(i),.0262*Math.sin(i),e+a*8e-4),[[0,.0015],[8e-4,.001]],t.hardware,6))}return o}function aO(e,t,n){let r=new wg(t.map(([t,n])=>new V(e.rim+t,n)).reverse(),96);return r.rotateX(Math.PI/2),wb(new nm(r,n.rim))}var oO=e=>[...e.map(([e,t])=>[e,-t]),...[...e].reverse()],sO={usual:{spin(e,t){let n=Math.min(e.tire/2-.0125,.0178);return n8([aO(e,[...oO([[.0055,n-.0042],[.0125,n-.0032],[.0135,n-.0012],[.0128,n],[.003,n+4e-4],[-.002,n-.0012],[-.0098,n*.52],[-.0115,n*.42],[-.0118,0]]),[.0055,-n+.0042]],t),nO(e,t.steel),...rO(e,t),...iO(e,t)])}},deep:{spin(e,t){let n=Math.min(e.tire/2-.0118,.0188),r=aO(e,[...oO([[.0055,n-.0052],[.0118,n-.0042],[.0136,n-.0022],[.0128,n-2e-4],[.0085,n+8e-4],[.001,n+.001],[-.009,n-.0014],[-.0175,n*.62],[-.0222,n*.34],[-.0238,0]]),[.0055,-n+.0052]],t),i={...e,rim:e.rim-.0125};return n8([r,nO(i,t.steel),...rO(i,t),...iO(e,t)])}}};function cO(e,t,n,r,i,a,o,s=!1){let c=new bu,l=new bu;c.add(l);let u=n/2,{mesh:d,material:f}=function(e,t,n,r){if(r)return{mesh:wb(new nm(new e_(e-t,t,14,72),n)),material:null};let i=SD[CD(t*2)],a=e-t,[o,s,c,l]=[[],[],[],[]],u=(e,t,n,r,i)=>{let[l,u]=[Math.cos(e),Math.sin(e)],d=a+n*Math.cos(t);o.push(d*l,d*u,n*Math.sin(t));let[f,p,m]=r,[h,g]=[p*Math.cos(t)-m*Math.sin(t),p*Math.sin(t)+m*Math.cos(t)];return s.push(h*l-f*u,h*u+f*l,g),c.push(...i),o.length/3-1},d=[.014,.0145,.0155],f=[.036,.0325,.0285],p=e=>[0,1,2].map(t=>d[t]+(f[t]-d[t])*e),m=[];for(let e=-152;e<=152;e+=11.7){let t=Math.abs(e),n=t<58?i.tall:t<74?i.tall*.55:t<108?.0011:t<124?2e-4:.0014;m.push([e*Math.PI/180,n,t<wD?.55:Math.max(0,.42-(t-wD)/70)])}for(let e=0;e<=96;e++)for(let[n,r,i]of m)u(e/96*Math.PI*2,n,t-r,[0,1,0],p(i*(.8+.2*Math.sin(e*12.9+n*7))));let h=m.length;for(let e=0;e<96;e++)for(let t=0;t<h-1;t++){let n=e*h+t;l.push(n,n+h,n+1,n+1,n+h,n+h+1)}let g=Math.round(2*Math.PI*e/i.every),_=Math.PI*2/g,v=Math.PI/180,y=p(.5),b=p(.1);for(let e=0;e<g;e++)for(let[n,r,a,o,s=1,c=0]of i.knobs){let d=i.tall*s,[f,p]=[t-i.tall+d,t-i.tall-6e-4],m=(a+o)/2*v,h=(o-a)/2*v,g=(a,o)=>{let[s,l]=[[0,-1],[1,-1],[1,1],[0,1]][a],u=o?6e-4:-6e-4*.4,d=l*(h-u/t),f=(s?r-u/i.every:n+u/i.every)+c*(l>0?1:-1);return[(e+f)*_,m+d]},x=[0,1,2,3].map(e=>u(...g(e,!0),f,[0,1,0],b));l.push(x[0],x[1],x[2],x[0],x[2],x[3]);let S=[[0,.17,-.985],[.985,.17,0],[0,.17,.985],[-.985,.17,0]];for(let e=0;e<4;e++){let t=(e+1)%4,n=[u(...g(e,!1),p,S[e],y),u(...g(t,!1),p,S[e],y),u(...g(e,!0),f,S[e],b),u(...g(t,!0),f,S[e],b)];l.push(n[0],n[1],n[2],n[1],n[3],n[2])}}let x=new Ef;x.setAttribute(`position`,new ff(o,3).setUsage(Es)),x.setAttribute(`normal`,new ff(s,3)),x.setAttribute(`color`,new ff(c,3)),x.setIndex(l);let S=n.clone();return S.color.set(0xffffff),S.vertexColors=!0,S.roughness=.88,{mesh:wb(new nm(x,S)),material:S}}(t,u,a.rubber,s);return d.castShadow=!0,d.receiveShadow=!0,c.add(d),l.add(...e.spin({radius:t,tire:n,hub:r,rim:t-2*u-.006,rear:i,cogs:o},a)),{group:c,spin:l,tire:d,tread:f&&{material:f,turn:e=>{d.rotation.z=e%(Math.PI*2)},dispose:()=>f.dispose()},base:Float32Array.from(d.geometry.attributes.position.array),radius:t,rt:u}}var lO=new WeakMap;function uO(e,t,n,r){let i=e.tire.geometry.attributes.position,a=i.array,o=e.base,[s,c]=[Math.cos(e.tire.rotation.z),Math.sin(e.tire.rotation.z)],[l,u]=[n*s+r*c,r*s-n*c],d=-(e.radius-Math.max(t,0)),f=lO.get(e)??[];for(let e of f)a[e]=o[e],a[e+1]=o[e+1],a[e+2]=o[e+2];let p=[];for(let t=0;t<a.length;t+=3){let n=o[t]*l+o[t+1]*u;if(n>=d)continue;let r=d-n;a[t]=o[t]+r*l,a[t+1]=o[t+1]+r*u,a[t+2]=o[t+2]*(1+Math.min(r/e.rt,1)*.28),p.push(t)}lO.set(e,p),(f.length||p.length)&&(i.needsUpdate=!0)}var dO={rear:0,fork:0,steer:0,crank:0,roll:0,rider:null},fO=class{root=new bu;frame=new bu;pal=tb(1862264);points;spec;kin;motion=null;design;paint;steering=new bu;lowers=new bu;crank=new bu;saddle=new bu;riderAt=new bu;rider=new sD(null,this.pal.frame,mT);bodies=[];pedals=[];rear;front;shock=null;chain=null;cockpit=null;close=!1;constructor(){this.riderAt.add(this.rider.group),this.root.add(this.frame,this.riderAt)}build(e,t=ri(e,2)){let{pal:n,frame:r,steering:i,lowers:a,crank:o}=this;Tb(r);for(let e of[r,i,a,o,this.saddle])e.clear();this.rear?.tread?.dispose(),this.front?.tread?.dispose(),this.bodies.length=0,this.cockpit=null,this.design=e,this.kin=t,this.motion=l7(t);let s=this.spec=_9(e,t),c=this.points=xb(s),l=this.paint=yD(n,e.look),u=(e,t)=>{for(let n of t)n.userData.part=e;return t};i.quaternion.identity(),i.position.set(0,0,0),r.add(i);let d=Cb(u5,s,`frame`);r.add(...u(`frame`,l.frame([...d.tubes(c,l.of(`frame`)),...d.mounts(c,l.of(`frame`))])));let f=Cb(rx,s,`fork`);i.add(...u(`fork`,f.upper(c,l.of(`fork`)))),a.add(...u(`fork`,f.lowers(c,l.of(`fork`)))),i.add(...u(`cockpit`,Cb(sx,s,`cockpit`).bar(c,l.of(`cockpit`),.78))),i.add(a);for(let e of s.bodies){let t=new bu;t.add(...u(`links`,l.frame(Cb(r5,s,`links`).body(c,l.of(`links`),e)))),this.bodies.push(t),r.add(t)}let p=Cb(sO,s,`wheels`);this.rear=cO(p,s.wheelR*K,s.tireR*K,.148,!0,n,s.cassette),this.front=cO(p,s.wheelF*K,s.tireF*K,.11,!1,n,[]),u(`wheels`,[this.rear.group,this.front.group]),this.front.group.position.copy(c.axle),a.add(this.front.group),r.add(this.rear.group);let m=this.mounts(0);this.shock=m&&new e7(Cb(T5,s,`shock`),s,...m,e.shock.stroke*.001,e.shock.spring.type===`coil`,n),this.shock&&r.add(...u(`shock`,[this.shock.group]));let h=Cb(c7,s,`cranks`).build(c,l.of(`cranks`));this.pedals=h.pedals,o.add(...u(`cranks`,h.all)),r.add(o);let g=t.gears[t.refGear],_=this.driveAt(0,0),v=s.nodes.find(e=>e.id===s.axleNode);this.chain=g&&_?new mD({ring:g.ring,cassette:s.cassette,cog:g.cog,cogZ:eO(s.cassette,g.cog),hangerZ:_x(c,v.x*K,v.y*K),idler:e.drivetrain.idler?.teeth??null},_,n):null,this.chain&&r.add(...u(`cranks`,[this.chain.group])),r.add(this.saddle),this.seat=-1,this.setFirstPerson(this.close)}mounts(e){let{motion:t,kin:{compiled:n}}=this;return!t||!n?null:[n.shockA,n.shockB].map(n=>G(...d7(t,e,n.body,n.x,n.y)))}driveAt(e,t){let{motion:n,kin:{compiled:r}}=this;if(!n||!r)return null;let[i,a]=d7(n,e,n.axle.body,n.axle.x,n.axle.y);return{x:i,y:a,tilt:n.axle.body<0?0:u7(n,e,n.axle.body)[2],idler:r.idler?d7(n,e,r.idler.body,r.idler.x,r.idler.y):null,crank:t}}seat=-1;setSeat(e){let t=Math.max(.415*mT.body.height-.02,.46),n=e?t:Math.max(t-.15,.46);if(n===this.seat)return;this.seat=n,Tb(this.saddle),this.saddle.clear();let r=Cb(h5,this.spec,`saddle`).build(this.points,this.pal,.41,n);for(let e of r)e.userData.part=`saddle`;this.saddle.add(...r)}setFirstPerson(e){if(this.close=e,this.rider.setFirstPerson(e),e&&!this.cockpit){let e=this.cockpit=new bu;e.position.copy(this.points.bar),e.add(...Cb(sx,this.spec,`cockpit`).controls(this.points,this.paint.of(`cockpit`)));for(let t of e.children)t.userData.part=`cockpit`;this.steering.add(e)}this.cockpit&&(this.cockpit.visible=e)}showControls(e){let t=this.close;this.setFirstPerson(e),t||(this.close=!1,this.rider.setFirstPerson(!1))}hideRider(){this.riderAt.visible=!1}through(e){this.root.updateMatrixWorld(!0);let t=this.frame.localToWorld(this.points.bar.clone()),n=new bT;n.step(0,{up:t.y,side:t.z,pitch:0,lean:0,bank:0},!0),e.position.fromArray(n.from(t.x)),e.up.set(0,1,0),e.lookAt(e.position.x+5,e.position.y+5*n.look,e.position.z);let r=this.riderAt.worldToLocal(e.position.clone());this.rider.see(r,new H(0,1,0).transformDirection(this.riderAt.matrixWorld.clone().invert())),this.hold()}update(e){let{motion:t,spec:n,points:r,kin:i,design:a,frame:o,steering:s}=this;if(!t||!i.compiled)return;let c=e.rear*m7(t),l=e.fork*a.front.forkTravel*K,u=h7(n,t,c,l);o.position.set(u.x,u.y,0),o.rotation.z=u.pitch,this.bodies.forEach((e,n)=>{let[r,i,a]=u7(t,c,n);e.position.set(r,i,0),e.rotation.z=a});let[d,f]=d7(t,c,t.axle.body,t.axle.x,t.axle.y);this.rear.group.position.set(d,f,0);for(let t of[this.rear,this.front])t.spin.rotation.z=e.roll-u.pitch,t.tread?.turn(e.roll-u.pitch);let p=r.steer,m=Math.atan2(Math.sin(e.steer),-p.y*Math.cos(e.steer)),h=s.quaternion.setFromAxisAngle(p,m);s.position.copy(r.headTop).applyQuaternion(h).negate().add(r.headTop),this.lowers.position.set(-l*p.x,-l*p.y,0);let g=G(Math.sin(u.pitch),Math.cos(u.pitch));uO(this.rear,.003,g.x,g.y),g.applyQuaternion(h.clone().invert()).setZ(0).normalize(),uO(this.front,.003,g.x,g.y);let _=this.mounts(c);_&&this.shock?.place(..._),this.crank.rotation.z=e.crank;let v=this.driveAt(c,e.crank);v&&this.chain?.place(v),this.setSeat(e.rider===`seated`),this.riderAt.visible=!!e.rider;let y=0;if(e.rider){let{x:t,y:n}=r.bar,i=function(e,t,n){let{p:r}=t,i=n.height/hT,a=r.heel*gT,o=e.thigh*i,s=e.shin*i,c=n.hip?n.hip[0]:r.fore*i,l=n.hip?n.hip[1]:function(e,t,n){let r=n/hT,i=rE(1,0,t.heel*gT,n,e.feet)[1],a=i+.14*r,o=i+(e.thigh+e.shin+xT)*r;for(let i=0;i<24;i++){let i=(a+o)/2;iE(e,t.heel,n,[t.fore*r,i])>t.knee?a=i:o=i}return(a+o)/2}(e,r,n.height);if(n.pivot&&!n.hip){let e=Math.cos(n.pivot),t=Math.sin(n.pivot);[c,l]=[e*c-t*l,t*c+e*l]}l+=n.rise??0;let u=vT.half-e.hipWidth/2*i,d=.99*(o+s),f=[1,-1].map(t=>rE(t,n.crank,a,n.height,e.feet));for(let e of f){let t=Math.sqrt(Math.max(d*d-(e[0]-c)**2-u*u,0));l=eE(l,e[1]+t+xT*i,.015*i)}let p=e.upperArm*i,m=e.forearm*i,h=_T.half-e.shoulderWidth/2*i,g=e=>Math.sqrt(Math.max(e*e-h*h,1e-6)),_=n.bar[0],v=n.bar[1]+_T.up,y=Math.hypot(e.torso-ST,CT)*i,b=g(((e,t,n)=>Math.sqrt(e*e+t*t+2*e*t*Math.cos(n)))(p,m,r.elbow*gT)),x=g(.985*(p+m)),S=Math.hypot(_-c,v-l);if(S>.985*(y+b)&&(b=Math.min(S/.985-y,x),S>.985*(y+b))){let e=.985*(y+b);c=_-Math.sqrt(Math.max(e*e-(v-l)**2,0)),S=Math.hypot(_-c,v-l)}b=wT(b,Math.abs(S-y)+1e-4,S+y-1e-4);let C=(_-c)/S,w=(v-l)/S,T=(y*y-b*b+S*S)/(2*S),E=Math.sqrt(Math.max(y*y-T*T,0)),D=c+C*T-w*E,O=l+w*T+C*E,k=Math.atan2(O-l,D-c)+Math.atan2(CT,e.torso-ST);return{hip:[c,l],shoulder:[c+Math.cos(k)*e.torso*i,l+Math.sin(k)*e.torso*i],flare:[t.flare[0]*gT,t.flare[1]*gT],splay:[t.splay[0]*gT,t.splay[1]*gT],chin:r.chin*gT,heel:a,look:t.look*gT,round:r.round,back:k,elbow:tE(p,m,Math.hypot(b,h)),knee:f.map(e=>tE(o,s,Math.hypot(e[0]-c,e[1]-l+xT*i,u)))}}(mT.body,function(e,t){let n={...e.positions[t]};if(t!==`corner`)return{p:n,flare:[n.flare,n.flare],splay:[n.splay,n.splay],look:0};let{flare:r,splay:i}=e.positions.attack;return{p:n,flare:[n.flare,r],splay:[n.splay,i],look:-e.motion.look}}(mT,e.rider),{bar:[t,n],crank:e.crank,height:mT.body.height});y=i.heel,this.put(i,e.crank,u)}for(let t of this.pedals)t.rotation.z=y-e.crank}hold=()=>{};put(e,t,n){let[r,i]=[Math.cos(n.pitch),Math.sin(n.pitch)],a=e=>[n.x+r*e[0]-i*e[1],n.y+i*e[0]+r*e[1]],[o,s]=[a(e.hip),a(e.shoulder)],[c,l]=[o[0]+.45*(s[0]-o[0]),o[1]+.45*(s[1]-o[1])];this.riderAt.position.set(c,l,0);let{body:u}=mT,d=(e,t)=>G(...a(e),t).sub(this.riderAt.position),f=n=>{let r=G(this.points.bar.x,this.points.bar.y+_T.up,n*this.points.half).applyQuaternion(this.steering.quaternion).add(this.steering.position);return{foot:d(rE(n,t,e.heel,u.height,u.feet),n*vT.half),hand:d([r.x,r.y],r.z)}},[p,m]=[f(1),f(-1)],h=[p.hand,m.hand];this.rider.update({hip:G(o[0]-c,o[1]-l),shoulder:G(s[0]-c,s[1]-l),feet:[p.foot,m.foot],hands:h,pitch:n.pitch,bodyRoll:0,height:u.height,stand:e}),this.hold=()=>mx(this.rider.group,h,this.points,this.frame.quaternion.clone().multiply(this.steering.quaternion)),this.hold()}part(e){this.root.updateMatrixWorld(!0);let t=new gd,n=new gd;return this.frame.traverseVisible(r=>{r.userData.part===e&&t.union(n.setFromObject(r))}),e===`wheels`&&(n.setFromObject(this.rear.group),t.copy(n)),{at:t.getCenter(new H),reach:Math.max(t.getSize(new H).length()*.5,.08)}}partOf(e){for(let t=e;t;t=t.parent)if(t.userData.part)return t.userData.part;return null}count(){let[e,t]=[0,0];return this.frame.traverse(n=>{n.isMesh&&(t++,e+=(n.geometry.getIndex()??n.geometry.getAttribute(`position`)).count/3*(n.isInstancedMesh?n.count:1))}),{triangles:Math.round(e),meshes:t}}dispose(){Tb(this.root),this.rear?.tread?.dispose(),this.front?.tread?.dispose();for(let e of Object.values(this.pal))e.dispose();bD(this.pal)}},pO=class extends td{constructor(){super(),this.name=`RoomEnvironment`,this.position.y=-3.5;let e=new Tm;e.deleteAttribute(`uv`);let t=new d_({side:1}),n=new d_,r=new C1(0xffffff,900,28,2);r.position.set(.418,16.199,.3),this.add(r);let i=new nm(e,t);i.position.set(-.757,13.219,.717),i.scale.set(31.713,28.305,28.591),this.add(i);let a=new pm(e,n,6),o=new yu;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);let s=new nm(e,mO(50));s.position.set(-16.116,14.37,8.208),s.scale.set(.1,2.428,2.739),this.add(s);let c=new nm(e,mO(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let l=new nm(e,mO(17));l.position.set(14.904,12.198,-1.832),l.scale.set(.15,4.265,6.331),this.add(l);let u=new nm(e,mO(43));u.position.set(-.462,8.89,14.52),u.scale.set(4.38,5.441,.088),this.add(u);let d=new nm(e,mO(20));d.position.set(3.235,11.486,-12.541),d.scale.set(2.5,2,.1),this.add(d);let f=new nm(e,mO(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){super.dispose();let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function mO(e){return new p_({color:0,emissive:0xffffff,emissiveIntensity:e})}function hO(e=!1){let t=new _6({antialias:!0,alpha:e,powerPreference:`high-performance`});return e&&t.setClearAlpha(0),t.toneMapping=4,t.toneMappingExposure=1.12,t.shadowMap.enabled=!0,t.shadowMap.type=1,t}function gO(e){let t=new td;t.background=new U(1185306);let n=new wv(e);t.environment=n.fromScene(new pO,.04).texture,n.dispose(),t.environmentIntensity=.5;let r=new E1(0xfff0dc,2.5);r.position.set(2.4,5.2,3.2),r.castShadow=!0,r.shadow.mapSize.set(2048,2048),r.shadow.radius=5,r.shadow.bias=-4e-4,r.shadow.normalBias=.012,Object.assign(r.shadow.camera,{left:-2,right:2,top:2.4,bottom:-1.6,near:.5,far:12});let i=new E1(0xaecbff,1.1);return i.position.set(-3,2.6,-3.5),t.add(r,i),t}function _O(e,t,n){let r=document.createElement(`canvas`);r.width=e,r.height=t,n(r.getContext(`2d`));let i=new xm(r);return i.colorSpace=bs,i.anisotropy=8,i}function vO(){let e=_O(1024,1024,e=>{let t=e.createRadialGradient(512,512,60,512,512,512);t.addColorStop(0,`#262d34`),t.addColorStop(.45,`#1a1f24`),t.addColorStop(1,`#12161a`),e.fillStyle=t,e.fillRect(0,0,1024,1024)}),t=new nm(new Em(4,72),new d_({map:e,roughness:.92,metalness:0})),n=_O(256,256,e=>{let t=e.createRadialGradient(128,128,40,128,128,128);t.addColorStop(0,`#fff`),t.addColorStop(1,`#000`),e.fillStyle=t,e.fillRect(0,0,256,256)});return t.material.alphaMap=n,t.material.transparent=!0,t.rotation.x=-Math.PI/2,t.receiveShadow=!0,t}var yO=24,bO=class{host;hooks;renderer=hO();scene=gO(this.renderer);camera=new x1(yO,1,.03,60);controls;bike=new fO;glow=new dp({color:0xff5a1f,transparent:!0,opacity:.5,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2});lit=[];hover=null;shown=null;built=null;broken=null;view=null;size={w:1,h:1};aside={now:0,to:0};dirty=!0;raf=0;last=0;time=0;flash=0;flight=null;seen;constructor(e,t){this.host=e,this.hooks=t;let{renderer:n,scene:r,camera:i}=this;n.setPixelRatio(Math.min(devicePixelRatio,2)),n.domElement.className=`stage-canvas`,n.domElement.setAttribute(`aria-label`,`The bike. Drag to turn it, scroll to come closer, click a part to pick it.`),e.append(n.domElement),r.add(this.bike.root,vO()),this.controls=new tT(i,n.domElement),Object.assign(this.controls,{enableDamping:!0,dampingFactor:.12,minDistance:.22,maxDistance:9,maxPolarAngle:1.7,zoomSpeed:.7,zoomToCursor:!0}),this.controls.addEventListener(`change`,()=>{this.dirty=!0}),this.controls.addEventListener(`start`,()=>{this.flight=null,this.view!==`first_person`&&this.view&&(this.view=null,t.onView(null))});let a=n.domElement,o={x:0,y:0};a.addEventListener(`pointerdown`,e=>{o={x:e.clientX,y:e.clientY}}),a.addEventListener(`pointerup`,e=>{e.button===0&&Math.hypot(e.clientX-o.x,e.clientY-o.y)<4&&t.onPart(this.under(e))}),a.addEventListener(`pointermove`,e=>{e.buttons||this.point(this.under(e))}),a.addEventListener(`pointerleave`,()=>this.point(null)),this.seen=new ResizeObserver(()=>this.fit()),this.seen.observe(e),this.fit(),this.look(`quarter`,!1),this.raf=requestAnimationFrame(this.tick)}fit(){let{clientWidth:e,clientHeight:t}=this.host;e&&t&&(this.size={w:e,h:t},this.renderer.setSize(e,t,!1),this.camera.aspect=e/t,this.camera.updateProjectionMatrix(),this.dirty=!0)}under(e){if(this.view===`first_person`)return null;let t=this.renderer.domElement.getBoundingClientRect(),n=new h0;n.setFromCamera(new V((e.clientX-t.left)/t.width*2-1,1-(e.clientY-t.top)/t.height*2),this.camera);for(let e of n.intersectObject(this.bike.frame,!0)){let t=this.bike.partOf(e.object);if(t)return t}return null}point(e){e!==this.hover&&(this.hover=e,this.renderer.domElement.style.cursor=e?`pointer`:``,this.hooks.onHover(e),this.light())}light(){for(let e of this.lit)e.removeFromParent();this.lit=[];let e=this.hover??(this.flash>0?this.shown?.part:null);if(this.dirty=!0,!e)return;this.bike.frame.traverse(t=>{if(!t.isMesh||this.bike.partOf(t)!==e)return;let n=t.isInstancedMesh?Object.assign(new pm(t.geometry,this.glow,t.count),{instanceMatrix:t.instanceMatrix}):new nm(t.geometry,this.glow);n.raycast=()=>{},this.lit.push(n)});let t=0;this.bike.frame.traverse(n=>{n.isMesh&&!this.lit.includes(n)&&this.bike.partOf(n)===e&&(this.lit[t].userData.on=n,t++)});for(let e of this.lit)e.userData.on.add(e)}set(e){let t=this.shown;if(this.shown=e,e.design!==this.built&&e.design!==this.broken){for(let e of this.lit)e.removeFromParent();this.lit=[];try{this.bike.build(e.design,aC(e.design)),this.built=e.design,this.broken=null}catch(t){this.broken=e.design,this.built=null,this.hooks.onTrouble(t.message)}this.light()}e.part&&e.part!==t?.part&&(this.flash=.7,this.light()),t&&t.pose===e.pose&&t.design===e.design||this.pose(e.pose)}pose(e){if(!this.built)return;let t=this.view===`first_person`;this.bike.setFirstPerson(t),this.bike.update(t?{...e,rider:e.rider??`cruise`}:e),t&&this.through(),this.dirty=!0}through(){this.camera.fov=78,this.bike.through(this.camera),this.camera.updateProjectionMatrix()}look(e,t=!0,n){let{camera:r,controls:i}=this,a=this.view;if(this.view=e,this.hooks.onView(e),i.enabled=e!==`first_person`,this.dirty=!0,e===`first_person`){this.flight=null,this.shown&&this.pose(this.shown.pose);return}(a===`first_person`||r.fov!==yO)&&(r.fov=yO,r.up.set(0,1,0),r.updateProjectionMatrix(),t=!1,this.shown&&this.pose(this.shown.pose));let o=!!this.shown?.pose.rider,{at:s,reach:c}=n&&this.built?this.bike.part(n):{at:new H(0,o?.95:.54,0),reach:o?1.12:.88},l=1.16*c/Math.tan(yO*Math.PI/360)/Math.min(1,this.size.w/this.size.h/(o&&!n?1:1.35)),u=(e?new H(...aw[e].to):r.position.clone().sub(i.target)).setLength(l).add(s);!t||matchMedia(`(prefers-reduced-motion: reduce)`).matches?(r.position.copy(u),i.target.copy(s),i.update(),this.flight=null):this.flight={from:r.position.clone(),at:i.target.clone(),to:u,look:s.clone(),t:0}}keepClear(e){this.aside.to=Math.min(e,this.size.w*.5)/2,this.dirty=!0}tick=e=>{this.raf=requestAnimationFrame(this.tick);let t=Math.min((e-this.last)/1e3,.05);if(this.last=e,this.flash>0&&(this.flash-=t)<=0&&this.light(),this.shown?.playing){this.time+=t;let e=.5-.5*Math.cos(this.time*2.1);this.hooks.onTravel(e,.5-.5*Math.cos(this.time*2.1-.35))}if(this.flight){let e=this.flight;e.t=Math.min(e.t+t/.55,1);let n=1-(1-e.t)**3;this.controls.target.lerpVectors(e.at,e.look,n);let[r,i]=[e.from.clone().sub(e.at),e.to.clone().sub(e.look)],[a,o]=[new v0().setFromVector3(r),new v0().setFromVector3(i)],s=o.theta-a.theta;s>Math.PI&&(s-=2*Math.PI),s<-Math.PI&&(s+=2*Math.PI),this.camera.position.setFromSpherical(new v0(a.radius+(o.radius-a.radius)*n,a.phi+(o.phi-a.phi)*n,a.theta+s*n)).add(this.controls.target),e.t>=1&&(this.flight=null),this.dirty=!0}if(Math.abs(this.aside.now-this.aside.to)>.5&&(this.aside.now+=(this.aside.to-this.aside.now)*Math.min(1,t*9),this.dirty=!0),this.view!==`first_person`&&this.controls.update(),!this.dirty)return;this.dirty=!1;let{w:n,h:r}=this.size;this.view===`first_person`?this.camera.clearViewOffset():this.camera.setViewOffset(n,r,-this.aside.now,0,n,r),this.renderer.render(this.scene,this.camera)};dispose(){cancelAnimationFrame(this.raf),this.seen.disconnect(),this.controls.dispose(),this.bike.dispose(),this.glow.dispose(),this.renderer.dispose(),this.renderer.domElement.remove()}};async function xO(e,t){let n=t.writable.getWriter();n.write(e).catch(()=>{}),n.close().catch(()=>{});let r=t.readable.getReader(),i=[],a=0;for(;;){let{done:e,value:t}=await r.read();if(e)break;if((a+=t.length)>1e6)throw r.cancel(),Error(`too large`);i.push(t)}let o=new Uint8Array(a),s=0;for(let e of i)o.set(e,s),s+=e.length;return o}async function SO(e,t){let n=await xO(new TextEncoder().encode(JSON.stringify(t)),new CompressionStream(`deflate-raw`)),r=``;for(let e of n)r+=String.fromCharCode(e);return`${e}#bike=z${btoa(r).replace(/\+/g,`-`).replace(/\//g,`_`).replace(/=+$/,``)}`}async function CO(e=location.hash){let t=/[#&]bike=([zj])([A-Za-z0-9_-]{1,200000})/.exec(e);if(!t)return{design:null,bad:/[#&]bike=/.test(e)};try{let e=Uint8Array.from(atob(t[2].replace(/-/g,`+`).replace(/_/g,`/`)),e=>e.charCodeAt(0)),n=JSON.parse(new TextDecoder().decode(t[1]===`z`?await xO(e,new DecompressionStream(`deflate-raw`)):e)),{design:r}=lr(n?.bike??n);return{design:r,bad:!r}}catch{return{design:null,bad:!0}}}var wO=24,TO=class{renderer=hO(!0);scene=gO(this.renderer);camera=new x1(wO,1,.05,40);bike=new fO;floor=vO();has=null;constructor(){this.scene.add(this.bike.root,this.floor)}wear(e){this.has!==e&&(this.has=null,this.bike.build(e,aC(e)),this.has=e)}shoot(e,t,n,r,i=1,a=!1){let{renderer:o,camera:s,bike:c}=this;if(o.setPixelRatio(1),o.setSize(t,n,!1),s.fov=e===`first_person`?78:wO,s.aspect=t/n,s.near=.05,s.up.set(0,1,0),e===`first_person`)c.through(s);else{(e===`above`||e===`below`)&&s.up.set(1,0,0);let{at:o,reach:l}=r?c.part(r):{at:new H(0,a?.93:.52,0),reach:a?1.04:.86},u=1.14*l/Math.tan(wO*Math.PI/360)/Math.min(1,t/n)/i;s.position.set(...aw[e].to).setLength(u).add(o),s.lookAt(o),r&&(s.near=Math.max(u-1.6*l,.05))}return s.updateProjectionMatrix(),o.render(this.scene,s),o.domElement}thumb(e,t){this.scene.background=null,this.floor.visible=!1,this.wear(t),this.bike.update(dO);let n=this.shoot(`side`,e.width,e.height,void 0,1.5),r=e.getContext(`2d`);r.clearRect(0,0,e.width,e.height),r.drawImage(n,0,0)}attempt(e){try{this.wear(e);for(let e of[dO,{...dO,rear:1,fork:1},{...dO,rear:.4,steer:.5,rider:`attack`},{...dO,rider:`seated`}])this.bike.update(e);return this.bike.setFirstPerson(!0),this.bike.setFirstPerson(!1),this.shoot(`quarter`,64,64),null}catch(e){return this.has=null,e.message}}sheet(e,{sides:t,part:n,pose:r,alone:i}){let[a,o]=n?[700,620]:[860,600],s=t.length>1?2:1,c=document.createElement(`canvas`);c.width=a*s,c.height=o*Math.ceil(t.length/s);let l=c.getContext(`2d`);l.font=`500 20px "IBM Plex Mono", monospace`,l.lineWidth=5;let{bike:u}=this;this.scene.background=new U(3752523),this.floor.visible=!n,this.wear(e);let d=this.renderer.toneMappingExposure,f={...dO,...r},p=[];try{n&&(this.renderer.toneMappingExposure=d*1.35),t.forEach((e,t)=>{let r=e===`first_person`;u.setFirstPerson(r),n===`cockpit`&&!r&&u.showControls(!0),u.update(r?{...f,rider:f.rider??`cruise`}:f),i&&n&&u.frame.traverse(e=>{e.userData.part&&e.userData.part!==n&&e.visible&&(e.visible=!1,p.push(e))});let[c,d]=[t%s*a,Math.floor(t/s)*o];l.drawImage(this.shoot(e,a,o,n,1,!!f.rider),c,d);for(let e of p.splice(0))e.visible=!0;let m=`${n?`${b9[n].name}, `:``}${r?`through `:`from `}${aw[e].name}`;l.strokeStyle=`rgba(20, 25, 30, 0.85)`,l.fillStyle=`#e9edf0`,l.strokeText(m,c+16,d+32),l.fillText(m,c+16,d+32)})}finally{this.renderer.toneMappingExposure=d,u.setFirstPerson(!1)}return c.toDataURL(`image/jpeg`,.88)}},EO=Symbol.for(`pv`),ek=0;function Q(e,t,n,r,i,a){t||={};var o,s,c=t;if(`ref`in c&&typeof e!=`function`)for(s in c={},t)s==`ref`?o=t[s]:c[s]=t[s];var l={type:e,props:c,key:n,ref:o,__k:null,__:null,__b:0,__e:null,__c:null,constructor:EO,__v:--ek,__i:-1,__u:0};return(i||a)&&(l.__source=i,l.__self=a),rn.vnode&&rn.vnode(l),l}var tk={undo:`M6 3 3 6l3 3M3 6h7a3.5 3.5 0 0 1 0 7H7`,redo:`m10 3 3 3-3 3M13 6H6a3.5 3.5 0 0 0 0 7h3`,play:`M5 3v10l8-5z`,pause:`M5 3v10M11 3v10`,close:`m4 4 8 8M12 4l-8 8`,down:`m4 6 4 4 4-4`,stop:`M4.5 4.5h7v7h-7z`,send:`M8 13V3M4 7l4-4 4 4`,push:`M8 10V2M5 5l3-3 3 3M3 9v4h10V9`,angle:`M3 13 13 3M3 13h10M8.5 13a6 6 0 0 0-1.7-3.9`,link:`M6.5 9.5 9.5 6.5M7 4.5l1-1a3.2 3.2 0 0 1 4.5 4.5l-1 1M9 11.5l-1 1A3.2 3.2 0 0 1 3.5 8l1-1`,bin:`M3 4.5h10M6.5 4.5V3h3v1.5M4.5 4.5 5 13h6l.5-8.5`,tick:`m3.5 8.5 3 3 6-7`,warn:`M8 3 2.5 13h11zM8 7v3M8 11.6v.2`,save:`M3 3h8l2 2v8H3zM5.5 3v3.5h5V3M5.5 13V9.5h5V13`,copy:`M5.5 5.5h7.5V13H5.5zM10.5 5.5V3H3v7.5h2.5`,plus:`M8 3v10M3 8h10`,out:`M9 3h4v4M13 3 7.5 8.5M11 9.5V13H3V5h3.5`,picture:`M2.5 3.5h11v9h-11zM2.5 11l3.2-3.4 2.4 2.4 1.7-1.6 3.7 3.4M10.6 6.2v.1`},nk=({name:e})=>Q(`svg`,{viewBox:`0 0 16 16`,width:`15`,height:`15`,fill:e===`play`||e===`stop`?`currentColor`:`none`,stroke:`currentColor`,"stroke-width":`1.5`,"stroke-linecap":`round`,"stroke-linejoin":`round`,"aria-hidden":`true`,children:Q(`path`,{d:tk[e]})}),rk=({children:e,icon:t,title:n,main:r,on:i,quiet:a,disabled:o,class:s,onClick:c})=>Q(`button`,{type:`button`,class:`btn ${r?`main`:``} ${a?`quiet`:``} ${e?``:`only`} ${s??``}`,"aria-pressed":i,title:n,"aria-label":e?void 0:n,disabled:o,onClick:c,children:[t&&Q(nk,{name:t}),e]});function ik({value:e,options:t,onChange:n,label:r}){return Q(`div`,{class:`seg`,role:`group`,"aria-label":r,children:t.map(t=>Q(`button`,{type:`button`,"aria-pressed":t.id===e,onClick:()=>n(t.id),children:t.name},t.id))})}function ak({title:e,children:t,aside:n,closed:r}){return Q(`details`,{class:`section`,open:!r,children:[Q(`summary`,{children:[Q(`span`,{class:`micro`,children:e}),n]}),Q(`div`,{class:`rows`,children:t})]})}function ok({m:e}){let t=Z(t=>e.get(t.design)),n=Z(t=>e.get(t.base)),r=ve(null),i=+(e.step<1),a=e=>e.toFixed(i),o=t=>{let n=r.current??={name:vC(),timer:0};clearTimeout(n.timer);let i=Math.min(Math.max(Math.round(t/e.step)*e.step,e.min),e.max);yC(e.name,t=>e.set(t,Number(i.toFixed(3))),n.name)},s=()=>{let e=r.current;e&&(e.timer=window.setTimeout(()=>r.current=null,500))},c=t=>`${(Math.min(Math.max(t,e.min),e.max)-e.min)/(e.max-e.min)*100}%`,l=Math.abs(t-n)>e.step*.51,u=e.unit;return Q(`div`,{class:`slider`,"data-moved":l||void 0,children:[Q(`label`,{for:e.key,title:e.hint,onDblClick:()=>{o(n),s()},children:e.name}),l&&Q(`button`,{type:`button`,class:`back`,title:`Back to ${a(n)} ${u}`,onClick:()=>{o(n),s()},children:a(n)}),Q(ck,{text:a(t),unit:u,label:`${e.name}, typed`,onDone:e=>{let t=parseFloat(e.replace(`,`,`.`));Number.isFinite(t)&&(o(t),s())},onNudge:n=>{o(t+n*e.step),s()}}),Q(`div`,{class:`track`,style:{"--at":c(t),"--home":c(n)},children:Q(`input`,{id:e.key,type:`range`,min:e.min,max:e.max,step:e.step,value:t,"aria-valuetext":`${a(t)} ${u}`,onInput:e=>o(Number(e.currentTarget.value)),onChange:s,onKeyDown:n=>{let r={ArrowRight:1,ArrowUp:1,ArrowLeft:-1,ArrowDown:-1}[n.key];r&&(n.preventDefault(),o(t+r*e.step*(n.shiftKey?10:1)),s())}})})]})}function sk({label:e,value:t,min:n=0,max:r=1,text:i,onChange:a}){let o=e=>`${(e-n)/(r-n)*100}%`;return Q(`label`,{class:`slider`,children:[Q(`span`,{children:e}),Q(`span`,{class:`typed plain`,children:i}),Q(`span`,{class:`track`,style:{"--at":o(t),"--home":o(0)},children:Q(`input`,{type:`range`,min:n,max:r,step:(r-n)/200,value:t,"aria-valuetext":i,onInput:e=>a(Number(e.currentTarget.value))})})]})}function ck({text:e,unit:t,label:n,onDone:r,onNudge:i}){let[a,o]=ge(null),s=()=>{a!==null&&a!==e&&r(a),o(null)};return Q(`span`,{class:`typed`,children:[Q(`input`,{value:a??e,"aria-label":n,inputMode:`decimal`,spellcheck:!1,onFocus:t=>{o(e),t.currentTarget.select()},onInput:e=>o(e.currentTarget.value),onBlur:s,onKeyDown:e=>{e.key===`Enter`?(s(),e.currentTarget.blur()):e.key===`Escape`?(o(null),e.currentTarget.blur()):(e.key===`ArrowUp`||e.key===`ArrowDown`)&&(e.preventDefault(),o(null),i((e.key===`ArrowUp`?1:-1)*(e.shiftKey?10:1)))}}),t&&Q(`em`,{children:t})]})}var lk={all:[`Make the frame look like carbon`,`Sleeker, with fewer visible bolts`,`Give it a color set you like`],frame:[`Hide the welds and smooth the joints`,`A slimmer top tube that flows into the seat tube`,`Add a frame protector under the down tube`],links:[`A one piece rocker, machined from solid`,`Slimmer stays that bend round the tire`,`Bigger bearings with caps`],fork:[`A beefier crown with a cutout`,`Lowers with a sharper arch`,`Add a fender under the arch`],cockpit:[`A shorter, chunkier stem`,`Grips with more ribs and a clamp`,`Tidier brake hoses`],saddle:[`A shorter saddle with a cutout`,`A thinner, flatter saddle`,`Rounder nose`],wheels:[`Straight spokes and a bigger hub`,`A sharper rim profile`,`A brake rotor with cutouts`],cranks:[`Hollow carbon arms`,`Thin pedals with more pins`,`A cleaner chainring`],shock:[`A stepped can with a wide collar`,`A slimmer shaft and a bigger can`,`Rounder ends`]},uk=[{id:`claude-opus-5-6`,name:`Opus 5.6`},{id:`claude-sonnet-5-6`,name:`Sonnet 5.6`},{id:`claude-fable-5-2`,name:`Fable 5.2`}],dk=[{id:`low`,name:`Quick`},{id:`medium`,name:`Careful`},{id:`high`,name:`Thorough`}];function fk(){let e=Z(e=>e.turns),t=Z(e=>e.asking),n=Z(e=>e.claude),r=Z(e=>e.part),i=Z(e=>e.brain),a=Z(e=>e.effort),[o,s]=ge(``),[c,l]=ge([]),u=Z(e=>e.log),d=e=>X({log:e}),f=ve(null),p=ve(null),m=e.at(-1);_e(()=>{p.current?.scrollTo({top:1e6,behavior:`smooth`})},[m?.steps.length,m?.reply,m?.failed,e.length,u]),_e(()=>{let e=e=>{e.key===`/`&&!/INPUT|TEXTAREA|SELECT/.test(e.target.tagName)&&(e.preventDefault(),f.current?.focus())};return addEventListener(`keydown`,e),()=>removeEventListener(`keydown`,e)},[]),_e(()=>{let e=f.current;e&&(e.style.height=`0`,e.style.height=`${Math.min(e.scrollHeight,110)}px`)},[o]);let h=(e=o)=>{e.trim()&&!t&&(d(!0),s(``),l([]),pw(e,c))},g=n&&!n.ok,_=e=>{let n=[...e??[]].filter(e=>e.type.startsWith(`image/`));return!n.length||t||g?!1:(Promise.all(n.map(gk)).then(e=>{l(t=>[...t,...e].slice(0,4)),f.current?.focus()},()=>X({toast:{text:`That picture couldn't be opened. Try a JPEG or PNG.`,tone:`bad`}})),!0)};return Q(`section`,{class:`ask`,"aria-label":`Ask Claude to change the bike`,onDragOver:e=>e.preventDefault(),onDrop:e=>{e.preventDefault(),_(e.dataTransfer?.files)},children:[u&&e.length>0&&Q(`div`,{class:`log`,children:[Q(`header`,{children:[Q(`span`,{class:`micro`,children:`Changes by request`}),Q(rk,{quiet:!0,onClick:()=>{_w(),d(!1)},disabled:t,title:`Forget these requests and start over`,children:`New conversation`}),Q(rk,{quiet:!0,icon:`close`,title:`Hide`,onClick:()=>d(!1)})]}),Q(`div`,{class:`turns`,ref:p,children:e.map((n,r)=>Q(pk,{turn:n,live:t&&r===e.length-1,onPick:h},n.id))})]}),!u&&!o&&!t&&!g&&Q(`div`,{class:`ideas`,children:[lk[r??`all`].map(e=>Q(`button`,{type:`button`,onClick:()=>{s(e),f.current?.focus()},children:e},e)),e.length>0&&Q(`button`,{type:`button`,class:`again`,onClick:()=>d(!0),children:`Show the last request`})]}),g?Q(`p`,{class:`signin`,children:[Q(nk,{name:`warn`}),Q(`span`,{children:[n.why,` The prompt box uses your own Claude plan through Claude Code. Everything else here works without it.`]})]}):Q(`form`,{class:`line`,onSubmit:e=>{e.preventDefault(),h()},children:[c.length>0&&Q(`div`,{class:`given`,children:c.map((e,t)=>Q(`button`,{type:`button`,title:`Leave this picture out`,onClick:()=>l(c.filter((e,n)=>n!==t)),children:[Q(`img`,{src:e,alt:`Picture ${t+1} to go by`}),Q(nk,{name:`close`})]},e))}),Q(`label`,{class:`btn quiet only`,title:`Add a picture to go by. You can paste or drop one too.`,children:[Q(nk,{name:`picture`}),Q(`input`,{type:`file`,class:`sr`,accept:`image/*`,multiple:!0,disabled:t,"aria-label":`Add a picture to go by`,onChange:e=>{_(e.currentTarget.files),e.currentTarget.value=``}})]}),r&&Q(`button`,{type:`button`,class:`about-part`,title:`Ask about the whole bike instead`,onClick:()=>X({part:null}),children:[b9[r].name,Q(nk,{name:`close`})]}),Q(`textarea`,{ref:f,rows:1,value:o,placeholder:t?`Working on it…`:r?`Ask for any change to ${b9[r].inText}`:`Ask for any change to how the bike looks`,"aria-label":`Ask for a change to the bike`,disabled:t,onInput:e=>s(e.currentTarget.value),onFocus:()=>e.length>0&&t&&d(!0),onPaste:e=>{_(e.clipboardData?.files)&&e.preventDefault()},onKeyDown:e=>{e.key===`Enter`&&!e.shiftKey&&(e.preventDefault(),h()),e.key===`Escape`&&e.currentTarget.blur()}}),Q(`label`,{class:`pick`,title:`Which Claude answers, on your plan`,children:[Q(`select`,{value:i,disabled:t,onChange:e=>iw({brain:e.currentTarget.value}),children:uk.map(e=>Q(`option`,{value:e.id,children:e.name},e.id))}),Q(nk,{name:`down`})]}),Q(`label`,{class:`pick`,title:`How long it thinks. Quick uses the least of your plan.`,children:[Q(`select`,{value:a,disabled:t,onChange:e=>iw({effort:e.currentTarget.value}),children:dk.map(e=>Q(`option`,{value:e.id,children:e.name},e.id))}),Q(nk,{name:`down`})]}),t?Q(rk,{icon:`stop`,onClick:mw,children:`Stop`}):Q(`button`,{type:`submit`,class:`btn main`,disabled:!o.trim(),children:`Ask`})]})]})}function pk({turn:e,live:t,onPick:n}){Z(e=>e.past);let r=e.changed,i=!t&&r&&!e.undone&&hw(e.id);return Q(`article`,{class:`turn`,"data-undone":e.undone||void 0,children:[Q(`p`,{class:`you`,children:e.you}),e.pictures&&Q(`div`,{class:`given`,children:e.pictures.map((e,t)=>Q(`img`,{src:e,alt:`Picture ${t+1} to go by`},t))}),e.steps.map((e,t)=>Q(mk,{step:e},t)),t&&Q(`p`,{class:`busy`,children:[Q(`i`,{}),Q(`i`,{}),Q(`i`,{}),Q(`span`,{class:`sr`,children:`Working`})]}),e.question&&Q(`div`,{class:`question`,children:[Q(`p`,{children:e.question.text}),e.question.options.map(e=>Q(rk,{onClick:()=>n(e),children:e},e))]}),e.reply&&Q(`p`,{class:`reply`,children:e.reply}),e.failed&&Q(`p`,{class:`failed`,children:e.failed}),!t&&r&&Q(`footer`,{children:e.undone?Q(`span`,{class:`quiet`,children:`Undone`}):Q(y,{children:[Q(`span`,{class:`quiet`,children:[`Changed the bike`,e.seconds?` in ${hk(e.seconds)}`:``]}),i&&Q(rk,{icon:`undo`,onClick:()=>gw(e.id),children:`Undo`})]})})]})}function mk({step:e}){return e.kind===`say`?Q(`p`,{class:`say`,children:e.text}):Q(`div`,{class:`step`,"data-kind":e.kind,children:[Q(`p`,{children:e.text}),e.picture&&Q(`img`,{src:e.picture,alt:``})]})}var hk=e=>e<90?`${e} s`:`${Math.floor(e/60)} min ${e%60} s`;async function gk(e){let t=await createImageBitmap(e),n=Math.min(1,1500/Math.max(t.width,t.height)),r=document.createElement(`canvas`);r.width=Math.max(1,Math.round(t.width*n)),r.height=Math.max(1,Math.round(t.height*n));let i=r.getContext(`2d`);return i.fillStyle=`#ffffff`,i.fillRect(0,0,r.width,r.height),i.drawImage(t,0,0,r.width,r.height),t.close(),r.toDataURL(`image/jpeg`,.88)}var _k=`pbl.garage.v1`,vk=`pbl.suspension.design.v1`,yk=e=>{try{return JSON.parse(localStorage.getItem(e)??`null`)}catch{return null}};function bk(){let e=yk(_k)?.bikes;return(Array.isArray(e)?e:[]).flatMap(e=>{if(!e||e.format!==`pbl.suspension.bike`||typeof e.name!=`string`)return[];let{design:t}=lr(e.data);return t?[{id:String(e.id),name:e.name,from:String(e.from??``),design:t}]:[]})}function xk(){let e=yk(vk);return e?lr(e?.design??e).design:null}var Sk=e=>{let t=t=>{(t.key===_k||t.key===vk)&&e()};return addEventListener(`storage`,t),()=>removeEventListener(`storage`,t)},Ck=`
@property --gar-paint { syntax: '<color>'; inherits: true; initial-value: #1c6a78; }
.gar, .gar-solo {
  --g-bg: var(--garage-bg, var(--bg-0, #0c1012));
  --g-side: var(--garage-side, var(--bg-1, #12171a));
  --g-line: var(--garage-line, var(--line-2, var(--line, #2e363e)));
  --g-text: var(--garage-text, var(--text, var(--ink, #e9edf0)));
  --g-dim: var(--garage-dim, var(--text-2, var(--dim, #a4aeb8)));
  --g-hot: var(--garage-hot, var(--accent, var(--hot, #ff5a1f)));
  --g-on-hot: var(--garage-on-hot, #140700);
  --g-warn: var(--warn, #ffb020);
  --g-round: var(--garage-round, var(--radius, 4px));
}
.gar {
  position: fixed; inset: 0; box-sizing: border-box; width: 100vw; height: 100vh; height: 100dvh; max-width: none; max-height: none;
  margin: 0; padding: 0; border: 0; overflow: hidden; overscroll-behavior: contain;
  background: var(--g-bg); color: var(--g-text); color-scheme: dark;
  font-size: 14px; font-weight: 400; line-height: 1.45; font-family: var(--font-ui, var(--ui, inherit)); text-align: left; text-shadow: none;
  -webkit-font-smoothing: antialiased; transition: --gar-paint .5s;
}
.gar[open] { display: grid; grid-template: minmax(0, 1fr) auto / minmax(0, 1fr) clamp(320px, 28vw, 430px); animation: gar-in .22s ease-out; }
.gar::backdrop { background: #000; }
@keyframes gar-in { from { opacity: 0; } }
.gar *, .gar *::before, .gar *::after, .gar-solo * { box-sizing: border-box; }
.gar h2, .gar h3, .gar-solo ul, .gar-solo li, .gar p, .gar dl, .gar dd, .gar dt, .gar ul, .gar li { margin: 0; padding: 0; list-style: none; font-size: inherit; font-weight: inherit; letter-spacing: normal; text-transform: none; }
.gar button { appearance: none; margin: 0; font: inherit; letter-spacing: normal; text-transform: none; text-shadow: none; color: inherit; cursor: pointer; -webkit-tap-highlight-color: transparent; }
.gar :focus { outline: none; }
.gar :focus-visible, .by-pad .gar :focus { outline: 2px solid var(--g-hot); outline-offset: 2px; }
.gar [hidden] { display: none !important; }
.gar-sr { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }

/* The bike */
.gar-stage { position: relative; grid-area: 1 / 1; min-width: 0; min-height: 0; overflow: hidden; background:
  radial-gradient(64% 58% at 50% 46%, color-mix(in oklab, var(--gar-paint) 30%, transparent), transparent 74%),
  linear-gradient(180deg, color-mix(in oklab, var(--g-bg) 72%, #000) 0%, var(--g-bg) 62%, color-mix(in oklab, var(--g-bg) 80%, #000)); }
.gar-view { position: absolute; inset: 0; }
.gar-canvas { display: block; width: 100%; height: 100%; opacity: 0; cursor: grab; touch-action: pan-y; }
.gar-canvas:active { cursor: grabbing; }
.gar-big { position: absolute; left: 50%; top: 53%; width: min(76%, 125vh); transform: translate(-50%, -50%); color: var(--g-text); opacity: 0; transition: opacity .25s; pointer-events: none; }
.gar[data-view='wait'] .gar-big { opacity: .28; transition-delay: .25s; }
.gar[data-view='lines'] .gar-big { opacity: .95; }
.gar[data-view='lines'] .gar-canvas { visibility: hidden; }
.gar-top { position: absolute; z-index: 2; inset: 0 0 auto; padding: clamp(16px, 2.4vw, 34px) clamp(16px, 2.6vw, 40px); pointer-events: none; }
.gar-top h2 { color: var(--g-dim); font-weight: 500; }
.gar-top h3 { margin: .1em 0 .12em -.03em; max-width: 14ch; font-size: clamp(38px, 5.6vw, 104px); line-height: .94; font-weight: 720; font-stretch: 82%; letter-spacing: -.025em; text-wrap: balance; overflow-wrap: anywhere; }
.gar[data-framed] .gar-top { padding-top: max(50px, clamp(16px, 2.4vw, 34px)); }
.gar-top h3[data-long] { max-width: 20ch; font-size: clamp(28px, 3.4vw, 60px); line-height: 1; }
.gar-corner { position: absolute; z-index: 2; left: clamp(16px, 2.6vw, 40px); right: clamp(12px, 1.6vw, 24px); bottom: clamp(10px, 1.4vw, 20px); display: flex; align-items: center; justify-content: space-between; gap: 12px; pointer-events: none; }
.gar-on { display: inline-flex; align-items: center; gap: 8px; font-weight: 550; }
.gar-on::before { content: ''; width: 9px; height: 9px; border-radius: 50%; background: var(--g-hot); }
.gar-note { color: var(--g-dim); }
.gar .gar-small { display: inline-flex; align-items: center; gap: 7px; min-height: 34px; padding: 0 12px; margin-left: auto; border: 1px solid transparent; border-radius: var(--g-round); background: none; color: var(--g-dim); font-size: 13px; pointer-events: auto; transition: color .12s, background .12s; }
.gar .gar-small:hover { color: var(--g-text); background: color-mix(in oklab, var(--g-text) 9%, transparent); }
.gar-small svg { width: 16px; height: 16px; flex: none; }

/* What it says about it */
.gar-side { grid-area: 1 / 2; display: grid; grid-template-rows: auto minmax(0, 1fr) auto; min-height: 0; border-left: 1px solid var(--g-line); background: var(--g-side); }
.gar-shut { display: flex; justify-content: flex-end; padding: 10px 10px 0; }
.gar-shut .gar-small { margin: 0; }
.gar-facts { min-height: 0; overflow-y: auto; overscroll-behavior: contain; padding: 4px clamp(18px, 1.8vw, 30px) 20px; scrollbar-width: thin; }
.gar-facts .gar-for { margin-bottom: clamp(14px, 2.4vh, 26px); font-size: 1.15em; line-height: 1.4; text-wrap: pretty; }
.gar-facts > h4 { margin: 0 0 12px; color: var(--g-dim); font-size: 13px; line-height: 1.3; font-weight: 450; }
.gar-bars { display: grid; gap: clamp(9px, 1.5vh, 16px); }
.gar-bars li { display: grid; grid-template-columns: 8.2em minmax(0, 1fr); align-items: center; gap: 12px; }
.gar-bar { position: relative; height: 10px; border-radius: 2px; background: color-mix(in oklab, var(--g-text) 10%, transparent); }
.gar-bar i { position: absolute; inset: 0 auto 0 0; transition: width .4s cubic-bezier(.2, .8, .2, 1), left .4s cubic-bezier(.2, .8, .2, 1); }
.gar-has { border-radius: 2px 0 0 2px; background: var(--g-text); }
.gar-more { background: var(--g-hot); border-radius: 0 2px 2px 0; }
.gar-less { background: repeating-linear-gradient(115deg, color-mix(in oklab, var(--g-text) 38%, transparent) 0 1.5px, transparent 1.5px 5px); }
.gar-bar .gar-mark { inset: -5px auto -5px 0; width: 2px; margin-left: -1px; background: var(--g-text); box-shadow: 0 0 0 1.5px var(--g-side); }
.gar-key { display: flex; align-items: center; gap: 9px; min-height: 1.45em; margin: 14px 0 0 !important; color: var(--g-dim); font-size: 13px; }
.gar-key::before { content: ''; flex: none; width: 2px; height: 15px; background: var(--g-text); }
.gar-key[data-same]::before { display: none; }
.gar-figures { display: grid; grid-template-columns: 1fr 1fr; gap: 14px 18px; margin-top: 20px !important; padding-top: 18px !important; border-top: 1px solid var(--g-line); }
.gar-figures dt { color: var(--g-dim); font-size: 13px; }
.gar-figures dd { font-size: 14px; line-height: 1.35; }
.gar-figures b { white-space: nowrap; font-variant-numeric: tabular-nums; font-size: 21px; line-height: 1.25; font-weight: 500; letter-spacing: -.02em; }
.gar-figures small { font-size: 13px; color: var(--g-dim); }
.gar-warn { display: flex; gap: 10px; margin-top: 18px !important; font-weight: 500; text-wrap: pretty; }
.gar-warn svg { flex: none; width: 18px; height: 18px; margin-top: 1px; color: var(--g-warn); }
.gar-go { padding: 14px clamp(18px, 1.8vw, 30px) clamp(16px, 1.6vw, 26px); border-top: 1px solid var(--g-line); }
.gar .gar-main { display: block; width: 100%; min-height: 52px; padding: 8px 20px; border: 0; border-radius: var(--g-round); background: var(--g-hot); color: var(--g-on-hot); font-size: 17px; font-weight: 680; transition: filter .12s, background .2s, color .2s; }
.gar .gar-main:hover { filter: brightness(1.1); }
.gar .gar-main:active { filter: brightness(.94); }
.gar .gar-main[data-same] { background: color-mix(in oklab, var(--g-text) 13%, var(--g-side)); color: var(--g-text); }
.gar-go p { margin-top: 9px; color: var(--g-dim); font-size: 13px; text-align: center; text-wrap: balance; }
.gar-more-link { display: flex; justify-content: center; margin-top: 6px; }
.gar-more-link .gar-small { margin: 0; text-decoration: none; }

/* All of them */
.gar-rail { grid-area: 2 / 1 / 3 / 3; display: flex; gap: clamp(20px, 2.4vw, 44px); min-width: 0; overflow-x: auto; overscroll-behavior-x: contain; padding: 12px clamp(12px, 2vw, 32px) 14px; border-top: 1px solid var(--g-line); background: var(--g-bg); scrollbar-width: thin; scroll-padding: 0 32px; }
.gar-rail > section { flex: none; }
.gar-rail h4 { position: sticky; left: 0; width: max-content; margin: 0 0 7px; padding: 0 8px; color: var(--g-dim); font-size: 13px; line-height: 1.3; font-weight: 450; }
.gar-rail ul { display: flex; gap: 4px; }
.gar .gar-pick { position: relative; display: block; width: clamp(118px, 10.5vw, 176px); padding: 8px 8px 10px; border: 0; border-radius: var(--g-round); background: none; text-align: left; transition: background .15s; }
.gar .gar-pick:hover { background: color-mix(in oklab, var(--g-text) 6%, transparent); }
.gar .gar-pick[aria-pressed='true'] { background: color-mix(in oklab, var(--g-text) 11%, transparent); }
.gar-pick svg { display: block; width: 100%; height: auto; margin-bottom: 7px; opacity: .72; transition: opacity .15s; }
.gar-pick:hover svg, .gar-pick[aria-pressed='true'] svg { opacity: 1; }
.gar-pick b { display: -webkit-box; -webkit-box-orient: vertical; -webkit-line-clamp: 2; overflow: hidden; overflow-wrap: anywhere; font-size: 14px; line-height: 1.25; font-weight: 600; }
.gar-pick small { display: block; margin-top: 1px; color: var(--g-dim); font-size: 12.5px; line-height: 1.3; }
.gar-pick[data-on] small { color: var(--g-hot); }

@media (min-width: 1900px) and (min-height: 1000px) {
  .gar { font-size: 16px; }
  .gar-bars { gap: 20px; }
  .gar-bar { height: 13px; }
  .gar-facts .gar-for { margin-bottom: clamp(14px, 2.4vh, 26px); font-size: 1.15em; line-height: 1.4; text-wrap: pretty; }
.gar-facts > h4 { font-size: 21px; margin-bottom: 20px; }
  .gar-figures { gap: 20px; }
  .gar-figures dd, .gar-pick b { font-size: 16px; }
  .gar-figures b { font-size: 26px; }
  .gar-figures dt, .gar-figures small, .gar-key, .gar-facts > h4, .gar-rail h4, .gar-pick small, .gar .gar-small, .gar-go p { font-size: 14.5px; }
  .gar .gar-main { min-height: 62px; font-size: 20px; }
}
@media (max-height: 940px) and (min-width: 821px) {
  .gar-shut { padding: 6px 8px 0; }
  .gar-facts { padding-top: 0; padding-bottom: 14px; }
  .gar-facts .gar-for { margin-bottom: 14px; }
  .gar-bars { gap: 10px; }
  .gar-key { margin-top: 11px !important; }
  .gar-warn { margin-top: 12px !important; }
  .gar-figures { margin-top: 15px !important; padding-top: 14px !important; gap: 11px 16px; }
  .gar .gar-pick { width: clamp(118px, 9.6vw, 150px); }
}
/* A low window: the list gets lower too, so that the bike keeps its room */
@media (max-height: 700px) and (min-width: 821px) {
  .gar .gar-pick { width: 104px; padding: 5px 7px 7px; }
  .gar-rail { padding: 8px 16px; }
  .gar-rail h4 { margin-bottom: 3px; }
  .gar-shut { padding-top: 6px; }
  .gar-top h3 { font-size: clamp(34px, 4.4vw, 60px); }
  .gar-figures { margin-top: 14px !important; padding-top: 12px !important; gap: 9px 16px; }
  .gar-go { padding-block: 10px 12px; }
  .gar .gar-main { min-height: 44px; }
}
/* One column: a phone, or half a screen */
@media (max-width: 820px) {
  .gar[open] { display: block; overflow-y: auto; padding-bottom: env(safe-area-inset-bottom); }
  .gar-stage { height: clamp(270px, 47vh, 560px); height: clamp(270px, 47dvh, 560px); }
  .gar-view { top: 62px; }
  .gar-big { top: 62%; width: 88%; }
  .gar-top { padding-right: 104px; }
  .gar[data-framed] .gar-top { padding-top: 13px; }
  .gar[data-framed] .gar-top h2 { padding-left: 36px; }
  .gar[data-framed] .gar-top h3 { margin-top: 11px; }
  .gar[data-framed] .gar-view { top: 72px; }
  .gar-top h3 { font-size: clamp(34px, 10.5vw, 60px); }
  .gar-side { display: contents; }
  .gar-shut { position: fixed; z-index: 5; top: 0; right: 0; padding: 8px; }
  .gar-shut .gar-small { background: color-mix(in oklab, var(--g-side) 88%, transparent); }
  .gar-rail { border-bottom: 1px solid var(--g-line); }
  .gar .gar-pick { width: 116px; }
  .gar-pick b { -webkit-line-clamp: 1; }
  .gar-facts { overflow: visible; padding: 16px 16px 24px; background: var(--g-side); }
  .gar-go { position: sticky; z-index: 4; bottom: 0; padding: 10px 16px 12px; background: var(--g-side); }
}
@media (prefers-reduced-motion: reduce) { .gar, .gar * { animation: none !important; transition: none !important; } }
`;function wk(){if(document.getElementById(`gar-style`))return;let e=document.createElement(`style`);e.id=`gar-style`,e.textContent=Ck,document.head.append(e)}var Tk=[{id:`speed`,name:`Speeds up`,good:`getting up to speed`},{id:`climb`,name:`Climbs`,good:`climbing`},{id:`turn`,name:`Turns quickly`,good:`quick turns`},{id:`calm`,name:`Calm at speed`,good:`going fast`},{id:`rough`,name:`Rough ground`,good:`rough ground`},{id:`land`,name:`Big landings`,good:`big landings`}],Ek={ready:`Ready to ride`,sent:`From Bike Lab`,saved:`Saved in My Garage`},eA={"":`A bit of everything, and the one the others are measured against.`,downhill:`For the steepest and roughest trails, taken fast. Heavy work everywhere else.`,enduro:`For rough trails down, and light enough to pedal back up.`,"all-mountain":`For a whole day out. Easy to climb on and easy to turn.`,"cross-country":`For going far and climbing fast. You feel every bump.`},tA=e=>e.length<2?e.join(``):`${e.slice(0,-1).join(`, `)} and ${e.at(-1)}`,nA=e=>(e*2.20462).toFixed(1),$=(e,t=``,...n)=>{let r=document.createElement(e);return t&&(r.className=t),r.append(...n),r},rA=e=>`${(e*100).toFixed(1)}%`,iA=class{el=$(`ul`,`gar-bars`);rows;constructor(){wk(),this.rows=Tk.map(({name:e})=>{let[t,n,r,i,a]=[$(`i`,`gar-has`),$(`i`,`gar-more`),$(`i`,`gar-less`),$(`i`,`gar-mark`),$(`span`,`gar-sr`)],o=$(`span`,`gar-bar`,r,t,n,i);return o.setAttribute(`aria-hidden`,`true`),this.el.append($(`li`,``,$(`span`,``,e),o,a)),{has:t,more:n,less:r,mark:i,said:a}})}set(e,t,n=``){Tk.forEach(({id:r},i)=>{let{has:a,more:o,less:s,mark:c,said:l}=this.rows[i],u=e.bars[r],d=t?.bars[r]??u,f=Math.min(u,d);a.style.width=rA(f),o.style.left=rA(f),o.style.width=rA(Math.max(u-d,0)),s.style.left=rA(f),s.style.width=rA(Math.max(d-u,0)),c.hidden=!t,c.style.left=rA(d);let p=Math.round((u-d)*100);l.textContent=`${Math.round(u*100)} of 100${t&&p?`, ${Math.abs(p)} ${p>0?`more`:`less`} than ${n}`:``}`})}},aA=80,oA=.025,sA=550,cA=.55*.55,lA=9.81,uA=.15,dA=300,fA=55,pA=2*Math.PI;function mA(e,t){let n=yi(e),{front:r,rear:i}=e.tires,a=e=>.5*(e[r.casing]+e[i.casing]),{masses:o}=e,s=aA+o.frame+o.rear+o.wheelRear+o.wheelFront+o.forkLowers,c=oA+a(bi),l=(sA*n.pedal/5-c*s*lA-cA*n.air*25)/(s+.6*(o.wheelRear+o.wheelFront)),u=dA*n.pedal/(s*lA*(uA+c)),{chainrings:d,cassette:f}=e.drivetrain,p=60*u/(Math.min(...d)/Math.max(...f)*pA*(e.wheels.rear.radius/1e3)),m=e.linkage.nodes.find(t=>t.id===e.linkage.axle),h=t.front.axleX-(m?.x??0);return{speed:l,cadence:p,climb:u*Math.min(p/fA,1)**.3,turn:Math.sqrt(n.quick*n.turn)/n.tightest,calm:h/Math.sqrt(n.knock*n.quick),rough:n.strike*a(xi)/n.knock,land:n.landing}}var hA={speed:10,climb:8,turn:5,calm:4.2,rough:3.6,land:6.5},gA,_A,vA={light:`thin and fast`,trail:`all round`,enduro:`tough, more grip`,dh:`thick and soft, most grip`},yA=e=>e[0].toUpperCase()+e.slice(1);function bA(e,t){let n=t(e);_A??=t(ar(`horst-four-bar`)),gA??=mA(ar(`horst-four-bar`),_A);let r=mA(e,n),i=e=>{let t=Math.max(r[e]/gA[e],.001)**hA[e];return+(t/(1+t)).toFixed(3)},{front:a,rear:o}=e.wheels,[s,c]=[vA[e.tires.front.casing],vA[e.tires.rear.casing]],{masses:l}=e,u=r.cadence<42?`Its gears are too tall for steep climbs.`:r.land<.86?`Not made for big drops.`:void 0;return{figures:{front:Math.round(e.front.forkTravel),back:Math.round(n.summary?.travel??0),kg:+(l.frame+l.rear+l.wheelRear+l.wheelFront+l.forkLowers).toFixed(2),wheels:a.size===o.size?`${a.size} in`:`${a.size} in front, ${o.size} in back`,tires:s===c?yA(s):`${yA(s)} in front, ${c} in back`},bars:{speed:i(`speed`),climb:i(`climb`),turn:i(`turn`),calm:i(`calm`),rough:i(`rough`),land:i(`land`)},...u&&{warning:u}}}var xA={};function SA({spec:e,motion:t,cog:n,stroke:r,coil:i,idler:a}){{let e=xA;for(let[t,n]of Object.entries(e))Sb[t]={...Sb[t],...n}}let o=new bu,s=tb(),c=yD(s,e.look),l=xb(e),u=Cb(u5,e,`frame`);o.add(...c.frame([...u.tubes(l,c.of(`frame`)),...u.mounts(l,c.of(`frame`))])),e.bodies.forEach((n,r)=>{let i=new bu;i.add(...c.frame(Cb(r5,e,`links`).body(l,c.of(`links`),n)));let[a,s,u]=u7(t,0,r);i.position.set(a,s,0),i.rotation.z=u,o.add(i)});let d=Cb(rx,e,`fork`),f=Cb(sx,e,`cockpit`),p=new bu;p.position.copy(l.bar),p.add(...f.controls(l,c.of(`cockpit`))),o.add(...d.upper(l,c.of(`fork`)),...d.lowers(l,c.of(`fork`)),...f.bar(l,c.of(`cockpit`),.778),p,...Cb(h5,e,`saddle`).build(l,s,.41,.569));let m=h7(e,t,0,0),h=Cb(sO,e,`wheels`),g=cO(h,e.wheelR*K,e.tireR*K,.148,!0,s,e.cassette),_=cO(h,e.wheelF*K,e.tireF*K,.11,!1,s,[]),[v,y]=d7(t,0,t.axle.body,t.axle.x,t.axle.y);g.group.position.set(v,y,0),_.group.position.copy(l.axle);for(let e of[g,_])uO(e,.003,Math.sin(m.pitch),Math.cos(m.pitch));if(o.add(g.group,_.group),t.shock){let[n,a]=t.shock.map(e=>G(...d7(t,0,e.body,e.x,e.y))),c=new e7(Cb(T5,e,`shock`),e,n,a,r*K,i,s);c.place(n,a),o.add(c.group)}let b=Cb(c7,e,`cranks`).build(l,c.of(`cranks`)),x=e.nodes.find(t=>t.id===e.axleNode),S=t.idler?d7(t,0,t.idler.body,t.idler.x,t.idler.y):null,C={x:v,y,tilt:u7(t,0,t.axle.body)[2],idler:S,crank:0},w=new mD({ring:e.ring,cassette:e.cassette,cog:n,cogZ:eO(e.cassette,n),hangerZ:_x(l,x.x*K,x.y*K),idler:a},C,s);return w.place(C),o.add(...b.all,w.group),o.position.set(m.x,m.y,0),o.rotation.z=m.pitch,o.traverse(e=>{e.isMesh&&!e.userData.own&&(e.geometry=e.geometry.clone(),wb(e))}),{root:o,dispose(){CA(o);for(let e of[g,_])e.tread?.dispose();bD(s);for(let e of Object.values(s))e.dispose()}}}function CA(e){e.traverse(e=>{e.isMesh&&e.userData.own&&(e.isInstancedMesh&&e.dispose(),e.geometry.dispose())})}var wA=`-1060 -1105 2120 1135`,TA=`#1c6a78`,EA=(e,t)=>parseInt(e.slice(1+2*t,3+2*t),16)/255;function ej(e){let[t,n,r]=[0,1,2].map(t=>EA(e,t)),i=.3*t+.59*n+.11*r,a=Math.min(Math.max(.42-i,0)*.9,.4);return`#${[t,n,r].map(e=>Math.round((e+(1-e)*a)*255).toString(16).padStart(2,`0`)).join(``)}`}var tj=0,nj=new WeakMap,rj=e=>{let t=nj.get(e);return t||nj.set(e,t=ri(e,2)),t},ij=new WeakMap,aj=({look:e},t)=>!t||e?.paint?.frame?e:{...e,paint:{...e?.paint,frame:{color:t}}};function oj(e,t){let{front:n,linkage:r,wheels:i,tires:a,drivetrain:o}=e;return{headAngle:n.headAngle,seatAngle:n.seatAngle,forkOffset:n.forkOffset,front:rj(e).front,nodes:r.nodes,bodies:r.bodies.map(e=>e.id),axleNode:r.axle,brakeBody:r.brake,wheelR:i.rear.radius,wheelF:i.front.radius,tireR:a.rear.width??61,tireF:a.front.width??61,ring:o.chainrings[o.refGear[0]]??32,cassette:o.cassette,look:aj(e,t)}}var sj=(e,t)=>function(e){let t=xb(e),{look:n}=e,r=n?.paint?.frame?.color??TA,i=(t=>e.nodes.find(e=>e.id===t))(e.axleNode)??{x:-440,y:27},[a,o,s,c]=[i.x,i.y,t.axle.x*1e3,t.axle.y*1e3],[l,u]=[s-a,c-o],d=Math.asin((e.wheelF-e.wheelR)/Math.hypot(l,u))-Math.atan2(u,l),[f,p]=[Math.cos(d),Math.sin(d)],[m,h]=[-(f*(a+s)-p*(o+c))/2,e.wheelR-(p*a+f*o)],g=(e,t)=>`${(m+f*e-p*t).toFixed(0)} ${(-(h+p*e+f*t)).toFixed(0)}`,_=e=>g(e.x*1e3,e.y*1e3),v=(e,t,n=``)=>`<path d="M${e.join(`L`)}" stroke-width="${t}"${n}/>`,y=(e,t,n,r,i=``)=>{let[a,o]=g(e,t).split(` `);return`<circle cx="${a}" cy="${o}" r="${n.toFixed(0)}" stroke-width="${r}"${i}/>`},b=`gar-fade-${++tj}`,x=n?.paint?.frame?.fade,S=x?`url(#${b})`:ej(r),[C]=g(-260,0).split(` `),[w]=g(360,0).split(` `),T=x?`<linearGradient id="${b}" gradientUnits="userSpaceOnUse" x1="${C}" y1="0" x2="${w}" y2="0"><stop stop-color="${ej(x)}"/><stop offset="1" stop-color="${ej(r)}"/></linearGradient>`:``,E=(e,t,n,r)=>y(e,t,n-r*.42,r*.84,` opacity=".34"`)+y(e,t,n-r-14,12,` opacity=".5"`)+y(e,t,24,14,` opacity=".6"`),D=e.bodies.map(t=>e.nodes.filter(e=>e.bodies.includes(t))).filter(e=>e.length>1),O=e.nodes.filter(t=>t.bodies.length===1&&t.id!==e.axleNode),k=n?.parts?.fork===`dual`,A=t.crown.clone().lerp(t.foot,.42),j=t.seatFoot.clone().addScaledVector(t.seatDir,.569);return{lines:`${T}<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">${E(a,o,e.wheelR,e.tireR)}${E(s,c,e.wheelF,e.tireF)}`+v([_(k?t.headTop:t.crown),_(A)],30,` opacity=".55"`)+v([_(A),_(t.foot),_(t.axle)],44,` opacity=".9"`)+(O.length===2?v(O.map(e=>g(e.x,e.y)),40,` opacity=".62"`):``)+`<g stroke="${S}">${D.map(e=>v([...e.map(e=>g(e.x,e.y)),...e.length>2?[`${g(e[0].x,e[0].y)}Z`]:[]],25,e.length>2?` fill="${S}" fill-opacity=".35"`:``)).join(``)}${v([_(t.dtTop),_(t.bb)],54)}${v([_(t.ttFront),_(t.ttRear)],38)}${v([_(t.bb),_(t.seatTop)],38)}${v([_(t.headTop),_(t.headLow)],52)}</g>`+v([_(t.seatTop),_(j)],26,` opacity=".6"`)+v([g(j.x*1e3-130,j.y*1e3+22),g(j.x*1e3+130,j.y*1e3+16)],30)+v([_(t.headTop),_(t.stemBase),_(t.bar)],34)+y(t.bar.x*1e3,t.bar.y*1e3,15,20)+y(0,0,hb(e.ring),13,` opacity=".75"`)+v([g(0,0),g(170,0)],26)+v([g(130,0),g(210,0)],20)+e.nodes.filter(e=>e.bodies.includes(`frame`)||e.bodies.length>1).map(e=>y(e.x,e.y,9,9)).join(``)+`</g>`,paint:r}}(oj(e,t));function cj(e,t){let n;return{...e,get card(){var t=e.design,n=ij.get(t);return!n&&rj(t).summary&&ij.set(t,n=bA(t,rj)),n},get sketch(){return n??=sj(e.design,t)},draw:()=>function(e,t){let n=rj(e),r=l7(n);if(!r)throw Error(`Its suspension doesn't move.`);let i=n.gears[n.refGear];return SA({spec:oj(e,t),motion:r,cog:i?.cog??e.drivetrain.cassette[0],stroke:e.shock.stroke,coil:e.shock.spring.type===`coil`,idler:e.drivetrain.idler?.teeth??null})}(e.design,t)}}var lj={shut:`m5 5 10 10M15 5 5 15`,stop:`M7.5 5v10M12.5 5v10`,go:`M15.6 8.2A6 6 0 1 0 16 10.6M16 4.4v4h-4`,warn:`M10 3.6 2.6 16.4h14.8zM10 8.4v3.8M10 14.3v.1`},uj=e=>{let t=document.createElementNS(`http://www.w3.org/2000/svg`,`svg`);return t.setAttribute(`viewBox`,`0 0 20 20`),t.setAttribute(`aria-hidden`,`true`),t.innerHTML=`<path d="${e}" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/>`,t},dj=(e,t=``)=>{let n=document.createElementNS(`http://www.w3.org/2000/svg`,`svg`);return n.setAttribute(`viewBox`,wA),n.setAttribute(`aria-hidden`,`true`),t&&n.setAttribute(`class`,t),n.innerHTML=e?.lines??``,n};function fj(e,...t){let n=$(`button`,e,...t);return n.type=`button`,n}var pj=null,mj=e=>{try{return aC(e).summary?bA(e,aC):null}catch{return null}},hj=(()=>{try{return localStorage.getItem(`bike-lab:rides`)!==`closed`}catch{return!0}})();function gj(){let e=Z(e=>e.design),t=Z(e=>e.base),[n,r]=ge(hj),i=ve(null),a=ve(null),o=ye(()=>mj(e),[e]),s=ye(()=>mj(t),[t]),c=!!o&&!!s&&Tk.some(({id:e})=>o.bars[e]!==s.bars[e]);return _e(()=>{a.current=new iA,i.current.append(a.current.el)},[]),_e(()=>{o&&a.current.set(o,c?s:null,`when you opened it`)},[o,s,c]),Q(`details`,{class:`rides`,open:n,onToggle:e=>{let t=e.currentTarget.open;r(t);try{localStorage.setItem(`bike-lab:rides`,t?`open`:`closed`)}catch{}},children:[Q(`summary`,{children:Q(`span`,{class:`micro`,children:`How it rides`})}),Q(`div`,{class:`gar-solo`,ref:i,hidden:!o}),Q(`p`,{class:`quiet`,children:o?c?Q(y,{children:[Q(`i`,{"aria-hidden":`true`}),`The mark is where it was when you opened it.`]}):o.warning??`Change the frame or the tires and these change with it.`:`Its suspension doesn't move, so it can't be ridden.`}),c&&o.warning&&Q(`p`,{class:`quiet`,children:o.warning})]})}function _j(){let e=e=>rC(e.message,`bad`),{bikes:t,id:n}=tC(),r=t.map(e=>Object.assign(cj({key:e.id,name:e.design.name,group:`Your bikes`,design:e.design}),{act:()=>SC(e.id)})),i=di.map(e=>Object.assign(cj({key:`ready-${e.id}`,name:e.name,blurb:eA[e.id],group:Ek.ready,design:e.design}),{act:()=>CC(fi(e.id))})),a=bk().map(e=>Object.assign(cj({key:`saved-${e.id}`,name:e.name,group:Ek.saved,design:e.design}),{act:()=>CC({...e.design,name:e.name})}));(function(e){pj?.garage.close(),wk();let{bikes:t,ridden:n,words:r={}}=e,{title:i=`Bike garage`,ride:a=`Ride this bike`,on:o=`You're on this one`,keep:s=`Keep this bike`,mark:c=`the one you're on`}=r,l=t.find(e=>e.key===n)??null,u=t.find(t=>t.key===e.show)??l??t[0];if(!u)throw Error(`There are no bikes to show.`);let d=$(`dialog`,`gar`);d.setAttribute(`aria-label`,i),d.toggleAttribute(`data-framed`,window.parent!==window);let f=$(`h3`),p=$(`p`,`gar-for`),m=$(`div`,`gar-top`,$(`h2`,``,i),f);m.setAttribute(`aria-live`,`polite`);let h=$(`div`,`gar-view`),g=$(`div`),_=$(`span`,`gar-on`,o),v=$(`span`,`gar-note`),y=fj(`gar-small`),b=$(`div`,`gar-stage`,h,g,m,$(`div`,`gar-corner`,_,v,y)),x=new Map,S=$(`nav`,`gar-rail`);S.setAttribute(`aria-label`,`All bikes`);let C=new Map;for(let e of t)C.set(e.name,(C.get(e.name)??0)+1);for(let e of new Set(t.map(e=>e.group))){let n=$(`ul`);for(let r of t.filter(t=>t.group===e)){let t=r===l?o:r.card?`${r.card.figures.front} mm, ${Math.round(+nA(r.card.figures.kg))} lb`:``,i=fj(`gar-pick`,dj(r.sketch),$(`b`,``,r.name),...t?[` `,$(`small`,``,t)]:[]);r===l&&(i.dataset.on=``),C.get(r.name)>1&&i.setAttribute(`aria-label`,`${r.name}, ${e}${t?`, ${t}`:``}`),i.addEventListener(`click`,()=>ae(r)),x.set(r,i),n.append($(`li`,``,i))}S.append($(`section`,``,$(`h4`,``,e),n))}let w=fj(`gar-small`,`Close`,uj(lj.shut)),T=new iA,E=$(`p`,`gar-key`),D=$(`p`,``,`There are no numbers for how this one rides.`),O=$(`dl`,`gar-figures`),k=$(`p`,`gar-warn`),A=fj(`gar-main`),j=$(`div`,`gar-go`,A),M=$(`p`,``,e.note??``);if(e.note&&j.append(M),e.link){let{text:t,href:n,onClick:r}=e.link,i=n?$(`a`,`gar-small`,t):fj(`gar-small`,t);n&&(i.href=n),r&&i.addEventListener(`click`,r),j.append($(`div`,`gar-more-link`,i))}let N=$(`h4`,``,`How it rides`);d.append(b,S,$(`div`,`gar-side`,$(`div`,`gar-shut`,w),$(`div`,`gar-facts`,p,N,T.el,D,E,k,O),j));let P=null,ee=!1,te=!1,ne=!matchMedia(`(prefers-reduced-motion: reduce)`).matches;function re(){let e=u,{card:t,sketch:n}=e;f.textContent=e.name,f.toggleAttribute(`data-long`,e.name.length>16),p.textContent=e.blurb??function(e){if(!e)return`A bike of your own.`;let t=[...Tk].sort((t,n)=>e.bars[n.id]-e.bars[t.id]),n=t.filter(t=>e.bars[t.id]>.57).slice(0,2),r=t.at(-1),i=e.bars[r.id]<.3?` Not the one for ${r.good}.`:``;return n.length?`Good at ${tA(n.map(e=>e.good))}.${i}`:i?`Close to the trail bike.${i}`:`Rides much like the trail bike.`}(t),_.hidden=e!==l,d.style.setProperty(`--gar-paint`,n?.paint??`#1c6a78`),g.replaceChildren(dj(n,`gar-big`));for(let[t,n]of x)n.setAttribute(`aria-pressed`,String(t===e));A.textContent=e===l?s:typeof a==`function`?a(e):a,A.toggleAttribute(`data-same`,e===l),M.hidden=e===l;let r=l&&l!==e?l.card:void 0;for(let e of[N,T.el,E,O])e.hidden=!t;if(D.hidden=!!t,k.hidden=!t?.warning,!t)return;T.set(t,r,l?.name),E.hidden=!r&&e!==l,E.toggleAttribute(`data-same`,!r),E.textContent=r?`${l.name}, ${c}`:`The others are compared with this one.`,k.replaceChildren(uj(lj.warn),t.warning??``);let i=t.figures,o=(e,...t)=>$(`div`,``,$(`dt`,``,e),$(`dd`,``,...t)),m=Math.abs(i.front-i.back)<3;O.replaceChildren(o(`Travel`,$(`b`,``,m?`${i.front} mm`:`${i.front} / ${i.back} mm`),$(`br`),$(`small`,``,m?`front and back`:`front / back`)),o(`Weight`,$(`b`,``,`${nA(i.kg)} lb`),$(`br`),$(`small`,``,`${i.kg.toFixed(1)} kg`)),o(`Wheels`,i.wheels),o(`Tires`,i.tires))}async function ie(){let e=u;if(!te&&P){v.textContent=``,d.dataset.view=`wait`;try{await P.show(()=>e.draw())&&e===u&&(d.dataset.view=`lit`)}catch(t){if(console.warn(`This bike could not be drawn:`,t),e!==u||ee)return;P.clear(),d.dataset.view=`lines`,v.textContent=`This bike can't be shown in 3D.`}}}function F(){ee||te||(te=!0,P?.dispose(),P=null,d.dataset.view=`lines`,y.hidden=!0,v.textContent=`This browser can't show it in 3D right now. You can still pick a bike.`)}function ae(e,t=!1){let n=x.get(e);t&&n.focus({preventScroll:!0});let[r,i]=[S.getBoundingClientRect(),n.getBoundingClientRect()],a=i.left<r.left+24?i.left-r.left-32:i.right>r.right-24?i.right-r.right+32:0;a&&S.scrollBy({left:a,behavior:`instant`}),e!==u&&(u=e,re(),ie())}let oe=e=>{let t=[...x.keys()];ae(t[(t.indexOf(u)+e+t.length)%t.length],!0)};function se(){(u===l||e.pick(u.key,u)!==!1)&&ce()}function ce(){ee||(ee=!0,P?.dispose(),P=null,d.close(),d.remove(),pj?.garage===ue&&(pj=null),e.onClose?.())}let le=()=>{y.replaceChildren(uj(ne?lj.stop:lj.go),ne?`Stop turning`:`Turn it`),P&&(P.turning=ne)};y.addEventListener(`click`,()=>{ne=!ne,le()}),w.addEventListener(`click`,ce),A.addEventListener(`click`,se),d.addEventListener(`keydown`,e=>{if(e.stopPropagation(),e.metaKey||e.ctrlKey||e.altKey)return;let t={ArrowRight:1,ArrowDown:1,ArrowLeft:-1,ArrowUp:-1}[e.key],n=document.activeElement;t?(e.preventDefault(),oe(t)):e.key!==`Enter`||e.repeat||n!==d&&n!==x.get(u)||(e.preventDefault(),se())}),d.addEventListener(`keyup`,e=>e.stopPropagation());let ue={root:d,close:ce,step:oe,turn:e=>P?.turnBy(e)};return d.addEventListener(`cancel`,e=>{e.target===d&&(e.preventDefault(),ce())}),d.addEventListener(`close`,e=>{e.target===d&&ce()}),pj={garage:ue},document.body.append(d),re(),le(),d.dataset.view=`wait`,d.showModal(),ae(u,!0),(async()=>{try{let{Turntable:e}=await yS(async()=>{let{Turntable:e}=await import(`./view-BzLAwW6j.js`);return{Turntable:e}},[]);if(ee)return;let t=new e(h,{onLost:F});if(P=t,await t.start(),ee)return;t.turning=ne}catch(e){return console.warn(`No 3D in the garage:`,e),F()}await ie()})(),ue})({bikes:[...r,...i,...a],ridden:n,pick:(t,n)=>void n.act().catch(e),words:{ride:e=>e.group===`Your bikes`?`Open this bike`:`Make a copy to change`,on:`The one you have open`,keep:`Keep working on it`,mark:`the one you have open`}})}var vj=e=>rC(e.message,`bad`),yj=e=>{let t=new Date(e);return new Date().toDateString()===t.toDateString()?t.toLocaleTimeString([],{hour:`numeric`,minute:`2-digit`}):t.toLocaleDateString([],{month:`short`,day:`numeric`})};function bj(){let[e,t]=ge(bk);return _e(()=>{let e=()=>t(bk());addEventListener(`focus`,e);let n=Sk(e);return()=>{n(),removeEventListener(`focus`,e)}},[]),e}function xj({design:e,studio:t}){let n=ve(null);return _e(()=>{if(!t||!n.current)return;let r=setTimeout(()=>{try{n.current&&t.thumb(n.current,e)}catch{}},160+Math.random()*120);return()=>clearTimeout(r)},[e,t]),Q(`canvas`,{ref:n,width:220,height:140,"aria-hidden":`true`})}function Sj({studio:e}){let t=Z(e=>e.bikes),n=Z(e=>e.id),r=Z(e=>e.design),i=Z(e=>e.asking),a=Z(e=>e.versions),o=Z(e=>e.web),s=bj(),[c,l]=ge(`horst-four-bar`),[u,d]=ge(!1),[f,p]=ge(``),m=bn.find(e=>e.id===c);return _e(()=>d(!1),[n]),Q(y,{children:[Q(ak,{title:`Your bikes`,children:[Q(`ul`,{class:`bikes`,children:t.map(t=>Q(`li`,{"aria-current":t.id===n||void 0,children:Q(`button`,{type:`button`,disabled:i,onClick:()=>void SC(t.id).catch(vj),children:[Q(xj,{design:t.design,studio:e}),Q(`span`,{children:[t.design.name,Q(`small`,{children:[pi(t.design),`, `,yj(t.changed)]})]})]})},t.id))}),Q(`div`,{class:`acts`,children:[Q(rk,{icon:`picture`,disabled:i,title:`Turn each bike round and see how it rides next to the one you have open`,onClick:_j,children:`See them in the garage`}),Q(rk,{icon:`copy`,disabled:i,onClick:()=>void CC(r).catch(vj),children:`Duplicate`}),Q(rk,{icon:`push`,title:`Bikes in My Garage can be ridden in Trail Lab and Jump Lab, and opened in Suspension Lab`,onClick:()=>rC(function(e){let t=yk(_k)??{},n=Array.isArray(t.bikes)?t.bikes:[],r=n.findIndex(t=>t.name===e.name&&t.format===`pbl.suspension.bike`);if(r<0&&n.length>=24)return!1;let i={id:r<0?`${Date.now().toString(36)}-b-${Math.floor(Math.random()*1e6).toString(36)}`:n[r].id,name:e.name,format:ln,data:e,from:`Bike Lab`,savedAt:new Date().toISOString()};try{return localStorage.setItem(_k,JSON.stringify({...t,bikes:r<0?[...n,i]:n.map((e,t)=>t===r?i:e),riders:Array.isArray(t.riders)?t.riders:[]})),!0}catch{return!1}}(r)?`“${r.name}” is in My Garage.`:`My Garage is full. Remove a bike there first.`,void 0),children:`Put in My Garage`}),u?Q(rk,{icon:`bin`,disabled:i,onClick:()=>{d(!1),wC(n).catch(vj)},children:`Yes, remove it`}):Q(rk,{icon:`bin`,quiet:!0,disabled:i||t.length<2,title:t.length<2?`This is the only bike here`:`Remove “${r.name}”`,onClick:()=>d(!0),children:`Remove`})]})]}),Q(ak,{title:`New bike`,children:[Q(`p`,{class:`quiet`,children:`Pick one to get a copy that is yours to change.`}),Q(`ul`,{class:`bikes ready`,children:di.map(t=>Q(`li`,{children:Q(`button`,{type:`button`,disabled:i,title:`Make a ${t.name.toLowerCase()} bike`,onClick:()=>void CC(fi(t.id)).catch(vj),children:[Q(xj,{design:t.design,studio:e}),Q(`span`,{children:[t.name,Q(`small`,{children:t.blurb})]})]})},t.id))}),Q(`p`,{class:`quiet`,children:`Or start plain, from how the rear suspension is laid out.`}),Q(`label`,{class:`pick full`,children:[Q(`select`,{value:c,"aria-label":`Suspension layout`,onChange:e=>l(e.currentTarget.value),children:bn.map(e=>Q(`option`,{value:e.id,children:e.name},e.id))}),Q(nk,{name:`down`})]}),Q(`p`,{class:`quiet`,children:m.blurb}),Q(`div`,{class:`acts`,children:Q(rk,{main:!0,icon:`plus`,disabled:i,onClick:()=>void CC(dS(c,`New bike`)).catch(vj),children:`Make this bike`})})]}),Q(ak,{title:`My Garage`,closed:!s.length,children:s.length?Q(`ul`,{class:`lines`,children:s.map(e=>Q(`li`,{children:[Q(`span`,{children:[e.name,Q(`small`,{children:e.from&&`from ${e.from}`})]}),Q(rk,{disabled:i,title:`Make a copy here to work on`,onClick:()=>void CC({...e.design,name:e.name}).catch(vj),children:`Bring in`})]},e.id))}):Q(`p`,{class:`quiet`,children:`Nothing in it yet. Bikes saved to My Garage in the other labs show up here.`})}),Q(ak,{title:`Versions of this bike`,closed:!a.length,children:[Q(`form`,{class:`saveas flat`,onSubmit:e=>{e.preventDefault(),ew(pS(f)||`Saved`).then(()=>{p(``),rC(`Saved this version.`)},vj)},children:[Q(`input`,{value:f,maxLength:60,placeholder:`What to call it`,"aria-label":`Name for this version`,onInput:e=>p(e.currentTarget.value)}),Q(`button`,{class:`btn`,type:`submit`,children:[Q(nk,{name:`save`}),`Save version`]})]}),a.length>0?Q(`ul`,{class:`lines`,children:a.slice(0,30).map(e=>Q(`li`,{children:[Q(`span`,{children:[e.label,Q(`small`,{children:yj(e.at)})]}),Q(rk,{disabled:i,onClick:()=>void tw(e).catch(vj),children:`Go back to it`})]},e.at))}):Q(`p`,{class:`quiet`,children:o?`None yet. Save one to be able to go back to it.`:`One is saved by itself before every request to Claude.`})]})]})}function Cj(){let e=Z(e=>e.design.name),t=Z(e=>e.asking),[n,r]=ge(null);return Q(`input`,{class:`bikename`,value:n??e,maxLength:60,disabled:t,spellcheck:!1,"aria-label":`Name of this bike`,title:`Name of this bike`,onFocus:t=>{r(e),t.currentTarget.select()},onInput:e=>r(e.currentTarget.value),onBlur:()=>{let t=pS(n??``);if(r(null),t&&t!==e){if(tC().bikes.some(e=>e.id!==tC().id&&e.design.name.toLowerCase()===t.toLowerCase()))return rC(`There is already a bike called “${t}”.`,`bad`);yC(`Name`,e=>({...e,name:t}))}},onKeyDown:t=>{t.key===`Enter`&&t.currentTarget.blur(),t.key===`Escape`&&(r(null),t.target.value=e)}})}var wj=[{id:`29`,name:`29`},{id:`27.5`,name:`27.5`}];function Tj({end:e,label:t}){let n=Z(t=>t.design.wheels[e].size);return Q(`div`,{class:`pair`,children:[Q(`span`,{children:t}),Q(ik,{label:`${t} size`,value:n,options:wj,onChange:n=>yC(`${t} size`,t=>({...t,wheels:{...t.wheels,[e]:{size:n,radius:un[n]}}}))})]})}function Ej(){let e=Z(e=>e.design),t=aC(e).summary;return Q(y,{children:[Q(uM,{of:[`frame`,`links`,`shock`,`fork`,`cockpit`,`saddle`,`wheels`]}),Q(ak,{title:`Frame`,children:[tS.map(e=>Q(ok,{m:e},e.key)),Q(tM,{part:`frame`,label:`Tubes`}),Q(tM,{part:`links`,label:`Stays and links`})]}),Q(ak,{title:`Fork`,children:nS.map(e=>Q(ok,{m:e},e.key))}),Q(ak,{title:`Wheel sizes`,children:[Q(Tj,{end:`front`,label:`Front wheel`}),Q(Tj,{end:`rear`,label:`Rear wheel`}),Q(`p`,{class:`quiet`,children:`The rear suspension was laid out around its wheel. Another size there changes how high the bike sits.`})]}),Q(ak,{title:`Suspension`,children:[Q(`dl`,{class:`facts`,children:[Q(`div`,{children:[Q(`dt`,{children:`Layout`}),Q(`dd`,{class:`words`,children:pi(e)})]}),t&&Q(y,{children:[Q(`div`,{children:[Q(`dt`,{children:`Rear travel`}),Q(`dd`,{children:[Math.round(t.travel),` mm`]})]}),Q(`div`,{children:[Q(`dt`,{children:`Leverage`}),Q(`dd`,{children:[t.leverageStart.toFixed(2),` to `,t.leverageEnd.toFixed(2)]})]}),Q(`div`,{children:[Q(`dt`,{children:`Progression`}),Q(`dd`,{children:[Math.round(t.progressionPct),`%`]})]})]})]}),Q(`div`,{class:`acts`,children:Q(rk,{icon:`out`,title:`Opens this bike in Suspension Lab`,onClick:()=>void SO(`https://purposebuilt.studio/demo/mountain-biker-labs/suspension/`,e).then(e=>{location.href=e},e=>rC(e.message,`bad`)),children:`Change pivots in Suspension Lab`})})]}),Q(eM,{})]})}function eM(){let e=Z(e=>e.design),t=Z(e=>e.bikes),n=Z(e=>e.id),r=Z(e=>e.asking),i=bj(),a=ye(xk,[i]),o=[...a?[{key:`open`,name:a.name,where:`open in Suspension Lab`,design:a}]:[],...i.map(e=>({key:`g${e.id}`,name:e.name,where:`My Garage`,design:e.design})),...t.filter(e=>e.id!==n).map(e=>({key:`b${e.id}`,name:e.design.name,where:`your bikes`,design:e.design}))].filter(t=>!fS(t.design.linkage,e.linkage)||!fS(t.design.shock,e.shock)),s=(t,n)=>{let r=function(e,t){return{...e,template:t.template,linkage:t.linkage,shock:t.shock,drivetrain:t.drivetrain,gasExponent:t.gasExponent,com:t.com,sag:t.sag,wheels:{...e.wheels,rear:t.wheels.rear},masses:{...e.masses,rear:t.masses.rear}}}(e,t);yC(`Suspension from “${n}”`,()=>r);let i=y9(r,aC(r)).filter(e=>e.level===`bad`);rC(i.length?`The suspension from “${n}” is on, but it doesn't fit this frame. ${i[0].text}`:`The suspension from “${n}” is on this bike.`,i.length?`bad`:void 0,!0)};return Q(ak,{title:`Use another suspension`,closed:!o.length,children:o.length?Q(y,{children:[Q(`p`,{class:`quiet`,children:`Takes the pivots, shock, drivetrain and rear wheel. The frame's size, the fork, the parts and the paint stay as they are.`}),Q(`ul`,{class:`lines`,children:o.slice(0,30).map(e=>Q(`li`,{children:[Q(`span`,{children:[e.name,Q(`small`,{children:[e.where,`, `,Math.round(aC(e.design).summary?.travel??0),` mm`]})]}),Q(rk,{disabled:r,onClick:()=>s(e.design,e.name),children:`Use this suspension`})]},e.key))})]}):Q(`p`,{class:`quiet`,children:`Bikes in My Garage or open in Suspension Lab show up here when their suspension is different from this one.`})})}function tM({part:e,label:t}){let n=Z(t=>t.design.look?.parts?.[e])??`usual`,r=Z(e=>e.made),i=Z(e=>e.asking),a=r.filter(t=>t.part===e),o=x9[e].some(e=>e.id===n)||a.some(e=>e.name===n);return Q(`div`,{class:`pair`,children:[Q(`span`,{children:t??`Shape`}),Q(`label`,{class:`pick`,children:[Q(`select`,{value:n,disabled:i||x9[e].length+a.length<2,"aria-label":`${b9[e].name} shape`,onChange:t=>(t=>void(a.some(e=>e.name===t)?xS(e,t):Promise.resolve(!0)).then(n=>{n?(yC(`${b9[e].name} shape`,n=>cS(n,e,t)),X({part:e})):rC(`That shape couldn't be loaded.`,`bad`)}))(t.currentTarget.value),children:[x9[e].map(e=>Q(`option`,{value:e.id,children:e.name},e.id)),a.length>0&&Q(`optgroup`,{label:`Made with Claude`,children:a.map(e=>Q(`option`,{value:e.name,children:e.label},e.name))}),!o&&Q(`option`,{value:n,children:`Made earlier`})]}),Q(nk,{name:`down`})]})]})}function nM(){let e=Z(e=>e.web);return Q(y,{children:[Q(uM,{of:nb}),!e&&Q(`p`,{class:`lead`,children:`Click a part of the bike to pick it, then ask Claude for any change to it below the picture.`}),nb.map(e=>Q(rM,{part:e,children:[Q(tM,{part:e}),(e===`cockpit`?iS:e===`wheels`?oS:[]).map(e=>Q(ok,{m:e},e.key))]},e))]})}function rM({part:e,children:t}){return Q(`div`,{class:`part`,"data-on":Z(t=>t.part===e)||void 0,children:Q(ak,{title:b9[e].name,aside:Q(`button`,{type:`button`,class:`find`,title:`Move in on ${b9[e].inText}`,onClick:t=>{t.preventDefault(),dispatchEvent(new CustomEvent(`lab-look`,{detail:e}))},children:`Look at it`}),children:t})})}function iM({value:e,home:t,label:n,onSet:r,onBack:i}){let[a,o]=ge(null),s=ve(null);return Q(`div`,{class:`swatch`,children:[Q(`label`,{children:[Q(`input`,{type:`color`,value:e,onInput:e=>r(e.currentTarget.value,s.current??=vC()),onChange:()=>s.current=null}),Q(`span`,{children:n})]}),i?Q(`button`,{type:`button`,class:`back`,title:`Put the usual one back`,onClick:i,children:Q(`i`,{style:{background:t}})}):Q(`span`,{}),Q(`input`,{class:`hex`,value:a??e,"aria-label":`${n}, as a code`,spellcheck:!1,onFocus:e=>e.currentTarget.select(),onInput:e=>o(e.currentTarget.value),onBlur:()=>{let e=a?.trim().replace(/^#?/,`#`).toLowerCase();e&&/^#[0-9a-f]{6}$/.test(e)&&r(e,vC()),o(null)},onKeyDown:e=>{e.key===`Enter`&&e.currentTarget.blur(),e.key===`Escape`&&(o(null),e.currentTarget.blur())}})]})}function aM({id:e}){let t=w9.find(t=>t.id===e),n=Z(t=>t.design.look?.paint?.[e]),r=n??{color:t.color},[i,a]=[r.rough??t.rough,r.metal??t.metal],o=(n,i)=>yC(`${t.name} paint`,t=>lS(t,e,{...r,...n}),i),s=T9.find(e=>Math.abs(e.rough-i)<.02&&Math.abs(e.metal-a)<.02);return Q(`div`,{class:`paint`,children:[Q(iM,{label:t.name,value:r.color,home:t.color,onSet:(e,t)=>o({color:e},t),onBack:n?()=>yC(`${t.name} paint`,t=>lS(t,e,null)):void 0}),Q(ik,{label:`${t.name} finish`,value:s?.id??null,options:T9,onChange:e=>{let t=T9.find(t=>t.id===e);o({rough:t.rough,metal:t.metal})}}),e===`frame`&&(r.fade?Q(iM,{label:`Fades to, at the back`,value:r.fade,home:r.color,onSet:(e,t)=>o({fade:e},t),onBack:()=>{let{fade:t,...n}=r;yC(`No fade`,t=>lS(t,e,n))}}):Q(`button`,{type:`button`,class:`find wide`,onClick:()=>o({fade:`#15181c`}),children:`Fade into a second color`}))]})}function oM(){let e=Z(e=>e.design.look?.paint),t=Z(e=>e.design.shock.spring.type===`coil`);return Q(y,{children:[Q(ak,{title:`Color sets`,children:[Q(`div`,{class:`schemes`,children:E9.map(t=>Q(`button`,{type:`button`,"aria-pressed":fS(t.paint,e),onClick:()=>yC(`${t.name} colors`,e=>sS(e,e=>({...e,paint:t.paint}))),children:[Q(`i`,{style:{background:t.paint.frame.fade?`linear-gradient(100deg, ${t.paint.frame.fade}, ${t.paint.frame.color} 65%)`:t.paint.frame.color},children:Q(`b`,{style:{background:t.paint.bolt?.color??`#ff5a1f`}})}),t.name]},t.name))}),Q(`p`,{class:`quiet`,children:`A set replaces every color on the bike. Undo brings the old ones back.`})]}),[...new Set(w9.map(e=>e.group))].map(e=>Q(ak,{title:e,closed:e===`Small things`,children:w9.filter(n=>n.group===e&&(n.id!==`spring`||t)).map(e=>Q(aM,{id:e.id},e.id))},e))]})}var sM=[{id:`none`,name:`No rider`},{id:`cruise`,name:`Rolling`},{id:`attack`,name:`Attack`},{id:`stand`,name:`Pedaling`},{id:`seated`,name:`Seated`},{id:`air`,name:`In the air`}];function cM(){let{rear:e,fork:t,steer:n,rider:r,playing:i,gaps:a,web:o,design:s}=Z(e=>e),c=aC(s);return Q(y,{children:[Q(ak,{title:`Rider`,children:Q(`div`,{class:`choices`,role:`group`,"aria-label":`Rider`,children:sM.map(e=>Q(`button`,{type:`button`,"aria-pressed":(r??`none`)===e.id,onClick:()=>X({rider:e.id===`none`?null:e.id}),children:e.name},e.id))})}),Q(ak,{title:`Move it`,aside:Q(`button`,{type:`button`,class:`find`,onClick:e=>{e.preventDefault(),X(i?{playing:!1}:{playing:!0})},children:i?`Stop`:`Let it bounce`}),children:[Q(sk,{label:`Rear travel`,value:e,text:`${Math.round(e*(c.summary?.travel??0))} mm`,onChange:e=>X({rear:e,playing:!1})}),Q(sk,{label:`Fork travel`,value:t,text:`${Math.round(t*s.front.forkTravel)} mm`,onChange:e=>X({fork:e,playing:!1})}),Q(sk,{label:`Bars turned`,value:n,min:-.6,max:.6,text:`${Math.round(n*57.3)}°`,onChange:e=>X({steer:Math.abs(e)<.02?0:e})}),e||t||n?Q(`div`,{class:`acts`,children:Q(rk,{onClick:()=>X({rear:0,fork:0,steer:0,playing:!1}),children:`Back to standing still`})}):null]}),Q(ak,{title:`Room to move`,children:[Q(`p`,{class:`quiet`,children:`The tightest spots, through all the travel and with the bars turned both ways.`}),a?Q(`ul`,{class:`gaps`,children:a.map(e=>Q(`li`,{children:Q(`button`,{type:`button`,"data-state":f9(e)===`ok`?`ok`:`close`,title:`Show the bike there`,onClick:()=>X({playing:!1,rear:e.at.s,fork:e.at.f,steer:e.at.steer}),children:[Q(`span`,{children:S7[e.id]}),Q(`b`,{children:e.gap<0||w7.includes(e.id)&&f9(e)!==`ok`?`Touches`:e.gap>=.0119&&w7.includes(e.id)?`Clear`:`${(e.gap*1e3).toFixed(+(e.gap<.01))} mm`})]})},e.id))}):Q(`p`,{class:`quiet`,children:`Measuring…`})]}),!o&&Q(lM,{})]})}function lM(){let e=Z(e=>e.apps);if(!e.length)return null;let t=e.filter(e=>e.has.some(e=>e.current)).length;return Q(ak,{title:`In the games`,children:[Q(`p`,{class:`quiet`,children:t?`This bike is in ${t} of ${e.length} places as it is now.`:`This bike as it is now isn't in any of the games or labs yet.`}),Q(`div`,{class:`acts`,children:Q(rk,{main:!0,icon:`push`,onClick:()=>dispatchEvent(new CustomEvent(`lab-send`)),children:`Send this bike`})})]})}function uM({of:e}){let t=Z(e=>e),n=ye(()=>oC(t),[t.design,t.gaps]).filter(t=>!t.parts||t.parts.some(t=>e.includes(t)));return n.length?Q(`div`,{class:`problems`,children:n.slice(0,5).map(e=>Q(`p`,{class:`note`,"data-level":e.level,children:[Q(nk,{name:`warn`}),Q(`span`,{children:e.text})]},e.id))}):null}function dM({onClose:e}){let t=ve(null),n=Z(e=>e.apps),r=Z(e=>e.design.name),i=Z(e=>e.id),[a,o]=ge(()=>n.filter(e=>!e.missing&&!e.has.some(e=>e.current)).map(e=>e.id)),[s,c]=ge({}),[l,u]=ge(!1);_e(()=>{t.current?.showModal(),hC().then(nw).catch(()=>{})},[]);let d=async(e,t)=>{u(!0);try{await uC(e,t,e=>c(t=>({...t,[e.app]:e})))}catch(e){rC(e.message,`bad`)}await nw().catch(()=>{}),u(!1)},f=async()=>{if(await hC(),tC().file===`failed`)return rC(`The bike couldn't be saved, so it wasn't sent.`,`bad`);c({}),await d(`send`,{id:i,apps:a})},p=oC(tC()),m=p.find(e=>e.level===`bad`);return Q(`dialog`,{class:`dialog`,ref:t,onClose:e,onCancel:e=>{l&&e.preventDefault()},children:Q(`div`,{class:`sheet`,children:[Q(`header`,{children:[Q(`h2`,{children:[`Send “`,r,`”`]}),Q(rk,{quiet:!0,icon:`close`,title:`Close`,disabled:l,onClick:()=>t.current?.close()})]}),Q(`p`,{children:`It is added to the bikes you can pick there. The bikes that are there stay. Sending it again updates it.`}),m?Q(`p`,{class:`note`,children:[Q(nk,{name:`warn`}),Q(`span`,{children:[`It can't be sent like this. `,m.text]})]}):p.length>0&&Q(`p`,{class:`note`,children:[Q(nk,{name:`warn`}),Q(`span`,{children:[p.length===1?p[0].text:`${p.length} parts of it touch or come very close. The Look tab shows where.`,` You can still send it.`]})]}),Q(`ul`,{class:`apps`,children:n.map(e=>{let t=s[e.id],n=e.has.find(e=>e.from===i);return Q(`li`,{"data-state":t?.state??(e.missing?`missing`:n?.current?`current`:n?`edited`:`none`),children:[Q(`label`,{children:[Q(`input`,{type:`checkbox`,checked:a.includes(e.id),disabled:l||!!e.missing,onChange:t=>o(t.currentTarget.checked?[...a,e.id]:a.filter(t=>t!==e.id))}),Q(`b`,{children:e.name})]}),Q(`span`,{class:`tag`,children:t?.state===`working`?`Working`:t?.state===`failed`?`Not sent`:e.missing?`Not found`:n?.current?`Has it`:n?`Has an older one`:`Not there yet`}),Q(`p`,{children:t?.text??e.missing??e.about}),e.canUndo&&!l&&Q(rk,{quiet:!0,icon:`undo`,title:`Put ${e.name} back to how it was before “${e.canUndo}” was sent`,onClick:()=>void d(`send/undo`,{app:e.id}),children:`Take back`})]},e.id)})}),Q(`footer`,{children:[Q(`p`,{class:`quiet`,children:[Q(nk,{name:`save`}),Q(`span`,{children:`What is there now is backed up first. If the game's own checks fail, everything is put back.`})]}),Q(rk,{main:!0,disabled:l||!a.length||!!m,onClick:()=>void f(),children:l?`Working…`:`Send`})]})]})})}var fM=[{id:`start`,name:`Start`},{id:`frame`,name:`Frame`},{id:`parts`,name:`Parts`},{id:`paint`,name:`Paint`},{id:`look`,name:`Look`}];function pM(){return typeof location<`u`&&/^[a-f0-9]{16}$/.test(new URLSearchParams(location.search).get(`transfer`)||``)?Q(`section`,{class:`ask away`,"aria-label":`Connected ride`,children:[Q(`p`,{children:`This bike stays in this tab. Choose Use bike to take it to Suspension Lab, or Keep & return to review your setup.`}),Q(`p`,{children:`Choose Put in My Garage under Start to save a copy separately.`})]}):Q(`section`,{class:`ask away`,"aria-label":`On this website`,children:[Q(`p`,{children:`The bikes you make stay in this browser. Sending them to the games and asking Claude only work on the owner's computer.`}),Q(`p`,{children:`To ride a bike here, put it in My Garage under Start. Then pick it in Trail Lab or Jump Lab.`})]})}function mM({onSend:e}){let t=Z(e=>e.past),n=Z(e=>e.future),r=Z(e=>e.asking),i=Z(e=>e.file),a=Z(e=>e.web);return Q(`header`,{class:`bar`,children:[Q(`div`,{class:`brand`,children:[Q(`span`,{class:`mark`,"aria-hidden":`true`,children:[Q(`i`,{}),Q(`i`,{}),Q(`i`,{}),Q(`i`,{})]}),Q(`span`,{children:[Q(`small`,{children:`Purpose Built Labs`}),Q(`b`,{children:`Bike Lab`})]})]}),Q(`div`,{class:`group`,children:[Q(Cj,{}),Q(`span`,{class:`rule`}),Q(rk,{icon:`undo`,title:t.length?`Undo: ${t.at(-1).label}`:`Nothing to undo`,disabled:!t.length||r,onClick:bC}),Q(rk,{icon:`redo`,title:n.length?`Redo: ${n[0].label}`:`Nothing to redo`,disabled:!n.length||r,onClick:xC}),i===`failed`&&Q(`span`,{class:`file`,title:a?`The browser has no room left, or this is a private window`:`The lab's server doesn't answer. Is it still running?`,children:`Changes aren't being kept`})]}),Q(`span`,{class:`fill`}),!a&&Q(`div`,{class:`group`,children:Q(rk,{main:!0,icon:`push`,disabled:r,onClick:e,children:`Send to games`})})]})}function hM({studio:e}){let t=Z(e=>e.tab),n=Z(e=>e.ready);return Q(`aside`,{class:`inspector`,children:[Q(`div`,{class:`tabs`,role:`tablist`,"aria-label":`What to change`,onKeyDown:e=>{let n={ArrowRight:1,ArrowLeft:-1}[e.key];if(!n)return;let r=fM[(fM.findIndex(e=>e.id===t)+n+fM.length)%fM.length].id;X({tab:r}),document.getElementById(`tab-${r}`)?.focus()},children:fM.map(e=>Q(`button`,{id:`tab-${e.id}`,type:`button`,role:`tab`,"aria-selected":e.id===t,tabIndex:e.id===t?0:-1,onClick:()=>X({tab:e.id}),children:e.name},e.id))}),Q(`div`,{class:`scroll`,role:`tabpanel`,"aria-labelledby":`tab-${t}`,children:n&&(t===`start`?Q(Sj,{studio:e}):Q(t===`frame`?Ej:t===`parts`?nM:t===`paint`?oM:cM,{}))},t),n&&(t===`frame`||t===`parts`)&&Q(gj,{})]})}function gM({stage:e,hover:t}){let n=Z(e=>e.view),r=Z(e=>e.part),i=t??r;return Q(`div`,{class:`over top`,children:[i&&Q(`span`,{class:`which`,"data-on":!t||void 0,children:b9[i].name}),Q(`span`,{class:`fill`}),Q(ik,{label:`View`,value:n,options:ow,onChange:t=>e.look(t)})]})}var _M=document.getElementById(`root`);(function(e,t){var n,r,i,a;rn.__&&rn.__(e,t),t.nodeType==9&&(t=t.documentElement),r=(n=e&&32&e.__u)?null:t.__k,t.__k=v(y,{children:[e]}),i=[],a=[],j(t,t.__k,r||d,d,t.namespaceURI,r?null:t.firstChild?h.call(t.childNodes):null,i,r?r.__e:t.firstChild,n,a),P(i,t.__k,a),t.__k.props.children=null})(Q(function(){let e=Z(e=>e.ready),t=Z(e=>e.web),n=Z(e=>e.toast),r=ve(null),[i,a]=ge(null),[o,s]=ge(null),[c,l]=ge(null),[u,d]=ge(!1);return _e(()=>{if(!e||!r.current)return;let t=new bO(r.current,{onPart:e=>X({part:e}),onHover:l,onView:e=>{tC().view!==e&&X({view:e})},onTravel:(e,t)=>X({rear:e,fork:t}),onTrouble:e=>rC(`This bike couldn't be drawn: “${e}”. Undo the last change, or pick another shape in Parts.`,`bad`)}),n=null,i={rear:0,fork:0,steer:0,crank:0,roll:0,rider:null},o=()=>{let{design:e,rear:r,fork:a,steer:o,rider:s,part:c,playing:l,log:u,turns:d}=tC();if(t.keepClear(u&&d.length?504:0),n&&n.design===e&&n.rear===r&&n.fork===a&&n.steer===o&&n.rider===s&&n.part===c&&n.playing===l)return;n&&n.rear===r&&n.fork===a&&n.steer===o&&n.rider===s||(i={...i,rear:r,fork:a,steer:o,rider:s});let f=!!n&&!!n.rider!=!!s;n={design:e,rear:r,fork:a,steer:o,rider:s,part:c,playing:l},t.set({design:e,pose:i,part:c,playing:l}),f&&tC().view!==`first_person`&&t.look(tC().view)};o(),t.look(`quarter`,!1);let c=nC(o),u=new TO;cw(u),(e=>uw=e)(({view:e,part:n,rider:r,rear:i,fork:a,steer:o})=>{X({playing:!1,rear:i??0,fork:a??0,steer:o??0,...r!==void 0&&{rider:r===`none`?null:r},...n&&{part:n}}),t.look(e??(n?`quarter`:`side`),!0,n)});let d=e=>{let{detail:n}=e;X({part:n}),t.look(tC().view&&tC().view!==`first_person`?tC().view:`quarter`,!0,n)};return addEventListener(`lab-look`,d),a(t),s(u),window.L={stage:t,studio:u,lab:tC,set:X,edit:yC,problemsOf:oC,kinOf:aC,ready:!0},()=>{c(),removeEventListener(`lab-look`,d),t.dispose(),cw(null)}},[e]),_e(()=>{if(!e)return;let t=()=>void CO().then(async({design:e,bad:t})=>{if((e||t)&&history.replaceState(null,``,location.pathname+location.search),t)return rC(`The bike in that link couldn't be opened.`,`bad`);if(!e)return;let n=tC().bikes.find(t=>t.design.name===e.name);await CC(e).then(()=>{X({tab:`frame`}),rC(n?`“${n.design.name}” is still here. The one from the link was added as “${tC().design.name}”.`:`“${e.name}” is here now.`)},e=>rC(e.message,`bad`))});t(),addEventListener(`hashchange`,t);let n=()=>d(!0);return addEventListener(`lab-send`,n),()=>{removeEventListener(`hashchange`,t),removeEventListener(`lab-send`,n)}},[e]),_e(()=>{if(n){let e=setTimeout(()=>X({toast:null}),n.tone||n.undo?9e3:3400);return()=>clearTimeout(e)}},[n]),_e(()=>{let e=e=>{let t=/INPUT|TEXTAREA|SELECT/.test(e.target.tagName)&&e.target.type!==`range`;(e.metaKey||e.ctrlKey)&&e.key.toLowerCase()===`z`&&!t&&(e.preventDefault(),e.shiftKey?xC():bC())};return addEventListener(`keydown`,e),()=>removeEventListener(`keydown`,e)},[]),Q(`div`,{class:`lab`,children:[Q(mM,{onSend:()=>d(!0)}),Q(`main`,{class:`bay`,children:[Q(`div`,{class:`stage`,children:[Q(`div`,{class:`picture`,ref:r}),i&&Q(gM,{stage:i,hover:c})]}),Q(t?pM:fk,{})]}),Q(hM,{studio:o}),u&&Q(dM,{onClose:()=>d(!1)}),n&&Q(`p`,{class:`toast`,"data-tone":n.tone,role:`status`,children:[n.text,n.undo&&Q(rk,{icon:`undo`,onClick:()=>{bC(),X({toast:null})},children:`Undo`})]})]})},{}),_M),async function(){let e=[];try{e=JSON.parse((CS?sessionStorage:localStorage).getItem(dC)??`[]`).flatMap(e=>{let{design:t}=lr(e.design);return t?[{...e,design:t}]:[]})}catch{}e.length||(e=[{id:`trail-bike`,design:dS(`horst-four-bar`,`Trail bike`),changed:new Date().toISOString()}]),X({bikes:e,web:!0});let t=wS(`open`,``);await SC(e.some(e=>e.id===t)?t:e[0].id),X({ready:!0}),cC()}().catch(e=>{_M.textContent=``,_M.append(Object.assign(document.createElement(`p`),{className:`pad`,textContent:`Bike Lab couldn't start. ${e.message}`}))}),typeof location<`u`&&/^[a-f0-9]{16}$/.test(new URLSearchParams(location.search).get(`transfer`)||``)&&Object.assign(window,{villageBike:tC,watchVillageBike:nC});export{Em as a,bu as c,d_ as d,x1 as f,Eg as h,xm as i,nm as l,td as m,wv as n,U as o,Tg as p,_6 as r,E1 as s,CA as t,dp as u};