const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/chunks/VPLocalSearchBox.2em0wGeW.js","assets/chunks/framework.DC7rXt2Q.js","assets/chunks/dist.BywsfE-s.js"])))=>i.map(i=>d[i]);
import{d as ae,c as re,r as le,n as bt,o as Z,a as vn,t as Le,b as Me,w as ie,T as jo,e as ke,_ as je,u as yh,i as ey,f as ty,g as si,h as w,j as ne,k as Q,l as ra,m as hu,p as K,q as fe,s as Fo,v as tt,x as pr,y as ms,z as Mo,A as ny,F as dt,B as tn,C as zr,D as ci,E as M,G as di,H as cr,I as bh,J as fi,K as Te,L as en,M as ry,N as ys,O as gu,P as Mt,Q as Ch,R as vi,S as wh,U as ay,V as _h,W as xh,X as ar,Y as oy,Z as ly,$ as _n,a0 as iy,a1 as uy,a2 as sn,a3 as kh,a4 as Qe,a5 as ot,a6 as Ke,a7 as mr,a8 as Bl,a9 as Vl,aa as Pt,ab as sy,ac as cy,ad as Sh,ae as hi,af as bs,ag as dy,ah as Oh,ai as fy}from"./framework.DC7rXt2Q.js";const vy=ae({__name:"VPBadge",props:{text:{},type:{default:"tip"}},setup(e){return(t,n)=>(Z(),re("span",{class:bt(["VPBadge",e.type])},[le(t.$slots,"default",{},()=>[vn(Le(e.text),1)])],2))}}),hy={key:0,class:"VPBackdrop"},gy=ae({__name:"VPBackdrop",props:{show:{type:Boolean}},setup(e){return(t,n)=>(Z(),Me(jo,{name:"fade"},{default:ie(()=>[e.show?(Z(),re("div",hy)):ke("",!0)]),_:1}))}}),py=je(gy,[["__scopeId","data-v-2a0f3a7b"]]),at=yh;function my(e,t){let n,r=!1;return()=>{n&&clearTimeout(n),r?n=setTimeout(e,t):(e(),(r=!0)&&setTimeout(()=>r=!1,t))}}function pu(e){return e.startsWith("/")?e:`/${e}`}function Cs(e){const{pathname:t,search:n,hash:r,protocol:a}=new URL(e,"http://a.com");if(ey(e)||e.startsWith("#")||!a.startsWith("http")||!ty(t))return e;const{site:o}=at(),l=t.endsWith("/")||t.endsWith(".html")?e:e.replace(/(?:(^\.+)\/)?.*$/,`$1${t.replace(/(\.md)?$/,o.value.cleanUrls?"":".html")}${n}${r}`);return si(l)}function Lo({correspondingLink:e=!1}={}){const{site:t,localeIndex:n,page:r,theme:a,hash:o}=at(),l=w(()=>{var u,c;return{label:(u=t.value.locales[n.value])==null?void 0:u.label,link:((c=t.value.locales[n.value])==null?void 0:c.link)||(n.value==="root"?"/":`/${n.value}/`)}});return{localeLinks:w(()=>Object.entries(t.value.locales).flatMap(([u,c])=>l.value.label===c.label?[]:{text:c.label,link:yy(c.link||(u==="root"?"/":`/${u}/`),a.value.i18nRouting!==!1&&e,r.value.relativePath.slice(l.value.link.length-1),!t.value.cleanUrls)+o.value})),currentLang:l}}function yy(e,t,n,r){return t?e.replace(/\/$/,"")+pu(n.replace(/(^|\/)index\.md$/,"$1").replace(/\.md$/,r?".html":"")):e}const by={class:"NotFound"},Cy={class:"code"},wy={class:"title"},_y={class:"quote"},xy={class:"action"},ky=["href","aria-label"],Sy=ae({__name:"NotFound",setup(e){const{theme:t}=at(),{currentLang:n}=Lo();return(r,a)=>{var o,l,i,u,c;return Z(),re("div",by,[ne("p",Cy,Le(((o=Q(t).notFound)==null?void 0:o.code)??"404"),1),ne("h1",wy,Le(((l=Q(t).notFound)==null?void 0:l.title)??"PAGE NOT FOUND"),1),a[0]||(a[0]=ne("div",{class:"divider"},null,-1)),ne("blockquote",_y,Le(((i=Q(t).notFound)==null?void 0:i.quote)??"But if you don't change your direction, and if you keep looking, you may end up where you are heading."),1),ne("div",xy,[ne("a",{class:"link",href:Q(si)(Q(n).link),"aria-label":((u=Q(t).notFound)==null?void 0:u.linkLabel)??"go to home"},Le(((c=Q(t).notFound)==null?void 0:c.linkText)??"Take me home"),9,ky)])])}}}),Oy=je(Sy,[["__scopeId","data-v-ab81d379"]]);function Eh(e,t){if(Array.isArray(e))return Dl(e);if(e==null)return[];t=pu(t);const n=Object.keys(e).sort((a,o)=>o.split("/").length-a.split("/").length).find(a=>t.startsWith(pu(a))),r=n?e[n]:[];return Array.isArray(r)?Dl(r):Dl(r.items,r.base)}function Ey(e){const t=[];let n=0;for(const r in e){const a=e[r];if(a.items){n=t.push(a);continue}t[n]||t.push({items:[]}),t[n].items.push(a)}return t}function Py(e){const t=[];function n(r){for(const a of r)a.text&&a.link&&t.push({text:a.text,link:a.link,docFooterText:a.docFooterText}),a.items&&n(a.items)}return n(e),t}function mu(e,t){return Array.isArray(t)?t.some(n=>mu(e,n)):ra(e,t.link)?!0:t.items?mu(e,t.items):!1}function Dl(e,t){return[...e].map(n=>{const r={...n},a=r.base||t;return a&&r.link&&(r.link=a+r.link),r.items&&(r.items=Dl(r.items,a)),r})}function Dr(){const{frontmatter:e,page:t,theme:n}=at(),r=hu("(min-width: 960px)"),a=K(!1),o=w(()=>{const y=n.value.sidebar,g=t.value.relativePath;return y?Eh(y,g):[]}),l=K(o.value);fe(o,(y,g)=>{JSON.stringify(y)!==JSON.stringify(g)&&(l.value=o.value)});const i=w(()=>e.value.sidebar!==!1&&l.value.length>0&&e.value.layout!=="home"),u=w(()=>c?e.value.aside==null?n.value.aside==="left":e.value.aside==="left":!1),c=w(()=>e.value.layout==="home"?!1:e.value.aside!=null?!!e.value.aside:n.value.aside!==!1),d=w(()=>i.value&&r.value),s=w(()=>i.value?Ey(l.value):[]);function v(){a.value=!0}function p(){a.value=!1}function h(){a.value?p():v()}return{isOpen:a,sidebar:l,sidebarGroups:s,hasSidebar:i,hasAside:c,leftAside:u,isSidebarEnabled:d,open:v,close:p,toggle:h}}function Ay(e,t){let n;Fo(()=>{n=e.value?document.activeElement:void 0}),tt(()=>{window.addEventListener("keyup",r)}),pr(()=>{window.removeEventListener("keyup",r)});function r(a){a.key==="Escape"&&e.value&&(t(),n==null||n.focus())}}function Dy(e){const{page:t,hash:n}=at(),r=K(!1),a=w(()=>e.value.collapsed!=null),o=w(()=>!!e.value.link),l=K(!1),i=()=>{l.value=ra(t.value.relativePath,e.value.link)};fe([t,e,n],i),tt(i);const u=w(()=>l.value?!0:e.value.items?mu(t.value.relativePath,e.value.items):!1),c=w(()=>!!(e.value.items&&e.value.items.length));Fo(()=>{r.value=!!(a.value&&e.value.collapsed)}),ms(()=>{(l.value||u.value)&&(r.value=!1)});function d(){a.value&&(r.value=!r.value)}return{collapsed:r,collapsible:a,isLink:o,isActiveLink:l,hasActiveLink:u,hasChildren:c,toggle:d}}function Ty(){const{hasSidebar:e}=Dr(),t=hu("(min-width: 960px)"),n=hu("(min-width: 1280px)");return{isAsideEnabled:w(()=>!n.value&&!t.value?!1:e.value?n.value:t.value)}}const Iy=/\b(?:VPBadge|header-anchor|footnote-ref|ignore-header)\b/,yu=[];function Ph(e){return typeof e.outline=="object"&&!Array.isArray(e.outline)&&e.outline.label||e.outlineTitle||"On this page"}function ws(e){const t=[...document.querySelectorAll(".VPDoc :where(h1,h2,h3,h4,h5,h6)")].filter(n=>n.id&&n.hasChildNodes()).map(n=>{const r=Number(n.tagName[1]);return{element:n,title:$y(n),link:"#"+n.id,level:r}});return Ry(t,e)}function $y(e){let t="";for(const n of e.childNodes)if(n.nodeType===1){if(Iy.test(n.className))continue;t+=n.textContent}else n.nodeType===3&&(t+=n.textContent);return t.trim()}function Ry(e,t){if(t===!1)return[];const n=(typeof t=="object"&&!Array.isArray(t)?t.level:t)||2,[r,a]=typeof n=="number"?[n,n]:n==="deep"?[2,6]:n;return My(e,r,a)}function jy(e,t){const{isAsideEnabled:n}=Ty(),r=my(o,100);let a=null;tt(()=>{requestAnimationFrame(o),window.addEventListener("scroll",r)}),Mo(()=>{l(location.hash)}),pr(()=>{window.removeEventListener("scroll",r)});function o(){if(!n.value)return;const i=window.scrollY,u=window.innerHeight,c=document.body.offsetHeight,d=Math.abs(i+u-c)<1,s=yu.map(({element:p,link:h})=>({link:h,top:Fy(p)})).filter(({top:p})=>!Number.isNaN(p)).sort((p,h)=>p.top-h.top);if(!s.length){l(null);return}if(i<1){l(null);return}if(d){l(s[s.length-1].link);return}let v=null;for(const{link:p,top:h}of s){if(h>i+ny()+4)break;v=p}l(v)}function l(i){a&&a.classList.remove("active"),i==null?a=null:a=e.value.querySelector(`a[href="${decodeURIComponent(i)}"]`);const u=a;u?(u.classList.add("active"),t.value.style.top=u.offsetTop+39+"px",t.value.style.opacity="1"):(t.value.style.top="33px",t.value.style.opacity="0")}}function Fy(e){let t=0;for(;e!==document.body;){if(e===null)return NaN;t+=e.offsetTop,e=e.offsetParent}return t}function My(e,t,n){yu.length=0;const r=[],a=[];return e.forEach(o=>{const l={...o,children:[]};let i=a[a.length-1];for(;i&&i.level>=l.level;)a.pop(),i=a[a.length-1];if(l.element.classList.contains("ignore-header")||i&&"shouldIgnore"in i){a.push({level:l.level,shouldIgnore:!0});return}l.level>n||l.level<t||(yu.push({element:l.element,link:l.link}),i?i.children.push(l):r.push(l),a.push(l))}),r}const Ly=["href","title"],Ny=ae({__name:"VPDocOutlineItem",props:{headers:{},root:{type:Boolean}},setup(e){function t({target:n}){const r=n.href.split("#")[1],a=document.getElementById(decodeURIComponent(r));a==null||a.focus({preventScroll:!0})}return(n,r)=>{const a=zr("VPDocOutlineItem",!0);return Z(),re("ul",{class:bt(["VPDocOutlineItem",e.root?"root":"nested"])},[(Z(!0),re(dt,null,tn(e.headers,({children:o,link:l,title:i})=>(Z(),re("li",null,[ne("a",{class:"outline-link",href:l,onClick:t,title:i},Le(i),9,Ly),o!=null&&o.length?(Z(),Me(a,{key:0,headers:o},null,8,["headers"])):ke("",!0)]))),256))],2)}}}),Ah=je(Ny,[["__scopeId","data-v-0b64d66f"]]),By={class:"content"},Vy={"aria-level":"2",class:"outline-title",id:"doc-outline-aria-label",role:"heading"},zy=ae({__name:"VPDocAsideOutline",setup(e){const{frontmatter:t,theme:n}=at(),r=di([]);ci(()=>{r.value=ws(t.value.outline??n.value.outline)});const a=K(),o=K();return jy(a,o),(l,i)=>(Z(),re("nav",{"aria-labelledby":"doc-outline-aria-label",class:bt(["VPDocAsideOutline",{"has-outline":r.value.length>0}]),ref_key:"container",ref:a},[ne("div",By,[ne("div",{class:"outline-marker",ref_key:"marker",ref:o},null,512),ne("div",Vy,Le(Q(Ph)(Q(n))),1),M(Ah,{headers:r.value,root:!0},null,8,["headers"])])],2))}}),Ky=je(zy,[["__scopeId","data-v-25c0454d"]]),Wy={class:"VPDocAsideCarbonAds"},Hy=ae({__name:"VPDocAsideCarbonAds",props:{carbonAds:{}},setup(e){const t=()=>null;return(n,r)=>(Z(),re("div",Wy,[M(Q(t),{"carbon-ads":e.carbonAds},null,8,["carbon-ads"])]))}}),Uy={class:"VPDocAside"},qy=ae({__name:"VPDocAside",setup(e){const{theme:t}=at();return(n,r)=>(Z(),re("div",Uy,[le(n.$slots,"aside-top",{},void 0,!0),le(n.$slots,"aside-outline-before",{},void 0,!0),M(Ky),le(n.$slots,"aside-outline-after",{},void 0,!0),r[0]||(r[0]=ne("div",{class:"spacer"},null,-1)),le(n.$slots,"aside-ads-before",{},void 0,!0),Q(t).carbonAds?(Z(),Me(Hy,{key:0,"carbon-ads":Q(t).carbonAds},null,8,["carbon-ads"])):ke("",!0),le(n.$slots,"aside-ads-after",{},void 0,!0),le(n.$slots,"aside-bottom",{},void 0,!0)]))}}),Gy=je(qy,[["__scopeId","data-v-f6d9a8b9"]]);function Yy(){const{theme:e,page:t}=at();return w(()=>{const{text:n="Edit this page",pattern:r=""}=e.value.editLink||{};let a;return typeof r=="function"?a=r(t.value):a=r.replace(/:path/g,t.value.filePath),{url:a,text:n}})}function Zy(){const{page:e,theme:t,frontmatter:n}=at();return w(()=>{var c,d,s,v,p,h,y,g;const r=Eh(t.value.sidebar,e.value.relativePath),a=Py(r),o=Xy(a,b=>b.link.replace(/[?#].*$/,"")),l=o.findIndex(b=>ra(e.value.relativePath,b.link)),i=((c=t.value.docFooter)==null?void 0:c.prev)===!1&&!n.value.prev||n.value.prev===!1,u=((d=t.value.docFooter)==null?void 0:d.next)===!1&&!n.value.next||n.value.next===!1;return{prev:i?void 0:{text:(typeof n.value.prev=="string"?n.value.prev:typeof n.value.prev=="object"?n.value.prev.text:void 0)??((s=o[l-1])==null?void 0:s.docFooterText)??((v=o[l-1])==null?void 0:v.text),link:(typeof n.value.prev=="object"?n.value.prev.link:void 0)??((p=o[l-1])==null?void 0:p.link)},next:u?void 0:{text:(typeof n.value.next=="string"?n.value.next:typeof n.value.next=="object"?n.value.next.text:void 0)??((h=o[l+1])==null?void 0:h.docFooterText)??((y=o[l+1])==null?void 0:y.text),link:(typeof n.value.next=="object"?n.value.next.link:void 0)??((g=o[l+1])==null?void 0:g.link)}}})}function Xy(e,t){const n=new Set;return e.filter(r=>{const a=t(r);return n.has(a)?!1:n.add(a)})}const dr=ae({__name:"VPLink",props:{tag:{},href:{},noIcon:{type:Boolean},target:{},rel:{}},setup(e){const t=e,n=w(()=>t.tag??(t.href?"a":"span")),r=w(()=>t.href&&bh.test(t.href)||t.target==="_blank");return(a,o)=>(Z(),Me(cr(n.value),{class:bt(["VPLink",{link:e.href,"vp-external-link-icon":r.value,"no-icon":e.noIcon}]),href:e.href?Q(Cs)(e.href):void 0,target:e.target??(r.value?"_blank":void 0),rel:e.rel??(r.value?"noreferrer":void 0)},{default:ie(()=>[le(a.$slots,"default")]),_:3},8,["class","href","target","rel"]))}}),Jy={class:"VPLastUpdated"},Qy=["datetime"],e0=ae({__name:"VPDocFooterLastUpdated",setup(e){const{theme:t,page:n,lang:r}=at(),a=w(()=>new Date(n.value.lastUpdated)),o=w(()=>a.value.toISOString()),l=K("");return tt(()=>{Fo(()=>{var i,u,c;l.value=new Intl.DateTimeFormat((u=(i=t.value.lastUpdated)==null?void 0:i.formatOptions)!=null&&u.forceLocale?r.value:void 0,((c=t.value.lastUpdated)==null?void 0:c.formatOptions)??{dateStyle:"short",timeStyle:"short"}).format(a.value)})}),(i,u)=>{var c;return Z(),re("p",Jy,[vn(Le(((c=Q(t).lastUpdated)==null?void 0:c.text)||Q(t).lastUpdatedText||"Last updated")+": ",1),ne("time",{datetime:o.value},Le(l.value),9,Qy)])}}}),t0=je(e0,[["__scopeId","data-v-27eb4162"]]),n0={key:0,class:"VPDocFooter"},r0={key:0,class:"edit-info"},a0={key:0,class:"edit-link"},o0={key:1,class:"last-updated"},l0={key:1,class:"prev-next","aria-labelledby":"doc-footer-aria-label"},i0={class:"pager"},u0=["innerHTML"],s0=["innerHTML"],c0={class:"pager"},d0=["innerHTML"],f0=["innerHTML"],v0=ae({__name:"VPDocFooter",setup(e){const{theme:t,page:n,frontmatter:r}=at(),a=Yy(),o=Zy(),l=w(()=>t.value.editLink&&r.value.editLink!==!1),i=w(()=>n.value.lastUpdated),u=w(()=>l.value||i.value||o.value.prev||o.value.next);return(c,d)=>{var s,v,p,h;return u.value?(Z(),re("footer",n0,[le(c.$slots,"doc-footer-before",{},void 0,!0),l.value||i.value?(Z(),re("div",r0,[l.value?(Z(),re("div",a0,[M(dr,{class:"edit-link-button",href:Q(a).url,"no-icon":!0},{default:ie(()=>[d[0]||(d[0]=ne("span",{class:"vpi-square-pen edit-link-icon"},null,-1)),vn(" "+Le(Q(a).text),1)]),_:1},8,["href"])])):ke("",!0),i.value?(Z(),re("div",o0,[M(t0)])):ke("",!0)])):ke("",!0),(s=Q(o).prev)!=null&&s.link||(v=Q(o).next)!=null&&v.link?(Z(),re("nav",l0,[d[1]||(d[1]=ne("span",{class:"visually-hidden",id:"doc-footer-aria-label"},"Pager",-1)),ne("div",i0,[(p=Q(o).prev)!=null&&p.link?(Z(),Me(dr,{key:0,class:"pager-link prev",href:Q(o).prev.link},{default:ie(()=>{var y;return[ne("span",{class:"desc",innerHTML:((y=Q(t).docFooter)==null?void 0:y.prev)||"Previous page"},null,8,u0),ne("span",{class:"title",innerHTML:Q(o).prev.text},null,8,s0)]}),_:1},8,["href"])):ke("",!0)]),ne("div",c0,[(h=Q(o).next)!=null&&h.link?(Z(),Me(dr,{key:0,class:"pager-link next",href:Q(o).next.link},{default:ie(()=>{var y;return[ne("span",{class:"desc",innerHTML:((y=Q(t).docFooter)==null?void 0:y.next)||"Next page"},null,8,d0),ne("span",{class:"title",innerHTML:Q(o).next.text},null,8,f0)]}),_:1},8,["href"])):ke("",!0)])])):ke("",!0)])):ke("",!0)}}}),h0=je(v0,[["__scopeId","data-v-bee42560"]]),g0={class:"container"},p0={class:"aside-container"},m0={class:"aside-content"},y0={class:"content"},b0={class:"content-container"},C0={class:"main"},w0=ae({__name:"VPDoc",setup(e){const{theme:t}=at(),n=fi(),{hasSidebar:r,hasAside:a,leftAside:o}=Dr(),l=w(()=>n.path.replace(/[./]+/g,"_").replace(/_html$/,""));return(i,u)=>{const c=zr("Content");return Z(),re("div",{class:bt(["VPDoc",{"has-sidebar":Q(r),"has-aside":Q(a)}])},[le(i.$slots,"doc-top",{},void 0,!0),ne("div",g0,[Q(a)?(Z(),re("div",{key:0,class:bt(["aside",{"left-aside":Q(o)}])},[u[0]||(u[0]=ne("div",{class:"aside-curtain"},null,-1)),ne("div",p0,[ne("div",m0,[M(Gy,null,{"aside-top":ie(()=>[le(i.$slots,"aside-top",{},void 0,!0)]),"aside-bottom":ie(()=>[le(i.$slots,"aside-bottom",{},void 0,!0)]),"aside-outline-before":ie(()=>[le(i.$slots,"aside-outline-before",{},void 0,!0)]),"aside-outline-after":ie(()=>[le(i.$slots,"aside-outline-after",{},void 0,!0)]),"aside-ads-before":ie(()=>[le(i.$slots,"aside-ads-before",{},void 0,!0)]),"aside-ads-after":ie(()=>[le(i.$slots,"aside-ads-after",{},void 0,!0)]),_:3})])])],2)):ke("",!0),ne("div",y0,[ne("div",b0,[le(i.$slots,"doc-before",{},void 0,!0),ne("main",C0,[M(c,{class:bt(["vp-doc",[l.value,Q(t).externalLinkIcon&&"external-link-icon-enabled"]])},null,8,["class"])]),M(h0,null,{"doc-footer-before":ie(()=>[le(i.$slots,"doc-footer-before",{},void 0,!0)]),_:3}),le(i.$slots,"doc-after",{},void 0,!0)])])]),le(i.$slots,"doc-bottom",{},void 0,!0)],2)}}}),_0=je(w0,[["__scopeId","data-v-81623102"]]),x0=ae({__name:"VPButton",props:{tag:{},size:{default:"medium"},theme:{default:"brand"},text:{},href:{},target:{},rel:{}},setup(e){const t=e,n=w(()=>t.href&&bh.test(t.href)),r=w(()=>t.tag||(t.href?"a":"button"));return(a,o)=>(Z(),Me(cr(r.value),{class:bt(["VPButton",[e.size,e.theme]]),href:e.href?Q(Cs)(e.href):void 0,target:t.target??(n.value?"_blank":void 0),rel:t.rel??(n.value?"noreferrer":void 0)},{default:ie(()=>[vn(Le(e.text),1)]),_:1},8,["class","href","target","rel"]))}}),k0=je(x0,[["__scopeId","data-v-2a4c99df"]]),S0=["src","alt"],O0=ae({inheritAttrs:!1,__name:"VPImage",props:{image:{},alt:{}},setup(e){return(t,n)=>{const r=zr("VPImage",!0);return e.image?(Z(),re(dt,{key:0},[typeof e.image=="string"||"src"in e.image?(Z(),re("img",Te({key:0,class:"VPImage"},typeof e.image=="string"?t.$attrs:{...e.image,...t.$attrs},{src:Q(si)(typeof e.image=="string"?e.image:e.image.src),alt:e.alt??(typeof e.image=="string"?"":e.image.alt||"")}),null,16,S0)):(Z(),re(dt,{key:1},[M(r,Te({class:"dark",image:e.image.dark,alt:e.image.alt},t.$attrs),null,16,["image","alt"]),M(r,Te({class:"light",image:e.image.light,alt:e.image.alt},t.$attrs),null,16,["image","alt"])],64))],64)):ke("",!0)}}}),zl=je(O0,[["__scopeId","data-v-5fcdd7f7"]]),E0={class:"container"},P0={class:"main"},A0={class:"heading"},D0=["innerHTML"],T0=["innerHTML"],I0=["innerHTML"],$0={key:0,class:"actions"},R0={key:0,class:"image"},j0={class:"image-container"},F0=ae({__name:"VPHero",props:{name:{},text:{},tagline:{},image:{},actions:{}},setup(e){const t=en("hero-image-slot-exists");return(n,r)=>(Z(),re("div",{class:bt(["VPHero",{"has-image":e.image||Q(t)}])},[ne("div",E0,[ne("div",P0,[le(n.$slots,"home-hero-info-before",{},void 0,!0),le(n.$slots,"home-hero-info",{},()=>[ne("h1",A0,[e.name?(Z(),re("span",{key:0,innerHTML:e.name,class:"name clip"},null,8,D0)):ke("",!0),e.text?(Z(),re("span",{key:1,innerHTML:e.text,class:"text"},null,8,T0)):ke("",!0)]),e.tagline?(Z(),re("p",{key:0,innerHTML:e.tagline,class:"tagline"},null,8,I0)):ke("",!0)],!0),le(n.$slots,"home-hero-info-after",{},void 0,!0),e.actions?(Z(),re("div",$0,[(Z(!0),re(dt,null,tn(e.actions,a=>(Z(),re("div",{key:a.link,class:"action"},[M(k0,{tag:"a",size:"medium",theme:a.theme,text:a.text,href:a.link,target:a.target,rel:a.rel},null,8,["theme","text","href","target","rel"])]))),128))])):ke("",!0),le(n.$slots,"home-hero-actions-after",{},void 0,!0)]),e.image||Q(t)?(Z(),re("div",R0,[ne("div",j0,[r[0]||(r[0]=ne("div",{class:"image-bg"},null,-1)),le(n.$slots,"home-hero-image",{},()=>[e.image?(Z(),Me(zl,{key:0,class:"image-src",image:e.image},null,8,["image"])):ke("",!0)],!0)])])):ke("",!0)])],2))}}),M0=je(F0,[["__scopeId","data-v-f94d4507"]]),L0=ae({__name:"VPHomeHero",setup(e){const{frontmatter:t}=at();return(n,r)=>Q(t).hero?(Z(),Me(M0,{key:0,class:"VPHomeHero",name:Q(t).hero.name,text:Q(t).hero.text,tagline:Q(t).hero.tagline,image:Q(t).hero.image,actions:Q(t).hero.actions},{"home-hero-info-before":ie(()=>[le(n.$slots,"home-hero-info-before")]),"home-hero-info":ie(()=>[le(n.$slots,"home-hero-info")]),"home-hero-info-after":ie(()=>[le(n.$slots,"home-hero-info-after")]),"home-hero-actions-after":ie(()=>[le(n.$slots,"home-hero-actions-after")]),"home-hero-image":ie(()=>[le(n.$slots,"home-hero-image")]),_:3},8,["name","text","tagline","image","actions"])):ke("",!0)}}),N0={class:"box"},B0={key:0,class:"icon"},V0=["innerHTML"],z0=["innerHTML"],K0=["innerHTML"],W0={key:4,class:"link-text"},H0={class:"link-text-value"},U0=ae({__name:"VPFeature",props:{icon:{},title:{},details:{},link:{},linkText:{},rel:{},target:{}},setup(e){return(t,n)=>(Z(),Me(dr,{class:"VPFeature",href:e.link,rel:e.rel,target:e.target,"no-icon":!0,tag:e.link?"a":"div"},{default:ie(()=>[ne("article",N0,[typeof e.icon=="object"&&e.icon.wrap?(Z(),re("div",B0,[M(zl,{image:e.icon,alt:e.icon.alt,height:e.icon.height||48,width:e.icon.width||48},null,8,["image","alt","height","width"])])):typeof e.icon=="object"?(Z(),Me(zl,{key:1,image:e.icon,alt:e.icon.alt,height:e.icon.height||48,width:e.icon.width||48},null,8,["image","alt","height","width"])):e.icon?(Z(),re("div",{key:2,class:"icon",innerHTML:e.icon},null,8,V0)):ke("",!0),ne("h2",{class:"title",innerHTML:e.title},null,8,z0),e.details?(Z(),re("p",{key:3,class:"details",innerHTML:e.details},null,8,K0)):ke("",!0),e.linkText?(Z(),re("div",W0,[ne("p",H0,[vn(Le(e.linkText)+" ",1),n[0]||(n[0]=ne("span",{class:"vpi-arrow-right link-text-icon"},null,-1))])])):ke("",!0)])]),_:1},8,["href","rel","target","tag"]))}}),q0=je(U0,[["__scopeId","data-v-ff3b32ef"]]),G0={key:0,class:"VPFeatures"},Y0={class:"container"},Z0={class:"items"},X0=ae({__name:"VPFeatures",props:{features:{}},setup(e){const t=e,n=w(()=>{const r=t.features.length;if(r){if(r===2)return"grid-2";if(r===3)return"grid-3";if(r%3===0)return"grid-6";if(r>3)return"grid-4"}else return});return(r,a)=>e.features?(Z(),re("div",G0,[ne("div",Y0,[ne("div",Z0,[(Z(!0),re(dt,null,tn(e.features,o=>(Z(),re("div",{key:o.title,class:bt(["item",[n.value]])},[M(q0,{icon:o.icon,title:o.title,details:o.details,link:o.link,"link-text":o.linkText,rel:o.rel,target:o.target},null,8,["icon","title","details","link","link-text","rel","target"])],2))),128))])])])):ke("",!0)}}),J0=je(X0,[["__scopeId","data-v-fb2896d1"]]),Q0=ae({__name:"VPHomeFeatures",setup(e){const{frontmatter:t}=at();return(n,r)=>Q(t).features?(Z(),Me(J0,{key:0,class:"VPHomeFeatures",features:Q(t).features},null,8,["features"])):ke("",!0)}}),eb=ae({__name:"VPHomeContent",setup(e){const{width:t}=ry({initialWidth:0,includeScrollbar:!1});return(n,r)=>(Z(),re("div",{class:"vp-doc container",style:ys(Q(t)?{"--vp-offset":`calc(50% - ${Q(t)/2}px)`}:{})},[le(n.$slots,"default",{},void 0,!0)],4))}}),tb=je(eb,[["__scopeId","data-v-f66c167b"]]),nb=ae({__name:"VPHome",setup(e){const{frontmatter:t,theme:n}=at();return(r,a)=>{const o=zr("Content");return Z(),re("div",{class:bt(["VPHome",{"external-link-icon-enabled":Q(n).externalLinkIcon}])},[le(r.$slots,"home-hero-before",{},void 0,!0),M(L0,null,{"home-hero-info-before":ie(()=>[le(r.$slots,"home-hero-info-before",{},void 0,!0)]),"home-hero-info":ie(()=>[le(r.$slots,"home-hero-info",{},void 0,!0)]),"home-hero-info-after":ie(()=>[le(r.$slots,"home-hero-info-after",{},void 0,!0)]),"home-hero-actions-after":ie(()=>[le(r.$slots,"home-hero-actions-after",{},void 0,!0)]),"home-hero-image":ie(()=>[le(r.$slots,"home-hero-image",{},void 0,!0)]),_:3}),le(r.$slots,"home-hero-after",{},void 0,!0),le(r.$slots,"home-features-before",{},void 0,!0),M(Q0),le(r.$slots,"home-features-after",{},void 0,!0),Q(t).markdownStyles!==!1?(Z(),Me(tb,{key:0},{default:ie(()=>[M(o)]),_:1})):(Z(),Me(o,{key:1}))],2)}}}),rb=je(nb,[["__scopeId","data-v-86ed2823"]]),ab={},ob={class:"VPPage"};function lb(e,t){const n=zr("Content");return Z(),re("div",ob,[le(e.$slots,"page-top"),M(n),le(e.$slots,"page-bottom")])}const ib=je(ab,[["render",lb]]),ub=ae({__name:"VPContent",setup(e){const{page:t,frontmatter:n}=at(),{hasSidebar:r}=Dr();return(a,o)=>(Z(),re("div",{class:bt(["VPContent",{"has-sidebar":Q(r),"is-home":Q(n).layout==="home"}]),id:"VPContent"},[Q(t).isNotFound?le(a.$slots,"not-found",{},()=>[M(Oy)],!0,0):Q(n).layout==="page"?(Z(),Me(ib,{key:1},{"page-top":ie(()=>[le(a.$slots,"page-top",{},void 0,!0)]),"page-bottom":ie(()=>[le(a.$slots,"page-bottom",{},void 0,!0)]),_:3})):Q(n).layout==="home"?(Z(),Me(rb,{key:2},{"home-hero-before":ie(()=>[le(a.$slots,"home-hero-before",{},void 0,!0)]),"home-hero-info-before":ie(()=>[le(a.$slots,"home-hero-info-before",{},void 0,!0)]),"home-hero-info":ie(()=>[le(a.$slots,"home-hero-info",{},void 0,!0)]),"home-hero-info-after":ie(()=>[le(a.$slots,"home-hero-info-after",{},void 0,!0)]),"home-hero-actions-after":ie(()=>[le(a.$slots,"home-hero-actions-after",{},void 0,!0)]),"home-hero-image":ie(()=>[le(a.$slots,"home-hero-image",{},void 0,!0)]),"home-hero-after":ie(()=>[le(a.$slots,"home-hero-after",{},void 0,!0)]),"home-features-before":ie(()=>[le(a.$slots,"home-features-before",{},void 0,!0)]),"home-features-after":ie(()=>[le(a.$slots,"home-features-after",{},void 0,!0)]),_:3})):Q(n).layout&&Q(n).layout!=="doc"?(Z(),Me(cr(Q(n).layout),{key:3})):(Z(),Me(_0,{key:4},{"doc-top":ie(()=>[le(a.$slots,"doc-top",{},void 0,!0)]),"doc-bottom":ie(()=>[le(a.$slots,"doc-bottom",{},void 0,!0)]),"doc-footer-before":ie(()=>[le(a.$slots,"doc-footer-before",{},void 0,!0)]),"doc-before":ie(()=>[le(a.$slots,"doc-before",{},void 0,!0)]),"doc-after":ie(()=>[le(a.$slots,"doc-after",{},void 0,!0)]),"aside-top":ie(()=>[le(a.$slots,"aside-top",{},void 0,!0)]),"aside-outline-before":ie(()=>[le(a.$slots,"aside-outline-before",{},void 0,!0)]),"aside-outline-after":ie(()=>[le(a.$slots,"aside-outline-after",{},void 0,!0)]),"aside-ads-before":ie(()=>[le(a.$slots,"aside-ads-before",{},void 0,!0)]),"aside-ads-after":ie(()=>[le(a.$slots,"aside-ads-after",{},void 0,!0)]),"aside-bottom":ie(()=>[le(a.$slots,"aside-bottom",{},void 0,!0)]),_:3}))],2))}}),sb=je(ub,[["__scopeId","data-v-1e51a7ff"]]),cb={class:"container"},db=["innerHTML"],fb=["innerHTML"],vb=ae({__name:"VPFooter",setup(e){const{theme:t,frontmatter:n}=at(),{hasSidebar:r}=Dr();return(a,o)=>Q(t).footer&&Q(n).footer!==!1?(Z(),re("footer",{key:0,class:bt(["VPFooter",{"has-sidebar":Q(r)}])},[ne("div",cb,[Q(t).footer.message?(Z(),re("p",{key:0,class:"message",innerHTML:Q(t).footer.message},null,8,db)):ke("",!0),Q(t).footer.copyright?(Z(),re("p",{key:1,class:"copyright",innerHTML:Q(t).footer.copyright},null,8,fb)):ke("",!0)])],2)):ke("",!0)}}),hb=je(vb,[["__scopeId","data-v-badb64ba"]]);function gb(){const{theme:e,frontmatter:t}=at(),n=di([]),r=w(()=>n.value.length>0);return ci(()=>{n.value=ws(t.value.outline??e.value.outline)}),{headers:n,hasLocalNav:r}}const pb={class:"menu-text"},mb={class:"header"},yb={class:"outline"},bb=ae({__name:"VPLocalNavOutlineDropdown",props:{headers:{},navHeight:{}},setup(e){const t=e,{theme:n}=at(),r=K(!1),a=K(0),o=K(),l=K();function i(s){var v;(v=o.value)!=null&&v.contains(s.target)||(r.value=!1)}fe(r,s=>{if(s){document.addEventListener("click",i);return}document.removeEventListener("click",i)}),gu("Escape",()=>{r.value=!1}),ci(()=>{r.value=!1});function u(){r.value=!r.value,a.value=window.innerHeight+Math.min(window.scrollY-t.navHeight,0)}function c(s){s.target.classList.contains("outline-link")&&(l.value&&(l.value.style.transition="none"),Mt(()=>{r.value=!1}))}function d(){r.value=!1,window.scrollTo({top:0,left:0,behavior:"smooth"})}return(s,v)=>(Z(),re("div",{class:"VPLocalNavOutlineDropdown",style:ys({"--vp-vh":a.value+"px"}),ref_key:"main",ref:o},[e.headers.length>0?(Z(),re("button",{key:0,onClick:u,class:bt({open:r.value})},[ne("span",pb,Le(Q(Ph)(Q(n))),1),v[0]||(v[0]=ne("span",{class:"vpi-chevron-right icon"},null,-1))],2)):(Z(),re("button",{key:1,onClick:d},Le(Q(n).returnToTopLabel||"Return to top"),1)),M(jo,{name:"flyout"},{default:ie(()=>[r.value?(Z(),re("div",{key:0,ref_key:"items",ref:l,class:"items",onClick:c},[ne("div",mb,[ne("a",{class:"top-link",href:"#",onClick:d},Le(Q(n).returnToTopLabel||"Return to top"),1)]),ne("div",yb,[M(Ah,{headers:e.headers},null,8,["headers"])])],512)):ke("",!0)]),_:1})],4))}}),Cb=je(bb,[["__scopeId","data-v-200f73b5"]]),wb={class:"container"},_b=["aria-expanded"],xb={class:"menu-text"},kb=ae({__name:"VPLocalNav",props:{open:{type:Boolean}},emits:["open-menu"],setup(e){const{theme:t,frontmatter:n}=at(),{hasSidebar:r}=Dr(),{headers:a}=gb(),{y:o}=Ch(),l=K(0);tt(()=>{l.value=parseInt(getComputedStyle(document.documentElement).getPropertyValue("--vp-nav-height"))}),ci(()=>{a.value=ws(n.value.outline??t.value.outline)});const i=w(()=>a.value.length===0),u=w(()=>i.value&&!r.value),c=w(()=>({VPLocalNav:!0,"has-sidebar":r.value,empty:i.value,fixed:u.value}));return(d,s)=>Q(n).layout!=="home"&&(!u.value||Q(o)>=l.value)?(Z(),re("div",{key:0,class:bt(c.value)},[ne("div",wb,[Q(r)?(Z(),re("button",{key:0,class:"menu","aria-expanded":e.open,"aria-controls":"VPSidebarNav",onClick:s[0]||(s[0]=v=>d.$emit("open-menu"))},[s[1]||(s[1]=ne("span",{class:"vpi-align-left menu-icon"},null,-1)),ne("span",xb,Le(Q(t).sidebarMenuLabel||"Menu"),1)],8,_b)):ke("",!0),M(Cb,{headers:Q(a),navHeight:l.value},null,8,["headers","navHeight"])])],2)):ke("",!0)}}),Sb=je(kb,[["__scopeId","data-v-1aade07f"]]);function Ob(){const e=K(!1);function t(){e.value=!0,window.addEventListener("resize",a)}function n(){e.value=!1,window.removeEventListener("resize",a)}function r(){e.value?n():t()}function a(){window.outerWidth>=768&&n()}const o=fi();return fe(()=>o.path,n),{isScreenOpen:e,openScreen:t,closeScreen:n,toggleScreen:r}}const Eb={},Pb={class:"VPSwitch",type:"button",role:"switch"},Ab={class:"check"},Db={key:0,class:"icon"};function Tb(e,t){return Z(),re("button",Pb,[ne("span",Ab,[e.$slots.default?(Z(),re("span",Db,[le(e.$slots,"default",{},void 0,!0)])):ke("",!0)])])}const Ib=je(Eb,[["render",Tb],["__scopeId","data-v-783d3583"]]),$b=ae({__name:"VPSwitchAppearance",setup(e){const{isDark:t,theme:n}=at(),r=en("toggle-appearance",()=>{t.value=!t.value}),a=K("");return ms(()=>{a.value=t.value?n.value.lightModeSwitchTitle||"Switch to light theme":n.value.darkModeSwitchTitle||"Switch to dark theme"}),(o,l)=>(Z(),Me(Ib,{title:a.value,class:"VPSwitchAppearance","aria-checked":Q(t),onClick:Q(r)},{default:ie(()=>[...l[0]||(l[0]=[ne("span",{class:"vpi-sun sun"},null,-1),ne("span",{class:"vpi-moon moon"},null,-1)])]),_:1},8,["title","aria-checked","onClick"]))}}),_s=je($b,[["__scopeId","data-v-ab29c5b5"]]),Rb={key:0,class:"VPNavBarAppearance"},jb=ae({__name:"VPNavBarAppearance",setup(e){const{site:t}=at();return(n,r)=>Q(t).appearance&&Q(t).appearance!=="force-dark"&&Q(t).appearance!=="force-auto"?(Z(),re("div",Rb,[M(_s)])):ke("",!0)}}),Fb=je(jb,[["__scopeId","data-v-e6501ea6"]]),xs=K();let Dh=!1,Ki=0;function Mb(e){const t=K(!1);if(vi){!Dh&&Lb(),Ki++;const n=fe(xs,r=>{var a,o,l;r===e.el.value||(a=e.el.value)!=null&&a.contains(r)?(t.value=!0,(o=e.onFocus)==null||o.call(e)):(t.value=!1,(l=e.onBlur)==null||l.call(e))});pr(()=>{n(),Ki--,Ki||Nb()})}return wh(t)}function Lb(){document.addEventListener("focusin",Th),Dh=!0,xs.value=document.activeElement}function Nb(){document.removeEventListener("focusin",Th)}function Th(){xs.value=document.activeElement}const Bb={class:"VPMenuLink"},Vb=["innerHTML"],zb=ae({__name:"VPMenuLink",props:{item:{}},setup(e){const{page:t}=at();return(n,r)=>(Z(),re("div",Bb,[M(dr,{class:bt({active:Q(ra)(Q(t).relativePath,e.item.activeMatch||e.item.link,!!e.item.activeMatch)}),href:e.item.link,target:e.item.target,rel:e.item.rel,"no-icon":e.item.noIcon},{default:ie(()=>[ne("span",{innerHTML:e.item.text},null,8,Vb)]),_:1},8,["class","href","target","rel","no-icon"])]))}}),gi=je(zb,[["__scopeId","data-v-891974de"]]),Kb={class:"VPMenuGroup"},Wb={key:0,class:"title"},Hb=ae({__name:"VPMenuGroup",props:{text:{},items:{}},setup(e){return(t,n)=>(Z(),re("div",Kb,[e.text?(Z(),re("p",Wb,Le(e.text),1)):ke("",!0),(Z(!0),re(dt,null,tn(e.items,r=>(Z(),re(dt,null,["link"in r?(Z(),Me(gi,{key:0,item:r},null,8,["item"])):ke("",!0)],64))),256))]))}}),Ub=je(Hb,[["__scopeId","data-v-c123c6a1"]]),qb={class:"VPMenu"},Gb={key:0,class:"items"},Yb=ae({__name:"VPMenu",props:{items:{}},setup(e){return(t,n)=>(Z(),re("div",qb,[e.items?(Z(),re("div",Gb,[(Z(!0),re(dt,null,tn(e.items,r=>(Z(),re(dt,{key:JSON.stringify(r)},["link"in r?(Z(),Me(gi,{key:0,item:r},null,8,["item"])):"component"in r?(Z(),Me(cr(r.component),Te({key:1,ref_for:!0},r.props),null,16)):(Z(),Me(Ub,{key:2,text:r.text,items:r.items},null,8,["text","items"]))],64))),128))])):ke("",!0),le(t.$slots,"default",{},void 0,!0)]))}}),Zb=je(Yb,[["__scopeId","data-v-0d72b6b2"]]),Xb=["aria-expanded","aria-label"],Jb={key:0,class:"text"},Qb=["innerHTML"],eC={key:1,class:"vpi-more-horizontal icon"},tC={class:"menu"},nC=ae({__name:"VPFlyout",props:{icon:{},button:{},label:{},items:{}},setup(e){const t=K(!1),n=K();Mb({el:n,onBlur:r});function r(){t.value=!1}return(a,o)=>(Z(),re("div",{class:"VPFlyout",ref_key:"el",ref:n,onMouseenter:o[1]||(o[1]=l=>t.value=!0),onMouseleave:o[2]||(o[2]=l=>t.value=!1)},[ne("button",{type:"button",class:"button","aria-haspopup":"true","aria-expanded":t.value,"aria-label":e.label,onClick:o[0]||(o[0]=l=>t.value=!t.value)},[e.button||e.icon?(Z(),re("span",Jb,[e.icon?(Z(),re("span",{key:0,class:bt([e.icon,"option-icon"])},null,2)):ke("",!0),e.button?(Z(),re("span",{key:1,innerHTML:e.button},null,8,Qb)):ke("",!0),o[3]||(o[3]=ne("span",{class:"vpi-chevron-down text-icon"},null,-1))])):(Z(),re("span",eC))],8,Xb),ne("div",tC,[M(Zb,{items:e.items},{default:ie(()=>[le(a.$slots,"default",{},void 0,!0)]),_:3},8,["items"])])],544))}}),ks=je(nC,[["__scopeId","data-v-672f3709"]]),rC=["href","aria-label","innerHTML"],aC=ae({__name:"VPSocialLink",props:{icon:{},link:{},ariaLabel:{}},setup(e){const t=e,n=K();tt(async()=>{var o;await Mt();const a=(o=n.value)==null?void 0:o.children[0];a instanceof HTMLElement&&a.className.startsWith("vpi-social-")&&(getComputedStyle(a).maskImage||getComputedStyle(a).webkitMaskImage)==="none"&&a.style.setProperty("--icon",`url('https://api.iconify.design/simple-icons/${t.icon}.svg')`)});const r=w(()=>typeof t.icon=="object"?t.icon.svg:`<span class="vpi-social-${t.icon}"></span>`);return(a,o)=>(Z(),re("a",{ref_key:"el",ref:n,class:"VPSocialLink no-icon",href:e.link,"aria-label":e.ariaLabel??(typeof e.icon=="string"?e.icon:""),target:"_blank",rel:"noopener",innerHTML:r.value},null,8,rC))}}),oC=je(aC,[["__scopeId","data-v-8022bc64"]]),lC={class:"VPSocialLinks"},iC=ae({__name:"VPSocialLinks",props:{links:{}},setup(e){return(t,n)=>(Z(),re("div",lC,[(Z(!0),re(dt,null,tn(e.links,({link:r,icon:a,ariaLabel:o})=>(Z(),Me(oC,{key:r,icon:a,link:r,ariaLabel:o},null,8,["icon","link","ariaLabel"]))),128))]))}}),Ss=je(iC,[["__scopeId","data-v-d36be21d"]]),uC={key:0,class:"group translations"},sC={class:"trans-title"},cC={key:1,class:"group"},dC={class:"item appearance"},fC={class:"label"},vC={class:"appearance-action"},hC={key:2,class:"group"},gC={class:"item social-links"},pC=ae({__name:"VPNavBarExtra",setup(e){const{site:t,theme:n}=at(),{localeLinks:r,currentLang:a}=Lo({correspondingLink:!0}),o=w(()=>r.value.length&&a.value.label||t.value.appearance||n.value.socialLinks);return(l,i)=>o.value?(Z(),Me(ks,{key:0,class:"VPNavBarExtra",label:"extra navigation"},{default:ie(()=>[Q(r).length&&Q(a).label?(Z(),re("div",uC,[ne("p",sC,Le(Q(a).label),1),(Z(!0),re(dt,null,tn(Q(r),u=>(Z(),Me(gi,{key:u.link,item:u},null,8,["item"]))),128))])):ke("",!0),Q(t).appearance&&Q(t).appearance!=="force-dark"&&Q(t).appearance!=="force-auto"?(Z(),re("div",cC,[ne("div",dC,[ne("p",fC,Le(Q(n).darkModeSwitchLabel||"Appearance"),1),ne("div",vC,[M(_s)])])])):ke("",!0),Q(n).socialLinks?(Z(),re("div",hC,[ne("div",gC,[M(Ss,{class:"social-links-list",links:Q(n).socialLinks},null,8,["links"])])])):ke("",!0)]),_:1})):ke("",!0)}}),mC=je(pC,[["__scopeId","data-v-bca4e837"]]),yC=["aria-expanded"],bC=ae({__name:"VPNavBarHamburger",props:{active:{type:Boolean}},emits:["click"],setup(e){return(t,n)=>(Z(),re("button",{type:"button",class:bt(["VPNavBarHamburger",{active:e.active}]),"aria-label":"mobile navigation","aria-expanded":e.active,"aria-controls":"VPNavScreen",onClick:n[0]||(n[0]=r=>t.$emit("click"))},[...n[1]||(n[1]=[ne("span",{class:"container"},[ne("span",{class:"top"}),ne("span",{class:"middle"}),ne("span",{class:"bottom"})],-1)])],10,yC))}}),CC=je(bC,[["__scopeId","data-v-07f0a979"]]),wC=["innerHTML"],_C=ae({__name:"VPNavBarMenuLink",props:{item:{}},setup(e){const{page:t}=at();return(n,r)=>(Z(),Me(dr,{class:bt({VPNavBarMenuLink:!0,active:Q(ra)(Q(t).relativePath,e.item.activeMatch||e.item.link,!!e.item.activeMatch)}),href:e.item.link,target:e.item.target,rel:e.item.rel,"no-icon":e.item.noIcon,tabindex:"0"},{default:ie(()=>[ne("span",{innerHTML:e.item.text},null,8,wC)]),_:1},8,["class","href","target","rel","no-icon"]))}}),xC=je(_C,[["__scopeId","data-v-a868dd8b"]]),kC=ae({__name:"VPNavBarMenuGroup",props:{item:{}},setup(e){const t=e,{page:n}=at(),r=o=>"component"in o?!1:"link"in o?ra(n.value.relativePath,o.link,!!t.item.activeMatch):o.items.some(r),a=w(()=>r(t.item));return(o,l)=>(Z(),Me(ks,{class:bt({VPNavBarMenuGroup:!0,active:Q(ra)(Q(n).relativePath,e.item.activeMatch,!!e.item.activeMatch)||a.value}),button:e.item.text,items:e.item.items},null,8,["class","button","items"]))}}),SC={key:0,"aria-labelledby":"main-nav-aria-label",class:"VPNavBarMenu"},OC=ae({__name:"VPNavBarMenu",setup(e){const{theme:t}=at();return(n,r)=>Q(t).nav?(Z(),re("nav",SC,[r[0]||(r[0]=ne("span",{id:"main-nav-aria-label",class:"visually-hidden"}," Main Navigation ",-1)),(Z(!0),re(dt,null,tn(Q(t).nav,a=>(Z(),re(dt,{key:JSON.stringify(a)},["link"in a?(Z(),Me(xC,{key:0,item:a},null,8,["item"])):"component"in a?(Z(),Me(cr(a.component),Te({key:1,ref_for:!0},a.props),null,16)):(Z(),Me(kC,{key:2,item:a},null,8,["item"]))],64))),128))])):ke("",!0)}}),EC=je(OC,[["__scopeId","data-v-936389ba"]]);function PC(e){const{localeIndex:t,theme:n}=at();function r(a){var h,y,g;const o=a.split("."),l=(h=n.value.search)==null?void 0:h.options,i=l&&typeof l=="object",u=i&&((g=(y=l.locales)==null?void 0:y[t.value])==null?void 0:g.translations)||null,c=i&&l.translations||null;let d=u,s=c,v=e;const p=o.pop();for(const b of o){let C=null;const f=v==null?void 0:v[b];f&&(C=v=f);const m=s==null?void 0:s[b];m&&(C=s=m);const O=d==null?void 0:d[b];O&&(C=d=O),f||(v=C),m||(s=C),O||(d=C)}return(d==null?void 0:d[p])??(s==null?void 0:s[p])??(v==null?void 0:v[p])??""}return r}const AC=["aria-label"],DC={class:"DocSearch-Button-Container"},TC={class:"DocSearch-Button-Placeholder"},wc=ae({__name:"VPNavBarSearchButton",setup(e){const n=PC({button:{buttonText:"Search",buttonAriaLabel:"Search"}});return(r,a)=>(Z(),re("button",{type:"button",class:"DocSearch DocSearch-Button","aria-label":Q(n)("button.buttonAriaLabel")},[ne("span",DC,[a[0]||(a[0]=ne("span",{class:"vp-icon DocSearch-Search-Icon"},null,-1)),ne("span",TC,Le(Q(n)("button.buttonText")),1)]),a[1]||(a[1]=ne("span",{class:"DocSearch-Button-Keys"},[ne("kbd",{class:"DocSearch-Button-Key"}),ne("kbd",{class:"DocSearch-Button-Key"},"K")],-1))],8,AC))}}),IC={class:"VPNavBarSearch"},$C={id:"local-search"},RC={key:1,id:"docsearch"},jC=ae({__name:"VPNavBarSearch",setup(e){const t=ay(()=>_h(()=>import("./VPLocalSearchBox.2em0wGeW.js"),__vite__mapDeps([0,1]))),n=()=>null,{theme:r}=at(),a=K(!1),o=K(!1);tt(()=>{});function l(){a.value||(a.value=!0,setTimeout(i,16))}function i(){const s=new Event("keydown");s.key="k",s.metaKey=!0,window.dispatchEvent(s),setTimeout(()=>{document.querySelector(".DocSearch-Modal")||i()},16)}function u(s){const v=s.target,p=v.tagName;return v.isContentEditable||p==="INPUT"||p==="SELECT"||p==="TEXTAREA"}const c=K(!1);gu("k",s=>{(s.ctrlKey||s.metaKey)&&(s.preventDefault(),c.value=!0)}),gu("/",s=>{u(s)||(s.preventDefault(),c.value=!0)});const d="local";return(s,v)=>{var p;return Z(),re("div",IC,[Q(d)==="local"?(Z(),re(dt,{key:0},[c.value?(Z(),Me(Q(t),{key:0,onClose:v[0]||(v[0]=h=>c.value=!1)})):ke("",!0),ne("div",$C,[M(wc,{onClick:v[1]||(v[1]=h=>c.value=!0)})])],64)):Q(d)==="algolia"?(Z(),re(dt,{key:1},[a.value?(Z(),Me(Q(n),{key:0,algolia:((p=Q(r).search)==null?void 0:p.options)??Q(r).algolia,onVnodeBeforeMount:v[2]||(v[2]=h=>o.value=!0)},null,8,["algolia"])):ke("",!0),o.value?ke("",!0):(Z(),re("div",RC,[M(wc,{onClick:l})]))],64)):ke("",!0)])}}}),FC=ae({__name:"VPNavBarSocialLinks",setup(e){const{theme:t}=at();return(n,r)=>Q(t).socialLinks?(Z(),Me(Ss,{key:0,class:"VPNavBarSocialLinks",links:Q(t).socialLinks},null,8,["links"])):ke("",!0)}}),MC=je(FC,[["__scopeId","data-v-abf75f80"]]),LC=["href","rel","target"],NC=["innerHTML"],BC={key:2},VC=ae({__name:"VPNavBarTitle",setup(e){const{site:t,theme:n}=at(),{hasSidebar:r}=Dr(),{currentLang:a}=Lo(),o=w(()=>{var u;return typeof n.value.logoLink=="string"?n.value.logoLink:(u=n.value.logoLink)==null?void 0:u.link}),l=w(()=>{var u;return typeof n.value.logoLink=="string"||(u=n.value.logoLink)==null?void 0:u.rel}),i=w(()=>{var u;return typeof n.value.logoLink=="string"||(u=n.value.logoLink)==null?void 0:u.target});return(u,c)=>(Z(),re("div",{class:bt(["VPNavBarTitle",{"has-sidebar":Q(r)}])},[ne("a",{class:"title",href:o.value??Q(Cs)(Q(a).link),rel:l.value,target:i.value},[le(u.$slots,"nav-bar-title-before",{},void 0,!0),Q(n).logo?(Z(),Me(zl,{key:0,class:"logo",image:Q(n).logo},null,8,["image"])):ke("",!0),Q(n).siteTitle?(Z(),re("span",{key:1,innerHTML:Q(n).siteTitle},null,8,NC)):Q(n).siteTitle===void 0?(Z(),re("span",BC,Le(Q(t).title),1)):ke("",!0),le(u.$slots,"nav-bar-title-after",{},void 0,!0)],8,LC)],2))}}),zC=je(VC,[["__scopeId","data-v-3daf0266"]]),KC={class:"items"},WC={class:"title"},HC=ae({__name:"VPNavBarTranslations",setup(e){const{theme:t}=at(),{localeLinks:n,currentLang:r}=Lo({correspondingLink:!0});return(a,o)=>Q(n).length&&Q(r).label?(Z(),Me(ks,{key:0,class:"VPNavBarTranslations",icon:"vpi-languages",label:Q(t).langMenuLabel||"Change language"},{default:ie(()=>[ne("div",KC,[ne("p",WC,Le(Q(r).label),1),(Z(!0),re(dt,null,tn(Q(n),l=>(Z(),Me(gi,{key:l.link,item:l},null,8,["item"]))),128))])]),_:1},8,["label"])):ke("",!0)}}),UC=je(HC,[["__scopeId","data-v-b75a6da2"]]),qC={class:"wrapper"},GC={class:"container"},YC={class:"title"},ZC={class:"content"},XC={class:"content-body"},JC=ae({__name:"VPNavBar",props:{isScreenOpen:{type:Boolean}},emits:["toggle-screen"],setup(e){const t=e,{y:n}=Ch(),{hasSidebar:r}=Dr(),{frontmatter:a}=at(),o=K({});return ms(()=>{o.value={"has-sidebar":r.value,home:a.value.layout==="home",top:n.value===0,"screen-open":t.isScreenOpen}}),(l,i)=>(Z(),re("div",{class:bt(["VPNavBar",o.value])},[ne("div",qC,[ne("div",GC,[ne("div",YC,[M(zC,null,{"nav-bar-title-before":ie(()=>[le(l.$slots,"nav-bar-title-before",{},void 0,!0)]),"nav-bar-title-after":ie(()=>[le(l.$slots,"nav-bar-title-after",{},void 0,!0)]),_:3})]),ne("div",ZC,[ne("div",XC,[le(l.$slots,"nav-bar-content-before",{},void 0,!0),M(jC,{class:"search"}),M(EC,{class:"menu"}),M(UC,{class:"translations"}),M(Fb,{class:"appearance"}),M(MC,{class:"social-links"}),M(mC,{class:"extra"}),le(l.$slots,"nav-bar-content-after",{},void 0,!0),M(CC,{class:"hamburger",active:e.isScreenOpen,onClick:i[0]||(i[0]=u=>l.$emit("toggle-screen"))},null,8,["active"])])])])]),i[1]||(i[1]=ne("div",{class:"divider"},[ne("div",{class:"divider-line"})],-1))],2))}}),QC=je(JC,[["__scopeId","data-v-3e1d827d"]]),ew={key:0,class:"VPNavScreenAppearance"},tw={class:"text"},nw=ae({__name:"VPNavScreenAppearance",setup(e){const{site:t,theme:n}=at();return(r,a)=>Q(t).appearance&&Q(t).appearance!=="force-dark"&&Q(t).appearance!=="force-auto"?(Z(),re("div",ew,[ne("p",tw,Le(Q(n).darkModeSwitchLabel||"Appearance"),1),M(_s)])):ke("",!0)}}),rw=je(nw,[["__scopeId","data-v-1b946552"]]),aw=["innerHTML"],ow=ae({__name:"VPNavScreenMenuLink",props:{item:{}},setup(e){const t=en("close-screen");return(n,r)=>(Z(),Me(dr,{class:"VPNavScreenMenuLink",href:e.item.link,target:e.item.target,rel:e.item.rel,"no-icon":e.item.noIcon,onClick:Q(t)},{default:ie(()=>[ne("span",{innerHTML:e.item.text},null,8,aw)]),_:1},8,["href","target","rel","no-icon","onClick"]))}}),lw=je(ow,[["__scopeId","data-v-56932f10"]]),iw=["innerHTML"],uw=ae({__name:"VPNavScreenMenuGroupLink",props:{item:{}},setup(e){const t=en("close-screen");return(n,r)=>(Z(),Me(dr,{class:"VPNavScreenMenuGroupLink",href:e.item.link,target:e.item.target,rel:e.item.rel,"no-icon":e.item.noIcon,onClick:Q(t)},{default:ie(()=>[ne("span",{innerHTML:e.item.text},null,8,iw)]),_:1},8,["href","target","rel","no-icon","onClick"]))}}),Ih=je(uw,[["__scopeId","data-v-4fccdddc"]]),sw={class:"VPNavScreenMenuGroupSection"},cw={key:0,class:"title"},dw=ae({__name:"VPNavScreenMenuGroupSection",props:{text:{},items:{}},setup(e){return(t,n)=>(Z(),re("div",sw,[e.text?(Z(),re("p",cw,Le(e.text),1)):ke("",!0),(Z(!0),re(dt,null,tn(e.items,r=>(Z(),Me(Ih,{key:r.text,item:r},null,8,["item"]))),128))]))}}),fw=je(dw,[["__scopeId","data-v-210332f8"]]),vw=["aria-controls","aria-expanded"],hw=["innerHTML"],gw=["id"],pw={key:0,class:"item"},mw={key:1,class:"item"},yw={key:2,class:"group"},bw=ae({__name:"VPNavScreenMenuGroup",props:{text:{},items:{}},setup(e){const t=e,n=K(!1),r=w(()=>`NavScreenGroup-${t.text.replace(" ","-").toLowerCase()}`);function a(){n.value=!n.value}return(o,l)=>(Z(),re("div",{class:bt(["VPNavScreenMenuGroup",{open:n.value}])},[ne("button",{class:"button","aria-controls":r.value,"aria-expanded":n.value,onClick:a},[ne("span",{class:"button-text",innerHTML:e.text},null,8,hw),l[0]||(l[0]=ne("span",{class:"vpi-plus button-icon"},null,-1))],8,vw),ne("div",{id:r.value,class:"items"},[(Z(!0),re(dt,null,tn(e.items,i=>(Z(),re(dt,{key:JSON.stringify(i)},["link"in i?(Z(),re("div",pw,[M(Ih,{item:i},null,8,["item"])])):"component"in i?(Z(),re("div",mw,[(Z(),Me(cr(i.component),Te({ref_for:!0},i.props,{"screen-menu":""}),null,16))])):(Z(),re("div",yw,[M(fw,{text:i.text,items:i.items},null,8,["text","items"])]))],64))),128))],8,gw)],2))}}),Cw=je(bw,[["__scopeId","data-v-8b4acadf"]]),ww={key:0,class:"VPNavScreenMenu"},_w=ae({__name:"VPNavScreenMenu",setup(e){const{theme:t}=at();return(n,r)=>Q(t).nav?(Z(),re("nav",ww,[(Z(!0),re(dt,null,tn(Q(t).nav,a=>(Z(),re(dt,{key:JSON.stringify(a)},["link"in a?(Z(),Me(lw,{key:0,item:a},null,8,["item"])):"component"in a?(Z(),Me(cr(a.component),Te({key:1,ref_for:!0},a.props,{"screen-menu":""}),null,16)):(Z(),Me(Cw,{key:2,text:a.text||"",items:a.items},null,8,["text","items"]))],64))),128))])):ke("",!0)}}),xw=ae({__name:"VPNavScreenSocialLinks",setup(e){const{theme:t}=at();return(n,r)=>Q(t).socialLinks?(Z(),Me(Ss,{key:0,class:"VPNavScreenSocialLinks",links:Q(t).socialLinks},null,8,["links"])):ke("",!0)}}),kw={class:"list"},Sw=ae({__name:"VPNavScreenTranslations",setup(e){const{localeLinks:t,currentLang:n}=Lo({correspondingLink:!0}),r=K(!1);function a(){r.value=!r.value}return(o,l)=>Q(t).length&&Q(n).label?(Z(),re("div",{key:0,class:bt(["VPNavScreenTranslations",{open:r.value}])},[ne("button",{class:"title",onClick:a},[l[0]||(l[0]=ne("span",{class:"vpi-languages icon lang"},null,-1)),vn(" "+Le(Q(n).label)+" ",1),l[1]||(l[1]=ne("span",{class:"vpi-chevron-down icon chevron"},null,-1))]),ne("ul",kw,[(Z(!0),re(dt,null,tn(Q(t),i=>(Z(),re("li",{key:i.link,class:"item"},[M(dr,{class:"link",href:i.link},{default:ie(()=>[vn(Le(i.text),1)]),_:2},1032,["href"])]))),128))])],2)):ke("",!0)}}),Ow=je(Sw,[["__scopeId","data-v-2ce7b1f3"]]),Ew={class:"container"},Pw=ae({__name:"VPNavScreen",props:{open:{type:Boolean}},setup(e){const t=K(null),n=xh(vi?document.body:null);return(r,a)=>(Z(),Me(jo,{name:"fade",onEnter:a[0]||(a[0]=o=>n.value=!0),onAfterLeave:a[1]||(a[1]=o=>n.value=!1)},{default:ie(()=>[e.open?(Z(),re("div",{key:0,class:"VPNavScreen",ref_key:"screen",ref:t,id:"VPNavScreen"},[ne("div",Ew,[le(r.$slots,"nav-screen-content-before",{},void 0,!0),M(_w,{class:"menu"}),M(Ow,{class:"translations"}),M(rw,{class:"appearance"}),M(xw,{class:"social-links"}),le(r.$slots,"nav-screen-content-after",{},void 0,!0)])],512)):ke("",!0)]),_:3}))}}),Aw=je(Pw,[["__scopeId","data-v-c3d6f570"]]),Dw={key:0,class:"VPNav"},Tw=ae({__name:"VPNav",setup(e){const{isScreenOpen:t,closeScreen:n,toggleScreen:r}=Ob(),{frontmatter:a}=at(),o=w(()=>a.value.navbar!==!1);return ar("close-screen",n),Fo(()=>{vi&&document.documentElement.classList.toggle("hide-nav",!o.value)}),(l,i)=>o.value?(Z(),re("header",Dw,[M(QC,{"is-screen-open":Q(t),onToggleScreen:Q(r)},{"nav-bar-title-before":ie(()=>[le(l.$slots,"nav-bar-title-before",{},void 0,!0)]),"nav-bar-title-after":ie(()=>[le(l.$slots,"nav-bar-title-after",{},void 0,!0)]),"nav-bar-content-before":ie(()=>[le(l.$slots,"nav-bar-content-before",{},void 0,!0)]),"nav-bar-content-after":ie(()=>[le(l.$slots,"nav-bar-content-after",{},void 0,!0)]),_:3},8,["is-screen-open","onToggleScreen"]),M(Aw,{open:Q(t)},{"nav-screen-content-before":ie(()=>[le(l.$slots,"nav-screen-content-before",{},void 0,!0)]),"nav-screen-content-after":ie(()=>[le(l.$slots,"nav-screen-content-after",{},void 0,!0)]),_:3},8,["open"])])):ke("",!0)}}),Iw=je(Tw,[["__scopeId","data-v-0b890739"]]),$w=["role","tabindex"],Rw={key:1,class:"items"},jw=ae({__name:"VPSidebarItem",props:{item:{},depth:{}},setup(e){const t=e,{collapsed:n,collapsible:r,isLink:a,isActiveLink:o,hasActiveLink:l,hasChildren:i,toggle:u}=Dy(w(()=>t.item)),c=w(()=>i.value?"section":"div"),d=w(()=>a.value?"a":"div"),s=w(()=>i.value?t.depth+2===7?"p":`h${t.depth+2}`:"p"),v=w(()=>a.value?void 0:"button"),p=w(()=>[[`level-${t.depth}`],{collapsible:r.value},{collapsed:n.value},{"is-link":a.value},{"is-active":o.value},{"has-active":l.value}]);function h(g){"key"in g&&g.key!=="Enter"||!t.item.link&&u()}function y(){t.item.link&&u()}return(g,b)=>{const C=zr("VPSidebarItem",!0);return Z(),Me(cr(c.value),{class:bt(["VPSidebarItem",p.value])},{default:ie(()=>[e.item.text?(Z(),re("div",Te({key:0,class:"item",role:v.value},oy(e.item.items?{click:h,keydown:h}:{},!0),{tabindex:e.item.items&&0}),[b[1]||(b[1]=ne("div",{class:"indicator"},null,-1)),e.item.link?(Z(),Me(dr,{key:0,tag:d.value,class:"link",href:e.item.link,rel:e.item.rel,target:e.item.target},{default:ie(()=>[(Z(),Me(cr(s.value),{class:"text",innerHTML:e.item.text},null,8,["innerHTML"]))]),_:1},8,["tag","href","rel","target"])):(Z(),Me(cr(s.value),{key:1,class:"text",innerHTML:e.item.text},null,8,["innerHTML"])),e.item.collapsed!=null&&e.item.items&&e.item.items.length?(Z(),re("div",{key:2,class:"caret",role:"button","aria-label":"toggle section",onClick:y,onKeydown:ly(y,["enter"]),tabindex:"0"},[...b[0]||(b[0]=[ne("span",{class:"vpi-chevron-right caret-icon"},null,-1)])],32)):ke("",!0)],16,$w)):ke("",!0),e.item.items&&e.item.items.length?(Z(),re("div",Rw,[e.depth<5?(Z(!0),re(dt,{key:0},tn(e.item.items,f=>(Z(),Me(C,{key:f.text,item:f,depth:e.depth+1},null,8,["item","depth"]))),128)):ke("",!0)])):ke("",!0)]),_:1},8,["class"])}}}),Fw=je(jw,[["__scopeId","data-v-edf5eac4"]]),Mw=ae({__name:"VPSidebarGroup",props:{items:{}},setup(e){const t=K(!0);let n=null;return tt(()=>{n=setTimeout(()=>{n=null,t.value=!1},300)}),_n(()=>{n!=null&&(clearTimeout(n),n=null)}),(r,a)=>(Z(!0),re(dt,null,tn(e.items,o=>(Z(),re("div",{key:o.text,class:bt(["group",{"no-transition":t.value}])},[M(Fw,{item:o,depth:0},null,8,["item"])],2))),128))}}),Lw=je(Mw,[["__scopeId","data-v-8a0935b2"]]),Nw={class:"nav",id:"VPSidebarNav","aria-labelledby":"sidebar-aria-label",tabindex:"-1"},Bw=ae({__name:"VPSidebar",props:{open:{type:Boolean}},setup(e){const{sidebarGroups:t,hasSidebar:n}=Dr(),r=e,a=K(null),o=xh(vi?document.body:null);fe([r,a],()=>{var i;r.open?(o.value=!0,(i=a.value)==null||i.focus()):o.value=!1},{immediate:!0,flush:"post"});const l=K(0);return fe(t,()=>{l.value+=1},{deep:!0}),(i,u)=>Q(n)?(Z(),re("aside",{key:0,class:bt(["VPSidebar",{open:e.open}]),ref_key:"navEl",ref:a,onClick:u[0]||(u[0]=iy(()=>{},["stop"]))},[u[2]||(u[2]=ne("div",{class:"curtain"},null,-1)),ne("nav",Nw,[u[1]||(u[1]=ne("span",{class:"visually-hidden",id:"sidebar-aria-label"}," Sidebar Navigation ",-1)),le(i.$slots,"sidebar-nav-before",{},void 0,!0),(Z(),Me(Lw,{items:Q(t),key:l.value},null,8,["items"])),le(i.$slots,"sidebar-nav-after",{},void 0,!0)])],2)):ke("",!0)}}),Vw=je(Bw,[["__scopeId","data-v-d7270468"]]),zw=ae({__name:"VPSkipLink",setup(e){const{theme:t}=at(),n=fi(),r=K();fe(()=>n.path,()=>r.value.focus());function a({target:o}){const l=document.getElementById(decodeURIComponent(o.hash).slice(1));if(l){const i=()=>{l.removeAttribute("tabindex"),l.removeEventListener("blur",i)};l.setAttribute("tabindex","-1"),l.addEventListener("blur",i),l.focus(),window.scrollTo(0,0)}}return(o,l)=>(Z(),re(dt,null,[ne("span",{ref_key:"backToTop",ref:r,tabindex:"-1"},null,512),ne("a",{href:"#VPContent",class:"VPSkipLink visually-hidden",onClick:a},Le(Q(t).skipToContentLabel||"Skip to content"),1)],64))}}),Kw=je(zw,[["__scopeId","data-v-0a6c4fd4"]]),Ww=ae({__name:"Layout",setup(e){const{isOpen:t,open:n,close:r}=Dr(),a=fi();fe(()=>a.path,r),Ay(t,r);const{frontmatter:o}=at(),l=uy(),i=w(()=>!!l["home-hero-image"]);return ar("hero-image-slot-exists",i),(u,c)=>{const d=zr("Content");return Q(o).layout!==!1?(Z(),re("div",{key:0,class:bt(["Layout",Q(o).pageClass])},[le(u.$slots,"layout-top",{},void 0,!0),M(Kw),M(py,{class:"backdrop",show:Q(t),onClick:Q(r)},null,8,["show","onClick"]),M(Iw,null,{"nav-bar-title-before":ie(()=>[le(u.$slots,"nav-bar-title-before",{},void 0,!0)]),"nav-bar-title-after":ie(()=>[le(u.$slots,"nav-bar-title-after",{},void 0,!0)]),"nav-bar-content-before":ie(()=>[le(u.$slots,"nav-bar-content-before",{},void 0,!0)]),"nav-bar-content-after":ie(()=>[le(u.$slots,"nav-bar-content-after",{},void 0,!0)]),"nav-screen-content-before":ie(()=>[le(u.$slots,"nav-screen-content-before",{},void 0,!0)]),"nav-screen-content-after":ie(()=>[le(u.$slots,"nav-screen-content-after",{},void 0,!0)]),_:3}),M(Sb,{open:Q(t),onOpenMenu:Q(n)},null,8,["open","onOpenMenu"]),M(Vw,{open:Q(t)},{"sidebar-nav-before":ie(()=>[le(u.$slots,"sidebar-nav-before",{},void 0,!0)]),"sidebar-nav-after":ie(()=>[le(u.$slots,"sidebar-nav-after",{},void 0,!0)]),_:3},8,["open"]),M(sb,null,{"page-top":ie(()=>[le(u.$slots,"page-top",{},void 0,!0)]),"page-bottom":ie(()=>[le(u.$slots,"page-bottom",{},void 0,!0)]),"not-found":ie(()=>[le(u.$slots,"not-found",{},void 0,!0)]),"home-hero-before":ie(()=>[le(u.$slots,"home-hero-before",{},void 0,!0)]),"home-hero-info-before":ie(()=>[le(u.$slots,"home-hero-info-before",{},void 0,!0)]),"home-hero-info":ie(()=>[le(u.$slots,"home-hero-info",{},void 0,!0)]),"home-hero-info-after":ie(()=>[le(u.$slots,"home-hero-info-after",{},void 0,!0)]),"home-hero-actions-after":ie(()=>[le(u.$slots,"home-hero-actions-after",{},void 0,!0)]),"home-hero-image":ie(()=>[le(u.$slots,"home-hero-image",{},void 0,!0)]),"home-hero-after":ie(()=>[le(u.$slots,"home-hero-after",{},void 0,!0)]),"home-features-before":ie(()=>[le(u.$slots,"home-features-before",{},void 0,!0)]),"home-features-after":ie(()=>[le(u.$slots,"home-features-after",{},void 0,!0)]),"doc-footer-before":ie(()=>[le(u.$slots,"doc-footer-before",{},void 0,!0)]),"doc-before":ie(()=>[le(u.$slots,"doc-before",{},void 0,!0)]),"doc-after":ie(()=>[le(u.$slots,"doc-after",{},void 0,!0)]),"doc-top":ie(()=>[le(u.$slots,"doc-top",{},void 0,!0)]),"doc-bottom":ie(()=>[le(u.$slots,"doc-bottom",{},void 0,!0)]),"aside-top":ie(()=>[le(u.$slots,"aside-top",{},void 0,!0)]),"aside-bottom":ie(()=>[le(u.$slots,"aside-bottom",{},void 0,!0)]),"aside-outline-before":ie(()=>[le(u.$slots,"aside-outline-before",{},void 0,!0)]),"aside-outline-after":ie(()=>[le(u.$slots,"aside-outline-after",{},void 0,!0)]),"aside-ads-before":ie(()=>[le(u.$slots,"aside-ads-before",{},void 0,!0)]),"aside-ads-after":ie(()=>[le(u.$slots,"aside-ads-after",{},void 0,!0)]),_:3}),M(hb),le(u.$slots,"layout-bottom",{},void 0,!0)],2)):(Z(),Me(d,{key:1}))}}}),Hw=je(Ww,[["__scopeId","data-v-3cd3095a"]]),Uw={Layout:Hw,enhanceApp:({app:e})=>{e.component("Badge",vy)}},qw={class:"ps-api-doc"},Gw={class:"ps-api-doc__header"},Yw={class:"ps-api-doc__name"},Zw={key:0,class:"ps-api-doc__tag ps-api-doc__tag--type"},Xw={key:1,class:"ps-api-doc__tag ps-api-doc__tag--version"},Jw={class:"ps-api-doc__intro"},Qw=ae({__name:"api-doc",props:{kind:{},name:{},since:{}},setup(e){const t=e;return(n,r)=>(Z(),re("section",qw,[ne("header",Gw,[ne("h3",Yw,[ne("code",null,Le(t.name),1),t.kind?(Z(),re("span",Zw,Le(t.kind),1)):ke("",!0),t.since?(Z(),re("span",Xw," since v"+Le(t.since),1)):ke("",!0)]),ne("div",Jw,[le(n.$slots,"default",{},void 0,!0)])]),le(n.$slots,"body",{},void 0,!0)]))}}),e1=je(Qw,[["__scopeId","data-v-e4c17f18"]]),t1=new Set(["as","async","await","class","const","default","export","extends","false","from","function","implements","import","in","interface","keyof","let","new","null","readonly","return","this","true","type","typeof","undefined","var","void"]),n1=new Set(["any","bigint","boolean","never","number","object","string","symbol","unknown"]);function Wi(e){return e.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;")}function pi(e){const t=/(\/\/[^\n]*)|('(?:[^'\\\n]|\\.)*'|"(?:[^"\\\n]|\\.)*"|`[^`]*`)|([A-Za-z_$][\w$]*)|([\s\S])/g;let n="",r;for(;(r=t.exec(e))!==null;)r[1]?n+=`<span class="ps-api-highlight__comment">${Wi(r[1])}</span>`:r[2]?n+=`<span class="ps-api-highlight__string">${Wi(r[2])}</span>`:r[3]?n+=r1(r[3]):n+=`<span class="ps-api-highlight__punctuation">${Wi(r[4]??"")}</span>`;return n}function r1(e){return t1.has(e)?`<span class="ps-api-highlight__keyword">${e}</span>`:n1.has(e)?`<span class="ps-api-highlight__type">${e}</span>`:/^[A-Z]/.test(e)?`<span class="ps-api-highlight__type">${e}</span>`:e}const a1={class:"ps-api-doc ps-api-example"},o1={class:"ps-api-doc__heading"},l1={key:0,class:"ps-api-example__title"},i1=["innerHTML"],u1=ae({__name:"api-example",props:{code:{},title:{}},setup(e){const t=e,n=w(()=>pi(t.code));return(r,a)=>(Z(),re("section",a1,[ne("div",o1,[a[0]||(a[0]=vn(" 示例 ",-1)),t.title?(Z(),re("span",l1,Le(t.title),1)):ke("",!0)]),ne("pre",{class:"ps-api-doc__code",innerHTML:n.value},null,8,i1)]))}}),s1=je(u1,[["__scopeId","data-v-8adfac06"]]);/**
 * tdesign v1.20.11
 * (c) 2026 tdesign
 * @license MIT
 */function bu(e,t){(t==null||t>e.length)&&(t=e.length);for(var n=0,r=Array(t);n<t;n++)r[n]=e[n];return r}function Os(e,t){if(e){if(typeof e=="string")return bu(e,t);var n={}.toString.call(e).slice(8,-1);return n==="Object"&&e.constructor&&(n=e.constructor.name),n==="Map"||n==="Set"?Array.from(e):n==="Arguments"||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)?bu(e,t):void 0}}/**
 * tdesign v1.20.11
 * (c) 2026 tdesign
 * @license MIT
 */function c1(e){if(Array.isArray(e))return bu(e)}function $h(e){if(typeof Symbol<"u"&&e[Symbol.iterator]!=null||e["@@iterator"]!=null)return Array.from(e)}function d1(){throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}function _e(e){return c1(e)||$h(e)||Os(e)||d1()}/**
 * tdesign v1.20.11
 * (c) 2026 tdesign
 * @license MIT
 */function _t(e){"@babel/helpers - typeof";return _t=typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?function(t){return typeof t}:function(t){return t&&typeof Symbol=="function"&&t.constructor===Symbol&&t!==Symbol.prototype?"symbol":typeof t},_t(e)}/**
 * tdesign v1.20.11
 * (c) 2026 tdesign
 * @license MIT
 */function f1(e,t){if(_t(e)!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var r=n.call(e,t);if(_t(r)!="object")return r;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}function Rh(e){var t=f1(e,"string");return _t(t)=="symbol"?t:t+""}function G(e,t,n){return(t=Rh(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}var jh=typeof global=="object"&&global&&global.Object===Object&&global,v1=typeof self=="object"&&self&&self.Object===Object&&self,or=jh||v1||Function("return this")(),Gn=or.Symbol,Fh=Object.prototype,h1=Fh.hasOwnProperty,g1=Fh.toString,to=Gn?Gn.toStringTag:void 0;function p1(e){var t=h1.call(e,to),n=e[to];try{e[to]=void 0;var r=!0}catch{}var a=g1.call(e);return r&&(t?e[to]=n:delete e[to]),a}var m1=Object.prototype,y1=m1.toString;function b1(e){return y1.call(e)}var C1="[object Null]",w1="[object Undefined]",_c=Gn?Gn.toStringTag:void 0;function yr(e){return e==null?e===void 0?w1:C1:_c&&_c in Object(e)?p1(e):b1(e)}function $n(e){return e!=null&&typeof e=="object"}var _1="[object Symbol]";function No(e){return typeof e=="symbol"||$n(e)&&yr(e)==_1}function Es(e,t){for(var n=-1,r=e==null?0:e.length,a=Array(r);++n<r;)a[n]=t(e[n],n,e);return a}var vt=Array.isArray,xc=Gn?Gn.prototype:void 0,kc=xc?xc.toString:void 0;function Mh(e){if(typeof e=="string")return e;if(vt(e))return Es(e,Mh)+"";if(No(e))return kc?kc.call(e):"";var t=e+"";return t=="0"&&1/e==-1/0?"-0":t}var x1=/\s/;function k1(e){for(var t=e.length;t--&&x1.test(e.charAt(t)););return t}var S1=/^\s+/;function O1(e){return e&&e.slice(0,k1(e)+1).replace(S1,"")}function Je(e){var t=typeof e;return e!=null&&(t=="object"||t=="function")}var Sc=NaN,E1=/^[-+]0x[0-9a-f]+$/i,P1=/^0b[01]+$/i,A1=/^0o[0-7]+$/i,D1=parseInt;function Kl(e){if(typeof e=="number")return e;if(No(e))return Sc;if(Je(e)){var t=typeof e.valueOf=="function"?e.valueOf():e;e=Je(t)?t+"":t}if(typeof e!="string")return e===0?e:+e;e=O1(e);var n=P1.test(e);return n||A1.test(e)?D1(e.slice(2),n?2:8):E1.test(e)?Sc:+e}var Oc=1/0,T1=17976931348623157e292;function Ec(e){if(!e)return e===0?e:0;if(e=Kl(e),e===Oc||e===-Oc){var t=e<0?-1:1;return t*T1}return e===e?e:0}function Ua(e){return e}var I1="[object AsyncFunction]",$1="[object Function]",R1="[object GeneratorFunction]",j1="[object Proxy]";function $e(e){if(!Je(e))return!1;var t=yr(e);return t==$1||t==R1||t==I1||t==j1}var Hi=or["__core-js_shared__"],Pc=function(){var e=/[^.]+$/.exec(Hi&&Hi.keys&&Hi.keys.IE_PROTO||"");return e?"Symbol(src)_1."+e:""}();function F1(e){return!!Pc&&Pc in e}var M1=Function.prototype,L1=M1.toString;function ca(e){if(e!=null){try{return L1.call(e)}catch{}try{return e+""}catch{}}return""}var N1=/[\\^$.*+?()[\]{}|]/g,B1=/^\[object .+?Constructor\]$/,V1=Function.prototype,z1=Object.prototype,K1=V1.toString,W1=z1.hasOwnProperty,H1=RegExp("^"+K1.call(W1).replace(N1,"\\$&").replace(/hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g,"$1.*?")+"$");function U1(e){if(!Je(e)||F1(e))return!1;var t=$e(e)?H1:B1;return t.test(ca(e))}function q1(e,t){return e==null?void 0:e[t]}function da(e,t){var n=q1(e,t);return U1(n)?n:void 0}var Cu=da(or,"WeakMap"),Ac=Object.create,G1=function(){function e(){}return function(t){if(!Je(t))return{};if(Ac)return Ac(t);e.prototype=t;var n=new e;return e.prototype=void 0,n}}();function Y1(e,t,n){switch(n.length){case 0:return e.call(t);case 1:return e.call(t,n[0]);case 2:return e.call(t,n[0],n[1]);case 3:return e.call(t,n[0],n[1],n[2])}return e.apply(t,n)}function Z1(){}function Lh(e,t){var n=-1,r=e.length;for(t||(t=Array(r));++n<r;)t[n]=e[n];return t}var X1=800,J1=16,Q1=Date.now;function e_(e){var t=0,n=0;return function(){var r=Q1(),a=J1-(r-n);if(n=r,a>0){if(++t>=X1)return arguments[0]}else t=0;return e.apply(void 0,arguments)}}function t_(e){return function(){return e}}var Wl=function(){try{var e=da(Object,"defineProperty");return e({},"",{}),e}catch{}}(),n_=Wl?function(e,t){return Wl(e,"toString",{configurable:!0,enumerable:!1,value:t_(t),writable:!0})}:Ua,Nh=e_(n_);function r_(e,t){for(var n=-1,r=e==null?0:e.length;++n<r&&t(e[n],n,e)!==!1;);return e}function a_(e,t,n,r){for(var a=e.length,o=n+-1;++o<a;)if(t(e[o],o,e))return o;return-1}function o_(e){return e!==e}function l_(e,t,n){for(var r=n-1,a=e.length;++r<a;)if(e[r]===t)return r;return-1}function i_(e,t,n){return t===t?l_(e,t,n):a_(e,o_,n)}function Ps(e,t){var n=e==null?0:e.length;return!!n&&i_(e,t,0)>-1}var u_=9007199254740991,s_=/^(?:0|[1-9]\d*)$/;function mi(e,t){var n=typeof e;return t=t??u_,!!t&&(n=="number"||n!="symbol"&&s_.test(e))&&e>-1&&e%1==0&&e<t}function yi(e,t,n){t=="__proto__"&&Wl?Wl(e,t,{configurable:!0,enumerable:!0,value:n,writable:!0}):e[t]=n}function Bo(e,t){return e===t||e!==e&&t!==t}var c_=Object.prototype,d_=c_.hasOwnProperty;function As(e,t,n){var r=e[t];(!(d_.call(e,t)&&Bo(r,n))||n===void 0&&!(t in e))&&yi(e,t,n)}function qa(e,t,n,r){var a=!n;n||(n={});for(var o=-1,l=t.length;++o<l;){var i=t[o],u=void 0;u===void 0&&(u=e[i]),a?yi(n,i,u):As(n,i,u)}return n}var Dc=Math.max;function Bh(e,t,n){return t=Dc(t===void 0?e.length-1:t,0),function(){for(var r=arguments,a=-1,o=Dc(r.length-t,0),l=Array(o);++a<o;)l[a]=r[t+a];a=-1;for(var i=Array(t+1);++a<t;)i[a]=r[a];return i[t]=n(l),Y1(e,this,i)}}function Ds(e,t){return Nh(Bh(e,t,Ua),e+"")}var f_=9007199254740991;function Ts(e){return typeof e=="number"&&e>-1&&e%1==0&&e<=f_}function Vo(e){return e!=null&&Ts(e.length)&&!$e(e)}function v_(e,t,n){if(!Je(n))return!1;var r=typeof t;return(r=="number"?Vo(n)&&mi(t,n.length):r=="string"&&t in n)?Bo(n[t],e):!1}function h_(e){return Ds(function(t,n){var r=-1,a=n.length,o=a>1?n[a-1]:void 0,l=a>2?n[2]:void 0;for(o=e.length>3&&typeof o=="function"?(a--,o):void 0,l&&v_(n[0],n[1],l)&&(o=a<3?void 0:o,a=1),t=Object(t);++r<a;){var i=n[r];i&&e(t,i,r,o)}return t})}var g_=Object.prototype;function bi(e){var t=e&&e.constructor,n=typeof t=="function"&&t.prototype||g_;return e===n}function p_(e,t){for(var n=-1,r=Array(e);++n<e;)r[n]=t(n);return r}var m_="[object Arguments]";function Tc(e){return $n(e)&&yr(e)==m_}var Vh=Object.prototype,y_=Vh.hasOwnProperty,b_=Vh.propertyIsEnumerable,Da=Tc(function(){return arguments}())?Tc:function(e){return $n(e)&&y_.call(e,"callee")&&!b_.call(e,"callee")};function C_(){return!1}var zh=typeof exports=="object"&&exports&&!exports.nodeType&&exports,Ic=zh&&typeof module=="object"&&module&&!module.nodeType&&module,w_=Ic&&Ic.exports===zh,$c=w_?or.Buffer:void 0,__=$c?$c.isBuffer:void 0,Ta=__||C_,x_="[object Arguments]",k_="[object Array]",S_="[object Boolean]",O_="[object Date]",E_="[object Error]",P_="[object Function]",A_="[object Map]",D_="[object Number]",T_="[object Object]",I_="[object RegExp]",$_="[object Set]",R_="[object String]",j_="[object WeakMap]",F_="[object ArrayBuffer]",M_="[object DataView]",L_="[object Float32Array]",N_="[object Float64Array]",B_="[object Int8Array]",V_="[object Int16Array]",z_="[object Int32Array]",K_="[object Uint8Array]",W_="[object Uint8ClampedArray]",H_="[object Uint16Array]",U_="[object Uint32Array]",Rt={};Rt[L_]=Rt[N_]=Rt[B_]=Rt[V_]=Rt[z_]=Rt[K_]=Rt[W_]=Rt[H_]=Rt[U_]=!0;Rt[x_]=Rt[k_]=Rt[F_]=Rt[S_]=Rt[M_]=Rt[O_]=Rt[E_]=Rt[P_]=Rt[A_]=Rt[D_]=Rt[T_]=Rt[I_]=Rt[$_]=Rt[R_]=Rt[j_]=!1;function q_(e){return $n(e)&&Ts(e.length)&&!!Rt[yr(e)]}function Is(e){return function(t){return e(t)}}var Kh=typeof exports=="object"&&exports&&!exports.nodeType&&exports,ho=Kh&&typeof module=="object"&&module&&!module.nodeType&&module,G_=ho&&ho.exports===Kh,Ui=G_&&jh.process,Ia=function(){try{var e=ho&&ho.require&&ho.require("util").types;return e||Ui&&Ui.binding&&Ui.binding("util")}catch{}}(),Rc=Ia&&Ia.isTypedArray,Ci=Rc?Is(Rc):q_,Y_=Object.prototype,Z_=Y_.hasOwnProperty;function Wh(e,t){var n=vt(e),r=!n&&Da(e),a=!n&&!r&&Ta(e),o=!n&&!r&&!a&&Ci(e),l=n||r||a||o,i=l?p_(e.length,String):[],u=i.length;for(var c in e)(t||Z_.call(e,c))&&!(l&&(c=="length"||a&&(c=="offset"||c=="parent")||o&&(c=="buffer"||c=="byteLength"||c=="byteOffset")||mi(c,u)))&&i.push(c);return i}function Hh(e,t){return function(n){return e(t(n))}}var X_=Hh(Object.keys,Object),J_=Object.prototype,Q_=J_.hasOwnProperty;function Uh(e){if(!bi(e))return X_(e);var t=[];for(var n in Object(e))Q_.call(e,n)&&n!="constructor"&&t.push(n);return t}function zo(e){return Vo(e)?Wh(e):Uh(e)}function ex(e){var t=[];if(e!=null)for(var n in Object(e))t.push(n);return t}var tx=Object.prototype,nx=tx.hasOwnProperty;function rx(e){if(!Je(e))return ex(e);var t=bi(e),n=[];for(var r in e)r=="constructor"&&(t||!nx.call(e,r))||n.push(r);return n}function Ko(e){return Vo(e)?Wh(e,!0):rx(e)}var ax=/\.|\[(?:[^[\]]*|(["'])(?:(?!\1)[^\\]|\\.)*?\1)\]/,ox=/^\w*$/;function $s(e,t){if(vt(e))return!1;var n=typeof e;return n=="number"||n=="symbol"||n=="boolean"||e==null||No(e)?!0:ox.test(e)||!ax.test(e)||t!=null&&e in Object(t)}var Oo=da(Object,"create");function lx(){this.__data__=Oo?Oo(null):{},this.size=0}function ix(e){var t=this.has(e)&&delete this.__data__[e];return this.size-=t?1:0,t}var ux="__lodash_hash_undefined__",sx=Object.prototype,cx=sx.hasOwnProperty;function dx(e){var t=this.__data__;if(Oo){var n=t[e];return n===ux?void 0:n}return cx.call(t,e)?t[e]:void 0}var fx=Object.prototype,vx=fx.hasOwnProperty;function hx(e){var t=this.__data__;return Oo?t[e]!==void 0:vx.call(t,e)}var gx="__lodash_hash_undefined__";function px(e,t){var n=this.__data__;return this.size+=this.has(e)?0:1,n[e]=Oo&&t===void 0?gx:t,this}function aa(e){var t=-1,n=e==null?0:e.length;for(this.clear();++t<n;){var r=e[t];this.set(r[0],r[1])}}aa.prototype.clear=lx;aa.prototype.delete=ix;aa.prototype.get=dx;aa.prototype.has=hx;aa.prototype.set=px;function mx(){this.__data__=[],this.size=0}function wi(e,t){for(var n=e.length;n--;)if(Bo(e[n][0],t))return n;return-1}var yx=Array.prototype,bx=yx.splice;function Cx(e){var t=this.__data__,n=wi(t,e);if(n<0)return!1;var r=t.length-1;return n==r?t.pop():bx.call(t,n,1),--this.size,!0}function wx(e){var t=this.__data__,n=wi(t,e);return n<0?void 0:t[n][1]}function _x(e){return wi(this.__data__,e)>-1}function xx(e,t){var n=this.__data__,r=wi(n,e);return r<0?(++this.size,n.push([e,t])):n[r][1]=t,this}function Tr(e){var t=-1,n=e==null?0:e.length;for(this.clear();++t<n;){var r=e[t];this.set(r[0],r[1])}}Tr.prototype.clear=mx;Tr.prototype.delete=Cx;Tr.prototype.get=wx;Tr.prototype.has=_x;Tr.prototype.set=xx;var Eo=da(or,"Map");function kx(){this.size=0,this.__data__={hash:new aa,map:new(Eo||Tr),string:new aa}}function Sx(e){var t=typeof e;return t=="string"||t=="number"||t=="symbol"||t=="boolean"?e!=="__proto__":e===null}function _i(e,t){var n=e.__data__;return Sx(t)?n[typeof t=="string"?"string":"hash"]:n.map}function Ox(e){var t=_i(this,e).delete(e);return this.size-=t?1:0,t}function Ex(e){return _i(this,e).get(e)}function Px(e){return _i(this,e).has(e)}function Ax(e,t){var n=_i(this,e),r=n.size;return n.set(e,t),this.size+=n.size==r?0:1,this}function Ir(e){var t=-1,n=e==null?0:e.length;for(this.clear();++t<n;){var r=e[t];this.set(r[0],r[1])}}Ir.prototype.clear=kx;Ir.prototype.delete=Ox;Ir.prototype.get=Ex;Ir.prototype.has=Px;Ir.prototype.set=Ax;var Dx="Expected a function";function Rs(e,t){if(typeof e!="function"||t!=null&&typeof t!="function")throw new TypeError(Dx);var n=function(){var r=arguments,a=t?t.apply(this,r):r[0],o=n.cache;if(o.has(a))return o.get(a);var l=e.apply(this,r);return n.cache=o.set(a,l)||o,l};return n.cache=new(Rs.Cache||Ir),n}Rs.Cache=Ir;var Tx=500;function Ix(e){var t=Rs(e,function(r){return n.size===Tx&&n.clear(),r}),n=t.cache;return t}var $x=/[^.[\]]+|\[(?:(-?\d+(?:\.\d+)?)|(["'])((?:(?!\2)[^\\]|\\.)*?)\2)\]|(?=(?:\.|\[\])(?:\.|\[\]|$))/g,Rx=/\\(\\)?/g,jx=Ix(function(e){var t=[];return e.charCodeAt(0)===46&&t.push(""),e.replace($x,function(n,r,a,o){t.push(a?o.replace(Rx,"$1"):r||n)}),t});function Wo(e){return e==null?"":Mh(e)}function Ga(e,t){return vt(e)?e:$s(e,t)?[e]:jx(Wo(e))}function oa(e){if(typeof e=="string"||No(e))return e;var t=e+"";return t=="0"&&1/e==-1/0?"-0":t}function xi(e,t){t=Ga(t,e);for(var n=0,r=t.length;e!=null&&n<r;)e=e[oa(t[n++])];return n&&n==r?e:void 0}function ue(e,t,n){var r=e==null?void 0:xi(e,t);return r===void 0?n:r}function js(e,t){for(var n=-1,r=t.length,a=e.length;++n<r;)e[a+n]=t[n];return e}var jc=Gn?Gn.isConcatSpreadable:void 0;function Fx(e){return vt(e)||Da(e)||!!(jc&&e&&e[jc])}function qh(e,t,n,r,a){var o=-1,l=e.length;for(n||(n=Fx),a||(a=[]);++o<l;){var i=e[o];n(i)?js(a,i):a[a.length]=i}return a}function Mx(e){var t=e==null?0:e.length;return t?qh(e):[]}function Gh(e){return Nh(Bh(e,void 0,Mx),e+"")}var Fs=Hh(Object.getPrototypeOf,Object),Lx="[object Object]",Nx=Function.prototype,Bx=Object.prototype,Yh=Nx.toString,Vx=Bx.hasOwnProperty,zx=Yh.call(Object);function Zh(e){if(!$n(e)||yr(e)!=Lx)return!1;var t=Fs(e);if(t===null)return!0;var n=Vx.call(t,"constructor")&&t.constructor;return typeof n=="function"&&n instanceof n&&Yh.call(n)==zx}function Xh(e,t,n){var r=-1,a=e.length;t<0&&(t=-t>a?0:a+t),n=n>a?a:n,n<0&&(n+=a),a=t>n?0:n-t>>>0,t>>>=0;for(var o=Array(a);++r<a;)o[r]=e[r+t];return o}function Kx(e,t,n){var r=e.length;return n=n===void 0?r:n,!t&&n>=r?e:Xh(e,t,n)}var Wx="\\ud800-\\udfff",Hx="\\u0300-\\u036f",Ux="\\ufe20-\\ufe2f",qx="\\u20d0-\\u20ff",Gx=Hx+Ux+qx,Yx="\\ufe0e\\ufe0f",Zx="\\u200d",Xx=RegExp("["+Zx+Wx+Gx+Yx+"]");function Jh(e){return Xx.test(e)}function Jx(e){return e.split("")}var Qh="\\ud800-\\udfff",Qx="\\u0300-\\u036f",ek="\\ufe20-\\ufe2f",tk="\\u20d0-\\u20ff",nk=Qx+ek+tk,rk="\\ufe0e\\ufe0f",ak="["+Qh+"]",wu="["+nk+"]",_u="\\ud83c[\\udffb-\\udfff]",ok="(?:"+wu+"|"+_u+")",eg="[^"+Qh+"]",tg="(?:\\ud83c[\\udde6-\\uddff]){2}",ng="[\\ud800-\\udbff][\\udc00-\\udfff]",lk="\\u200d",rg=ok+"?",ag="["+rk+"]?",ik="(?:"+lk+"(?:"+[eg,tg,ng].join("|")+")"+ag+rg+")*",uk=ag+rg+ik,sk="(?:"+[eg+wu+"?",wu,tg,ng,ak].join("|")+")",ck=RegExp(_u+"(?="+_u+")|"+sk+uk,"g");function dk(e){return e.match(ck)||[]}function fk(e){return Jh(e)?dk(e):Jx(e)}function vk(e){return function(t){t=Wo(t);var n=Jh(t)?fk(t):void 0,r=n?n[0]:t.charAt(0),a=n?Kx(n,1).join(""):t.slice(1);return r[e]()+a}}var xu=vk("toUpperCase");function hk(e){return xu(Wo(e).toLowerCase())}function gk(e,t,n,r){for(var a=-1,o=e==null?0:e.length;++a<o;)n=t(n,e[a],a,e);return n}function pk(e){return function(t){return e==null?void 0:e[t]}}var mk={À:"A",Á:"A",Â:"A",Ã:"A",Ä:"A",Å:"A",à:"a",á:"a",â:"a",ã:"a",ä:"a",å:"a",Ç:"C",ç:"c",Ð:"D",ð:"d",È:"E",É:"E",Ê:"E",Ë:"E",è:"e",é:"e",ê:"e",ë:"e",Ì:"I",Í:"I",Î:"I",Ï:"I",ì:"i",í:"i",î:"i",ï:"i",Ñ:"N",ñ:"n",Ò:"O",Ó:"O",Ô:"O",Õ:"O",Ö:"O",Ø:"O",ò:"o",ó:"o",ô:"o",õ:"o",ö:"o",ø:"o",Ù:"U",Ú:"U",Û:"U",Ü:"U",ù:"u",ú:"u",û:"u",ü:"u",Ý:"Y",ý:"y",ÿ:"y",Æ:"Ae",æ:"ae",Þ:"Th",þ:"th",ß:"ss",Ā:"A",Ă:"A",Ą:"A",ā:"a",ă:"a",ą:"a",Ć:"C",Ĉ:"C",Ċ:"C",Č:"C",ć:"c",ĉ:"c",ċ:"c",č:"c",Ď:"D",Đ:"D",ď:"d",đ:"d",Ē:"E",Ĕ:"E",Ė:"E",Ę:"E",Ě:"E",ē:"e",ĕ:"e",ė:"e",ę:"e",ě:"e",Ĝ:"G",Ğ:"G",Ġ:"G",Ģ:"G",ĝ:"g",ğ:"g",ġ:"g",ģ:"g",Ĥ:"H",Ħ:"H",ĥ:"h",ħ:"h",Ĩ:"I",Ī:"I",Ĭ:"I",Į:"I",İ:"I",ĩ:"i",ī:"i",ĭ:"i",į:"i",ı:"i",Ĵ:"J",ĵ:"j",Ķ:"K",ķ:"k",ĸ:"k",Ĺ:"L",Ļ:"L",Ľ:"L",Ŀ:"L",Ł:"L",ĺ:"l",ļ:"l",ľ:"l",ŀ:"l",ł:"l",Ń:"N",Ņ:"N",Ň:"N",Ŋ:"N",ń:"n",ņ:"n",ň:"n",ŋ:"n",Ō:"O",Ŏ:"O",Ő:"O",ō:"o",ŏ:"o",ő:"o",Ŕ:"R",Ŗ:"R",Ř:"R",ŕ:"r",ŗ:"r",ř:"r",Ś:"S",Ŝ:"S",Ş:"S",Š:"S",ś:"s",ŝ:"s",ş:"s",š:"s",Ţ:"T",Ť:"T",Ŧ:"T",ţ:"t",ť:"t",ŧ:"t",Ũ:"U",Ū:"U",Ŭ:"U",Ů:"U",Ű:"U",Ų:"U",ũ:"u",ū:"u",ŭ:"u",ů:"u",ű:"u",ų:"u",Ŵ:"W",ŵ:"w",Ŷ:"Y",ŷ:"y",Ÿ:"Y",Ź:"Z",Ż:"Z",Ž:"Z",ź:"z",ż:"z",ž:"z",Ĳ:"IJ",ĳ:"ij",Œ:"Oe",œ:"oe",ŉ:"'n",ſ:"s"},yk=pk(mk),bk=/[\xc0-\xd6\xd8-\xf6\xf8-\xff\u0100-\u017f]/g,Ck="\\u0300-\\u036f",wk="\\ufe20-\\ufe2f",_k="\\u20d0-\\u20ff",xk=Ck+wk+_k,kk="["+xk+"]",Sk=RegExp(kk,"g");function Ok(e){return e=Wo(e),e&&e.replace(bk,yk).replace(Sk,"")}var Ek=/[^\x00-\x2f\x3a-\x40\x5b-\x60\x7b-\x7f]+/g;function Pk(e){return e.match(Ek)||[]}var Ak=/[a-z][A-Z]|[A-Z]{2}[a-z]|[0-9][a-zA-Z]|[a-zA-Z][0-9]|[^a-zA-Z0-9 ]/;function Dk(e){return Ak.test(e)}var og="\\ud800-\\udfff",Tk="\\u0300-\\u036f",Ik="\\ufe20-\\ufe2f",$k="\\u20d0-\\u20ff",Rk=Tk+Ik+$k,lg="\\u2700-\\u27bf",ig="a-z\\xdf-\\xf6\\xf8-\\xff",jk="\\xac\\xb1\\xd7\\xf7",Fk="\\x00-\\x2f\\x3a-\\x40\\x5b-\\x60\\x7b-\\xbf",Mk="\\u2000-\\u206f",Lk=" \\t\\x0b\\f\\xa0\\ufeff\\n\\r\\u2028\\u2029\\u1680\\u180e\\u2000\\u2001\\u2002\\u2003\\u2004\\u2005\\u2006\\u2007\\u2008\\u2009\\u200a\\u202f\\u205f\\u3000",ug="A-Z\\xc0-\\xd6\\xd8-\\xde",Nk="\\ufe0e\\ufe0f",sg=jk+Fk+Mk+Lk,cg="['’]",Fc="["+sg+"]",Bk="["+Rk+"]",dg="\\d+",Vk="["+lg+"]",fg="["+ig+"]",vg="[^"+og+sg+dg+lg+ig+ug+"]",zk="\\ud83c[\\udffb-\\udfff]",Kk="(?:"+Bk+"|"+zk+")",Wk="[^"+og+"]",hg="(?:\\ud83c[\\udde6-\\uddff]){2}",gg="[\\ud800-\\udbff][\\udc00-\\udfff]",wa="["+ug+"]",Hk="\\u200d",Mc="(?:"+fg+"|"+vg+")",Uk="(?:"+wa+"|"+vg+")",Lc="(?:"+cg+"(?:d|ll|m|re|s|t|ve))?",Nc="(?:"+cg+"(?:D|LL|M|RE|S|T|VE))?",pg=Kk+"?",mg="["+Nk+"]?",qk="(?:"+Hk+"(?:"+[Wk,hg,gg].join("|")+")"+mg+pg+")*",Gk="\\d*(?:1st|2nd|3rd|(?![123])\\dth)(?=\\b|[A-Z_])",Yk="\\d*(?:1ST|2ND|3RD|(?![123])\\dTH)(?=\\b|[a-z_])",Zk=mg+pg+qk,Xk="(?:"+[Vk,hg,gg].join("|")+")"+Zk,Jk=RegExp([wa+"?"+fg+"+"+Lc+"(?="+[Fc,wa,"$"].join("|")+")",Uk+"+"+Nc+"(?="+[Fc,wa+Mc,"$"].join("|")+")",wa+"?"+Mc+"+"+Lc,wa+"+"+Nc,Yk,Gk,dg,Xk].join("|"),"g");function Qk(e){return e.match(Jk)||[]}function eS(e,t,n){return e=Wo(e),t=t,t===void 0?Dk(e)?Qk(e):Pk(e):e.match(t)||[]}var tS="['’]",nS=RegExp(tS,"g");function yg(e){return function(t){return gk(eS(Ok(t).replace(nS,"")),e,"")}}var Oa=yg(function(e,t,n){return t=t.toLowerCase(),e+(n?hk(t):t)});function rS(){this.__data__=new Tr,this.size=0}function aS(e){var t=this.__data__,n=t.delete(e);return this.size=t.size,n}function oS(e){return this.__data__.get(e)}function lS(e){return this.__data__.has(e)}var iS=200;function uS(e,t){var n=this.__data__;if(n instanceof Tr){var r=n.__data__;if(!Eo||r.length<iS-1)return r.push([e,t]),this.size=++n.size,this;n=this.__data__=new Ir(r)}return n.set(e,t),this.size=n.size,this}function nr(e){var t=this.__data__=new Tr(e);this.size=t.size}nr.prototype.clear=rS;nr.prototype.delete=aS;nr.prototype.get=oS;nr.prototype.has=lS;nr.prototype.set=uS;function sS(e,t){return e&&qa(t,zo(t),e)}function cS(e,t){return e&&qa(t,Ko(t),e)}var bg=typeof exports=="object"&&exports&&!exports.nodeType&&exports,Bc=bg&&typeof module=="object"&&module&&!module.nodeType&&module,dS=Bc&&Bc.exports===bg,Vc=dS?or.Buffer:void 0,zc=Vc?Vc.allocUnsafe:void 0;function Cg(e,t){if(t)return e.slice();var n=e.length,r=zc?zc(n):new e.constructor(n);return e.copy(r),r}function wg(e,t){for(var n=-1,r=e==null?0:e.length,a=0,o=[];++n<r;){var l=e[n];t(l,n,e)&&(o[a++]=l)}return o}function _g(){return[]}var fS=Object.prototype,vS=fS.propertyIsEnumerable,Kc=Object.getOwnPropertySymbols,Ms=Kc?function(e){return e==null?[]:(e=Object(e),wg(Kc(e),function(t){return vS.call(e,t)}))}:_g;function hS(e,t){return qa(e,Ms(e),t)}var gS=Object.getOwnPropertySymbols,xg=gS?function(e){for(var t=[];e;)js(t,Ms(e)),e=Fs(e);return t}:_g;function pS(e,t){return qa(e,xg(e),t)}function kg(e,t,n){var r=t(e);return vt(e)?r:js(r,n(e))}function ku(e){return kg(e,zo,Ms)}function Sg(e){return kg(e,Ko,xg)}var Su=da(or,"DataView"),Ou=da(or,"Promise"),Ea=da(or,"Set"),Wc="[object Map]",mS="[object Object]",Hc="[object Promise]",Uc="[object Set]",qc="[object WeakMap]",Gc="[object DataView]",yS=ca(Su),bS=ca(Eo),CS=ca(Ou),wS=ca(Ea),_S=ca(Cu),Kn=yr;(Su&&Kn(new Su(new ArrayBuffer(1)))!=Gc||Eo&&Kn(new Eo)!=Wc||Ou&&Kn(Ou.resolve())!=Hc||Ea&&Kn(new Ea)!=Uc||Cu&&Kn(new Cu)!=qc)&&(Kn=function(e){var t=yr(e),n=t==mS?e.constructor:void 0,r=n?ca(n):"";if(r)switch(r){case yS:return Gc;case bS:return Wc;case CS:return Hc;case wS:return Uc;case _S:return qc}return t});var xS=Object.prototype,kS=xS.hasOwnProperty;function SS(e){var t=e.length,n=new e.constructor(t);return t&&typeof e[0]=="string"&&kS.call(e,"index")&&(n.index=e.index,n.input=e.input),n}var Hl=or.Uint8Array;function Ls(e){var t=new e.constructor(e.byteLength);return new Hl(t).set(new Hl(e)),t}function OS(e,t){var n=t?Ls(e.buffer):e.buffer;return new e.constructor(n,e.byteOffset,e.byteLength)}var ES=/\w*$/;function PS(e){var t=new e.constructor(e.source,ES.exec(e));return t.lastIndex=e.lastIndex,t}var Yc=Gn?Gn.prototype:void 0,Zc=Yc?Yc.valueOf:void 0;function AS(e){return Zc?Object(Zc.call(e)):{}}function Og(e,t){var n=t?Ls(e.buffer):e.buffer;return new e.constructor(n,e.byteOffset,e.length)}var DS="[object Boolean]",TS="[object Date]",IS="[object Map]",$S="[object Number]",RS="[object RegExp]",jS="[object Set]",FS="[object String]",MS="[object Symbol]",LS="[object ArrayBuffer]",NS="[object DataView]",BS="[object Float32Array]",VS="[object Float64Array]",zS="[object Int8Array]",KS="[object Int16Array]",WS="[object Int32Array]",HS="[object Uint8Array]",US="[object Uint8ClampedArray]",qS="[object Uint16Array]",GS="[object Uint32Array]";function YS(e,t,n){var r=e.constructor;switch(t){case LS:return Ls(e);case DS:case TS:return new r(+e);case NS:return OS(e,n);case BS:case VS:case zS:case KS:case WS:case HS:case US:case qS:case GS:return Og(e,n);case IS:return new r;case $S:case FS:return new r(e);case RS:return PS(e);case jS:return new r;case MS:return AS(e)}}function Eg(e){return typeof e.constructor=="function"&&!bi(e)?G1(Fs(e)):{}}var ZS="[object Map]";function XS(e){return $n(e)&&Kn(e)==ZS}var Xc=Ia&&Ia.isMap,JS=Xc?Is(Xc):XS,QS="[object Set]";function eO(e){return $n(e)&&Kn(e)==QS}var Jc=Ia&&Ia.isSet,tO=Jc?Is(Jc):eO,nO=1,rO=2,aO=4,Pg="[object Arguments]",oO="[object Array]",lO="[object Boolean]",iO="[object Date]",uO="[object Error]",Ag="[object Function]",sO="[object GeneratorFunction]",cO="[object Map]",dO="[object Number]",Dg="[object Object]",fO="[object RegExp]",vO="[object Set]",hO="[object String]",gO="[object Symbol]",pO="[object WeakMap]",mO="[object ArrayBuffer]",yO="[object DataView]",bO="[object Float32Array]",CO="[object Float64Array]",wO="[object Int8Array]",_O="[object Int16Array]",xO="[object Int32Array]",kO="[object Uint8Array]",SO="[object Uint8ClampedArray]",OO="[object Uint16Array]",EO="[object Uint32Array]",It={};It[Pg]=It[oO]=It[mO]=It[yO]=It[lO]=It[iO]=It[bO]=It[CO]=It[wO]=It[_O]=It[xO]=It[cO]=It[dO]=It[Dg]=It[fO]=It[vO]=It[hO]=It[gO]=It[kO]=It[SO]=It[OO]=It[EO]=!0;It[uO]=It[Ag]=It[pO]=!1;function go(e,t,n,r,a,o){var l,i=t&nO,u=t&rO,c=t&aO;if(n&&(l=a?n(e,r,a,o):n(e)),l!==void 0)return l;if(!Je(e))return e;var d=vt(e);if(d){if(l=SS(e),!i)return Lh(e,l)}else{var s=Kn(e),v=s==Ag||s==sO;if(Ta(e))return Cg(e,i);if(s==Dg||s==Pg||v&&!a){if(l=u||v?{}:Eg(e),!i)return u?pS(e,cS(l,e)):hS(e,sS(l,e))}else{if(!It[s])return a?e:{};l=YS(e,s,i)}}o||(o=new nr);var p=o.get(e);if(p)return p;o.set(e,l),tO(e)?e.forEach(function(g){l.add(go(g,t,n,g,e,o))}):JS(e)&&e.forEach(function(g,b){l.set(b,go(g,t,n,b,e,o))});var h=c?u?Sg:ku:u?Ko:zo,y=d?void 0:h(e);return r_(y||e,function(g,b){y&&(b=g,g=e[b]),As(l,b,go(g,t,n,b,e,o))}),l}var PO=1,AO=4;function Ya(e){return go(e,PO|AO)}var DO="__lodash_hash_undefined__";function TO(e){return this.__data__.set(e,DO),this}function IO(e){return this.__data__.has(e)}function la(e){var t=-1,n=e==null?0:e.length;for(this.__data__=new Ir;++t<n;)this.add(e[t])}la.prototype.add=la.prototype.push=TO;la.prototype.has=IO;function $O(e,t){for(var n=-1,r=e==null?0:e.length;++n<r;)if(t(e[n],n,e))return!0;return!1}function Po(e,t){return e.has(t)}var RO=1,jO=2;function Tg(e,t,n,r,a,o){var l=n&RO,i=e.length,u=t.length;if(i!=u&&!(l&&u>i))return!1;var c=o.get(e),d=o.get(t);if(c&&d)return c==t&&d==e;var s=-1,v=!0,p=n&jO?new la:void 0;for(o.set(e,t),o.set(t,e);++s<i;){var h=e[s],y=t[s];if(r)var g=l?r(y,h,s,t,e,o):r(h,y,s,e,t,o);if(g!==void 0){if(g)continue;v=!1;break}if(p){if(!$O(t,function(b,C){if(!Po(p,C)&&(h===b||a(h,b,n,r,o)))return p.push(C)})){v=!1;break}}else if(!(h===y||a(h,y,n,r,o))){v=!1;break}}return o.delete(e),o.delete(t),v}function FO(e){var t=-1,n=Array(e.size);return e.forEach(function(r,a){n[++t]=[a,r]}),n}function Ns(e){var t=-1,n=Array(e.size);return e.forEach(function(r){n[++t]=r}),n}var MO=1,LO=2,NO="[object Boolean]",BO="[object Date]",VO="[object Error]",zO="[object Map]",KO="[object Number]",WO="[object RegExp]",HO="[object Set]",UO="[object String]",qO="[object Symbol]",GO="[object ArrayBuffer]",YO="[object DataView]",Qc=Gn?Gn.prototype:void 0,qi=Qc?Qc.valueOf:void 0;function ZO(e,t,n,r,a,o,l){switch(n){case YO:if(e.byteLength!=t.byteLength||e.byteOffset!=t.byteOffset)return!1;e=e.buffer,t=t.buffer;case GO:return!(e.byteLength!=t.byteLength||!o(new Hl(e),new Hl(t)));case NO:case BO:case KO:return Bo(+e,+t);case VO:return e.name==t.name&&e.message==t.message;case WO:case UO:return e==t+"";case zO:var i=FO;case HO:var u=r&MO;if(i||(i=Ns),e.size!=t.size&&!u)return!1;var c=l.get(e);if(c)return c==t;r|=LO,l.set(e,t);var d=Tg(i(e),i(t),r,a,o,l);return l.delete(e),d;case qO:if(qi)return qi.call(e)==qi.call(t)}return!1}var XO=1,JO=Object.prototype,QO=JO.hasOwnProperty;function e2(e,t,n,r,a,o){var l=n&XO,i=ku(e),u=i.length,c=ku(t),d=c.length;if(u!=d&&!l)return!1;for(var s=u;s--;){var v=i[s];if(!(l?v in t:QO.call(t,v)))return!1}var p=o.get(e),h=o.get(t);if(p&&h)return p==t&&h==e;var y=!0;o.set(e,t),o.set(t,e);for(var g=l;++s<u;){v=i[s];var b=e[v],C=t[v];if(r)var f=l?r(C,b,v,t,e,o):r(b,C,v,e,t,o);if(!(f===void 0?b===C||a(b,C,n,r,o):f)){y=!1;break}g||(g=v=="constructor")}if(y&&!g){var m=e.constructor,O=t.constructor;m!=O&&"constructor"in e&&"constructor"in t&&!(typeof m=="function"&&m instanceof m&&typeof O=="function"&&O instanceof O)&&(y=!1)}return o.delete(e),o.delete(t),y}var t2=1,ed="[object Arguments]",td="[object Array]",ll="[object Object]",n2=Object.prototype,nd=n2.hasOwnProperty;function r2(e,t,n,r,a,o){var l=vt(e),i=vt(t),u=l?td:Kn(e),c=i?td:Kn(t);u=u==ed?ll:u,c=c==ed?ll:c;var d=u==ll,s=c==ll,v=u==c;if(v&&Ta(e)){if(!Ta(t))return!1;l=!0,d=!1}if(v&&!d)return o||(o=new nr),l||Ci(e)?Tg(e,t,n,r,a,o):ZO(e,t,u,n,r,a,o);if(!(n&t2)){var p=d&&nd.call(e,"__wrapped__"),h=s&&nd.call(t,"__wrapped__");if(p||h){var y=p?e.value():e,g=h?t.value():t;return o||(o=new nr),a(y,g,n,r,o)}}return v?(o||(o=new nr),e2(e,t,n,r,a,o)):!1}function ki(e,t,n,r,a){return e===t?!0:e==null||t==null||!$n(e)&&!$n(t)?e!==e&&t!==t:r2(e,t,n,r,ki,a)}var a2=1,o2=2;function l2(e,t,n,r){var a=n.length,o=a;if(e==null)return!o;for(e=Object(e);a--;){var l=n[a];if(l[2]?l[1]!==e[l[0]]:!(l[0]in e))return!1}for(;++a<o;){l=n[a];var i=l[0],u=e[i],c=l[1];if(l[2]){if(u===void 0&&!(i in e))return!1}else{var d=new nr,s;if(!(s===void 0?ki(c,u,a2|o2,r,d):s))return!1}}return!0}function Ig(e){return e===e&&!Je(e)}function i2(e){for(var t=zo(e),n=t.length;n--;){var r=t[n],a=e[r];t[n]=[r,a,Ig(a)]}return t}function $g(e,t){return function(n){return n==null?!1:n[e]===t&&(t!==void 0||e in Object(n))}}function u2(e){var t=i2(e);return t.length==1&&t[0][2]?$g(t[0][0],t[0][1]):function(n){return n===e||l2(n,e,t)}}function s2(e,t){return e!=null&&t in Object(e)}function c2(e,t,n){t=Ga(t,e);for(var r=-1,a=t.length,o=!1;++r<a;){var l=oa(t[r]);if(!(o=e!=null&&n(e,l)))break;e=e[l]}return o||++r!=a?o:(a=e==null?0:e.length,!!a&&Ts(a)&&mi(l,a)&&(vt(e)||Da(e)))}function Rg(e,t){return e!=null&&c2(e,t,s2)}var d2=1,f2=2;function v2(e,t){return $s(e)&&Ig(t)?$g(oa(e),t):function(n){var r=ue(n,e);return r===void 0&&r===t?Rg(n,e):ki(t,r,d2|f2)}}function h2(e){return function(t){return t==null?void 0:t[e]}}function g2(e){return function(t){return xi(t,e)}}function p2(e){return $s(e)?h2(oa(e)):g2(e)}function jg(e){return typeof e=="function"?e:e==null?Ua:typeof e=="object"?vt(e)?v2(e[0],e[1]):u2(e):p2(e)}function m2(e){return function(t,n,r){for(var a=-1,o=Object(t),l=r(t),i=l.length;i--;){var u=l[++a];if(n(o[u],u,o)===!1)break}return t}}var Fg=m2();function y2(e,t){return e&&Fg(e,t,zo)}var Gi=function(){return or.Date.now()},b2="Expected a function",C2=Math.max,w2=Math.min;function Za(e,t,n){var r,a,o,l,i,u,c=0,d=!1,s=!1,v=!0;if(typeof e!="function")throw new TypeError(b2);t=Kl(t)||0,Je(n)&&(d=!!n.leading,s="maxWait"in n,o=s?C2(Kl(n.maxWait)||0,t):o,v="trailing"in n?!!n.trailing:v);function p(k){var P=r,F=a;return r=a=void 0,c=k,l=e.apply(F,P),l}function h(k){return c=k,i=setTimeout(b,t),d?p(k):l}function y(k){var P=k-u,F=k-c,A=t-P;return s?w2(A,o-F):A}function g(k){var P=k-u,F=k-c;return u===void 0||P>=t||P<0||s&&F>=o}function b(){var k=Gi();if(g(k))return C(k);i=setTimeout(b,y(k))}function C(k){return i=void 0,v&&r?p(k):(r=a=void 0,l)}function f(){i!==void 0&&clearTimeout(i),c=0,r=u=a=i=void 0}function m(){return i===void 0?l:C(Gi())}function O(){var k=Gi(),P=g(k);if(r=arguments,a=this,u=k,P){if(i===void 0)return h(u);if(s)return clearTimeout(i),i=setTimeout(b,t),p(u)}return i===void 0&&(i=setTimeout(b,t)),l}return O.cancel=f,O.flush=m,O}function Eu(e,t,n){(n!==void 0&&!Bo(e[t],n)||n===void 0&&!(t in e))&&yi(e,t,n)}function Bs(e){return $n(e)&&Vo(e)}function Pu(e,t){if(!(t==="constructor"&&typeof e[t]=="function")&&t!="__proto__")return e[t]}function _2(e){return qa(e,Ko(e))}function x2(e,t,n,r,a,o,l){var i=Pu(e,n),u=Pu(t,n),c=l.get(u);if(c){Eu(e,n,c);return}var d=o?o(i,u,n+"",e,t,l):void 0,s=d===void 0;if(s){var v=vt(u),p=!v&&Ta(u),h=!v&&!p&&Ci(u);d=u,v||p||h?vt(i)?d=i:Bs(i)?d=Lh(i):p?(s=!1,d=Cg(u,!0)):h?(s=!1,d=Og(u,!0)):d=[]:Zh(u)||Da(u)?(d=i,Da(i)?d=_2(i):(!Je(i)||$e(i))&&(d=Eg(u))):s=!1}s&&(l.set(u,d),a(d,u,r,o,l),l.delete(u)),Eu(e,n,d)}function Mg(e,t,n,r,a){e!==t&&Fg(t,function(o,l){if(a||(a=new nr),Je(o))x2(e,t,l,n,Mg,r,a);else{var i=r?r(Pu(e,l),o,l+"",e,t,a):void 0;i===void 0&&(i=o),Eu(e,l,i)}},Ko)}function Lg(e,t,n){for(var r=-1,a=e==null?0:e.length;++r<a;)if(n(t,e[r]))return!0;return!1}var k2=200;function S2(e,t,n,r){var a=-1,o=Ps,l=!0,i=e.length,u=[],c=t.length;if(!i)return u;r?(o=Lg,l=!1):t.length>=k2&&(o=Po,l=!1,t=new la(t));e:for(;++a<i;){var d=e[a],s=d;if(d=r||d!==0?d:0,l&&s===s){for(var v=c;v--;)if(t[v]===s)continue e;u.push(d)}else o(t,s,r)||u.push(d)}return u}function Ng(e){var t=e==null?0:e.length;return t?e[t-1]:void 0}function O2(e,t){return e>t}var E2=Math.max,P2=Math.min;function A2(e,t,n){return e>=P2(t,n)&&e<E2(t,n)}function rd(e,t,n){return t=Ec(t),n===void 0?(n=t,t=0):n=Ec(n),e=Kl(e),A2(e,t,n)}var D2="[object String]";function xt(e){return typeof e=="string"||!vt(e)&&$n(e)&&yr(e)==D2}var T2=Math.min;function I2(e,t,n){for(var r=Ps,a=e[0].length,o=e.length,l=o,i=Array(o),u=1/0,c=[];l--;){var d=e[l];u=T2(d.length,u),i[l]=a>=120&&d.length>=120?new la(l&&d):void 0}d=e[0];var s=-1,v=i[0];e:for(;++s<a&&c.length<u;){var p=d[s],h=p;if(p=p!==0?p:0,!(v?Po(v,h):r(c,h))){for(l=o;--l;){var y=i[l];if(!(y?Po(y,h):r(e[l],h)))continue e}v&&v.push(h),c.push(p)}}return c}function $2(e){return Bs(e)?e:[]}var ia=Ds(function(e){var t=Es(e,$2);return t.length&&t[0]===e[0]?I2(t):[]});function R2(e,t){return t.length<2?e:xi(e,Xh(t,0,-1))}var j2="[object Boolean]";function Wn(e){return e===!0||e===!1||$n(e)&&yr(e)==j2}var F2="[object Map]",M2="[object Set]",L2=Object.prototype,N2=L2.hasOwnProperty;function Bg(e){if(e==null)return!0;if(Vo(e)&&(vt(e)||typeof e=="string"||typeof e.splice=="function"||Ta(e)||Ci(e)||Da(e)))return!e.length;var t=Kn(e);if(t==F2||t==M2)return!e.size;if(bi(e))return!Uh(e).length;for(var n in e)if(N2.call(e,n))return!1;return!0}function Vs(e,t){return ki(e,t)}var B2="[object Number]";function Un(e){return typeof e=="number"||$n(e)&&yr(e)==B2}function V2(e){return Un(e)&&e!=+e}function z2(e){return e==null}function K2(e){return e===null}function rr(e){return e===void 0}var ea=yg(function(e,t,n){return e+(n?"-":"")+t.toLowerCase()});function W2(e,t){return e<t}function H2(e,t){var n={};return t=jg(t),y2(e,function(r,a,o){yi(n,t(r,a,o),r)}),n}function Vg(e,t,n){for(var r=-1,a=e.length;++r<a;){var o=e[r],l=t(o);if(l!=null&&(i===void 0?l===l&&!No(l):n(l,i)))var i=l,u=o}return u}function Au(e){return e&&e.length?Vg(e,Ua,O2):void 0}function U2(e,t){for(var n,r=-1,a=e.length;++r<a;){var o=t(e[r]);o!==void 0&&(n=n===void 0?o:n+o)}return n}var zg=h_(function(e,t,n){Mg(e,t,n)});function Du(e){return e&&e.length?Vg(e,Ua,W2):void 0}var q2=Object.prototype,G2=q2.hasOwnProperty;function Y2(e,t){t=Ga(t,e);var n=-1,r=t.length;if(!r)return!0;for(;++n<r;){var a=oa(t[n]);if(a==="__proto__"&&!G2.call(e,"__proto__")||(a==="constructor"||a==="prototype")&&n<r-1)return!1}var o=R2(e,t);return o==null||delete o[oa(Ng(t))]}function Z2(e){return Zh(e)?void 0:e}var X2=1,J2=2,Q2=4,fa=Gh(function(e,t){var n={};if(e==null)return n;var r=!1;t=Es(t,function(o){return o=Ga(o,e),r||(r=o.length>1),o}),qa(e,Sg(e),n),r&&(n=go(n,X2|J2|Q2,Z2));for(var a=t.length;a--;)Y2(n,t[a]);return n});function Kg(e,t,n,r){if(!Je(e))return e;t=Ga(t,e);for(var a=-1,o=t.length,l=o-1,i=e;i!=null&&++a<o;){var u=oa(t[a]),c=n;if(u==="__proto__"||u==="constructor"||u==="prototype")return e;if(a!=l){var d=i[u];c=void 0,c===void 0&&(c=Je(d)?d:mi(t[a+1])?[]:{})}As(i,u,c),i=i[u]}return e}function eE(e,t,n){for(var r=-1,a=t.length,o={};++r<a;){var l=t[r],i=xi(e,l);n(i,l)&&Kg(o,Ga(l,e),i)}return o}function tE(e,t){return eE(e,t,function(n,r){return Rg(e,r)})}var Vr=Gh(function(e,t){return e==null?{}:tE(e,t)});function $a(e,t,n){return e==null?e:Kg(e,t,n)}function il(e){return e&&e.length?U2(e,Ua):0}var nE="Expected a function";function zs(e,t,n){var r=!0,a=!0;if(typeof e!="function")throw new TypeError(nE);return Je(n)&&(r="leading"in n?!!n.leading:r,a="trailing"in n?!!n.trailing:a),Za(e,t,{leading:r,maxWait:t,trailing:a})}var rE=1/0,aE=Ea&&1/Ns(new Ea([,-0]))[1]==rE?function(e){return new Ea(e)}:Z1,oE=200;function Tu(e,t,n){var r=-1,a=Ps,o=e.length,l=!0,i=[],u=i;if(n)l=!1,a=Lg;else if(o>=oE){var c=t?null:aE(e);if(c)return Ns(c);l=!1,a=Po,u=new la}else u=t?[]:i;e:for(;++r<o;){var d=e[r],s=t?t(d):d;if(d=n||d!==0?d:0,l&&s===s){for(var v=u.length;v--;)if(u[v]===s)continue e;t&&u.push(s),i.push(d)}else a(u,s,n)||(u!==i&&u.push(s),i.push(d))}return i}function ad(e,t){return e&&e.length?Tu(e,jg(t)):[]}function lE(e,t,n){var r=e.length;if(r<2)return r?Tu(e[0]):[];for(var a=-1,o=Array(r);++a<r;)for(var l=e[a],i=-1;++i<r;)i!=a&&(o[a]=S2(o[a]||l,e[i],t,n));return Tu(qh(o),t,n)}var iE=Ds(function(e){var t=Ng(e);return t=typeof t=="function"?t:void 0,lE(wg(e,Bs),void 0,t)});/**
 * tdesign v1.20.11
 * (c) 2026 tdesign
 * @license MIT
 */function Wg(e){if(Array.isArray(e))return e}function uE(e,t){var n=e==null?null:typeof Symbol<"u"&&e[Symbol.iterator]||e["@@iterator"];if(n!=null){var r,a,o,l,i=[],u=!0,c=!1;try{if(o=(n=n.call(e)).next,t===0){if(Object(n)!==n)return;u=!1}else for(;!(u=(r=o.call(n)).done)&&(i.push(r.value),i.length!==t);u=!0);}catch(d){c=!0,a=d}finally{try{if(!u&&n.return!=null&&(l=n.return(),Object(l)!==l))return}finally{if(c)throw a}}return i}}function Hg(){throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}function Oe(e,t){return Wg(e)||uE(e,t)||Os(e,t)||Hg()}/**
 * tdesign v1.20.11
 * (c) 2026 tdesign
 * @license MIT
 */var Si=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{};function Oi(e){return e&&e.__esModule&&Object.prototype.hasOwnProperty.call(e,"default")?e.default:e}/**
 * tdesign v1.20.11
 * (c) 2026 tdesign
 * @license MIT
 */var Ks={exports:{}},io={exports:{}};(function(){var e,t,n,r,a,o;typeof performance<"u"&&performance!==null&&performance.now?io.exports=function(){return performance.now()}:typeof process<"u"&&process!==null&&process.hrtime?(io.exports=function(){return(e()-a)/1e6},t=process.hrtime,e=function(){var i;return i=t(),i[0]*1e9+i[1]},r=e(),o=process.uptime()*1e9,a=r-o):Date.now?(io.exports=function(){return Date.now()-n},n=Date.now()):(io.exports=function(){return new Date().getTime()-n},n=new Date().getTime())}).call(Si);var sE=io.exports,cE=sE,kr=typeof window>"u"?Si:window,ul=["moz","webkit"],Pa="AnimationFrame",Ra=kr["request"+Pa],Ao=kr["cancel"+Pa]||kr["cancelRequest"+Pa];for(var no=0;!Ra&&no<ul.length;no++)Ra=kr[ul[no]+"Request"+Pa],Ao=kr[ul[no]+"Cancel"+Pa]||kr[ul[no]+"CancelRequest"+Pa];if(!Ra||!Ao){var Yi=0,od=0,qr=[],dE=1e3/60;Ra=function(t){if(qr.length===0){var n=cE(),r=Math.max(0,dE-(n-Yi));Yi=r+n,setTimeout(function(){var a=qr.slice(0);qr.length=0;for(var o=function(){if(!a[l].cancelled)try{a[l].callback(Yi)}catch(u){setTimeout(function(){throw u},0)}},l=0;l<a.length;l++)o()},Math.round(r))}return qr.push({handle:++od,callback:t,cancelled:!1}),od},Ao=function(t){for(var n=0;n<qr.length;n++)qr[n].handle===t&&(qr[n].cancelled=!0)}}Ks.exports=function(e){return Ra.call(kr,e)};Ks.exports.cancel=function(){Ao.apply(kr,arguments)};Ks.exports.polyfill=function(e){e||(e=kr),e.requestAnimationFrame=Ra,e.cancelAnimationFrame=Ao};var ja=typeof window>"u",fE=function(t){return(t||"").replace(/^[\s\uFEFF]+|[\s\uFEFF]+$/g,"")},yt=function(){return!ja&&document.addEventListener?function(e,t,n,r){e&&t&&n&&e.addEventListener(t,n,r)}:function(e,t,n){e&&t&&n&&e.attachEvent("on".concat(t),n)}}(),ut=function(){return!ja&&document.removeEventListener?function(e,t,n,r){e&&t&&e.removeEventListener(t,n,r)}:function(e,t,n){e&&t&&e.detachEvent("on".concat(t),n)}}();function vE(e,t,n,r){var a=$e(n)?n:n.handleEvent,o=function(i){a(i),ut(e,t,o,r)};yt(e,t,o,r)}function Ws(e,t){if(!e||!t)return!1;if(t.indexOf(" ")!==-1)throw new Error("className should not contain space.");return e.classList?e.classList.contains(t):" ".concat(e.className," ").indexOf(" ".concat(t," "))>-1}function Iu(e,t){if(e){for(var n=e.className,r=(t||"").split(" "),a=0,o=r.length;a<o;a++){var l=r[a];l&&(e.classList?e.classList.add(l):Ws(e,l)||(n+=" ".concat(l)))}e.classList||(e.className=n)}}function $u(e,t){if(!(!e||!t)){for(var n=t.split(" "),r=" ".concat(e.className," "),a=0,o=n.length;a<o;a++){var l=n[a];l&&(e.classList?e.classList.remove(l):Ws(e,l)&&(r=r.replace(" ".concat(l," ")," ")))}e.classList||(e.className=fE(r))}}var Ei=function(t,n){var r=$e(t)?t(n):t;return r?xt(r)?document.querySelector(r):r instanceof HTMLElement?r:document.body:document.body},hE=function(){var t=arguments.length>0&&arguments[0]!==void 0?arguments[0]:"body";return xt(t)?document.querySelector(t):$e(t)?t():t},Zi=function(t){var n=t.clientWidth,r=n===void 0?0:n,a=t.scrollWidth,o=a===void 0?0:a;return o>r},Ul=function(t){return sn(t)&&t.type===kh};function Ct(e,t,n){var r=e;return r.install=function(a,o){a.component(t||o||r.name,e),n&&a.directive(n.name,n.comp)},r}function Hs(e){var t;return Je(e)&&"defaultNode"in e?t=e.defaultNode:(sn(e)||xt(e))&&(t=e),t}function gE(e){var t=[],n=function(a){if(vt(a))return a.forEach(function(o){if(o.children&&vt(o.children)){if(o.type!==dt)return;n(o.children)}else t.push(o)}),t};return n(e)}function Ug(e){return Je(e)&&"params"in e?e.params:{}}function pE(e){return Je(e)&&"slotFirst"in e?e.slotFirst:!1}/**
 * tdesign v1.20.11
 * (c) 2026 tdesign
 * @license MIT
 */var qg={exports:{}};(function(e,t){(function(n,r){e.exports=r()})(Si,function(){var n=1e3,r=6e4,a=36e5,o="millisecond",l="second",i="minute",u="hour",c="day",d="week",s="month",v="quarter",p="year",h="date",y="Invalid Date",g=/^(\d{4})[-/]?(\d{1,2})?[-/]?(\d{0,2})[Tt\s]*(\d{1,2})?:?(\d{1,2})?:?(\d{1,2})?[.:]?(\d+)?$/,b=/\[([^\]]+)]|Y{1,4}|M{1,4}|D{1,2}|d{1,4}|H{1,2}|h{1,2}|a|A|m{1,2}|s{1,2}|Z{1,2}|SSS/g,C={name:"en",weekdays:"Sunday_Monday_Tuesday_Wednesday_Thursday_Friday_Saturday".split("_"),months:"January_February_March_April_May_June_July_August_September_October_November_December".split("_"),ordinal:function(x){var _=["th","st","nd","rd"],R=x%100;return"["+x+(_[(R-20)%10]||_[R]||_[0])+"]"}},f=function(x,_,R){var I=String(x);return!I||I.length>=_?x:""+Array(_+1-I.length).join(R)+x},m={s:f,z:function(x){var _=-x.utcOffset(),R=Math.abs(_),I=Math.floor(R/60),$=R%60;return(_<=0?"+":"-")+f(I,2,"0")+":"+f($,2,"0")},m:function S(x,_){if(x.date()<_.date())return-S(_,x);var R=12*(_.year()-x.year())+(_.month()-x.month()),I=x.clone().add(R,s),$=_-I<0,L=x.clone().add(R+($?-1:1),s);return+(-(R+(_-I)/($?I-L:L-I))||0)},a:function(x){return x<0?Math.ceil(x)||0:Math.floor(x)},p:function(x){return{M:s,y:p,w:d,d:c,D:h,h:u,m:i,s:l,ms:o,Q:v}[x]||String(x||"").toLowerCase().replace(/s$/,"")},u:function(x){return x===void 0}},O="en",k={};k[O]=C;var P="$isDayjsObject",F=function(x){return x instanceof j||!(!x||!x[P])},A=function S(x,_,R){var I;if(!x)return O;if(typeof x=="string"){var $=x.toLowerCase();k[$]&&(I=$),_&&(k[$]=_,I=$);var L=x.split("-");if(!I&&L.length>1)return S(L[0])}else{var B=x.name;k[B]=x,I=B}return!R&&I&&(O=I),I||!R&&O},E=function(x,_){if(F(x))return x.clone();var R=_t(_)=="object"?_:{};return R.date=x,R.args=arguments,new j(R)},T=m;T.l=A,T.i=F,T.w=function(S,x){return E(S,{locale:x.$L,utc:x.$u,x:x.$x,$offset:x.$offset})};var j=function(){function S(_){this.$L=A(_.locale,null,!0),this.parse(_),this.$x=this.$x||_.x||{},this[P]=!0}var x=S.prototype;return x.parse=function(_){this.$d=function(R){var I=R.date,$=R.utc;if(I===null)return new Date(NaN);if(T.u(I))return new Date;if(I instanceof Date)return new Date(I);if(typeof I=="string"&&!/Z$/i.test(I)){var L=I.match(g);if(L){var B=L[2]-1||0,U=(L[7]||"0").substring(0,3);return $?new Date(Date.UTC(L[1],B,L[3]||1,L[4]||0,L[5]||0,L[6]||0,U)):new Date(L[1],B,L[3]||1,L[4]||0,L[5]||0,L[6]||0,U)}}return new Date(I)}(_),this.init()},x.init=function(){var _=this.$d;this.$y=_.getFullYear(),this.$M=_.getMonth(),this.$D=_.getDate(),this.$W=_.getDay(),this.$H=_.getHours(),this.$m=_.getMinutes(),this.$s=_.getSeconds(),this.$ms=_.getMilliseconds()},x.$utils=function(){return T},x.isValid=function(){return this.$d.toString()!==y},x.isSame=function(_,R){var I=E(_);return this.startOf(R)<=I&&I<=this.endOf(R)},x.isAfter=function(_,R){return E(_)<this.startOf(R)},x.isBefore=function(_,R){return this.endOf(R)<E(_)},x.$g=function(_,R,I){return T.u(_)?this[R]:this.set(I,_)},x.unix=function(){return Math.floor(this.valueOf()/1e3)},x.valueOf=function(){return this.$d.getTime()},x.startOf=function(_,R){var I=this,$=!!T.u(R)||R,L=T.p(_),B=function(J,ee){var X=T.w(I.$u?Date.UTC(I.$y,ee,J):new Date(I.$y,ee,J),I);return $?X:X.endOf(c)},U=function(J,ee){return T.w(I.toDate()[J].apply(I.toDate("s"),($?[0,0,0,0]:[23,59,59,999]).slice(ee)),I)},q=this.$W,H=this.$M,N=this.$D,W="set"+(this.$u?"UTC":"");switch(L){case p:return $?B(1,0):B(31,11);case s:return $?B(1,H):B(0,H+1);case d:var z=this.$locale().weekStart||0,V=(q<z?q+7:q)-z;return B($?N-V:N+(6-V),H);case c:case h:return U(W+"Hours",0);case u:return U(W+"Minutes",1);case i:return U(W+"Seconds",2);case l:return U(W+"Milliseconds",3);default:return this.clone()}},x.endOf=function(_){return this.startOf(_,!1)},x.$set=function(_,R){var I,$=T.p(_),L="set"+(this.$u?"UTC":""),B=(I={},I[c]=L+"Date",I[h]=L+"Date",I[s]=L+"Month",I[p]=L+"FullYear",I[u]=L+"Hours",I[i]=L+"Minutes",I[l]=L+"Seconds",I[o]=L+"Milliseconds",I)[$],U=$===c?this.$D+(R-this.$W):R;if($===s||$===p){var q=this.clone().set(h,1);q.$d[B](U),q.init(),this.$d=q.set(h,Math.min(this.$D,q.daysInMonth())).$d}else B&&this.$d[B](U);return this.init(),this},x.set=function(_,R){return this.clone().$set(_,R)},x.get=function(_){return this[T.p(_)]()},x.add=function(_,R){var I,$=this;_=Number(_);var L=T.p(R),B=function(N){var W=E($);return T.w(W.date(W.date()+Math.round(N*_)),$)};if(L===s)return this.set(s,this.$M+_);if(L===p)return this.set(p,this.$y+_);if(L===c)return B(1);if(L===d)return B(7);var U=(I={},I[i]=r,I[u]=a,I[l]=n,I)[L]||1,q=this.$d.getTime()+_*U;return T.w(q,this)},x.subtract=function(_,R){return this.add(-1*_,R)},x.format=function(_){var R=this,I=this.$locale();if(!this.isValid())return I.invalidDate||y;var $=_||"YYYY-MM-DDTHH:mm:ssZ",L=T.z(this),B=this.$H,U=this.$m,q=this.$M,H=I.weekdays,N=I.months,W=I.meridiem,z=function(ee,X,oe,te){return ee&&(ee[X]||ee(R,$))||oe[X].slice(0,te)},V=function(ee){return T.s(B%12||12,ee,"0")},Y=W||function(J,ee,X){var oe=J<12?"AM":"PM";return X?oe.toLowerCase():oe};return $.replace(b,function(J,ee){return ee||function(X){switch(X){case"YY":return String(R.$y).slice(-2);case"YYYY":return T.s(R.$y,4,"0");case"M":return q+1;case"MM":return T.s(q+1,2,"0");case"MMM":return z(I.monthsShort,q,N,3);case"MMMM":return z(N,q);case"D":return R.$D;case"DD":return T.s(R.$D,2,"0");case"d":return String(R.$W);case"dd":return z(I.weekdaysMin,R.$W,H,2);case"ddd":return z(I.weekdaysShort,R.$W,H,3);case"dddd":return H[R.$W];case"H":return String(B);case"HH":return T.s(B,2,"0");case"h":return V(1);case"hh":return V(2);case"a":return Y(B,U,!0);case"A":return Y(B,U,!1);case"m":return String(U);case"mm":return T.s(U,2,"0");case"s":return String(R.$s);case"ss":return T.s(R.$s,2,"0");case"SSS":return T.s(R.$ms,3,"0");case"Z":return L}return null}(J)||L.replace(":","")})},x.utcOffset=function(){return 15*-Math.round(this.$d.getTimezoneOffset()/15)},x.diff=function(_,R,I){var $,L=this,B=T.p(R),U=E(_),q=(U.utcOffset()-this.utcOffset())*r,H=this-U,N=function(){return T.m(L,U)};switch(B){case p:$=N()/12;break;case s:$=N();break;case v:$=N()/3;break;case d:$=(H-q)/6048e5;break;case c:$=(H-q)/864e5;break;case u:$=H/a;break;case i:$=H/r;break;case l:$=H/n;break;default:$=H}return I?$:T.a($)},x.daysInMonth=function(){return this.endOf(s).$D},x.$locale=function(){return k[this.$L]},x.locale=function(_,R){if(!_)return this.$L;var I=this.clone(),$=A(_,R,!0);return $&&(I.$L=$),I},x.clone=function(){return T.w(this.$d,this)},x.toDate=function(){return new Date(this.valueOf())},x.toJSON=function(){return this.isValid()?this.toISOString():null},x.toISOString=function(){return this.$d.toISOString()},x.toString=function(){return this.$d.toUTCString()},S}(),D=j.prototype;return E.prototype=D,[["$ms",o],["$s",l],["$m",i],["$H",u],["$W",c],["$M",s],["$y",p],["$D",h]].forEach(function(S){D[S[1]]=function(x){return this.$g(x,S[0],S[1])}}),E.extend=function(S,x){return S.$i||(S(x,j,E),S.$i=!0),E},E.locale=A,E.isDayjs=F,E.unix=function(S){return E(1e3*S)},E.en=k[O],E.Ls=k,E.p={},E})})(qg);var mE=qg.exports;/**
 * tdesign v1.20.11
 * (c) 2026 tdesign
 * @license MIT
 */var yE={exports:{}};(function(e,t){(function(n,r){e.exports=r(mE)})(Si,function(n){function r(l){return l&&_t(l)=="object"&&"default"in l?l:{default:l}}var a=r(n),o={name:"zh-cn",weekdays:"星期日_星期一_星期二_星期三_星期四_星期五_星期六".split("_"),weekdaysShort:"周日_周一_周二_周三_周四_周五_周六".split("_"),weekdaysMin:"日_一_二_三_四_五_六".split("_"),months:"一月_二月_三月_四月_五月_六月_七月_八月_九月_十月_十一月_十二月".split("_"),monthsShort:"1月_2月_3月_4月_5月_6月_7月_8月_9月_10月_11月_12月".split("_"),ordinal:function(i,u){return u==="W"?i+"周":i+"日"},weekStart:1,yearStart:4,formats:{LT:"HH:mm",LTS:"HH:mm:ss",L:"YYYY/MM/DD",LL:"YYYY年M月D日",LLL:"YYYY年M月D日Ah点mm分",LLLL:"YYYY年M月D日ddddAh点mm分",l:"YYYY/M/D",ll:"YYYY年M月D日",lll:"YYYY年M月D日 HH:mm",llll:"YYYY年M月D日dddd HH:mm"},relativeTime:{future:"%s内",past:"%s前",s:"几秒",m:"1 分钟",mm:"%d 分钟",h:"1 小时",hh:"%d 小时",d:"1 天",dd:"%d 天",M:"1 个月",MM:"%d 个月",y:"1 年",yy:"%d 年"},meridiem:function(i,u){var c=100*i+u;return c<600?"凌晨":c<900?"早上":c<1100?"上午":c<1300?"中午":c<1800?"下午":"晚上"}};return a.default.locale(o,null,!0),o})})(yE);var bE={autoComplete:{empty:"暂无数据"},pagination:{itemsPerPage:"{size} 条/页",jumpTo:"跳至",page:"页",total:"共 {count} 条数据"},cascader:{empty:"暂无数据",loadingText:"加载中",placeholder:"请选择"},calendar:{yearSelection:"{year} 年",monthSelection:"{month} 月",yearRadio:"年",monthRadio:"月",hideWeekend:"隐藏周末",showWeekend:"显示周末",today:"今天",thisMonth:"本月",week:"一,二,三,四,五,六,日",cellMonth:"1 月,2 月,3 月,4 月,5 月,6 月,7 月,8 月,9 月,10 月,11 月,12 月"},transfer:{title:"{checked} / {total} 项",empty:"暂无数据",placeholder:"请输入关键词搜索"},timePicker:{dayjsLocale:"zh-cn",now:"此刻",confirm:"确定",anteMeridiem:"上午",postMeridiem:"下午",placeholder:"选择时间"},dialog:{confirm:"确认",cancel:"取消"},drawer:{confirm:"确认",cancel:"取消"},popconfirm:{confirm:{content:"确定"},cancel:{content:"取消"}},table:{empty:"暂无数据",loadingText:"正在加载中，请稍后",loadingMoreText:"点击加载更多",filterInputPlaceholder:"请输入内容（无默认值）",sortAscendingOperationText:"点击升序",sortCancelOperationText:"点击取消排序",sortDescendingOperationText:"点击降序",clearFilterResultButtonText:"清空筛选",columnConfigButtonText:"列配置",columnConfigTitleText:"表格列配置",columnConfigDescriptionText:"请选择需要在表格中显示的数据列",confirmText:"确认",cancelText:"取消",resetText:"重置",selectAllText:"全选",searchResultText:"搜索“{result}”，找到 {count} 条结果"},select:{empty:"暂无数据",loadingText:"加载中",placeholder:"请选择"},tree:{empty:"暂无数据"},treeSelect:{empty:"暂无数据",loadingText:"加载中",placeholder:"请选择"},datePicker:{dayjsLocale:"zh-cn",placeholder:{date:"请选择日期",month:"请选择月份",year:"请选择年份",quarter:"请选择季度",week:"请选择周"},weekdays:["一","二","三","四","五","六","日"],months:["1 月","2 月","3 月","4 月","5 月","6 月","7 月","8 月","9 月","10 月","11 月","12 月"],quarters:["一季度","二季度","三季度","四季度"],rangeSeparator:" - ",direction:"ltr",format:"YYYY-MM-DD",dayAriaLabel:"日",weekAbbreviation:"周",yearAriaLabel:"年",monthAriaLabel:"月",confirm:"确定",selectTime:"选择时间",selectDate:"选择日期",nextYear:"下一年",preYear:"上一年",nextMonth:"下个月",preMonth:"上个月",preDecade:"上个十年",nextDecade:"下个十年",now:"当前"},upload:{sizeLimitMessage:"文件大小不能超过 {sizeLimit}",cancelUploadText:"取消上传",triggerUploadText:{fileInput:"选择文件",image:"点击上传图片",normal:"点击上传",reupload:"重新选择",continueUpload:"继续选择",delete:"删除",uploading:"上传中"},dragger:{dragDropText:"释放鼠标",draggingText:"拖拽到此区域",clickAndDragText:"点击上方“选择文件”或将文件拖拽到此区域"},file:{fileNameText:"文件名",fileSizeText:"文件大小",fileStatusText:"状态",fileOperationText:"操作",fileOperationDateText:"上传日期"},progress:{uploadingText:"上传中",waitingText:"待上传",failText:"上传失败",successText:"上传成功"}},form:{errorMessage:{date:"请输入正确的${name}",url:"请输入正确的${name}",required:"${name}必填",whitespace:"${name}不能为空",max:"${name}字符长度不能超过 ${validate} 个字符，一个中文等于两个字符",min:"${name}字符长度不能少于 ${validate} 个字符，一个中文等于两个字符",len:"${name}字符长度必须是 ${validate}",enum:"${name}只能是${validate}等",idcard:"请输入正确的${name}",telnumber:"请输入正确的${name}",pattern:"请输入正确的${name}",validator:"${name}不符合要求",boolean:"${name}数据类型必须是布尔类型",number:"${name}必须是数字",email:"请输入正确的${name}"},colonText:"："},input:{placeholder:"请输入"},list:{loadingText:"正在加载中，请稍等",loadingMoreText:"点击加载更多"},alert:{expandText:"展开更多",collapseText:"收起"},anchor:{copySuccessText:"链接复制成功",copyText:"复制链接"},colorPicker:{swatchColorTitle:"系统预设颜色",recentColorTitle:"最近使用颜色",clearConfirmText:"确定清空最近使用的颜色吗？",singleColor:"单色",gradientColor:"渐变"},guide:{finishButtonProps:{content:"完成",theme:"primary"},nextButtonProps:{content:"下一步",theme:"primary"},skipButtonProps:{content:"跳过",theme:"default"},prevButtonProps:{content:"上一步",theme:"default"}},image:{errorText:"图片无法显示",loadingText:"图片加载中"},imageViewer:{errorText:"图片加载失败，可尝试重新加载",mirrorTipText:"镜像",rotateTipText:"旋转",originalSizeTipText:"原始大小",previewText:"预览"},typography:{expandText:"展开",collapseText:"收起",copiedText:"复制成功"},rate:{rateText:["极差","失望","一般","满意","惊喜"]},empty:{titleText:{maintenance:"建设中",success:"成功",fail:"失败",empty:"暂无数据",networkError:"网络错误"}},descriptions:{colonText:"："},chat:{placeholder:"请输入消息...",stopBtnText:"中止",refreshTipText:"重新生成",copyTipText:"复制",likeTipText:"点赞",dislikeTipText:"点踩",copyCodeBtnText:"复制代码",copyCodeSuccessText:"已复制",clearHistoryBtnText:"清空历史记录",copyTextSuccess:"已成功复制到剪贴板",copyTextFail:"复制到剪贴板失败",confirmClearHistory:"确定要清空所有的消息吗？",loadingText:"思考中...",loadingEndText:"已深度思考",uploadImageText:"上传图片",uploadAttachmentText:"上传附件",shareTipText:"分享"},qrcode:{expiredText:"二维码过期",refreshText:"点击刷新",scannedText:"已扫描"}};/**
 * tdesign v1.20.11
 * (c) 2026 tdesign
 * @license MIT
 */var CE={classPrefix:"t",animation:{include:["ripple","expand","fade"],exclude:[]},attach:null,calendar:{firstDayOfWeek:1,fillWithZero:!0,controllerConfig:void 0},icon:{},input:{autocomplete:""},dialog:{closeOnEscKeydown:!0,closeOnOverlayClick:!0,placement:"top",confirmBtnTheme:{default:"primary",info:"primary",warning:"primary",danger:"primary",success:"primary"}},loading:{size:"medium",delay:0,showOverlay:!0,inheritColor:!1,preventScrollThrough:!0},message:{},popconfirm:{confirmBtnTheme:{default:"primary",warning:"primary",danger:"primary"}},table:{expandIcon:void 0,sortIcon:void 0,filterIcon:void 0,treeExpandAndFoldIcon:void 0,hideSortTips:!1,size:"medium"},select:{clearIcon:void 0,filterable:!1},drawer:{closeOnEscKeydown:!0,closeOnOverlayClick:!0,size:"small"},tree:{folderIcon:void 0},datePicker:{firstDayOfWeek:1},steps:{checkIcon:void 0,errorIcon:void 0},tag:{closeIcon:void 0},form:{requiredMark:void 0},empty:{titleText:{maintenance:void 0,success:void 0,fail:void 0,empty:void 0,networkError:void 0},image:{maintenance:void 0,success:void 0,fail:void 0,empty:void 0,networkError:void 0}}},Pi=function(e){return e.ripple="ripple",e.expand="expand",e.fade="fade",e}(Pi||{}),wE=zg(CE,bE),_E=Symbol("configProvide");/**
 * tdesign v1.20.11
 * (c) 2026 tdesign
 * @license MIT
 */function xE(e){return e===0?0:e===1?1:2}function kE(e){if(xt(e)){for(var t=e,n,r={},a=arguments.length,o=new Array(a>1?a-1:0),l=1;l<a;l++)o[l-1]=arguments[l];if(o.length>0){var i=o[0],u=o[1];typeof i=="number"?(n=i,u&&_t(u)==="object"?r=u:r.count=n):_t(i)==="object"&&i!==null&&(r=i)}if(t.includes("|")){var c,d=t.split("|").map(function(g){return g.trim()}),s;if(typeof n=="number"?s=n:typeof((c=r)===null||c===void 0?void 0:c.count)=="number"&&(s=r.count),typeof s=="number"){var v=xE(s);v<d.length?t=d[v]:t=d[d.length-1]}else{var p=Oe(d,1),h=p[0];t=h}}if(r&&Object.keys(r).length>0){var y=/\{\s*([\w-]+)\s*\}/g;t=t.replace(y,function(g,b){return Object.prototype.hasOwnProperty.call(r,b)?String(r[b]):g})}return t}return""}var ld=K();function Gg(){var e=null;return Qe()?(e=en(_E,null),e||(e=ld)):e=ld,w(function(){var t;return((t=e)===null||t===void 0?void 0:t.value)||wE})}function At(){var e=arguments.length>0&&arguments[0]!==void 0?arguments[0]:void 0,t=arguments.length>1?arguments[1]:void 0,n=Gg(),r=w(function(){return Object.assign({},n.value[e],t)}),a=w(function(){return n.value.classPrefix}),o=function(i){for(var u=arguments.length,c=new Array(u>1?u-1:0),d=1;d<u;d++)c[d-1]=arguments[d];return $e(i)?c.length?i.apply(void 0,c):i(ot):kE.apply(void 0,[i].concat(c))};return{t:o,global:r,globalConfig:r,classPrefix:a}}/**
 * tdesign v1.20.11
 * (c) 2026 tdesign
 * @license MIT
 */function Us(e,t,n,r){if(typeof window>"u")return null;if(!window||!window.IntersectionObserver)return n(),null;var a=null;try{a=new window.IntersectionObserver(function(o){var l=o[0];l.isIntersecting&&(n(),a.unobserve(e))},{rootMargin:"0px 0px ".concat(r,"px 0px"),root:t}),a.observe(e)}catch(o){console.error(o),n()}return a}/**
 * tdesign v1.20.11
 * (c) 2026 tdesign
 * @license MIT
 */var sl=new Set,Et={warn:function(t,n){console.warn("TDesign ".concat(t," Warn: ").concat(n))},warnOnce:function(t,n){var r="TDesign ".concat(t," Warn: ").concat(n);sl.has(r)||(sl.add(r),console.warn(r))},error:function(t,n){console.error("TDesign ".concat(t," Error: ").concat(n))},errorOnce:function(t,n){var r="TDesign ".concat(t," Error: ").concat(n);sl.has(r)||(sl.add(r),console.error(r))},info:function(t,n){console.info("TDesign ".concat(t," Info: ").concat(n))}};/**
 * tdesign v1.20.11
 * (c) 2026 tdesign
 * @license MIT
 */function SE(e,t){for(var n=0;n<t.length;n++){var r=t[n];r.enumerable=r.enumerable||!1,r.configurable=!0,"value"in r&&(r.writable=!0),Object.defineProperty(e,Rh(r.key),r)}}function Yg(e,t,n){return t&&SE(e.prototype,t),Object.defineProperty(e,"prototype",{writable:!1}),e}function Zg(e,t){if(!(e instanceof t))throw new TypeError("Cannot call a class as a function")}/**
 * tdesign v1.20.11
 * (c) 2026 tdesign
 * @license MIT
 */var Xg=/^ArrowDown$/i,Jg=/^ArrowUp$/i,OE=/^ArrowLeft$/i,EE=/^ArrowRight$/i,Qg=/^Escape$/i,ql=/^Space$/i,PE=/^Enter$/i,id=/^(Shift|ShiftLeft|ShiftRight)$/i,ep=/^KeyC$/i,tp=/^(KeyA|KeyL)$/i,Gl=/^(Enter|Space)$/i;/**
 * tdesign v1.20.11
 * (c) 2026 tdesign
 * @license MIT
 */function qs(){var e=Qe();return function(t,n){var r,a;n||(n=e.slots);var o=((r=n)===null||r===void 0||(a=r.default)===null||a===void 0?void 0:a.call(r))||[];return gE(o).filter(function(l){var i;return(i=l.type.name)===null||i===void 0?void 0:i.endsWith(t)})}}var AE=Object.prototype.hasOwnProperty,Ru=function(t,n){return AE.call(t,n)},np=function(t,n){return Ru(t,n)?t[n]:void 0};function cl(e,t,n){var r,a,o,l,i=(r=(a=e.slots)[Oa(t)])===null||r===void 0?void 0:r.call(a,n);return i&&i.filter(function(u){return!Ul(u)}).length||(i=(o=(l=e.slots)[ea(t)])===null||o===void 0?void 0:o.call(l,n),i&&i.filter(function(u){return!Ul(u)}).length)?i:null}function ud(e){if([void 0,null,""].includes(e))return!0;var t=e instanceof Array?e:[e],n=t.filter(function(r){var a;return(r==null||(a=r.type)===null||a===void 0?void 0:a.toString())!=="Symbol(Comment)"});return!n.length}function DE(e,t){var n=(e==null?void 0:e.vnode.props)||{};return Ru(n,Oa(t))||Ru(n,ea(t))}var wt=function(){var t=Qe();return function(n,r){var a=Ug(r),o=Hs(r),l=pE(r),i=t.slots[Oa(n)]||t.slots[ea(n)];if(l&&i)return cl(t,n,a);if(DE(t,n)){var u,c=t.props[Oa(n)]||t.props[ea(n)],d=(u=t.type.props[n])===null||u===void 0?void 0:u.type;if((d==null?void 0:d.length)>1&&d.includes(Boolean)&&d.includes(Function)&&c===""&&!i)return o;if(c===!1||c===null)return;if(c===!0)return cl(t,n,a)||o;if($e(c))return c(ot,a);var s=[void 0,""].includes(c);return s&&i?cl(t,n,a):c}if(i)return cl(t,n,a);var v=t.props[Oa(n)]||t.props[ea(n)];return v===!1||v===null?void 0:v===!0?o:$e(v)?v(ot,a):v}},Xa=function(){var t=wt();return function(n,r){var a=Hs(r);return t(n,r)||a}},xn=function(){var t=wt();return function(n,r,a){var o=Ug(a),l=Hs(a),i=o?{params:o}:void 0,u=t(n,i),c=t(r,i),d=ud(u)?c:u;return ud(d)?l:d}},sd=function(t){return t.filter(function(n){return!Ul(n)})};function Tl(e){return e?xt(e)?e:Array.isArray(e)?sd(e).map(function(t){return Tl(t)}).filter(Boolean).join(" "):Ul(e)?"":xt(e.children)?e.children:Array.isArray(e.children)?sd(e.children).map(function(t){return Tl(t)}).filter(Boolean).join(" "):e.children&&Je(e.children)?Object.values(e.children).map(function(t){return!t||$e(t)?"":Tl(t)}).filter(Boolean).join(" "):"":""}function Se(e){var t=At("classPrefix"),n=t.classPrefix;return w(function(){return e?"".concat(n.value,"-").concat(e):n.value})}function rp(e,t,n){var r=Gg();return w(function(){var a,o=t();if(o!==void 0)return o;var l=r.value.attach;return typeof l=="string"||typeof l=="function"?l:(a=l==null?void 0:l[e])!==null&&a!==void 0?a:n})}function kn(){var e=At("classPrefix"),t=e.classPrefix;return{classPrefix:t,SIZE:w(function(){return{small:"".concat(t.value,"-size-s"),medium:"".concat(t.value,"-size-m"),large:"".concat(t.value,"-size-l"),default:"",xs:"".concat(t.value,"-size-xs"),xl:"".concat(t.value,"-size-xl"),block:"".concat(t.value,"-size-full-width")}}),STATUS:w(function(){return{loading:"".concat(t.value,"-is-loading"),loadMore:"".concat(t.value,"-is-load-more"),disabled:"".concat(t.value,"-is-disabled"),focused:"".concat(t.value,"-is-focused"),success:"".concat(t.value,"-is-success"),error:"".concat(t.value,"-is-error"),warning:"".concat(t.value,"-is-warning"),selected:"".concat(t.value,"-is-selected"),active:"".concat(t.value,"-is-active"),checked:"".concat(t.value,"-is-checked"),current:"".concat(t.value,"-is-current"),hidden:"".concat(t.value,"-is-hidden"),visible:"".concat(t.value,"-is-visible"),expanded:"".concat(t.value,"-is-expanded"),indeterminate:"".concat(t.value,"-is-indeterminate")}})}}function hn(e,t,n,r){var a=Qe(),o=a.emit,l=a.vnode,i=K(),u=function(v){for(var p,h=arguments.length,y=new Array(h>1?h-1:0),g=1;g<h;g++)y[g-1]=arguments[g];(p=Q(n))===null||p===void 0||p.apply(void 0,[v].concat(y))},c=l.props||{},d=Object.prototype.hasOwnProperty.call(c,r)||Object.prototype.hasOwnProperty.call(c,ea(r));return d?[e,function(s){o("update:".concat(r),s);for(var v=arguments.length,p=new Array(v>1?v-1:0),h=1;h<v;h++)p[h-1]=arguments[h];u.apply(void 0,[s].concat(p))}]:(i.value=t,[i,function(s){i.value=s;for(var v=arguments.length,p=new Array(v>1?v-1:0),h=1;h<v;h++)p[h-1]=arguments[h];u.apply(void 0,[s].concat(p))}])}var TE="t-display-none-element-refresh";function IE(){var e=K(0);ar(TE,e),Mo(function(){e.value+=1})}function jn(e){var t=Qe(),n=w(function(){return t.props.disabled}),r=en("formDisabled",Object.create(null));return w(function(){var a,o,l;return vt(n.value)&&n.value.length===2?n.value:Wn(e==null||(a=e.beforeDisabled)===null||a===void 0?void 0:a.value)?e.beforeDisabled.value:Wn(n.value)?n.value:Wn(e==null||(o=e.afterDisabled)===null||o===void 0?void 0:o.value)?e.afterDisabled.value:Wn((l=r.disabled)===null||l===void 0?void 0:l.value)?r.disabled.value:!1})}function $E(e,t){var n=K(),r=K(!0),a=function(){if(!(!t.value||!e.value||n.value)){r.value=!1;var l=Us(e.value,null,function(){r.value=!0},10);n.value=l}};return tt(a),t.value&&fe([t,e],a),_n(function(){var o,l;t.value&&((o=n.value)===null||o===void 0||(l=o.unobserve)===null||l===void 0||l.call(o,e.value))}),{showElement:r}}function Sn(e){var t=At("icon"),n=t.globalConfig,r={};return Object.keys(e).forEach(function(a){var o;r[a]=((o=n.value)===null||o===void 0?void 0:o[a])||e[a]}),r}var RE=Pi.expand,jE=Pi.ripple,FE=Pi.fade;function Ai(){var e=At("animation"),t=e.globalConfig,n=function(a){return w(function(){var o,l,i=t.value;return i&&!((o=i.exclude)!==null&&o!==void 0&&o.includes(a))&&((l=i.include)===null||l===void 0?void 0:l.includes(a))})};return{keepExpand:n(RE),keepRipple:n(jE),keepFade:n(FE)}}var Il=["dialog","drawer"],ME=1e3,LE=5e3,NE=1,BE=Yg(function e(){var t=this;Zg(this,e),G(this,"popupStack",{popup:new Set,dialog:new Set,message:new Set,drawer:new Set}),G(this,"zIndexStack",[]),G(this,"getNextZIndex",function(n){var r=n==="message"?Array.from(t.popupStack.message).pop()||LE:Array.from(t.popupStack.popup).pop()||ME;return r+NE}),G(this,"add",function(n){var r=t.getNextZIndex(n);return t.popupStack[n].add(r),Il.includes(n)&&t.popupStack.popup.add(r),t.zIndexStack.push(r),r}),G(this,"delete",function(n,r){t.popupStack[r].delete(n),Il.includes(r)&&t.popupStack.popup.delete(n);var a=t.zIndexStack.indexOf(n);a!==-1&&t.zIndexStack.splice(a,1)}),G(this,"isTopInteractivePopup",function(n,r){var a;if(Il.includes(n)){var o=t.zIndexStack[t.zIndexStack.length-1];return r===o}return((a=t.popupStack[n])===null||a===void 0?void 0:a.size)>1?r===Array.from(t.popupStack[n]).pop():!0}),G(this,"getLastZIndex",function(){return t.zIndexStack[t.zIndexStack.length-1]})}),Xi=new BE;function VE(e){var t=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},n=t.visible,r=t.runOnMounted,a=K(0),o=function(){a.value=Xi.add(e)},l=function(){Xi.delete(a.value,e)},i=function(){return Il.includes(e)?Xi.isTopInteractivePopup(e,a.value):!1};return fe(function(){return n==null?void 0:n.value},function(u){u?o():l()},{immediate:!0}),r&&(tt(function(){o()}),_n(function(){l()})),{zIndex:wh(a),open:o,close:l,isTopInteractivePopup:i}}function lr(e){var t=Qe(),n=w(function(){return t.props.readonly}),r=en("formReadonly",Object.create(null));return w(function(){var a,o,l;return Wn(e==null||(a=e.beforeReadonly)===null||a===void 0?void 0:a.value)?e.beforeReadonly.value:Wn(n==null?void 0:n.value)?n.value:Wn(e==null||(o=e.afterReadonly)===null||o===void 0?void 0:o.value)?e.afterReadonly.value:Wn((l=r.readonly)===null||l===void 0?void 0:l.value)?r.readonly.value:!1})}function Ho(e,t){if(!(typeof window>"u")){var n=window&&window.ResizeObserver;if(n){var r=null,a=function(){!r||!e.value||(r.unobserve(e.value),r.disconnect(),r=null)},o=function(i){r=new ResizeObserver(t),r.observe(i)};e&&fe(e,function(l){a(),l&&o(l)},{immediate:!0,flush:"post"}),_n(function(){a()})}}}function Fa(e,t){if(e){var n=Object.keys(t);n.forEach(function(r){e.style[r]=t[r]})}}var dl=200,zE=200,cd=20,ap=8,dd="skewX(-".concat(ap,"deg)"),KE="rgba(0, 0, 0, 0)",WE="rgba(0, 0, 0, 0.35)",HE=["is-active","is-disabled","is-checked","is-loading"],UE=function(t){return t?Math.ceil(t/2*Math.tan(ap*Math.PI/180)):0},fd=function(t,n){return HE.some(function(r){return t.classList.contains("".concat(n,"-").concat(r))})},qE=function(t,n){var r;if(n)return n;if(t!=null&&(r=t.dataset)!==null&&r!==void 0&&r.ripple)return t.dataset.ripple;if(t instanceof Element){var a=getComputedStyle(t).getPropertyValue("--ripple-color");if(a)return a}return WE};function GE(e,t){if(typeof document>"u"||!e)return function(){};var n=null,r=new Set,a=function(i){return n||(n=document.createElement("div")),n.className="".concat(i,"-ripple"),n},o=function(i){if(!(i.button!==0||!(e instanceof Element))){var u=t(),c=u.classPrefix,d=u.enable,s=u.rippleColor;if(!(!d||fd(e,c))){var v=qE(e,s),p=getComputedStyle(e),h=parseInt(p.borderWidth,10),y=h>0?h:0,g=a(c);g.parentNode===null&&(Fa(g,{position:"absolute",left:"".concat(0-y,"px"),top:"".concat(0-y,"px"),width:"calc(100% + ".concat(y*2,"px)"),height:"calc(100% + ".concat(y*2,"px)"),borderRadius:p.borderRadius,pointerEvents:"none",overflow:"hidden"}),e.appendChild(g));var b=document.createElement("div");b.className="".concat(c,"-ripple__inner");var C=UE(g.offsetHeight||e.offsetHeight),f=cd+C*2;Fa(b,{marginTop:"0",marginLeft:"0",right:"100%",width:"calc(100% + ".concat(f,"px)"),height:"100%",transition:"transform ".concat(dl,"ms cubic-bezier(.38, 0, .24, 1), background ").concat(dl*2,"ms linear"),transform:dd,pointerEvents:"none",position:"absolute",zIndex:"0",backgroundColor:v,opacity:"0.9"}),Array.from(e.children).forEach(function(F){var A=F;A.style.zIndex===""&&A!==g&&(A.style.zIndex="1")});var m=e.style.position?e.style.position:getComputedStyle(e).position;(m===""||m==="static")&&(e.style.position="relative"),g.insertBefore(b,g.firstChild),setTimeout(function(){b.style.transform="translateX(calc(100% - ".concat(cd+C,"px)) ").concat(dd)},0);var O=!1,k=null,P=function(){O||(O=!0,r.delete(P),b.style.backgroundColor=KE,k&&(k.disconnect(),k=null),e.removeEventListener("pointerup",P,!1),e.removeEventListener("pointerleave",P,!1),setTimeout(function(){b.remove(),g.children.length===0&&g.remove()},dl*2+100))};r.add(P),typeof MutationObserver<"u"&&(k=new MutationObserver(function(){!(e instanceof Element)||!fd(e,c)||(b.style.transition="transform ".concat(dl,"ms cubic-bezier(.38, 0, .24, 1), background ").concat(zE,"ms linear"),P())}),k.observe(e,{attributes:!0,attributeFilter:["class"]})),e.addEventListener("pointerup",P,!1),e.addEventListener("pointerleave",P,!1)}}};return e.addEventListener("pointerdown",o,!1),function(){e.removeEventListener("pointerdown",o,!1),r.forEach(function(l){return l()})}}function Gs(e,t){var n=Se(),r=Ai(),a=r.keepRipple,o;tt(function(){var l=e==null?void 0:e.value;l&&(o=GE(l,function(){return{classPrefix:n.value,enable:a.value,rippleColor:void 0}}))}),pr(function(){var l;(l=o)===null||l===void 0||l()})}function op(e,t){var n=$e(e)?w(e):K(e),r=$e(t)?w(t):K(t),a=K(),o=function(){a.value=Ei(n.value,r.value)};return tt(function(){return o()}),fe([n,r],function(){return o()}),a}function On(e,t,n,r){var a=arguments.length>4&&arguments[4]!==void 0?arguments[4]:"value",o=Qe(),l=o.emit,i=o.vnode,u=K(),c=function(h){for(var y,g=arguments.length,b=new Array(g>1?g-1:0),C=1;C<g;C++)b[C-1]=arguments[C];(y=Q(r))===null||y===void 0||y.apply(void 0,[h].concat(b))},d=i.props||{},s=Object.prototype.hasOwnProperty.call(d,"modelValue")||Object.prototype.hasOwnProperty.call(d,"model-value"),v=Object.prototype.hasOwnProperty.call(d,a)||Object.prototype.hasOwnProperty.call(d,ea(a));return s?[t,function(p){l("update:modelValue",p);for(var h=arguments.length,y=new Array(h>1?h-1:0),g=1;g<h;g++)y[g-1]=arguments[g];c.apply(void 0,[p].concat(y))}]:v?[e,function(p){l("update:".concat(a),p);for(var h=arguments.length,y=new Array(h>1?h-1:0),g=1;g<h;g++)y[g-1]=arguments[g];c.apply(void 0,[p].concat(y))}]:(u.value=n,[u,function(p){u.value=p;for(var h=arguments.length,y=new Array(h>1?h-1:0),g=1;g<h;g++)y[g-1]=arguments[g];c.apply(void 0,[p].concat(y))}])}function vd(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(e);t&&(r=r.filter(function(a){return Object.getOwnPropertyDescriptor(e,a).enumerable})),n.push.apply(n,r)}return n}function hd(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?vd(Object(n),!0).forEach(function(r){G(e,r,n[r])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):vd(Object(n)).forEach(function(r){Object.defineProperty(e,r,Object.getOwnPropertyDescriptor(n,r))})}return e}function YE(e){var t=e.data,n=e.container,r=e.fixedHeight,a=r===void 0?!1:r,o=e.lineHeight,l=o===void 0?30:o,i=e.bufferSize,u=i===void 0?20:i,c=e.threshold,d=c===void 0?100:c,s=mr({visibleData:[],cachedHeight:[],cachedScrollY:[]}),v=w(function(){return t.value.length>d}),p=K(0),h=new Map,y=0,g=0,b=0,C=0,f=0,m=0,O=function(){t.value.forEach(function(x,_){x.$index=_,a&&(s.cachedScrollY[_]=_*l)}),a||(s.cachedScrollY[t.value.length-1]=void 0)};O();var k=w(function(){var S=s.cachedHeight,x=S.length;if(x){var _=S.reduce(function(I,$){return I+$||l},0);if(S.length===t.value.length)return _;var R=_/S.length;return _+(t.value.length-S.length)*R}return v.value?t.value.length*l:0}),P=w(function(){var S=s.visibleData,x=S[0];return x?S.length===1?0:s.cachedScrollY[x.$index]:0}),F=function(){m=Math.min(f+y+u*2,t.value.length),s.visibleData=t.value.slice(f,m)},A=function(){var x,_=h.get(b);if(_){var R=_==null||(x=_.getBoundingClientRect())===null||x===void 0?void 0:x.height;s.cachedScrollY[b]=n.value.scrollTop-C,s.cachedHeight[b]=R;for(var I=b+1;I<=(($=s.visibleData[s.visibleData.length-1])===null||$===void 0?void 0:$.$index);I++){var $,L=h.get(I),B=(L==null?void 0:L.getBoundingClientRect())||{},U=B.height;s.cachedHeight[I]=U;var q=s.cachedScrollY[I-1]+s.cachedHeight[I-1];s.cachedScrollY.splice(I,1,q)}for(var H=b-1;H>=((N=s.visibleData[0])===null||N===void 0?void 0:N.$index);H--){var N,W=h.get(H),z=(W==null?void 0:W.getBoundingClientRect())||{},V=z.height;s.cachedHeight[H]=V;var Y=s.cachedScrollY[H+1]-s.cachedHeight[H];s.cachedScrollY.splice(H,1,Y)}if(s.cachedScrollY[0]>0){for(var J=s.cachedScrollY[0],ee=Math.min(m,t.value.length),X=0;X<ee;X++)s.cachedScrollY.splice(X,1,s.cachedScrollY[X]-J);var oe=s.cachedScrollY[b-1]?s.cachedScrollY[b-1]+C:C;n.value.scrollTop=oe,g=oe}if(s.cachedScrollY[f]<0){var te=s.cachedHeight.slice(0,Math.max(0,b)).reduce(function(ve,he){return ve+he},0)+C;n.value.scrollTop=te,g=te,te===0&&(b=0,C=0)}Mt(function(){var ve=n.value,he=ve.scrollTop,ce=ve.scrollHeight,ge=ve.clientHeight;if(he+ge===ce)for(var Ie=m-1;Ie>=f;Ie--)Ie===m-1?s.cachedScrollY.splice(Ie,1,ce.value-s.cachedHeight[Ie]):s.cachedScrollY.splice(Ie,1,s.cachedScrollY[Ie+1]-s.cachedHeight[Ie])})}},E=function(){if(v.value){var x=n.value.scrollTop,_=x-g;g=x,_+=C;var R=b;if(_){if(_>=0){for(;R<t.value.length&&_>(s.cachedHeight[R]||l);)s.cachedHeight[R]||(s.cachedHeight[R]=l),_-=s.cachedHeight[R],R++;R>=t.value.length?(b=t.value.length-1,C=0):(b=R,C=_);var I=n.value,$=I.clientHeight,L=I.scrollHeight;x+$===L&&(b=t.value.length-y+1),f<=b-u&&(f=Math.min(t.value.length-y,b-u),f<0&&(f=0))}else{for(;_<0;)R--,s.cachedHeight[R]||(s.cachedHeight[R]=l),_+=s.cachedHeight[R];R<0?(b=0,C=0):(b=R,C=_),A(),f>b-u&&(f=Math.max(0,b-u))}F()}}};!a&&fe(p,A,{flush:"post"});var T=function(){v.value&&p.value++};fe(t,function(){O(),s.visibleData=[],s.cachedScrollY=[],s.cachedHeight=[],g=0,b=0,C=0,f=0,h.clear(),t.value.length<=d?s.visibleData=t.value:F(),n.value&&(n.value.scrollTop=0)});var j=!1,D=function(){j&&(y=Math.ceil(n.value.offsetHeight/l),F())};return tt(function(){if(!(!window||!window.IntersectionObserver)){var S=new window.IntersectionObserver(function(x){var _=x[0];(_.isIntersecting||_.intersectionRatio)&&(j=!0,v.value&&D(),S.unobserve(n.value))});n.value&&S.observe(n.value)}}),hd(hd({trs:h,scrollHeight:k},Ke(s)),{},{translateY:P,handleScroll:E,handleRowMounted:T,refreshContainer:D,fixedHeight:a,calculateScrollY:A})}function ZE(e,t){var n,r,a=K([]),o=K((((n=t.value.data)===null||n===void 0?void 0:n.length)||0)*(((r=t.value.scroll)===null||r===void 0?void 0:r.rowHeight)||50)),l=K(0),i=[],u=K(0),c=K(0),d=K([0,15]),s=w(function(){var O,k,P=t.value.scroll;return P?{bufferSize:P.bufferSize||10,isFixedRowHeight:(O=P.isFixedRowHeight)!==null&&O!==void 0?O:!1,rowHeight:P.rowHeight||47,threshold:P.threshold||100,type:P.type,fixedRows:(k=P.fixedRows)!==null&&k!==void 0?k:[0,0]}:{}}),v=w(function(){var O=t.value.data;return s.value.type==="virtual"&&s.value.threshold<O.length});function p(){for(var O,k,P=(O=(k=e.value)===null||k===void 0?void 0:k.scrollTop)!==null&&O!==void 0?O:0,F=s.value.fixedRows[0],A=[],E=0,T=-1,j=-1,D=0,S=0,x=t.value.data.length;S<x;S++){var _,R=(_=i[S])!==null&&_!==void 0?_:s.value.rowHeight;if(D=D+R,D>P&&T===-1&&(T=S,T-s.value.bufferSize>0&&(E=D-R-il(A))),T===-1&&(A.push(R),A.length>s.value.bufferSize&&A.shift()),j===-1&&(D>u.value+P||S===t.value.data.length-1)&&(j=S),T!==-1&&j!==-1)break}var I=Au([T-s.value.bufferSize,0]),$=Du([j+s.value.bufferSize,t.value.data.length]),L=il(i.slice(0,Math.min(I,F)));return{startIndex:I,endIndex:$,translateY:E-L}}var h=zs(function(){var O=p(),k=O.startIndex,P=O.endIndex,F=O.translateY,A=s.value.fixedRows,E=Oe(A,2),T=E[0],j=E[1],D=T?t.value.data.slice(0,T):[];T&&k<T&&(D=D.slice(0,k));var S=j?t.value.data.slice(t.value.data.length-j):[],x=P-t.value.data.length+1+(j??0);j&&x>0&&(S=S.slice(x)),d.value.join()!==[k,P].join()&&k>=0&&(o.value=F,a.value=D.concat(t.value.data.slice(k,P),S),d.value=[k,P])},100),y=function(k){var P;if(!(!v.value||!k||s.value.isFixedRowHeight||!e.value)){var F=((P=k.ref.value)===null||P===void 0?void 0:P.getBoundingClientRect().height)||s.value.rowHeight,A=k.data.VIRTUAL_SCROLL_INDEX;if(i[A]!==F){var E=F-i[A];i[A]=F,l.value=l.value+E}}},g=function(){v.value&&h()},b=function(k){var P=Oe(k,1),F=P[0].contentRect;if(!t.value.preventResizeRefresh){var A=16;Math.abs(F.width-c.value)>A&&e.value&&(e.value.scrollTop=0,o.value=0),c.value=F.width,u.value=F.height}},C=function(k){k.forEach(function(P,F){P.VIRTUAL_SCROLL_INDEX=F})},f=function(k){var P=k.index,F=k.top,A=F===void 0?0:F,E=k.behavior,T=il(i.slice(0,P+1))-A;e.value.scrollTo({top:T,behavior:E||"auto"})},m=function(k){if(f(k),!s.value.isFixedRowHeight)var P,F=(P=k.time)!==null&&P!==void 0?P:60,A=setTimeout(function(){f(k),clearTimeout(A)},F)};return Ho(w(function(){return v.value?e.value:void 0}),b),fe(function(){return[_e(t.value.data),s.value,v.value,e.value]},function(){if(!(!v.value||!e.value)){var O=t.value.data;if(C(O),u.value=e.value.getBoundingClientRect().height,i.length!==t.value.data.length){var k=Array.from(i);k.length=t.value.data.length,k.fill(s.value.rowHeight||47),i=k}l.value=il(i),d.value=[0,0],h()}},{immediate:!0}),fe(function(){return u.value},function(){h()}),{visibleData:a,translateY:o,scrollHeight:l,isVirtualScroll:v,handleScroll:g,handleRowMounted:y,scrollToElement:m}}function gd(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(e);t&&(r=r.filter(function(a){return Object.getOwnPropertyDescriptor(e,a).enumerable})),n.push.apply(n,r)}return n}function XE(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?gd(Object(n),!0).forEach(function(r){G(e,r,n[r])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):gd(Object(n)).forEach(function(r){Object.defineProperty(e,r,Object.getOwnPropertyDescriptor(n,r))})}return e}function Or(e,t){return w(function(){var n=XE({},e);return Object.keys(t??{}).forEach(function(r){var a=e==null?void 0:e[r],o=t==null?void 0:t[r];typeof a=="function"&&typeof o=="function"?n[r]=function(){try{o.apply(void 0,arguments)}catch(l){console.warn("[useEventForward]: Error in component callback for ".concat(String(r),":"),l)}try{a.apply(void 0,arguments)}catch(l){console.warn("[useEventForward]: Error in self defined callback for ".concat(String(r),":"),l)}}:typeof o=="function"&&(n[r]=o)}),n})}/**
 * tdesign v1.20.11
 * (c) 2026 tdesign
 * @license MIT
 */function JE(e,t){if(e==null)return{};var n={};for(var r in e)if({}.hasOwnProperty.call(e,r)){if(t.indexOf(r)!==-1)continue;n[r]=e[r]}return n}function Kr(e,t){if(e==null)return{};var n,r,a=JE(e,t);if(Object.getOwnPropertySymbols){var o=Object.getOwnPropertySymbols(e);for(r=0;r<o.length;r++)n=o[r],t.indexOf(n)===-1&&{}.propertyIsEnumerable.call(e,n)&&(a[n]=e[n])}return a}/**
 * tdesign v1.20.11
 * (c) 2026 tdesign
 * @license MIT
 */function ju(e){var t={};return Object.keys(e).forEach(function(n){(!rr(e[n])||K2(e[n]))&&(t[n]=e[n])}),t}function Ma(){if(typeof navigator>"u"||!navigator)return Number.MAX_SAFE_INTEGER;var e=navigator,t=e.userAgent,n=t.indexOf("compatible")>-1&&t.indexOf("MSIE")>-1,r=t.indexOf("Trident")>-1&&t.indexOf("rv:11.0")>-1;if(n){var a=/MSIE (\d+\.\d+);/,o=t.match(a);if(!o)return-1;var l=parseFloat(o[1]);return l<7?6:l}return r?11:Number.MAX_SAFE_INTEGER}function po(e,t){var n=Un(t);if(!e||e.length===0)return n?{length:0,characters:e}:0;for(var r=0,a=0;a<e.length;a++){var o=0;if(e.charCodeAt(a)>127?o=2:o=1,n&&r+o>t)return{length:r,characters:e.slice(0,a)};r+=o}return n?{length:r,characters:e}:r}function QE(e){return _e(e??"").length}function eP(e,t,n){return _e("").slice().length===t?n||"":_e(e??"").slice(0,t).join("")}function tP(){var e;if(typeof window>"u")return!1;var t=(e=window)===null||e===void 0||(e=e.navigator)===null||e===void 0?void 0:e.userAgent;return/Safari/.test(t)&&!/Chrome/.test(t)}/**
 * tdesign v1.20.11
 * (c) 2026 tdesign
 * @license MIT
 */function pd(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(e);t&&(r=r.filter(function(a){return Object.getOwnPropertyDescriptor(e,a).enumerable})),n.push.apply(n,r)}return n}function fl(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?pd(Object(n),!0).forEach(function(r){G(e,r,n[r])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):pd(Object(n)).forEach(function(r){Object.defineProperty(e,r,Object.getOwnPropertyDescriptor(n,r))})}return e}function nP(e){var t,n,r,a={};if(!(!e||typeof window>"u")){var o=(t=(n=window).getComputedStyle)===null||t===void 0?void 0:t.call(n,e),l=(o==null?void 0:o.color)||"",i=(o==null?void 0:o.fontSize)||"12px",u=(r=window)===null||r===void 0||(r=r.navigator)===null||r===void 0?void 0:r.userAgent,c=/Safari/.test(u)&&!/Chrome/.test(u),d=/(?=.*iPhone)[?=.*MicroMessenger]/.test(u)&&!/Chrome/.test(u),s=/(?=.*iPad)[?=.*MicroMessenger]/.test(u)&&!/Chrome/.test(u);if((c||d||s)&&(a={transformOrigin:"0px 0px",transform:"scale(".concat(parseInt(i,10)/12,")")}),l&&Ma()>11){var v=l.match(/[\d.]+/g),p=v?"rgba(".concat(v[0],", ").concat(v[1],", ").concat(v[2],", 0)"):"";Fa(e,fl(fl({},a),{},{background:"conic-gradient(from 90deg at 50% 50%,".concat(p," 0deg, ").concat(l," 360deg)")}))}else Fa(e,fl(fl({},a),{},{background:""}))}}var rP=ae({name:"TLoadingGradient",setup:function(){var t=Se(),n=K();return tt(function(){Mt(function(){nP(n.value)})}),function(){var r="".concat(t.value,"-loading__gradient"),a=[r,"".concat(t.value,"-icon-loading")];return M("svg",{class:a,viewBox:"0 0 12 12",version:"1.1",width:"1em",height:"1em",xmlns:"http://www.w3.org/2000/svg"},[M("foreignObject",{x:"0",y:"0",width:"12",height:"12"},[M("div",{class:"".concat(r,"-conic"),ref:n},null)])])}}});/**
 * tdesign v1.20.11
 * (c) 2026 tdesign
 * @license MIT
 */var aP={attach:{type:[String,Function],default:""},content:{type:[String,Function]},default:{type:[String,Function]},delay:{type:Number,default:void 0},fullscreen:Boolean,indicator:{type:[Boolean,Function],default:!0},inheritColor:{type:Boolean,default:void 0},loading:{type:Boolean,default:!0},preventScrollThrough:{type:Boolean,default:void 0},showOverlay:{type:Boolean,default:void 0},size:{type:String,default:void 0},text:{type:[String,Function]},zIndex:{type:Number}};/**
 * tdesign v1.20.11
 * (c) 2026 tdesign
 * @license MIT
 */var oP=function(){return{name:Se("loading"),centerClass:Se("loading--center"),fullscreenClass:Se("loading__fullscreen"),lockClass:Se("loading--lock"),overlayClass:Se("loading__overlay"),relativeClass:Se("loading__parent"),fullClass:Se("loading--full"),inheritColorClass:Se("loading--inherit-color")}},Fu=ae({name:"TLoading",inheritAttrs:!1,props:aP,setup:function(t,n){var r=n.slots,a=n.attrs,o=K(!1),l=oP(),i=l.name,u=l.centerClass,c=l.fullscreenClass,d=l.lockClass,s=l.overlayClass,v=l.relativeClass,p=l.fullClass,h=l.inheritColorClass,y=Se(),g=wt(),b=xn(),C=kn(),f=C.SIZE,m=At("loading"),O=m.globalConfig,k=w(function(){var N;return(N=t.delay)!==null&&N!==void 0?N:O.value.delay}),P=w(function(){var N;return(N=t.size)!==null&&N!==void 0?N:O.value.size}),F=w(function(){var N;return(N=t.zIndex)!==null&&N!==void 0?N:O.value.zIndex}),A=w(function(){var N;return(N=t.showOverlay)!==null&&N!==void 0?N:O.value.showOverlay}),E=w(function(){var N;return(N=t.inheritColor)!==null&&N!==void 0?N:O.value.inheritColor}),T=w(function(){var N;return(N=t.preventScrollThrough)!==null&&N!==void 0?N:O.value.preventScrollThrough}),j=function(){o.value=!1;var W=setTimeout(function(){o.value=!0,clearTimeout(W)},k.value)},D=op(function(){return t.attach}),S=w(function(){return!!(!k.value||k.value&&o.value)}),x=w(function(){var N={};return F.value!==void 0&&(N.zIndex=F.value),["small","medium","large"].includes(P.value)||(N["font-size"]=P.value),N}),_=w(function(){return!!(t.default||r.default||t.content||r.content)}),R=w(function(){return T.value&&t.fullscreen}),I=w(function(){return!!(t.text||r.text)}),$=w(function(){return _.value&&t.loading&&S.value}),L=w(function(){return t.fullscreen&&t.loading&&S.value}),B=w(function(){return t.attach&&t.loading&&S.value}),U=w(function(){var N=[u.value,np(f.value,P.value),G({},h.value,E.value)],W=[i.value,c.value,u.value,s.value];return{baseClasses:N,attachClasses:N.concat([i.value,p.value,G({},s.value,A.value)]),withContentClasses:N.concat([i.value,p.value,G({},s.value,A.value)]),fullScreenClasses:W,normalClasses:N.concat([i.value])}}),q=Ke(t),H=q.loading;return fe([H],function(N){var W=Oe(N,1),z=W[0];z?(j(),R.value&&Iu(document.body,d.value)):R.value&&$u(document.body,d.value)}),tt(function(){k.value&&j()}),function(){var N=U.value,W=N.fullScreenClasses,z=N.baseClasses,V=N.withContentClasses,Y=N.attachClasses,J=N.normalClasses,ee=M(rP,null,null),X=H.value&&g("indicator",ee),oe=I.value&&M("div",{class:"".concat(y.value,"-loading__text")},[g("text")]);return t.fullscreen?!L.value||!t.loading?null:M(Bl,{disabled:!t.attach||!D.value,to:D.value},{default:function(){return[M("div",Te({class:W,style:x.value},a),[M("div",{class:z},[X,oe])])]}}):_.value?M("div",Te({class:v.value},a),[b("default","content"),$.value&&M("div",{class:V,style:x.value},[X,oe])]):t.attach?!B.value||!H.value?null:M(Bl,{disabled:!t.attach||!D.value,to:D.value},{default:function(){return[M("div",Te({class:Y,style:x.value},a),[X,oe])]}}):H.value?M("div",Te({class:J,style:x.value},a),[X,oe]):null}}});/**
 * tdesign v1.20.11
 * (c) 2026 tdesign
 * @license MIT
 */function md(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(e);t&&(r=r.filter(function(a){return Object.getOwnPropertyDescriptor(e,a).enumerable})),n.push.apply(n,r)}return n}function yd(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?md(Object(n),!0).forEach(function(r){G(e,r,n[r])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):md(Object(n)).forEach(function(r){Object.defineProperty(e,r,Object.getOwnPropertyDescriptor(n,r))})}return e}var ka=null;function lP(e){var t=zg({fullscreen:!1,attach:"body",loading:!0,preventScrollThrough:!0},e);return t}function bd(e,t){var n=lP(e);if(n.fullscreen&&ka)return ka;var r=K(""),a=K(""),o=ae({setup:function(){var v=mr(n);r.value=Se("loading__parent--relative").value,a.value=Se("loading--lock").value;var p=At("loading"),h=p.globalConfig;return function(){return ot(Fu,yd(yd({},h.value),v))}}}),l=Ei(n.fullscreen?"body":n.attach),i=M(o);(t??Do._context)&&(i.appContext=t??Do._context);var u=document.createElement("div");Vl(i,u);var c=n.preventScrollThrough&&n.fullscreen;c&&Iu(document.body,a.value),l?Iu(l,r.value):console.error("attach is not exist");var d={hide:function(){$u(l,r.value),$u(document.body,a.value),Vl(null,u),u.remove()}};return d}function lp(e,t){if(e===!0)return ka=bd({fullscreen:!0,loading:!0,attach:"body",preventScrollThrough:!0},t),ka;if(e===!1){var n;(n=ka)===null||n===void 0||n.hide(),ka=null;return}return bd(e)}var Do=lp;Do.install=function(e){e.config.globalProperties.$loading=lp,Do._context=e._context};/**
 * tdesign v1.20.11
 * (c) 2026 tdesign
 * @license MIT
 */var Mu=Symbol("TdLoading"),Cd=function(t,n){var r=n.modifiers,a=r.fullscreen,o=r.inheritColor,l={attach:function(){return t},fullscreen:a??!1,inheritColor:o??!1,loading:n.value};Je(n.value)&&H2(n.value,function(i,u){l[u]=i}),t[Mu]={options:l,instance:Do(l)}},iP={mounted:function(t,n){n.value&&Cd(t,n)},updated:function(t,n){var r=t[Mu],a=n.value,o=n.oldValue;if(!Vs(a,o)){var l,i=(l=a==null?void 0:a.loading)!==null&&l!==void 0?l:a;i?Cd(t,n):r==null||r.instance.hide()}},unmounted:function(t){var n;(n=t[Mu])===null||n===void 0||n.instance.hide()}};/**
 * tdesign v1.20.11
 * (c) 2026 tdesign
 * @license MIT
 */var Uo=Ct(Fu,Fu.name,{name:"loading",comp:iP});/**
 * tdesign v1.20.11
 * (c) 2026 tdesign
 * @license MIT
 */var uP={block:Boolean,content:{type:[String,Function]},default:{type:[String,Function]},disabled:{type:Boolean,default:void 0},form:{type:String,default:void 0},ghost:Boolean,href:{type:String,default:""},icon:{type:Function},loading:Boolean,loadingProps:{type:Object},shape:{type:String,default:"rectangle",validator:function(t){return t?["rectangle","square","round","circle"].includes(t):!0}},size:{type:String,default:"medium",validator:function(t){return t?["extra-small","small","medium","large"].includes(t):!0}},suffix:{type:Function},tag:{type:String,validator:function(t){return t?["button","a","div"].includes(t):!0}},theme:{type:String,validator:function(t){return t?["default","primary","danger","warning","success"].includes(t):!0}},type:{type:String,default:"button",validator:function(t){return t?["submit","reset","button"].includes(t):!0}},variant:{type:String,default:"base",validator:function(t){return t?["base","outline","dashed","text"].includes(t):!0}},onClick:Function};/**
 * tdesign v1.20.11
 * (c) 2026 tdesign
 * @license MIT
 */function wd(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(e);t&&(r=r.filter(function(a){return Object.getOwnPropertyDescriptor(e,a).enumerable})),n.push.apply(n,r)}return n}function vl(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?wd(Object(n),!0).forEach(function(r){G(e,r,n[r])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):wd(Object(n)).forEach(function(r){Object.defineProperty(e,r,Object.getOwnPropertyDescriptor(n,r))})}return e}var sP=ae({name:"TButton",props:uP,setup:function(t,n){var r=n.attrs,a=n.slots,o=wt(),l=xn(),i=Se("button"),u=kn(),c=u.STATUS,d=u.SIZE,s=K();Gs(s);var v=jn(),p=function(b){b.preventDefault(),b.stopPropagation()},h=w(function(){var g=t.theme,b=t.variant;return g||(b==="base"?"primary":"default")}),y=w(function(){return["".concat(i.value),"".concat(i.value,"--variant-").concat(t.variant),"".concat(i.value,"--theme-").concat(h.value),"".concat(i.value,"--shape-").concat(t.shape),G(G(G(G(G({},d.value[t.size],t.size!=="medium"),c.value.disabled,v.value),c.value.loading,t.loading),"".concat(i.value,"--ghost"),t.ghost),d.value.block,t.block)]});return function(){var g=l("default","content"),b=t.loading?M(Uo,vl({inheritColor:!0},t.loadingProps),null):o("icon"),C=b&&!g,f=t.suffix||a.suffix?M("span",{class:"".concat(i.value,"__suffix")},[o("suffix")]):null;g=g?M("span",{class:"".concat(i.value,"__text")},[g]):"",b&&(g=[b,g]),f&&(g=[g].concat(f));var m=function(){return!t.tag&&t.href?"a":t.tag||"button"},O=m(),k=O==="button",P=t.loading||!k&&v.value,F={class:[].concat(_e(y.value),[G({},"".concat(i.value,"--icon-only"),C)]),type:t.type,disabled:k?v.value:void 0,"aria-disabled":t.loading||!k&&v.value||void 0,href:t.href,tabindex:v.value?k?void 0:"-1":"0",form:t.form};return ot(O,vl(vl(vl({ref:s},r),F),{},{onClick:P?p:t.onClick}),[g])}}});/**
 * tdesign v1.20.11
 * (c) 2026 tdesign
 * @license MIT
 */var on=Ct(sP);function To(e){"@babel/helpers - typeof";return To=typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?function(t){return typeof t}:function(t){return t&&typeof Symbol=="function"&&t.constructor===Symbol&&t!==Symbol.prototype?"symbol":typeof t},To(e)}function cP(e,t){if(To(e)!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var r=n.call(e,t);if(To(r)!="object")return r;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}function dP(e){var t=cP(e,"string");return To(t)=="symbol"?t:t+""}function kt(e,t,n){return(t=dP(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function _d(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(e);t&&(r=r.filter(function(a){return Object.getOwnPropertyDescriptor(e,a).enumerable})),n.push.apply(n,r)}return n}function xd(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?_d(Object(n),!0).forEach(function(r){kt(e,r,n[r])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):_d(Object(n)).forEach(function(r){Object.defineProperty(e,r,Object.getOwnPropertyDescriptor(n,r))})}return e}var kd=e=>{var t=["clipRule","fillRule","maskType","strokeLinecap","strokeWidth"];return t.includes(e)?e.replace(/([a-z0-9]|(?=[A-Z]))([A-Z])/g,"$1-$2").toLowerCase():e},fP=(e,t)=>{var n=e.split(".")[1],r=/^overlapMask(Id|Url)_(.+)$/.exec(n);if(r){var a="".concat(t.overlapMaskPrefix,"-overlap-").concat(r[2]);return r[1]==="Url"?"url(#".concat(a,")"):a}return t[n]},ip=(e,t)=>{var n={};if(e.attrs)for(var[r,a]of Object.entries(e.attrs))typeof a=="string"&&a.startsWith("props.")?n[kd(r)]=fP(a,t):n[kd(r)]=a;e.tag==="svg"&&(n.class=t.class,n.style=t.style,n.onClick=t.onClick);var o=e.children?e.children.map(l=>ip(l,t)):[];return ot(e.tag,n,o)},Dt=(e,t)=>{var n="t-icon-".concat(t.iconId,"-instance-").concat(t.overlapMaskInstanceId);return ip(e,xd(xd({},t),{},{overlapMaskPrefix:n}))},vP="t",hP={classPrefix:vP};function gP(){var{classPrefix:e}=hP;return{SIZE:{default:"",xs:"".concat(e,"-size-xs"),small:"".concat(e,"-size-s"),medium:"".concat(e,"-size-m"),large:"".concat(e,"-size-l"),xl:"".concat(e,"-size-xl"),block:"".concat(e,"-size-full-width")},STATUS:{loading:"".concat(e,"-is-loading"),disabled:"".concat(e,"-is-disabled"),focused:"".concat(e,"-is-focused"),success:"".concat(e,"-is-success"),error:"".concat(e,"-is-error"),warning:"".concat(e,"-is-warning"),selected:"".concat(e,"-is-selected"),active:"".concat(e,"-is-active"),checked:"".concat(e,"-is-checked"),current:"".concat(e,"-is-current"),hidden:"".concat(e,"-is-hidden"),visible:"".concat(e,"-is-visible"),expanded:"".concat(e,"-is-expanded"),indeterminate:"".concat(e,"-is-indeterminate")}}}function Tt(e){var t=gP().SIZE,n=w(()=>e.value in t?t[e.value]:""),r=w(()=>e.value===void 0||e.value in t?{}:{fontSize:e.value});return{style:r,className:n}}function Sd(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(e);t&&(r=r.filter(function(a){return Object.getOwnPropertyDescriptor(e,a).enumerable})),n.push.apply(n,r)}return n}function Od(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?Sd(Object(n),!0).forEach(function(r){kt(e,r,n[r])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):Sd(Object(n)).forEach(function(r){Object.defineProperty(e,r,Object.getOwnPropertyDescriptor(n,r))})}return e}var pP={tag:"svg",attrs:{fill:"none",viewBox:"0 0 24 24",width:"1em",height:"1em"},children:[{tag:"defs",attrs:{},children:[{tag:"mask",attrs:{id:"props.overlapMaskId_fill1",maskUnits:"userSpaceOnUse",maskContentUnits:"userSpaceOnUse","mask-type":"luminance",x:"0",y:"0",width:"24",height:"24"},children:[{tag:"rect",attrs:{x:"0",y:"0",width:"24",height:"24",fill:"#fff"}},{tag:"path",attrs:{stroke:"#000",d:"M21 3H3V21L21 21V3Z",strokeLinecap:"square",strokeWidth:"props.strokeWidth",fill:"none"}},{tag:"path",attrs:{stroke:"#000",d:"M12 7.5V12M12 12V16.5M12 12H16.5M12 12L7.5 12",strokeLinecap:"square",strokeWidth:"props.strokeWidth",fill:"none"}}]}]},{tag:"g",attrs:{id:"add-rectangle"},children:[{tag:"path",attrs:{id:"fill1",fill:"props.fillColor1",d:"M21 3H3V21L21 21V3Z",mask:"props.overlapMaskUrl_fill1"}},{tag:"path",attrs:{id:"stroke1",stroke:"props.strokeColor1",d:"M21 3H3V21L21 21V3Z",strokeLinecap:"square",strokeWidth:"props.strokeWidth"}},{tag:"path",attrs:{id:"stroke2",stroke:"props.strokeColor2",d:"M12 7.5V12M12 12V16.5M12 12H16.5M12 12L7.5 12",strokeLinecap:"square",strokeWidth:"props.strokeWidth"}}]}]},mP=ae({name:"AddRectangleIcon",props:{size:{type:String},onClick:{type:Function},fillColor:{type:[Array,String]},strokeColor:{type:[Array,String]},strokeWidth:{type:Number}},setup(e,t){var n,r,{attrs:a}=t,o=Pt,l=o?o():"".concat((n=(r=Qe())===null||r===void 0?void 0:r.uid)!==null&&n!==void 0?n:"unknown"),i=l.replace(/[^a-zA-Z0-9_]/g,""),u=w(()=>e.size),c=w(()=>e.strokeColor?Array.isArray(e.strokeColor)?e.strokeColor[0]:e.strokeColor:"currentColor"),d=w(()=>{var f;return e.strokeColor?Array.isArray(e.strokeColor)?(f=e.strokeColor[1])!==null&&f!==void 0?f:e.strokeColor[0]:e.strokeColor:"currentColor"}),s=w(()=>e.fillColor?Array.isArray(e.fillColor)?e.fillColor[0]:e.fillColor:"transparent"),v=w(()=>{var f;return e.fillColor?Array.isArray(e.fillColor)?(f=e.fillColor[1])!==null&&f!==void 0?f:e.fillColor[0]:e.fillColor:"transparent"}),p=w(()=>e.fillColor?Array.isArray(e.fillColor)?e.fillColor[0]:e.fillColor:"currentColor"),{className:h,style:y}=Tt(u),g=w(()=>["t-icon","t-icon-add-rectangle",h.value]),b=w(()=>Od(Od({fill:"none"},y.value),a.style)),C=w(()=>({class:g.value,style:b.value,onClick:f=>{var m;return(m=e.onClick)===null||m===void 0?void 0:m.call(e,{e:f})},strokeColor1:c.value,strokeColor2:d.value,fillColor1:s.value,fillColor2:v.value,strokeWidth:e.strokeWidth||2,filledColor:p.value,iconId:"add-rectangle",overlapMaskInstanceId:i}));return()=>Dt(pP,C.value)}});function Ed(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(e);t&&(r=r.filter(function(a){return Object.getOwnPropertyDescriptor(e,a).enumerable})),n.push.apply(n,r)}return n}function Pd(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?Ed(Object(n),!0).forEach(function(r){kt(e,r,n[r])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):Ed(Object(n)).forEach(function(r){Object.defineProperty(e,r,Object.getOwnPropertyDescriptor(n,r))})}return e}var yP={tag:"svg",attrs:{fill:"none",viewBox:"0 0 24 24",width:"1em",height:"1em"},children:[{tag:"g",attrs:{id:"add"},children:[{tag:"path",attrs:{id:"stroke1",stroke:"props.strokeColor1",d:"M12 5L12 19M19 12L5 12",strokeLinecap:"square",strokeWidth:"props.strokeWidth"}}]}]},bP=ae({name:"AddIcon",props:{size:{type:String},onClick:{type:Function},fillColor:{type:[Array,String]},strokeColor:{type:[Array,String]},strokeWidth:{type:Number}},setup(e,t){var n,r,{attrs:a}=t,o=Pt,l=o?o():"".concat((n=(r=Qe())===null||r===void 0?void 0:r.uid)!==null&&n!==void 0?n:"unknown"),i=l.replace(/[^a-zA-Z0-9_]/g,""),u=w(()=>e.size),c=w(()=>e.strokeColor?Array.isArray(e.strokeColor)?e.strokeColor[0]:e.strokeColor:"currentColor"),d=w(()=>{var f;return e.strokeColor?Array.isArray(e.strokeColor)?(f=e.strokeColor[1])!==null&&f!==void 0?f:e.strokeColor[0]:e.strokeColor:"currentColor"}),s=w(()=>e.fillColor?Array.isArray(e.fillColor)?e.fillColor[0]:e.fillColor:"transparent"),v=w(()=>{var f;return e.fillColor?Array.isArray(e.fillColor)?(f=e.fillColor[1])!==null&&f!==void 0?f:e.fillColor[0]:e.fillColor:"transparent"}),p=w(()=>e.fillColor?Array.isArray(e.fillColor)?e.fillColor[0]:e.fillColor:"currentColor"),{className:h,style:y}=Tt(u),g=w(()=>["t-icon","t-icon-add",h.value]),b=w(()=>Pd(Pd({fill:"none"},y.value),a.style)),C=w(()=>({class:g.value,style:b.value,onClick:f=>{var m;return(m=e.onClick)===null||m===void 0?void 0:m.call(e,{e:f})},strokeColor1:c.value,strokeColor2:d.value,fillColor1:s.value,fillColor2:v.value,strokeWidth:e.strokeWidth||2,filledColor:p.value,iconId:"add",overlapMaskInstanceId:i}));return()=>Dt(yP,C.value)}});function Ad(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(e);t&&(r=r.filter(function(a){return Object.getOwnPropertyDescriptor(e,a).enumerable})),n.push.apply(n,r)}return n}function Dd(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?Ad(Object(n),!0).forEach(function(r){kt(e,r,n[r])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):Ad(Object(n)).forEach(function(r){Object.defineProperty(e,r,Object.getOwnPropertyDescriptor(n,r))})}return e}var CP={tag:"svg",attrs:{fill:"none",viewBox:"0 0 24 24",width:"1em",height:"1em"},children:[{tag:"defs",attrs:{},children:[{tag:"mask",attrs:{id:"props.overlapMaskId_stroke1",maskUnits:"userSpaceOnUse",maskContentUnits:"userSpaceOnUse","mask-type":"luminance",x:"0",y:"0",width:"24",height:"24"},children:[{tag:"rect",attrs:{x:"0",y:"0",width:"24",height:"24",fill:"#fff"}},{tag:"path",attrs:{stroke:"#000",d:"M20.9996 21L3 3",strokeLinecap:"square",strokeWidth:"props.strokeWidth",fill:"none"}}]}]},{tag:"g",attrs:{id:"browse-off"},children:[{tag:"path",attrs:{id:"stroke1",stroke:"props.strokeColor1",d:"M13.1758 8.17578C14.4396 8.56376 15.4368 9.56096 15.8247 10.8247M21.2858 15.2856C22.0085 14.2983 22.5776 13.1913 22.9578 12C21.4771 7.36017 17.131 4 12.0001 4C11.3698 4 10.7513 4.05072 10.1484 4.1483M5.80747 5.80786C3.57225 7.23888 1.86478 9.42193 1.04199 12.0001C2.52275 16.6399 6.86881 20.0001 11.9997 20.0001C14.2796 20.0001 16.4045 19.3367 18.1919 18.1923L5.80747 5.80786ZM8 12.0003C8 10.8957 8.44771 9.89573 9.17157 9.17188L14.8284 14.8287C14.1046 15.5526 13.1046 16.0003 12 16.0003C9.79086 16.0003 8 14.2094 8 12.0003Z",strokeLinecap:"square",strokeWidth:"props.strokeWidth",mask:"props.overlapMaskUrl_stroke1"}},{tag:"path",attrs:{id:"stroke2",stroke:"props.strokeColor2",d:"M20.9996 21L3 3",strokeLinecap:"square",strokeWidth:"props.strokeWidth"}}]}]},wP=ae({name:"BrowseOffIcon",props:{size:{type:String},onClick:{type:Function},fillColor:{type:[Array,String]},strokeColor:{type:[Array,String]},strokeWidth:{type:Number}},setup(e,t){var n,r,{attrs:a}=t,o=Pt,l=o?o():"".concat((n=(r=Qe())===null||r===void 0?void 0:r.uid)!==null&&n!==void 0?n:"unknown"),i=l.replace(/[^a-zA-Z0-9_]/g,""),u=w(()=>e.size),c=w(()=>e.strokeColor?Array.isArray(e.strokeColor)?e.strokeColor[0]:e.strokeColor:"currentColor"),d=w(()=>{var f;return e.strokeColor?Array.isArray(e.strokeColor)?(f=e.strokeColor[1])!==null&&f!==void 0?f:e.strokeColor[0]:e.strokeColor:"currentColor"}),s=w(()=>e.fillColor?Array.isArray(e.fillColor)?e.fillColor[0]:e.fillColor:"transparent"),v=w(()=>{var f;return e.fillColor?Array.isArray(e.fillColor)?(f=e.fillColor[1])!==null&&f!==void 0?f:e.fillColor[0]:e.fillColor:"transparent"}),p=w(()=>e.fillColor?Array.isArray(e.fillColor)?e.fillColor[0]:e.fillColor:"currentColor"),{className:h,style:y}=Tt(u),g=w(()=>["t-icon","t-icon-browse-off",h.value]),b=w(()=>Dd(Dd({fill:"none"},y.value),a.style)),C=w(()=>({class:g.value,style:b.value,onClick:f=>{var m;return(m=e.onClick)===null||m===void 0?void 0:m.call(e,{e:f})},strokeColor1:c.value,strokeColor2:d.value,fillColor1:s.value,fillColor2:v.value,strokeWidth:e.strokeWidth||2,filledColor:p.value,iconId:"browse-off",overlapMaskInstanceId:i}));return()=>Dt(CP,C.value)}});function Td(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(e);t&&(r=r.filter(function(a){return Object.getOwnPropertyDescriptor(e,a).enumerable})),n.push.apply(n,r)}return n}function Id(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?Td(Object(n),!0).forEach(function(r){kt(e,r,n[r])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):Td(Object(n)).forEach(function(r){Object.defineProperty(e,r,Object.getOwnPropertyDescriptor(n,r))})}return e}var _P={tag:"svg",attrs:{fill:"none",viewBox:"0 0 24 24",width:"1em",height:"1em"},children:[{tag:"defs",attrs:{},children:[{tag:"mask",attrs:{id:"props.overlapMaskId_fill1",maskUnits:"userSpaceOnUse",maskContentUnits:"userSpaceOnUse","mask-type":"luminance",x:"0",y:"0",width:"24",height:"24"},children:[{tag:"rect",attrs:{x:"0",y:"0",width:"24",height:"24",fill:"#fff"}},{tag:"path",attrs:{fill:"#000",d:"M16 12C16 14.2091 14.2091 16 12 16C9.79086 16 8 14.2091 8 12C8 9.79086 9.79086 8 12 8C14.2091 8 16 9.79086 16 12Z",stroke:"none"}},{tag:"path",attrs:{stroke:"#000",d:"M11.9997 4C6.86881 4 2.52275 7.36017 1.04199 12C2.52275 16.6398 6.86881 20 11.9997 20C17.1306 20 21.4766 16.6398 22.9574 12C21.4766 7.36017 17.1306 4 11.9997 4Z",strokeLinecap:"square",strokeWidth:"props.strokeWidth",fill:"none"}},{tag:"path",attrs:{stroke:"#000",d:"M16 12C16 14.2091 14.2091 16 12 16C9.79086 16 8 14.2091 8 12C8 9.79086 9.79086 8 12 8C14.2091 8 16 9.79086 16 12Z",strokeLinecap:"square",strokeWidth:"props.strokeWidth",fill:"none"}}]},{tag:"mask",attrs:{id:"props.overlapMaskId_fill2",maskUnits:"userSpaceOnUse",maskContentUnits:"userSpaceOnUse","mask-type":"luminance",x:"0",y:"0",width:"24",height:"24"},children:[{tag:"rect",attrs:{x:"0",y:"0",width:"24",height:"24",fill:"#fff"}},{tag:"path",attrs:{stroke:"#000",d:"M16 12C16 14.2091 14.2091 16 12 16C9.79086 16 8 14.2091 8 12C8 9.79086 9.79086 8 12 8C14.2091 8 16 9.79086 16 12Z",strokeLinecap:"square",strokeWidth:"props.strokeWidth",fill:"none"}}]}]},{tag:"g",attrs:{id:"browse",clipPath:"url(#clip0_543_7945)"},children:[{tag:"path",attrs:{id:"fill1",fill:"props.fillColor1",d:"M11.9997 4C6.86881 4 2.52275 7.36017 1.04199 12C2.52275 16.6398 6.86881 20 11.9997 20C17.1306 20 21.4766 16.6398 22.9574 12C21.4766 7.36017 17.1306 4 11.9997 4Z",mask:"props.overlapMaskUrl_fill1"}},{tag:"path",attrs:{id:"fill2",fill:"props.fillColor2",d:"M16 12C16 14.2091 14.2091 16 12 16C9.79086 16 8 14.2091 8 12C8 9.79086 9.79086 8 12 8C14.2091 8 16 9.79086 16 12Z",mask:"props.overlapMaskUrl_fill2"}},{tag:"path",attrs:{id:"stroke1",stroke:"props.strokeColor1",d:"M11.9997 4C6.86881 4 2.52275 7.36017 1.04199 12C2.52275 16.6398 6.86881 20 11.9997 20C17.1306 20 21.4766 16.6398 22.9574 12C21.4766 7.36017 17.1306 4 11.9997 4Z",strokeLinecap:"square",strokeWidth:"props.strokeWidth"}},{tag:"path",attrs:{id:"stroke2",stroke:"props.strokeColor2",d:"M16 12C16 14.2091 14.2091 16 12 16C9.79086 16 8 14.2091 8 12C8 9.79086 9.79086 8 12 8C14.2091 8 16 9.79086 16 12Z",strokeLinecap:"square",strokeWidth:"props.strokeWidth"}}]}]},xP=ae({name:"BrowseIcon",props:{size:{type:String},onClick:{type:Function},fillColor:{type:[Array,String]},strokeColor:{type:[Array,String]},strokeWidth:{type:Number}},setup(e,t){var n,r,{attrs:a}=t,o=Pt,l=o?o():"".concat((n=(r=Qe())===null||r===void 0?void 0:r.uid)!==null&&n!==void 0?n:"unknown"),i=l.replace(/[^a-zA-Z0-9_]/g,""),u=w(()=>e.size),c=w(()=>e.strokeColor?Array.isArray(e.strokeColor)?e.strokeColor[0]:e.strokeColor:"currentColor"),d=w(()=>{var f;return e.strokeColor?Array.isArray(e.strokeColor)?(f=e.strokeColor[1])!==null&&f!==void 0?f:e.strokeColor[0]:e.strokeColor:"currentColor"}),s=w(()=>e.fillColor?Array.isArray(e.fillColor)?e.fillColor[0]:e.fillColor:"transparent"),v=w(()=>{var f;return e.fillColor?Array.isArray(e.fillColor)?(f=e.fillColor[1])!==null&&f!==void 0?f:e.fillColor[0]:e.fillColor:"transparent"}),p=w(()=>e.fillColor?Array.isArray(e.fillColor)?e.fillColor[0]:e.fillColor:"currentColor"),{className:h,style:y}=Tt(u),g=w(()=>["t-icon","t-icon-browse",h.value]),b=w(()=>Id(Id({fill:"none"},y.value),a.style)),C=w(()=>({class:g.value,style:b.value,onClick:f=>{var m;return(m=e.onClick)===null||m===void 0?void 0:m.call(e,{e:f})},strokeColor1:c.value,strokeColor2:d.value,fillColor1:s.value,fillColor2:v.value,strokeWidth:e.strokeWidth||2,filledColor:p.value,iconId:"browse",overlapMaskInstanceId:i}));return()=>Dt(_P,C.value)}});function $d(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(e);t&&(r=r.filter(function(a){return Object.getOwnPropertyDescriptor(e,a).enumerable})),n.push.apply(n,r)}return n}function Rd(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?$d(Object(n),!0).forEach(function(r){kt(e,r,n[r])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):$d(Object(n)).forEach(function(r){Object.defineProperty(e,r,Object.getOwnPropertyDescriptor(n,r))})}return e}var kP={tag:"svg",attrs:{fill:"none",viewBox:"0 0 24 24",width:"1em",height:"1em"},children:[{tag:"path",attrs:{fill:"props.filledColor",d:"M12 23C18.0751 23 23 18.0751 23 12C23 5.92487 18.0751 1 12 1C5.92487 1 1 5.92487 1 12C1 18.0751 5.92487 23 12 23ZM7.49985 10.5858L10.4999 13.5858L16.4999 7.58578L17.9141 8.99999L10.4999 16.4142L6.08564 12L7.49985 10.5858Z"}}]},SP=ae({name:"CheckCircleFilledIcon",props:{size:{type:String},onClick:{type:Function},fillColor:{type:[Array,String]},strokeColor:{type:[Array,String]},strokeWidth:{type:Number}},setup(e,t){var n,r,{attrs:a}=t,o=Pt,l=o?o():"".concat((n=(r=Qe())===null||r===void 0?void 0:r.uid)!==null&&n!==void 0?n:"unknown"),i=l.replace(/[^a-zA-Z0-9_]/g,""),u=w(()=>e.size),c=w(()=>e.strokeColor?Array.isArray(e.strokeColor)?e.strokeColor[0]:e.strokeColor:"currentColor"),d=w(()=>{var f;return e.strokeColor?Array.isArray(e.strokeColor)?(f=e.strokeColor[1])!==null&&f!==void 0?f:e.strokeColor[0]:e.strokeColor:"currentColor"}),s=w(()=>e.fillColor?Array.isArray(e.fillColor)?e.fillColor[0]:e.fillColor:"transparent"),v=w(()=>{var f;return e.fillColor?Array.isArray(e.fillColor)?(f=e.fillColor[1])!==null&&f!==void 0?f:e.fillColor[0]:e.fillColor:"transparent"}),p=w(()=>e.fillColor?Array.isArray(e.fillColor)?e.fillColor[0]:e.fillColor:"currentColor"),{className:h,style:y}=Tt(u),g=w(()=>["t-icon","t-icon-check-circle-filled",h.value]),b=w(()=>Rd(Rd({fill:"none"},y.value),a.style)),C=w(()=>({class:g.value,style:b.value,onClick:f=>{var m;return(m=e.onClick)===null||m===void 0?void 0:m.call(e,{e:f})},strokeColor1:c.value,strokeColor2:d.value,fillColor1:s.value,fillColor2:v.value,strokeWidth:e.strokeWidth||2,filledColor:p.value,iconId:"check-circle-filled",overlapMaskInstanceId:i}));return()=>Dt(kP,C.value)}});function jd(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(e);t&&(r=r.filter(function(a){return Object.getOwnPropertyDescriptor(e,a).enumerable})),n.push.apply(n,r)}return n}function Fd(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?jd(Object(n),!0).forEach(function(r){kt(e,r,n[r])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):jd(Object(n)).forEach(function(r){Object.defineProperty(e,r,Object.getOwnPropertyDescriptor(n,r))})}return e}var OP={tag:"svg",attrs:{fill:"none",viewBox:"0 0 24 24",width:"1em",height:"1em"},children:[{tag:"g",attrs:{id:"check"},children:[{tag:"path",attrs:{id:"stroke1",stroke:"props.strokeColor1",d:"M19.5708 7.37842L10.3785 16.5708L5.42871 11.6211",strokeLinecap:"square",strokeWidth:"props.strokeWidth"}}]}]},EP=ae({name:"CheckIcon",props:{size:{type:String},onClick:{type:Function},fillColor:{type:[Array,String]},strokeColor:{type:[Array,String]},strokeWidth:{type:Number}},setup(e,t){var n,r,{attrs:a}=t,o=Pt,l=o?o():"".concat((n=(r=Qe())===null||r===void 0?void 0:r.uid)!==null&&n!==void 0?n:"unknown"),i=l.replace(/[^a-zA-Z0-9_]/g,""),u=w(()=>e.size),c=w(()=>e.strokeColor?Array.isArray(e.strokeColor)?e.strokeColor[0]:e.strokeColor:"currentColor"),d=w(()=>{var f;return e.strokeColor?Array.isArray(e.strokeColor)?(f=e.strokeColor[1])!==null&&f!==void 0?f:e.strokeColor[0]:e.strokeColor:"currentColor"}),s=w(()=>e.fillColor?Array.isArray(e.fillColor)?e.fillColor[0]:e.fillColor:"transparent"),v=w(()=>{var f;return e.fillColor?Array.isArray(e.fillColor)?(f=e.fillColor[1])!==null&&f!==void 0?f:e.fillColor[0]:e.fillColor:"transparent"}),p=w(()=>e.fillColor?Array.isArray(e.fillColor)?e.fillColor[0]:e.fillColor:"currentColor"),{className:h,style:y}=Tt(u),g=w(()=>["t-icon","t-icon-check",h.value]),b=w(()=>Fd(Fd({fill:"none"},y.value),a.style)),C=w(()=>({class:g.value,style:b.value,onClick:f=>{var m;return(m=e.onClick)===null||m===void 0?void 0:m.call(e,{e:f})},strokeColor1:c.value,strokeColor2:d.value,fillColor1:s.value,fillColor2:v.value,strokeWidth:e.strokeWidth||2,filledColor:p.value,iconId:"check",overlapMaskInstanceId:i}));return()=>Dt(OP,C.value)}});function Md(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(e);t&&(r=r.filter(function(a){return Object.getOwnPropertyDescriptor(e,a).enumerable})),n.push.apply(n,r)}return n}function Ld(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?Md(Object(n),!0).forEach(function(r){kt(e,r,n[r])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):Md(Object(n)).forEach(function(r){Object.defineProperty(e,r,Object.getOwnPropertyDescriptor(n,r))})}return e}var PP={tag:"svg",attrs:{fill:"none",viewBox:"0 0 24 24",width:"1em",height:"1em"},children:[{tag:"g",attrs:{id:"chevron-down"},children:[{tag:"path",attrs:{id:"stroke1",stroke:"props.strokeColor1",d:"M17.5 9.5L12 15L6.5 9.5",strokeLinecap:"square",strokeWidth:"props.strokeWidth"}}]}]},Ys=ae({name:"ChevronDownIcon",props:{size:{type:String},onClick:{type:Function},fillColor:{type:[Array,String]},strokeColor:{type:[Array,String]},strokeWidth:{type:Number}},setup(e,t){var n,r,{attrs:a}=t,o=Pt,l=o?o():"".concat((n=(r=Qe())===null||r===void 0?void 0:r.uid)!==null&&n!==void 0?n:"unknown"),i=l.replace(/[^a-zA-Z0-9_]/g,""),u=w(()=>e.size),c=w(()=>e.strokeColor?Array.isArray(e.strokeColor)?e.strokeColor[0]:e.strokeColor:"currentColor"),d=w(()=>{var f;return e.strokeColor?Array.isArray(e.strokeColor)?(f=e.strokeColor[1])!==null&&f!==void 0?f:e.strokeColor[0]:e.strokeColor:"currentColor"}),s=w(()=>e.fillColor?Array.isArray(e.fillColor)?e.fillColor[0]:e.fillColor:"transparent"),v=w(()=>{var f;return e.fillColor?Array.isArray(e.fillColor)?(f=e.fillColor[1])!==null&&f!==void 0?f:e.fillColor[0]:e.fillColor:"transparent"}),p=w(()=>e.fillColor?Array.isArray(e.fillColor)?e.fillColor[0]:e.fillColor:"currentColor"),{className:h,style:y}=Tt(u),g=w(()=>["t-icon","t-icon-chevron-down",h.value]),b=w(()=>Ld(Ld({fill:"none"},y.value),a.style)),C=w(()=>({class:g.value,style:b.value,onClick:f=>{var m;return(m=e.onClick)===null||m===void 0?void 0:m.call(e,{e:f})},strokeColor1:c.value,strokeColor2:d.value,fillColor1:s.value,fillColor2:v.value,strokeWidth:e.strokeWidth||2,filledColor:p.value,iconId:"chevron-down",overlapMaskInstanceId:i}));return()=>Dt(PP,C.value)}});function Nd(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(e);t&&(r=r.filter(function(a){return Object.getOwnPropertyDescriptor(e,a).enumerable})),n.push.apply(n,r)}return n}function Bd(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?Nd(Object(n),!0).forEach(function(r){kt(e,r,n[r])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):Nd(Object(n)).forEach(function(r){Object.defineProperty(e,r,Object.getOwnPropertyDescriptor(n,r))})}return e}var AP={tag:"svg",attrs:{fill:"none",viewBox:"0 0 24 24",width:"1em",height:"1em"},children:[{tag:"g",attrs:{id:"chevron-left.double"},children:[{tag:"path",attrs:{id:"stroke1",stroke:"props.strokeColor1",d:"M10.5 7.5L6 12L10.5 16.5M17 7.5L12.5 12L17 16.5",strokeLinecap:"square",strokeWidth:"props.strokeWidth"}}]}]},DP=ae({name:"ChevronLeftDoubleIcon",props:{size:{type:String},onClick:{type:Function},fillColor:{type:[Array,String]},strokeColor:{type:[Array,String]},strokeWidth:{type:Number}},setup(e,t){var n,r,{attrs:a}=t,o=Pt,l=o?o():"".concat((n=(r=Qe())===null||r===void 0?void 0:r.uid)!==null&&n!==void 0?n:"unknown"),i=l.replace(/[^a-zA-Z0-9_]/g,""),u=w(()=>e.size),c=w(()=>e.strokeColor?Array.isArray(e.strokeColor)?e.strokeColor[0]:e.strokeColor:"currentColor"),d=w(()=>{var f;return e.strokeColor?Array.isArray(e.strokeColor)?(f=e.strokeColor[1])!==null&&f!==void 0?f:e.strokeColor[0]:e.strokeColor:"currentColor"}),s=w(()=>e.fillColor?Array.isArray(e.fillColor)?e.fillColor[0]:e.fillColor:"transparent"),v=w(()=>{var f;return e.fillColor?Array.isArray(e.fillColor)?(f=e.fillColor[1])!==null&&f!==void 0?f:e.fillColor[0]:e.fillColor:"transparent"}),p=w(()=>e.fillColor?Array.isArray(e.fillColor)?e.fillColor[0]:e.fillColor:"currentColor"),{className:h,style:y}=Tt(u),g=w(()=>["t-icon","t-icon-chevron-left-double",h.value]),b=w(()=>Bd(Bd({fill:"none"},y.value),a.style)),C=w(()=>({class:g.value,style:b.value,onClick:f=>{var m;return(m=e.onClick)===null||m===void 0?void 0:m.call(e,{e:f})},strokeColor1:c.value,strokeColor2:d.value,fillColor1:s.value,fillColor2:v.value,strokeWidth:e.strokeWidth||2,filledColor:p.value,iconId:"chevron-left-double",overlapMaskInstanceId:i}));return()=>Dt(AP,C.value)}});function Vd(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(e);t&&(r=r.filter(function(a){return Object.getOwnPropertyDescriptor(e,a).enumerable})),n.push.apply(n,r)}return n}function zd(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?Vd(Object(n),!0).forEach(function(r){kt(e,r,n[r])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):Vd(Object(n)).forEach(function(r){Object.defineProperty(e,r,Object.getOwnPropertyDescriptor(n,r))})}return e}var TP={tag:"svg",attrs:{fill:"none",viewBox:"0 0 24 24",width:"1em",height:"1em"},children:[{tag:"g",attrs:{id:"chevron-left"},children:[{tag:"path",attrs:{id:"stroke1",stroke:"props.strokeColor1",d:"M14.5 17.5L9 12L14.5 6.5",strokeLinecap:"square",strokeWidth:"props.strokeWidth"}}]}]},up=ae({name:"ChevronLeftIcon",props:{size:{type:String},onClick:{type:Function},fillColor:{type:[Array,String]},strokeColor:{type:[Array,String]},strokeWidth:{type:Number}},setup(e,t){var n,r,{attrs:a}=t,o=Pt,l=o?o():"".concat((n=(r=Qe())===null||r===void 0?void 0:r.uid)!==null&&n!==void 0?n:"unknown"),i=l.replace(/[^a-zA-Z0-9_]/g,""),u=w(()=>e.size),c=w(()=>e.strokeColor?Array.isArray(e.strokeColor)?e.strokeColor[0]:e.strokeColor:"currentColor"),d=w(()=>{var f;return e.strokeColor?Array.isArray(e.strokeColor)?(f=e.strokeColor[1])!==null&&f!==void 0?f:e.strokeColor[0]:e.strokeColor:"currentColor"}),s=w(()=>e.fillColor?Array.isArray(e.fillColor)?e.fillColor[0]:e.fillColor:"transparent"),v=w(()=>{var f;return e.fillColor?Array.isArray(e.fillColor)?(f=e.fillColor[1])!==null&&f!==void 0?f:e.fillColor[0]:e.fillColor:"transparent"}),p=w(()=>e.fillColor?Array.isArray(e.fillColor)?e.fillColor[0]:e.fillColor:"currentColor"),{className:h,style:y}=Tt(u),g=w(()=>["t-icon","t-icon-chevron-left",h.value]),b=w(()=>zd(zd({fill:"none"},y.value),a.style)),C=w(()=>({class:g.value,style:b.value,onClick:f=>{var m;return(m=e.onClick)===null||m===void 0?void 0:m.call(e,{e:f})},strokeColor1:c.value,strokeColor2:d.value,fillColor1:s.value,fillColor2:v.value,strokeWidth:e.strokeWidth||2,filledColor:p.value,iconId:"chevron-left",overlapMaskInstanceId:i}));return()=>Dt(TP,C.value)}});function Kd(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(e);t&&(r=r.filter(function(a){return Object.getOwnPropertyDescriptor(e,a).enumerable})),n.push.apply(n,r)}return n}function Wd(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?Kd(Object(n),!0).forEach(function(r){kt(e,r,n[r])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):Kd(Object(n)).forEach(function(r){Object.defineProperty(e,r,Object.getOwnPropertyDescriptor(n,r))})}return e}var IP={tag:"svg",attrs:{fill:"none",viewBox:"0 0 24 24",width:"1em",height:"1em"},children:[{tag:"defs",attrs:{},children:[{tag:"mask",attrs:{id:"props.overlapMaskId_fill1",maskUnits:"userSpaceOnUse",maskContentUnits:"userSpaceOnUse","mask-type":"luminance",x:"0",y:"0",width:"24",height:"24"},children:[{tag:"rect",attrs:{x:"0",y:"0",width:"24",height:"24",fill:"#fff"}},{tag:"path",attrs:{stroke:"#000",d:"M22 12C22 17.5228 17.5228 22 12 22C6.47715 22 2 17.5228 2 12C2 6.47715 6.47715 2 12 2C17.5228 2 22 6.47715 22 12Z",strokeLinecap:"square",strokeWidth:"props.strokeWidth",fill:"none"}},{tag:"path",attrs:{stroke:"#000",d:"M10.5 16L14.5 12L10.5 8",strokeLinecap:"square",strokeWidth:"props.strokeWidth",fill:"none"}}]}]},{tag:"g",attrs:{id:"chevron-right-circle"},children:[{tag:"path",attrs:{id:"fill1",fill:"props.fillColor1",d:"M22 12C22 17.5228 17.5228 22 12 22C6.47715 22 2 17.5228 2 12C2 6.47715 6.47715 2 12 2C17.5228 2 22 6.47715 22 12Z",mask:"props.overlapMaskUrl_fill1"}},{tag:"path",attrs:{id:"stroke1",stroke:"props.strokeColor1",d:"M22 12C22 17.5228 17.5228 22 12 22C6.47715 22 2 17.5228 2 12C2 6.47715 6.47715 2 12 2C17.5228 2 22 6.47715 22 12Z",strokeLinecap:"square",strokeWidth:"props.strokeWidth"}},{tag:"path",attrs:{id:"stroke2",stroke:"props.strokeColor2",d:"M10.5 16L14.5 12L10.5 8",strokeLinecap:"square",strokeWidth:"props.strokeWidth"}}]}]},$P=ae({name:"ChevronRightCircleIcon",props:{size:{type:String},onClick:{type:Function},fillColor:{type:[Array,String]},strokeColor:{type:[Array,String]},strokeWidth:{type:Number}},setup(e,t){var n,r,{attrs:a}=t,o=Pt,l=o?o():"".concat((n=(r=Qe())===null||r===void 0?void 0:r.uid)!==null&&n!==void 0?n:"unknown"),i=l.replace(/[^a-zA-Z0-9_]/g,""),u=w(()=>e.size),c=w(()=>e.strokeColor?Array.isArray(e.strokeColor)?e.strokeColor[0]:e.strokeColor:"currentColor"),d=w(()=>{var f;return e.strokeColor?Array.isArray(e.strokeColor)?(f=e.strokeColor[1])!==null&&f!==void 0?f:e.strokeColor[0]:e.strokeColor:"currentColor"}),s=w(()=>e.fillColor?Array.isArray(e.fillColor)?e.fillColor[0]:e.fillColor:"transparent"),v=w(()=>{var f;return e.fillColor?Array.isArray(e.fillColor)?(f=e.fillColor[1])!==null&&f!==void 0?f:e.fillColor[0]:e.fillColor:"transparent"}),p=w(()=>e.fillColor?Array.isArray(e.fillColor)?e.fillColor[0]:e.fillColor:"currentColor"),{className:h,style:y}=Tt(u),g=w(()=>["t-icon","t-icon-chevron-right-circle",h.value]),b=w(()=>Wd(Wd({fill:"none"},y.value),a.style)),C=w(()=>({class:g.value,style:b.value,onClick:f=>{var m;return(m=e.onClick)===null||m===void 0?void 0:m.call(e,{e:f})},strokeColor1:c.value,strokeColor2:d.value,fillColor1:s.value,fillColor2:v.value,strokeWidth:e.strokeWidth||2,filledColor:p.value,iconId:"chevron-right-circle",overlapMaskInstanceId:i}));return()=>Dt(IP,C.value)}});function Hd(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(e);t&&(r=r.filter(function(a){return Object.getOwnPropertyDescriptor(e,a).enumerable})),n.push.apply(n,r)}return n}function Ud(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?Hd(Object(n),!0).forEach(function(r){kt(e,r,n[r])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):Hd(Object(n)).forEach(function(r){Object.defineProperty(e,r,Object.getOwnPropertyDescriptor(n,r))})}return e}var RP={tag:"svg",attrs:{fill:"none",viewBox:"0 0 24 24",width:"1em",height:"1em"},children:[{tag:"g",attrs:{id:"chevron-right.double"},children:[{tag:"path",attrs:{id:"stroke1",stroke:"props.strokeColor1",d:"M13.5 16.5L18 12L13.5 7.5M7 16.5L11.5 12L7 7.5",strokeLinecap:"square",strokeWidth:"props.strokeWidth"}}]}]},jP=ae({name:"ChevronRightDoubleIcon",props:{size:{type:String},onClick:{type:Function},fillColor:{type:[Array,String]},strokeColor:{type:[Array,String]},strokeWidth:{type:Number}},setup(e,t){var n,r,{attrs:a}=t,o=Pt,l=o?o():"".concat((n=(r=Qe())===null||r===void 0?void 0:r.uid)!==null&&n!==void 0?n:"unknown"),i=l.replace(/[^a-zA-Z0-9_]/g,""),u=w(()=>e.size),c=w(()=>e.strokeColor?Array.isArray(e.strokeColor)?e.strokeColor[0]:e.strokeColor:"currentColor"),d=w(()=>{var f;return e.strokeColor?Array.isArray(e.strokeColor)?(f=e.strokeColor[1])!==null&&f!==void 0?f:e.strokeColor[0]:e.strokeColor:"currentColor"}),s=w(()=>e.fillColor?Array.isArray(e.fillColor)?e.fillColor[0]:e.fillColor:"transparent"),v=w(()=>{var f;return e.fillColor?Array.isArray(e.fillColor)?(f=e.fillColor[1])!==null&&f!==void 0?f:e.fillColor[0]:e.fillColor:"transparent"}),p=w(()=>e.fillColor?Array.isArray(e.fillColor)?e.fillColor[0]:e.fillColor:"currentColor"),{className:h,style:y}=Tt(u),g=w(()=>["t-icon","t-icon-chevron-right-double",h.value]),b=w(()=>Ud(Ud({fill:"none"},y.value),a.style)),C=w(()=>({class:g.value,style:b.value,onClick:f=>{var m;return(m=e.onClick)===null||m===void 0?void 0:m.call(e,{e:f})},strokeColor1:c.value,strokeColor2:d.value,fillColor1:s.value,fillColor2:v.value,strokeWidth:e.strokeWidth||2,filledColor:p.value,iconId:"chevron-right-double",overlapMaskInstanceId:i}));return()=>Dt(RP,C.value)}});function qd(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(e);t&&(r=r.filter(function(a){return Object.getOwnPropertyDescriptor(e,a).enumerable})),n.push.apply(n,r)}return n}function Gd(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?qd(Object(n),!0).forEach(function(r){kt(e,r,n[r])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):qd(Object(n)).forEach(function(r){Object.defineProperty(e,r,Object.getOwnPropertyDescriptor(n,r))})}return e}var FP={tag:"svg",attrs:{fill:"none",viewBox:"0 0 24 24",width:"1em",height:"1em"},children:[{tag:"g",attrs:{id:"chevron-right"},children:[{tag:"path",attrs:{id:"stroke1",stroke:"props.strokeColor1",d:"M9.5 17.5L15 12L9.5 6.5",strokeLinecap:"square",strokeWidth:"props.strokeWidth"}}]}]},sp=ae({name:"ChevronRightIcon",props:{size:{type:String},onClick:{type:Function},fillColor:{type:[Array,String]},strokeColor:{type:[Array,String]},strokeWidth:{type:Number}},setup(e,t){var n,r,{attrs:a}=t,o=Pt,l=o?o():"".concat((n=(r=Qe())===null||r===void 0?void 0:r.uid)!==null&&n!==void 0?n:"unknown"),i=l.replace(/[^a-zA-Z0-9_]/g,""),u=w(()=>e.size),c=w(()=>e.strokeColor?Array.isArray(e.strokeColor)?e.strokeColor[0]:e.strokeColor:"currentColor"),d=w(()=>{var f;return e.strokeColor?Array.isArray(e.strokeColor)?(f=e.strokeColor[1])!==null&&f!==void 0?f:e.strokeColor[0]:e.strokeColor:"currentColor"}),s=w(()=>e.fillColor?Array.isArray(e.fillColor)?e.fillColor[0]:e.fillColor:"transparent"),v=w(()=>{var f;return e.fillColor?Array.isArray(e.fillColor)?(f=e.fillColor[1])!==null&&f!==void 0?f:e.fillColor[0]:e.fillColor:"transparent"}),p=w(()=>e.fillColor?Array.isArray(e.fillColor)?e.fillColor[0]:e.fillColor:"currentColor"),{className:h,style:y}=Tt(u),g=w(()=>["t-icon","t-icon-chevron-right",h.value]),b=w(()=>Gd(Gd({fill:"none"},y.value),a.style)),C=w(()=>({class:g.value,style:b.value,onClick:f=>{var m;return(m=e.onClick)===null||m===void 0?void 0:m.call(e,{e:f})},strokeColor1:c.value,strokeColor2:d.value,fillColor1:s.value,fillColor2:v.value,strokeWidth:e.strokeWidth||2,filledColor:p.value,iconId:"chevron-right",overlapMaskInstanceId:i}));return()=>Dt(FP,C.value)}});function Yd(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(e);t&&(r=r.filter(function(a){return Object.getOwnPropertyDescriptor(e,a).enumerable})),n.push.apply(n,r)}return n}function Zd(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?Yd(Object(n),!0).forEach(function(r){kt(e,r,n[r])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):Yd(Object(n)).forEach(function(r){Object.defineProperty(e,r,Object.getOwnPropertyDescriptor(n,r))})}return e}var MP={tag:"svg",attrs:{fill:"none",viewBox:"0 0 24 24",width:"1em",height:"1em"},children:[{tag:"g",attrs:{id:"chevron-up"},children:[{tag:"path",attrs:{id:"stroke1",stroke:"props.strokeColor1",d:"M17.5 14.5L12 9L6.5 14.5",strokeLinecap:"square",strokeWidth:"props.strokeWidth"}}]}]},cp=ae({name:"ChevronUpIcon",props:{size:{type:String},onClick:{type:Function},fillColor:{type:[Array,String]},strokeColor:{type:[Array,String]},strokeWidth:{type:Number}},setup(e,t){var n,r,{attrs:a}=t,o=Pt,l=o?o():"".concat((n=(r=Qe())===null||r===void 0?void 0:r.uid)!==null&&n!==void 0?n:"unknown"),i=l.replace(/[^a-zA-Z0-9_]/g,""),u=w(()=>e.size),c=w(()=>e.strokeColor?Array.isArray(e.strokeColor)?e.strokeColor[0]:e.strokeColor:"currentColor"),d=w(()=>{var f;return e.strokeColor?Array.isArray(e.strokeColor)?(f=e.strokeColor[1])!==null&&f!==void 0?f:e.strokeColor[0]:e.strokeColor:"currentColor"}),s=w(()=>e.fillColor?Array.isArray(e.fillColor)?e.fillColor[0]:e.fillColor:"transparent"),v=w(()=>{var f;return e.fillColor?Array.isArray(e.fillColor)?(f=e.fillColor[1])!==null&&f!==void 0?f:e.fillColor[0]:e.fillColor:"transparent"}),p=w(()=>e.fillColor?Array.isArray(e.fillColor)?e.fillColor[0]:e.fillColor:"currentColor"),{className:h,style:y}=Tt(u),g=w(()=>["t-icon","t-icon-chevron-up",h.value]),b=w(()=>Zd(Zd({fill:"none"},y.value),a.style)),C=w(()=>({class:g.value,style:b.value,onClick:f=>{var m;return(m=e.onClick)===null||m===void 0?void 0:m.call(e,{e:f})},strokeColor1:c.value,strokeColor2:d.value,fillColor1:s.value,fillColor2:v.value,strokeWidth:e.strokeWidth||2,filledColor:p.value,iconId:"chevron-up",overlapMaskInstanceId:i}));return()=>Dt(MP,C.value)}});function Xd(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(e);t&&(r=r.filter(function(a){return Object.getOwnPropertyDescriptor(e,a).enumerable})),n.push.apply(n,r)}return n}function Jd(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?Xd(Object(n),!0).forEach(function(r){kt(e,r,n[r])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):Xd(Object(n)).forEach(function(r){Object.defineProperty(e,r,Object.getOwnPropertyDescriptor(n,r))})}return e}var LP={tag:"svg",attrs:{fill:"none",viewBox:"0 0 24 24",width:"1em",height:"1em"},children:[{tag:"path",attrs:{fill:"props.filledColor",d:"M12 23C18.0751 23 23 18.0751 23 12C23 5.92487 18.0751 1 12 1C5.92487 1 1 5.92487 1 12C1 18.0751 5.92487 23 12 23ZM8.81753 7.40346L11.9999 10.5858L15.1815 7.40414L16.5957 8.81835L13.4141 12L16.5957 15.1816L15.1815 16.5958L11.9999 13.4142L8.81753 16.5965L7.40332 15.1823L10.5856 12L7.40332 8.81767L8.81753 7.40346Z"}}]},dp=ae({name:"CloseCircleFilledIcon",props:{size:{type:String},onClick:{type:Function},fillColor:{type:[Array,String]},strokeColor:{type:[Array,String]},strokeWidth:{type:Number}},setup(e,t){var n,r,{attrs:a}=t,o=Pt,l=o?o():"".concat((n=(r=Qe())===null||r===void 0?void 0:r.uid)!==null&&n!==void 0?n:"unknown"),i=l.replace(/[^a-zA-Z0-9_]/g,""),u=w(()=>e.size),c=w(()=>e.strokeColor?Array.isArray(e.strokeColor)?e.strokeColor[0]:e.strokeColor:"currentColor"),d=w(()=>{var f;return e.strokeColor?Array.isArray(e.strokeColor)?(f=e.strokeColor[1])!==null&&f!==void 0?f:e.strokeColor[0]:e.strokeColor:"currentColor"}),s=w(()=>e.fillColor?Array.isArray(e.fillColor)?e.fillColor[0]:e.fillColor:"transparent"),v=w(()=>{var f;return e.fillColor?Array.isArray(e.fillColor)?(f=e.fillColor[1])!==null&&f!==void 0?f:e.fillColor[0]:e.fillColor:"transparent"}),p=w(()=>e.fillColor?Array.isArray(e.fillColor)?e.fillColor[0]:e.fillColor:"currentColor"),{className:h,style:y}=Tt(u),g=w(()=>["t-icon","t-icon-close-circle-filled",h.value]),b=w(()=>Jd(Jd({fill:"none"},y.value),a.style)),C=w(()=>({class:g.value,style:b.value,onClick:f=>{var m;return(m=e.onClick)===null||m===void 0?void 0:m.call(e,{e:f})},strokeColor1:c.value,strokeColor2:d.value,fillColor1:s.value,fillColor2:v.value,strokeWidth:e.strokeWidth||2,filledColor:p.value,iconId:"close-circle-filled",overlapMaskInstanceId:i}));return()=>Dt(LP,C.value)}});function Qd(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(e);t&&(r=r.filter(function(a){return Object.getOwnPropertyDescriptor(e,a).enumerable})),n.push.apply(n,r)}return n}function ef(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?Qd(Object(n),!0).forEach(function(r){kt(e,r,n[r])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):Qd(Object(n)).forEach(function(r){Object.defineProperty(e,r,Object.getOwnPropertyDescriptor(n,r))})}return e}var NP={tag:"svg",attrs:{fill:"none",viewBox:"0 0 24 24",width:"1em",height:"1em"},children:[{tag:"g",attrs:{id:"close"},children:[{tag:"path",attrs:{id:"stroke1",stroke:"props.strokeColor1",d:"M16.9503 7.05029L12.0005 12M12.0005 12L7.05078 16.9498M12.0005 12L16.9503 16.9498M12.0005 12L7.05078 7.05029",strokeLinecap:"square",strokeWidth:"props.strokeWidth"}}]}]},Zs=ae({name:"CloseIcon",props:{size:{type:String},onClick:{type:Function},fillColor:{type:[Array,String]},strokeColor:{type:[Array,String]},strokeWidth:{type:Number}},setup(e,t){var n,r,{attrs:a}=t,o=Pt,l=o?o():"".concat((n=(r=Qe())===null||r===void 0?void 0:r.uid)!==null&&n!==void 0?n:"unknown"),i=l.replace(/[^a-zA-Z0-9_]/g,""),u=w(()=>e.size),c=w(()=>e.strokeColor?Array.isArray(e.strokeColor)?e.strokeColor[0]:e.strokeColor:"currentColor"),d=w(()=>{var f;return e.strokeColor?Array.isArray(e.strokeColor)?(f=e.strokeColor[1])!==null&&f!==void 0?f:e.strokeColor[0]:e.strokeColor:"currentColor"}),s=w(()=>e.fillColor?Array.isArray(e.fillColor)?e.fillColor[0]:e.fillColor:"transparent"),v=w(()=>{var f;return e.fillColor?Array.isArray(e.fillColor)?(f=e.fillColor[1])!==null&&f!==void 0?f:e.fillColor[0]:e.fillColor:"transparent"}),p=w(()=>e.fillColor?Array.isArray(e.fillColor)?e.fillColor[0]:e.fillColor:"currentColor"),{className:h,style:y}=Tt(u),g=w(()=>["t-icon","t-icon-close",h.value]),b=w(()=>ef(ef({fill:"none"},y.value),a.style)),C=w(()=>({class:g.value,style:b.value,onClick:f=>{var m;return(m=e.onClick)===null||m===void 0?void 0:m.call(e,{e:f})},strokeColor1:c.value,strokeColor2:d.value,fillColor1:s.value,fillColor2:v.value,strokeWidth:e.strokeWidth||2,filledColor:p.value,iconId:"close",overlapMaskInstanceId:i}));return()=>Dt(NP,C.value)}});function tf(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(e);t&&(r=r.filter(function(a){return Object.getOwnPropertyDescriptor(e,a).enumerable})),n.push.apply(n,r)}return n}function nf(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?tf(Object(n),!0).forEach(function(r){kt(e,r,n[r])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):tf(Object(n)).forEach(function(r){Object.defineProperty(e,r,Object.getOwnPropertyDescriptor(n,r))})}return e}var BP={tag:"svg",attrs:{fill:"none",viewBox:"0 0 24 24",width:"1em",height:"1em"},children:[{tag:"defs",attrs:{},children:[{tag:"mask",attrs:{id:"props.overlapMaskId_fill1",maskUnits:"userSpaceOnUse",maskContentUnits:"userSpaceOnUse","mask-type":"luminance",x:"0",y:"0",width:"24",height:"24"},children:[{tag:"rect",attrs:{x:"0",y:"0",width:"24",height:"24",fill:"#fff"}},{tag:"path",attrs:{stroke:"#000",d:"M10 10H21V21H10V10Z",strokeLinecap:"square",strokeWidth:"props.strokeWidth",fill:"none"}}]}]},{tag:"g",attrs:{id:"copy"},children:[{tag:"path",attrs:{id:"fill1",fill:"props.fillColor1",d:"M10 10H21V21H10z",mask:"props.overlapMaskUrl_fill1"}},{tag:"path",attrs:{id:"stroke1",stroke:"props.strokeColor1",d:"M10 10H21V21H10V10Z",strokeLinecap:"square",strokeWidth:"props.strokeWidth"}},{tag:"path",attrs:{id:"stroke2",stroke:"props.strokeColor2",d:"M14 6.5V3L3 3L3 14H6.5",strokeLinecap:"square",strokeWidth:"props.strokeWidth"}}]}]},VP=ae({name:"CopyIcon",props:{size:{type:String},onClick:{type:Function},fillColor:{type:[Array,String]},strokeColor:{type:[Array,String]},strokeWidth:{type:Number}},setup(e,t){var n,r,{attrs:a}=t,o=Pt,l=o?o():"".concat((n=(r=Qe())===null||r===void 0?void 0:r.uid)!==null&&n!==void 0?n:"unknown"),i=l.replace(/[^a-zA-Z0-9_]/g,""),u=w(()=>e.size),c=w(()=>e.strokeColor?Array.isArray(e.strokeColor)?e.strokeColor[0]:e.strokeColor:"currentColor"),d=w(()=>{var f;return e.strokeColor?Array.isArray(e.strokeColor)?(f=e.strokeColor[1])!==null&&f!==void 0?f:e.strokeColor[0]:e.strokeColor:"currentColor"}),s=w(()=>e.fillColor?Array.isArray(e.fillColor)?e.fillColor[0]:e.fillColor:"transparent"),v=w(()=>{var f;return e.fillColor?Array.isArray(e.fillColor)?(f=e.fillColor[1])!==null&&f!==void 0?f:e.fillColor[0]:e.fillColor:"transparent"}),p=w(()=>e.fillColor?Array.isArray(e.fillColor)?e.fillColor[0]:e.fillColor:"currentColor"),{className:h,style:y}=Tt(u),g=w(()=>["t-icon","t-icon-copy",h.value]),b=w(()=>nf(nf({fill:"none"},y.value),a.style)),C=w(()=>({class:g.value,style:b.value,onClick:f=>{var m;return(m=e.onClick)===null||m===void 0?void 0:m.call(e,{e:f})},strokeColor1:c.value,strokeColor2:d.value,fillColor1:s.value,fillColor2:v.value,strokeWidth:e.strokeWidth||2,filledColor:p.value,iconId:"copy",overlapMaskInstanceId:i}));return()=>Dt(BP,C.value)}});function rf(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(e);t&&(r=r.filter(function(a){return Object.getOwnPropertyDescriptor(e,a).enumerable})),n.push.apply(n,r)}return n}function af(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?rf(Object(n),!0).forEach(function(r){kt(e,r,n[r])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):rf(Object(n)).forEach(function(r){Object.defineProperty(e,r,Object.getOwnPropertyDescriptor(n,r))})}return e}var zP={tag:"svg",attrs:{fill:"none",viewBox:"0 0 24 24",width:"1em",height:"1em"},children:[{tag:"defs",attrs:{},children:[{tag:"mask",attrs:{id:"props.overlapMaskId_fill1",maskUnits:"userSpaceOnUse",maskContentUnits:"userSpaceOnUse","mask-type":"luminance",x:"0",y:"0",width:"24",height:"24"},children:[{tag:"rect",attrs:{x:"0",y:"0",width:"24",height:"24",fill:"#fff"}},{tag:"path",attrs:{stroke:"#000",d:"M12.9999 6.5L3 16.5L3 20.9999L7.4999 20.9999L17.4999 11M12.9999 6.5L17.4999 11M12.9999 6.5L16.9999 2.5L21.4999 7L17.4999 11",strokeWidth:"props.strokeWidth",fill:"none"}}]},{tag:"mask",attrs:{id:"props.overlapMaskId_fill2",maskUnits:"userSpaceOnUse",maskContentUnits:"userSpaceOnUse","mask-type":"luminance",x:"0",y:"0",width:"24",height:"24"},children:[{tag:"rect",attrs:{x:"0",y:"0",width:"24",height:"24",fill:"#fff"}},{tag:"path",attrs:{stroke:"#000",d:"M12.9999 6.5L3 16.5L3 20.9999L7.4999 20.9999L17.4999 11M12.9999 6.5L17.4999 11M12.9999 6.5L16.9999 2.5L21.4999 7L17.4999 11",strokeWidth:"props.strokeWidth",fill:"none"}}]}]},{tag:"g",attrs:{id:"edit-1"},children:[{tag:"path",attrs:{id:"fill1",fill:"props.fillColor1",d:"M3.0001 20.9999L7.5 20.9999L17.5 11L13 6.5L3.0001 16.5L3.0001 20.9999Z",mask:"props.overlapMaskUrl_fill1"}},{tag:"path",attrs:{id:"fill2",fill:"props.fillColor2",d:"M21.5 7L17 2.5L13 6.5L17.5 11L21.5 7Z",mask:"props.overlapMaskUrl_fill2"}},{tag:"path",attrs:{id:"stroke1",stroke:"props.strokeColor1",d:"M12.9999 6.5L3 16.5L3 20.9999L7.4999 20.9999L17.4999 11M12.9999 6.5L17.4999 11M12.9999 6.5L16.9999 2.5L21.4999 7L17.4999 11",strokeWidth:"props.strokeWidth"}}]}]},KP=ae({name:"Edit1Icon",props:{size:{type:String},onClick:{type:Function},fillColor:{type:[Array,String]},strokeColor:{type:[Array,String]},strokeWidth:{type:Number}},setup(e,t){var n,r,{attrs:a}=t,o=Pt,l=o?o():"".concat((n=(r=Qe())===null||r===void 0?void 0:r.uid)!==null&&n!==void 0?n:"unknown"),i=l.replace(/[^a-zA-Z0-9_]/g,""),u=w(()=>e.size),c=w(()=>e.strokeColor?Array.isArray(e.strokeColor)?e.strokeColor[0]:e.strokeColor:"currentColor"),d=w(()=>{var f;return e.strokeColor?Array.isArray(e.strokeColor)?(f=e.strokeColor[1])!==null&&f!==void 0?f:e.strokeColor[0]:e.strokeColor:"currentColor"}),s=w(()=>e.fillColor?Array.isArray(e.fillColor)?e.fillColor[0]:e.fillColor:"transparent"),v=w(()=>{var f;return e.fillColor?Array.isArray(e.fillColor)?(f=e.fillColor[1])!==null&&f!==void 0?f:e.fillColor[0]:e.fillColor:"transparent"}),p=w(()=>e.fillColor?Array.isArray(e.fillColor)?e.fillColor[0]:e.fillColor:"currentColor"),{className:h,style:y}=Tt(u),g=w(()=>["t-icon","t-icon-edit-1",h.value]),b=w(()=>af(af({fill:"none"},y.value),a.style)),C=w(()=>({class:g.value,style:b.value,onClick:f=>{var m;return(m=e.onClick)===null||m===void 0?void 0:m.call(e,{e:f})},strokeColor1:c.value,strokeColor2:d.value,fillColor1:s.value,fillColor2:v.value,strokeWidth:e.strokeWidth||2,filledColor:p.value,iconId:"edit-1",overlapMaskInstanceId:i}));return()=>Dt(zP,C.value)}});function of(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(e);t&&(r=r.filter(function(a){return Object.getOwnPropertyDescriptor(e,a).enumerable})),n.push.apply(n,r)}return n}function lf(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?of(Object(n),!0).forEach(function(r){kt(e,r,n[r])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):of(Object(n)).forEach(function(r){Object.defineProperty(e,r,Object.getOwnPropertyDescriptor(n,r))})}return e}var WP={tag:"svg",attrs:{fill:"none",viewBox:"0 0 24 24",width:"1em",height:"1em"},children:[{tag:"g",attrs:{id:"ellipsis"},children:[{tag:"g",attrs:{id:"stroke1"},children:[{tag:"path",attrs:{stroke:"props.strokeColor1",d:"M4 11.5H5V12.5H4V11.5Z M11.5 11.5H12.5V12.5H11.5V11.5Z M19 11.5H20V12.5H19V11.5Z",strokeLinecap:"square",strokeWidth:"props.strokeWidth"}}]}]}]},HP=ae({name:"EllipsisIcon",props:{size:{type:String},onClick:{type:Function},fillColor:{type:[Array,String]},strokeColor:{type:[Array,String]},strokeWidth:{type:Number}},setup(e,t){var n,r,{attrs:a}=t,o=Pt,l=o?o():"".concat((n=(r=Qe())===null||r===void 0?void 0:r.uid)!==null&&n!==void 0?n:"unknown"),i=l.replace(/[^a-zA-Z0-9_]/g,""),u=w(()=>e.size),c=w(()=>e.strokeColor?Array.isArray(e.strokeColor)?e.strokeColor[0]:e.strokeColor:"currentColor"),d=w(()=>{var f;return e.strokeColor?Array.isArray(e.strokeColor)?(f=e.strokeColor[1])!==null&&f!==void 0?f:e.strokeColor[0]:e.strokeColor:"currentColor"}),s=w(()=>e.fillColor?Array.isArray(e.fillColor)?e.fillColor[0]:e.fillColor:"transparent"),v=w(()=>{var f;return e.fillColor?Array.isArray(e.fillColor)?(f=e.fillColor[1])!==null&&f!==void 0?f:e.fillColor[0]:e.fillColor:"transparent"}),p=w(()=>e.fillColor?Array.isArray(e.fillColor)?e.fillColor[0]:e.fillColor:"currentColor"),{className:h,style:y}=Tt(u),g=w(()=>["t-icon","t-icon-ellipsis",h.value]),b=w(()=>lf(lf({fill:"none"},y.value),a.style)),C=w(()=>({class:g.value,style:b.value,onClick:f=>{var m;return(m=e.onClick)===null||m===void 0?void 0:m.call(e,{e:f})},strokeColor1:c.value,strokeColor2:d.value,fillColor1:s.value,fillColor2:v.value,strokeWidth:e.strokeWidth||2,filledColor:p.value,iconId:"ellipsis",overlapMaskInstanceId:i}));return()=>Dt(WP,C.value)}});function uf(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(e);t&&(r=r.filter(function(a){return Object.getOwnPropertyDescriptor(e,a).enumerable})),n.push.apply(n,r)}return n}function sf(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?uf(Object(n),!0).forEach(function(r){kt(e,r,n[r])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):uf(Object(n)).forEach(function(r){Object.defineProperty(e,r,Object.getOwnPropertyDescriptor(n,r))})}return e}var UP={tag:"svg",attrs:{fill:"none",viewBox:"0 0 24 24",width:"1em",height:"1em"},children:[{tag:"path",attrs:{fill:"props.filledColor",d:"M12 1C18.0751 1 23 5.92487 23 12C23 18.0751 18.0751 23 12 23C5.92487 23 1 18.0751 1 12C1 5.92487 5.92487 1 12 1ZM11.0001 14H13.0001V6.49998H11.0001V14ZM13.004 15.5H11.0001V17.5039H13.004V15.5Z"}}]},qP=ae({name:"ErrorCircleFilledIcon",props:{size:{type:String},onClick:{type:Function},fillColor:{type:[Array,String]},strokeColor:{type:[Array,String]},strokeWidth:{type:Number}},setup(e,t){var n,r,{attrs:a}=t,o=Pt,l=o?o():"".concat((n=(r=Qe())===null||r===void 0?void 0:r.uid)!==null&&n!==void 0?n:"unknown"),i=l.replace(/[^a-zA-Z0-9_]/g,""),u=w(()=>e.size),c=w(()=>e.strokeColor?Array.isArray(e.strokeColor)?e.strokeColor[0]:e.strokeColor:"currentColor"),d=w(()=>{var f;return e.strokeColor?Array.isArray(e.strokeColor)?(f=e.strokeColor[1])!==null&&f!==void 0?f:e.strokeColor[0]:e.strokeColor:"currentColor"}),s=w(()=>e.fillColor?Array.isArray(e.fillColor)?e.fillColor[0]:e.fillColor:"transparent"),v=w(()=>{var f;return e.fillColor?Array.isArray(e.fillColor)?(f=e.fillColor[1])!==null&&f!==void 0?f:e.fillColor[0]:e.fillColor:"transparent"}),p=w(()=>e.fillColor?Array.isArray(e.fillColor)?e.fillColor[0]:e.fillColor:"currentColor"),{className:h,style:y}=Tt(u),g=w(()=>["t-icon","t-icon-error-circle-filled",h.value]),b=w(()=>sf(sf({fill:"none"},y.value),a.style)),C=w(()=>({class:g.value,style:b.value,onClick:f=>{var m;return(m=e.onClick)===null||m===void 0?void 0:m.call(e,{e:f})},strokeColor1:c.value,strokeColor2:d.value,fillColor1:s.value,fillColor2:v.value,strokeWidth:e.strokeWidth||2,filledColor:p.value,iconId:"error-circle-filled",overlapMaskInstanceId:i}));return()=>Dt(UP,C.value)}});function cf(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(e);t&&(r=r.filter(function(a){return Object.getOwnPropertyDescriptor(e,a).enumerable})),n.push.apply(n,r)}return n}function df(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?cf(Object(n),!0).forEach(function(r){kt(e,r,n[r])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):cf(Object(n)).forEach(function(r){Object.defineProperty(e,r,Object.getOwnPropertyDescriptor(n,r))})}return e}var GP={tag:"svg",attrs:{fill:"none",viewBox:"0 0 24 24",width:"1em",height:"1em"},children:[{tag:"defs",attrs:{},children:[{tag:"mask",attrs:{id:"props.overlapMaskId_fill1",maskUnits:"userSpaceOnUse",maskContentUnits:"userSpaceOnUse","mask-type":"luminance",x:"0",y:"0",width:"24",height:"24"},children:[{tag:"rect",attrs:{x:"0",y:"0",width:"24",height:"24",fill:"#fff"}},{tag:"path",attrs:{stroke:"#000",d:"M19.5 4H4.5L10.5 12.5V20H13.5V12.5L19.5 4Z",fillRule:"evenodd",strokeLinecap:"square",strokeWidth:"props.strokeWidth",clipRule:"evenodd",fill:"none"}}]}]},{tag:"g",attrs:{id:"filter"},children:[{tag:"path",attrs:{id:"fill1",fill:"props.fillColor1",d:"M19.5 4H4.5L10.5 12.5V20H13.5V12.5L19.5 4Z",fillRule:"evenodd",clipRule:"evenodd",mask:"props.overlapMaskUrl_fill1"}},{tag:"path",attrs:{id:"stroke1",stroke:"props.strokeColor1",d:"M19.5 4H4.5L10.5 12.5V20H13.5V12.5L19.5 4Z",fillRule:"evenodd",strokeLinecap:"square",strokeWidth:"props.strokeWidth",clipRule:"evenodd"}}]}]},YP=ae({name:"FilterIcon",props:{size:{type:String},onClick:{type:Function},fillColor:{type:[Array,String]},strokeColor:{type:[Array,String]},strokeWidth:{type:Number}},setup(e,t){var n,r,{attrs:a}=t,o=Pt,l=o?o():"".concat((n=(r=Qe())===null||r===void 0?void 0:r.uid)!==null&&n!==void 0?n:"unknown"),i=l.replace(/[^a-zA-Z0-9_]/g,""),u=w(()=>e.size),c=w(()=>e.strokeColor?Array.isArray(e.strokeColor)?e.strokeColor[0]:e.strokeColor:"currentColor"),d=w(()=>{var f;return e.strokeColor?Array.isArray(e.strokeColor)?(f=e.strokeColor[1])!==null&&f!==void 0?f:e.strokeColor[0]:e.strokeColor:"currentColor"}),s=w(()=>e.fillColor?Array.isArray(e.fillColor)?e.fillColor[0]:e.fillColor:"transparent"),v=w(()=>{var f;return e.fillColor?Array.isArray(e.fillColor)?(f=e.fillColor[1])!==null&&f!==void 0?f:e.fillColor[0]:e.fillColor:"transparent"}),p=w(()=>e.fillColor?Array.isArray(e.fillColor)?e.fillColor[0]:e.fillColor:"currentColor"),{className:h,style:y}=Tt(u),g=w(()=>["t-icon","t-icon-filter",h.value]),b=w(()=>df(df({fill:"none"},y.value),a.style)),C=w(()=>({class:g.value,style:b.value,onClick:f=>{var m;return(m=e.onClick)===null||m===void 0?void 0:m.call(e,{e:f})},strokeColor1:c.value,strokeColor2:d.value,fillColor1:s.value,fillColor2:v.value,strokeWidth:e.strokeWidth||2,filledColor:p.value,iconId:"filter",overlapMaskInstanceId:i}));return()=>Dt(GP,C.value)}});function ff(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(e);t&&(r=r.filter(function(a){return Object.getOwnPropertyDescriptor(e,a).enumerable})),n.push.apply(n,r)}return n}function vf(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?ff(Object(n),!0).forEach(function(r){kt(e,r,n[r])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):ff(Object(n)).forEach(function(r){Object.defineProperty(e,r,Object.getOwnPropertyDescriptor(n,r))})}return e}var ZP={tag:"svg",attrs:{fill:"none",viewBox:"0 0 24 24",width:"1em",height:"1em"},children:[{tag:"path",attrs:{fill:"props.filledColor",d:"M12 23C18.0751 23 23 18.0751 23 12C23 5.92487 18.0751 1 12 1C5.92487 1 1 5.92487 1 12C1 18.0751 5.92487 23 12 23ZM10.996 8.50002V6.49611H12.9999V8.50002H10.996ZM12.9999 10L12.9999 17.5H10.9999V10L12.9999 10Z"}}]},XP=ae({name:"InfoCircleFilledIcon",props:{size:{type:String},onClick:{type:Function},fillColor:{type:[Array,String]},strokeColor:{type:[Array,String]},strokeWidth:{type:Number}},setup(e,t){var n,r,{attrs:a}=t,o=Pt,l=o?o():"".concat((n=(r=Qe())===null||r===void 0?void 0:r.uid)!==null&&n!==void 0?n:"unknown"),i=l.replace(/[^a-zA-Z0-9_]/g,""),u=w(()=>e.size),c=w(()=>e.strokeColor?Array.isArray(e.strokeColor)?e.strokeColor[0]:e.strokeColor:"currentColor"),d=w(()=>{var f;return e.strokeColor?Array.isArray(e.strokeColor)?(f=e.strokeColor[1])!==null&&f!==void 0?f:e.strokeColor[0]:e.strokeColor:"currentColor"}),s=w(()=>e.fillColor?Array.isArray(e.fillColor)?e.fillColor[0]:e.fillColor:"transparent"),v=w(()=>{var f;return e.fillColor?Array.isArray(e.fillColor)?(f=e.fillColor[1])!==null&&f!==void 0?f:e.fillColor[0]:e.fillColor:"transparent"}),p=w(()=>e.fillColor?Array.isArray(e.fillColor)?e.fillColor[0]:e.fillColor:"currentColor"),{className:h,style:y}=Tt(u),g=w(()=>["t-icon","t-icon-info-circle-filled",h.value]),b=w(()=>vf(vf({fill:"none"},y.value),a.style)),C=w(()=>({class:g.value,style:b.value,onClick:f=>{var m;return(m=e.onClick)===null||m===void 0?void 0:m.call(e,{e:f})},strokeColor1:c.value,strokeColor2:d.value,fillColor1:s.value,fillColor2:v.value,strokeWidth:e.strokeWidth||2,filledColor:p.value,iconId:"info-circle-filled",overlapMaskInstanceId:i}));return()=>Dt(ZP,C.value)}});function hf(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(e);t&&(r=r.filter(function(a){return Object.getOwnPropertyDescriptor(e,a).enumerable})),n.push.apply(n,r)}return n}function gf(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?hf(Object(n),!0).forEach(function(r){kt(e,r,n[r])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):hf(Object(n)).forEach(function(r){Object.defineProperty(e,r,Object.getOwnPropertyDescriptor(n,r))})}return e}var JP={tag:"svg",attrs:{fill:"none",viewBox:"0 0 24 24",width:"1em",height:"1em"},children:[{tag:"defs",attrs:{},children:[{tag:"mask",attrs:{id:"props.overlapMaskId_fill1",maskUnits:"userSpaceOnUse",maskContentUnits:"userSpaceOnUse","mask-type":"luminance",x:"0",y:"0",width:"24",height:"24"},children:[{tag:"rect",attrs:{x:"0",y:"0",width:"24",height:"24",fill:"#fff"}},{tag:"path",attrs:{stroke:"#000",d:"M21 3H3V21L21 21V3Z",strokeLinecap:"square",strokeWidth:"props.strokeWidth",fill:"none"}},{tag:"path",attrs:{stroke:"#000",d:"M16.5 12L7.5 12",strokeLinecap:"square",strokeWidth:"props.strokeWidth",fill:"none"}}]}]},{tag:"g",attrs:{id:"minus-rectangle"},children:[{tag:"path",attrs:{id:"fill1",fill:"props.fillColor1",d:"M21 3H3V21L21 21V3Z",mask:"props.overlapMaskUrl_fill1"}},{tag:"path",attrs:{id:"stroke1",stroke:"props.strokeColor1",d:"M21 3H3V21L21 21V3Z",strokeLinecap:"square",strokeWidth:"props.strokeWidth"}},{tag:"path",attrs:{id:"stroke2",stroke:"props.strokeColor2",d:"M16.5 12L7.5 12",strokeLinecap:"square",strokeWidth:"props.strokeWidth"}}]}]},QP=ae({name:"MinusRectangleIcon",props:{size:{type:String},onClick:{type:Function},fillColor:{type:[Array,String]},strokeColor:{type:[Array,String]},strokeWidth:{type:Number}},setup(e,t){var n,r,{attrs:a}=t,o=Pt,l=o?o():"".concat((n=(r=Qe())===null||r===void 0?void 0:r.uid)!==null&&n!==void 0?n:"unknown"),i=l.replace(/[^a-zA-Z0-9_]/g,""),u=w(()=>e.size),c=w(()=>e.strokeColor?Array.isArray(e.strokeColor)?e.strokeColor[0]:e.strokeColor:"currentColor"),d=w(()=>{var f;return e.strokeColor?Array.isArray(e.strokeColor)?(f=e.strokeColor[1])!==null&&f!==void 0?f:e.strokeColor[0]:e.strokeColor:"currentColor"}),s=w(()=>e.fillColor?Array.isArray(e.fillColor)?e.fillColor[0]:e.fillColor:"transparent"),v=w(()=>{var f;return e.fillColor?Array.isArray(e.fillColor)?(f=e.fillColor[1])!==null&&f!==void 0?f:e.fillColor[0]:e.fillColor:"transparent"}),p=w(()=>e.fillColor?Array.isArray(e.fillColor)?e.fillColor[0]:e.fillColor:"currentColor"),{className:h,style:y}=Tt(u),g=w(()=>["t-icon","t-icon-minus-rectangle",h.value]),b=w(()=>gf(gf({fill:"none"},y.value),a.style)),C=w(()=>({class:g.value,style:b.value,onClick:f=>{var m;return(m=e.onClick)===null||m===void 0?void 0:m.call(e,{e:f})},strokeColor1:c.value,strokeColor2:d.value,fillColor1:s.value,fillColor2:v.value,strokeWidth:e.strokeWidth||2,filledColor:p.value,iconId:"minus-rectangle",overlapMaskInstanceId:i}));return()=>Dt(JP,C.value)}});function pf(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(e);t&&(r=r.filter(function(a){return Object.getOwnPropertyDescriptor(e,a).enumerable})),n.push.apply(n,r)}return n}function mf(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?pf(Object(n),!0).forEach(function(r){kt(e,r,n[r])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):pf(Object(n)).forEach(function(r){Object.defineProperty(e,r,Object.getOwnPropertyDescriptor(n,r))})}return e}var eA={tag:"svg",attrs:{fill:"none",viewBox:"0 0 24 24",width:"1em",height:"1em"},children:[{tag:"g",attrs:{id:"page-first"},children:[{tag:"path",attrs:{id:"stroke1",stroke:"props.strokeColor1",d:"M7.5 18V6M16.25 17.25L11 12L16.25 6.75",strokeLinecap:"square",strokeWidth:"props.strokeWidth"}}]}]},tA=ae({name:"PageFirstIcon",props:{size:{type:String},onClick:{type:Function},fillColor:{type:[Array,String]},strokeColor:{type:[Array,String]},strokeWidth:{type:Number}},setup(e,t){var n,r,{attrs:a}=t,o=Pt,l=o?o():"".concat((n=(r=Qe())===null||r===void 0?void 0:r.uid)!==null&&n!==void 0?n:"unknown"),i=l.replace(/[^a-zA-Z0-9_]/g,""),u=w(()=>e.size),c=w(()=>e.strokeColor?Array.isArray(e.strokeColor)?e.strokeColor[0]:e.strokeColor:"currentColor"),d=w(()=>{var f;return e.strokeColor?Array.isArray(e.strokeColor)?(f=e.strokeColor[1])!==null&&f!==void 0?f:e.strokeColor[0]:e.strokeColor:"currentColor"}),s=w(()=>e.fillColor?Array.isArray(e.fillColor)?e.fillColor[0]:e.fillColor:"transparent"),v=w(()=>{var f;return e.fillColor?Array.isArray(e.fillColor)?(f=e.fillColor[1])!==null&&f!==void 0?f:e.fillColor[0]:e.fillColor:"transparent"}),p=w(()=>e.fillColor?Array.isArray(e.fillColor)?e.fillColor[0]:e.fillColor:"currentColor"),{className:h,style:y}=Tt(u),g=w(()=>["t-icon","t-icon-page-first",h.value]),b=w(()=>mf(mf({fill:"none"},y.value),a.style)),C=w(()=>({class:g.value,style:b.value,onClick:f=>{var m;return(m=e.onClick)===null||m===void 0?void 0:m.call(e,{e:f})},strokeColor1:c.value,strokeColor2:d.value,fillColor1:s.value,fillColor2:v.value,strokeWidth:e.strokeWidth||2,filledColor:p.value,iconId:"page-first",overlapMaskInstanceId:i}));return()=>Dt(eA,C.value)}});function yf(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(e);t&&(r=r.filter(function(a){return Object.getOwnPropertyDescriptor(e,a).enumerable})),n.push.apply(n,r)}return n}function bf(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?yf(Object(n),!0).forEach(function(r){kt(e,r,n[r])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):yf(Object(n)).forEach(function(r){Object.defineProperty(e,r,Object.getOwnPropertyDescriptor(n,r))})}return e}var nA={tag:"svg",attrs:{fill:"none",viewBox:"0 0 24 24",width:"1em",height:"1em"},children:[{tag:"g",attrs:{id:"page-last"},children:[{tag:"path",attrs:{id:"stroke1",stroke:"props.strokeColor1",d:"M16.5 18V6M7.75 17.25L13 12L7.75 6.75",strokeLinecap:"square",strokeWidth:"props.strokeWidth"}}]}]},rA=ae({name:"PageLastIcon",props:{size:{type:String},onClick:{type:Function},fillColor:{type:[Array,String]},strokeColor:{type:[Array,String]},strokeWidth:{type:Number}},setup(e,t){var n,r,{attrs:a}=t,o=Pt,l=o?o():"".concat((n=(r=Qe())===null||r===void 0?void 0:r.uid)!==null&&n!==void 0?n:"unknown"),i=l.replace(/[^a-zA-Z0-9_]/g,""),u=w(()=>e.size),c=w(()=>e.strokeColor?Array.isArray(e.strokeColor)?e.strokeColor[0]:e.strokeColor:"currentColor"),d=w(()=>{var f;return e.strokeColor?Array.isArray(e.strokeColor)?(f=e.strokeColor[1])!==null&&f!==void 0?f:e.strokeColor[0]:e.strokeColor:"currentColor"}),s=w(()=>e.fillColor?Array.isArray(e.fillColor)?e.fillColor[0]:e.fillColor:"transparent"),v=w(()=>{var f;return e.fillColor?Array.isArray(e.fillColor)?(f=e.fillColor[1])!==null&&f!==void 0?f:e.fillColor[0]:e.fillColor:"transparent"}),p=w(()=>e.fillColor?Array.isArray(e.fillColor)?e.fillColor[0]:e.fillColor:"currentColor"),{className:h,style:y}=Tt(u),g=w(()=>["t-icon","t-icon-page-last",h.value]),b=w(()=>bf(bf({fill:"none"},y.value),a.style)),C=w(()=>({class:g.value,style:b.value,onClick:f=>{var m;return(m=e.onClick)===null||m===void 0?void 0:m.call(e,{e:f})},strokeColor1:c.value,strokeColor2:d.value,fillColor1:s.value,fillColor2:v.value,strokeWidth:e.strokeWidth||2,filledColor:p.value,iconId:"page-last",overlapMaskInstanceId:i}));return()=>Dt(nA,C.value)}});function Cf(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(e);t&&(r=r.filter(function(a){return Object.getOwnPropertyDescriptor(e,a).enumerable})),n.push.apply(n,r)}return n}function wf(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?Cf(Object(n),!0).forEach(function(r){kt(e,r,n[r])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):Cf(Object(n)).forEach(function(r){Object.defineProperty(e,r,Object.getOwnPropertyDescriptor(n,r))})}return e}var aA={tag:"svg",attrs:{fill:"none",viewBox:"0 0 24 24",width:"1em",height:"1em"},children:[{tag:"g",attrs:{id:"remove"},children:[{tag:"path",attrs:{id:"stroke1",stroke:"props.strokeColor1",d:"M19 12L5 12",strokeLinecap:"square",strokeWidth:"props.strokeWidth"}}]}]},oA=ae({name:"RemoveIcon",props:{size:{type:String},onClick:{type:Function},fillColor:{type:[Array,String]},strokeColor:{type:[Array,String]},strokeWidth:{type:Number}},setup(e,t){var n,r,{attrs:a}=t,o=Pt,l=o?o():"".concat((n=(r=Qe())===null||r===void 0?void 0:r.uid)!==null&&n!==void 0?n:"unknown"),i=l.replace(/[^a-zA-Z0-9_]/g,""),u=w(()=>e.size),c=w(()=>e.strokeColor?Array.isArray(e.strokeColor)?e.strokeColor[0]:e.strokeColor:"currentColor"),d=w(()=>{var f;return e.strokeColor?Array.isArray(e.strokeColor)?(f=e.strokeColor[1])!==null&&f!==void 0?f:e.strokeColor[0]:e.strokeColor:"currentColor"}),s=w(()=>e.fillColor?Array.isArray(e.fillColor)?e.fillColor[0]:e.fillColor:"transparent"),v=w(()=>{var f;return e.fillColor?Array.isArray(e.fillColor)?(f=e.fillColor[1])!==null&&f!==void 0?f:e.fillColor[0]:e.fillColor:"transparent"}),p=w(()=>e.fillColor?Array.isArray(e.fillColor)?e.fillColor[0]:e.fillColor:"currentColor"),{className:h,style:y}=Tt(u),g=w(()=>["t-icon","t-icon-remove",h.value]),b=w(()=>wf(wf({fill:"none"},y.value),a.style)),C=w(()=>({class:g.value,style:b.value,onClick:f=>{var m;return(m=e.onClick)===null||m===void 0?void 0:m.call(e,{e:f})},strokeColor1:c.value,strokeColor2:d.value,fillColor1:s.value,fillColor2:v.value,strokeWidth:e.strokeWidth||2,filledColor:p.value,iconId:"remove",overlapMaskInstanceId:i}));return()=>Dt(aA,C.value)}});function _f(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(e);t&&(r=r.filter(function(a){return Object.getOwnPropertyDescriptor(e,a).enumerable})),n.push.apply(n,r)}return n}function xf(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?_f(Object(n),!0).forEach(function(r){kt(e,r,n[r])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):_f(Object(n)).forEach(function(r){Object.defineProperty(e,r,Object.getOwnPropertyDescriptor(n,r))})}return e}var lA={tag:"svg",attrs:{fill:"none",viewBox:"0 0 24 24",width:"1em",height:"1em"},children:[{tag:"defs",attrs:{},children:[{tag:"mask",attrs:{id:"props.overlapMaskId_fill1",maskUnits:"userSpaceOnUse",maskContentUnits:"userSpaceOnUse","mask-type":"luminance",x:"0",y:"0",width:"24",height:"24"},children:[{tag:"rect",attrs:{x:"0",y:"0",width:"24",height:"24",fill:"#fff"}},{tag:"circle",attrs:{cx:12,cy:12,r:7,stroke:"#000",strokeLinecap:"square",strokeWidth:"props.strokeWidth",fill:"none"}}]}]},{tag:"g",attrs:{id:"round"},children:[{tag:"circle",attrs:{id:"fill1",cx:12,cy:12,r:7,fill:"props.fillColor1",mask:"props.overlapMaskUrl_fill1"}},{tag:"circle",attrs:{id:"stroke1",cx:12,cy:12,r:7,stroke:"props.strokeColor1",strokeLinecap:"square",strokeWidth:"props.strokeWidth"}}]}]},iA=ae({name:"RoundIcon",props:{size:{type:String},onClick:{type:Function},fillColor:{type:[Array,String]},strokeColor:{type:[Array,String]},strokeWidth:{type:Number}},setup(e,t){var n,r,{attrs:a}=t,o=Pt,l=o?o():"".concat((n=(r=Qe())===null||r===void 0?void 0:r.uid)!==null&&n!==void 0?n:"unknown"),i=l.replace(/[^a-zA-Z0-9_]/g,""),u=w(()=>e.size),c=w(()=>e.strokeColor?Array.isArray(e.strokeColor)?e.strokeColor[0]:e.strokeColor:"currentColor"),d=w(()=>{var f;return e.strokeColor?Array.isArray(e.strokeColor)?(f=e.strokeColor[1])!==null&&f!==void 0?f:e.strokeColor[0]:e.strokeColor:"currentColor"}),s=w(()=>e.fillColor?Array.isArray(e.fillColor)?e.fillColor[0]:e.fillColor:"transparent"),v=w(()=>{var f;return e.fillColor?Array.isArray(e.fillColor)?(f=e.fillColor[1])!==null&&f!==void 0?f:e.fillColor[0]:e.fillColor:"transparent"}),p=w(()=>e.fillColor?Array.isArray(e.fillColor)?e.fillColor[0]:e.fillColor:"currentColor"),{className:h,style:y}=Tt(u),g=w(()=>["t-icon","t-icon-round",h.value]),b=w(()=>xf(xf({fill:"none"},y.value),a.style)),C=w(()=>({class:g.value,style:b.value,onClick:f=>{var m;return(m=e.onClick)===null||m===void 0?void 0:m.call(e,{e:f})},strokeColor1:c.value,strokeColor2:d.value,fillColor1:s.value,fillColor2:v.value,strokeWidth:e.strokeWidth||2,filledColor:p.value,iconId:"round",overlapMaskInstanceId:i}));return()=>Dt(lA,C.value)}});function kf(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(e);t&&(r=r.filter(function(a){return Object.getOwnPropertyDescriptor(e,a).enumerable})),n.push.apply(n,r)}return n}function Sf(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?kf(Object(n),!0).forEach(function(r){kt(e,r,n[r])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):kf(Object(n)).forEach(function(r){Object.defineProperty(e,r,Object.getOwnPropertyDescriptor(n,r))})}return e}var uA={tag:"svg",attrs:{fill:"none",viewBox:"0 0 24 24",width:"1em",height:"1em"},children:[{tag:"defs",attrs:{},children:[{tag:"mask",attrs:{id:"props.overlapMaskId_fill1",maskUnits:"userSpaceOnUse",maskContentUnits:"userSpaceOnUse","mask-type":"luminance",x:"0",y:"0",width:"24",height:"24"},children:[{tag:"rect",attrs:{x:"0",y:"0",width:"24",height:"24",fill:"#fff"}},{tag:"path",attrs:{stroke:"#000",d:"M12.0001 2L20.6604 7V17L12.0001 22L3.33984 17V7L12.0001 2Z",strokeLinecap:"square",strokeWidth:"props.strokeWidth",fill:"none"}},{tag:"path",attrs:{stroke:"#000",d:"M16 12C16 14.2091 14.2091 16 12 16C9.79086 16 8 14.2091 8 12C8 9.79086 9.79086 8 12 8C14.2091 8 16 9.79086 16 12Z",strokeLinecap:"square",strokeWidth:"props.strokeWidth",fill:"none"}}]},{tag:"mask",attrs:{id:"props.overlapMaskId_fill2",maskUnits:"userSpaceOnUse",maskContentUnits:"userSpaceOnUse","mask-type":"luminance",x:"0",y:"0",width:"24",height:"24"},children:[{tag:"rect",attrs:{x:"0",y:"0",width:"24",height:"24",fill:"#fff"}},{tag:"path",attrs:{stroke:"#000",d:"M16 12C16 14.2091 14.2091 16 12 16C9.79086 16 8 14.2091 8 12C8 9.79086 9.79086 8 12 8C14.2091 8 16 9.79086 16 12Z",strokeLinecap:"square",strokeWidth:"props.strokeWidth",fill:"none"}}]}]},{tag:"g",attrs:{id:"setting"},children:[{tag:"path",attrs:{id:"fill1",fill:"props.fillColor1",d:"M20.6604 7L12.0001 2L3.33984 7V17L12.0001 22L20.6604 17V7ZM12 16C14.2091 16 16 14.2091 16 12C16 9.79086 14.2091 8 12 8C9.79086 8 8 9.79086 8 12C8 14.2091 9.79086 16 12 16Z",fillRule:"evenodd",clipRule:"evenodd",mask:"props.overlapMaskUrl_fill1"}},{tag:"path",attrs:{id:"fill2",fill:"props.fillColor2",d:"M16 12C16 14.2091 14.2091 16 12 16C9.79086 16 8 14.2091 8 12C8 9.79086 9.79086 8 12 8C14.2091 8 16 9.79086 16 12Z",mask:"props.overlapMaskUrl_fill2"}},{tag:"path",attrs:{id:"stroke1",stroke:"props.strokeColor1",d:"M12.0001 2L20.6604 7V17L12.0001 22L3.33984 17V7L12.0001 2Z",strokeLinecap:"square",strokeWidth:"props.strokeWidth"}},{tag:"path",attrs:{id:"stroke2",stroke:"props.strokeColor2",d:"M16 12C16 14.2091 14.2091 16 12 16C9.79086 16 8 14.2091 8 12C8 9.79086 9.79086 8 12 8C14.2091 8 16 9.79086 16 12Z",strokeLinecap:"square",strokeWidth:"props.strokeWidth"}}]}]},sA=ae({name:"SettingIcon",props:{size:{type:String},onClick:{type:Function},fillColor:{type:[Array,String]},strokeColor:{type:[Array,String]},strokeWidth:{type:Number}},setup(e,t){var n,r,{attrs:a}=t,o=Pt,l=o?o():"".concat((n=(r=Qe())===null||r===void 0?void 0:r.uid)!==null&&n!==void 0?n:"unknown"),i=l.replace(/[^a-zA-Z0-9_]/g,""),u=w(()=>e.size),c=w(()=>e.strokeColor?Array.isArray(e.strokeColor)?e.strokeColor[0]:e.strokeColor:"currentColor"),d=w(()=>{var f;return e.strokeColor?Array.isArray(e.strokeColor)?(f=e.strokeColor[1])!==null&&f!==void 0?f:e.strokeColor[0]:e.strokeColor:"currentColor"}),s=w(()=>e.fillColor?Array.isArray(e.fillColor)?e.fillColor[0]:e.fillColor:"transparent"),v=w(()=>{var f;return e.fillColor?Array.isArray(e.fillColor)?(f=e.fillColor[1])!==null&&f!==void 0?f:e.fillColor[0]:e.fillColor:"transparent"}),p=w(()=>e.fillColor?Array.isArray(e.fillColor)?e.fillColor[0]:e.fillColor:"currentColor"),{className:h,style:y}=Tt(u),g=w(()=>["t-icon","t-icon-setting",h.value]),b=w(()=>Sf(Sf({fill:"none"},y.value),a.style)),C=w(()=>({class:g.value,style:b.value,onClick:f=>{var m;return(m=e.onClick)===null||m===void 0?void 0:m.call(e,{e:f})},strokeColor1:c.value,strokeColor2:d.value,fillColor1:s.value,fillColor2:v.value,strokeWidth:e.strokeWidth||2,filledColor:p.value,iconId:"setting",overlapMaskInstanceId:i}));return()=>Dt(uA,C.value)}});/**
 * tdesign v1.20.11
 * (c) 2026 tdesign
 * @license MIT
 */function Of(e,t,n,r,a,o,l){try{var i=e[o](l),u=i.value}catch(c){return void n(c)}i.done?t(u):Promise.resolve(u).then(r,a)}function La(e){return function(){var t=this,n=arguments;return new Promise(function(r,a){var o=e.apply(t,n);function l(u){Of(o,r,a,l,i,"next",u)}function i(u){Of(o,r,a,l,i,"throw",u)}l(void 0)})}}var fp={exports:{}},vp={exports:{}};(function(e){function t(n,r){this.v=n,this.k=r}e.exports=t,e.exports.__esModule=!0,e.exports.default=e.exports})(vp);var hp=vp.exports,gp={exports:{}},pp={exports:{}};(function(e){function t(n,r,a,o){var l=Object.defineProperty;try{l({},"",{})}catch{l=0}e.exports=t=function(u,c,d,s){if(c)l?l(u,c,{value:d,enumerable:!s,configurable:!s,writable:!s}):u[c]=d;else{var v=function(h,y){t(u,h,function(g){return this._invoke(h,y,g)})};v("next",0),v("throw",1),v("return",2)}},e.exports.__esModule=!0,e.exports.default=e.exports,t(n,r,a,o)}e.exports=t,e.exports.__esModule=!0,e.exports.default=e.exports})(pp);var mp=pp.exports;(function(e){var t=mp;function n(){/*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/babel/babel/blob/main/packages/babel-helpers/LICENSE */var r,a,o=typeof Symbol=="function"?Symbol:{},l=o.iterator||"@@iterator",i=o.toStringTag||"@@toStringTag";function u(g,b,C,f){var m=b&&b.prototype instanceof d?b:d,O=Object.create(m.prototype);return t(O,"_invoke",function(k,P,F){var A,E,T,j=0,D=F||[],S=!1,x={p:0,n:0,v:r,a:_,f:_.bind(r,4),d:function(I,$){return A=I,E=0,T=r,x.n=$,c}};function _(R,I){for(E=R,T=I,a=0;!S&&j&&!$&&a<D.length;a++){var $,L=D[a],B=x.p,U=L[2];R>3?($=U===I)&&(T=L[(E=L[4])?5:(E=3,3)],L[4]=L[5]=r):L[0]<=B&&(($=R<2&&B<L[1])?(E=0,x.v=I,x.n=L[1]):B<U&&($=R<3||L[0]>I||I>U)&&(L[4]=R,L[5]=I,x.n=U,E=0))}if($||R>1)return c;throw S=!0,I}return function(R,I,$){if(j>1)throw TypeError("Generator is already running");for(S&&I===1&&_(I,$),E=I,T=$;(a=E<2?r:T)||!S;){A||(E?E<3?(E>1&&(x.n=-1),_(E,T)):x.n=T:x.v=T);try{if(j=2,A){if(E||(R="next"),a=A[R]){if(!(a=a.call(A,T)))throw TypeError("iterator result is not an object");if(!a.done)return a;T=a.value,E<2&&(E=0)}else E===1&&(a=A.return)&&a.call(A),E<2&&(T=TypeError("The iterator does not provide a '"+R+"' method"),E=1);A=r}else if((a=(S=x.n<0)?T:k.call(P,x))!==c)break}catch(L){A=r,E=1,T=L}finally{j=1}}return{value:a,done:S}}}(g,C,f),!0),O}var c={};function d(){}function s(){}function v(){}a=Object.getPrototypeOf;var p=[][l]?a(a([][l]())):(t(a={},l,function(){return this}),a),h=v.prototype=d.prototype=Object.create(p);function y(g){return Object.setPrototypeOf?Object.setPrototypeOf(g,v):(g.__proto__=v,t(g,i,"GeneratorFunction")),g.prototype=Object.create(h),g}return s.prototype=v,t(h,"constructor",v),t(v,"constructor",s),s.displayName="GeneratorFunction",t(v,i,"GeneratorFunction"),t(h),t(h,i,"Generator"),t(h,l,function(){return this}),t(h,"toString",function(){return"[object Generator]"}),(e.exports=n=function(){return{w:u,m:y}},e.exports.__esModule=!0,e.exports.default=e.exports)()}e.exports=n,e.exports.__esModule=!0,e.exports.default=e.exports})(gp);var yp=gp.exports,bp={exports:{}},Cp={exports:{}},wp={exports:{}};(function(e){var t=hp,n=mp;function r(a,o){function l(u,c,d,s){try{var v=a[u](c),p=v.value;return p instanceof t?o.resolve(p.v).then(function(h){l("next",h,d,s)},function(h){l("throw",h,d,s)}):o.resolve(p).then(function(h){v.value=h,d(v)},function(h){return l("throw",h,d,s)})}catch(h){s(h)}}var i;this.next||(n(r.prototype),n(r.prototype,typeof Symbol=="function"&&Symbol.asyncIterator||"@asyncIterator",function(){return this})),n(this,"_invoke",function(u,c,d){function s(){return new o(function(v,p){l(u,d,v,p)})}return i=i?i.then(s,s):s()},!0)}e.exports=r,e.exports.__esModule=!0,e.exports.default=e.exports})(wp);var _p=wp.exports;(function(e){var t=yp,n=_p;function r(a,o,l,i,u){return new n(t().w(a,o,l,i),u||Promise)}e.exports=r,e.exports.__esModule=!0,e.exports.default=e.exports})(Cp);var xp=Cp.exports;(function(e){var t=xp;function n(r,a,o,l,i){var u=t(r,a,o,l,i);return u.next().then(function(c){return c.done?c.value:u.next()})}e.exports=n,e.exports.__esModule=!0,e.exports.default=e.exports})(bp);var cA=bp.exports,kp={exports:{}};(function(e){function t(n){var r=Object(n),a=[];for(var o in r)a.unshift(o);return function l(){for(;a.length;)if((o=a.pop())in r)return l.value=o,l.done=!1,l;return l.done=!0,l}}e.exports=t,e.exports.__esModule=!0,e.exports.default=e.exports})(kp);var dA=kp.exports,Sp={exports:{}},Op={exports:{}};(function(e){function t(n){"@babel/helpers - typeof";return e.exports=t=typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?function(r){return typeof r}:function(r){return r&&typeof Symbol=="function"&&r.constructor===Symbol&&r!==Symbol.prototype?"symbol":typeof r},e.exports.__esModule=!0,e.exports.default=e.exports,t(n)}e.exports=t,e.exports.__esModule=!0,e.exports.default=e.exports})(Op);var fA=Op.exports;(function(e){var t=fA.default;function n(r){if(r!=null){var a=r[typeof Symbol=="function"&&Symbol.iterator||"@@iterator"],o=0;if(a)return a.call(r);if(typeof r.next=="function")return r;if(!isNaN(r.length))return{next:function(){return r&&o>=r.length&&(r=void 0),{value:r&&r[o++],done:!r}}}}throw new TypeError(t(r)+" is not iterable")}e.exports=n,e.exports.__esModule=!0,e.exports.default=e.exports})(Sp);var vA=Sp.exports;(function(e){var t=hp,n=yp,r=cA,a=xp,o=_p,l=dA,i=vA;function u(){var c=n(),d=c.m(u),s=(Object.getPrototypeOf?Object.getPrototypeOf(d):d.__proto__).constructor;function v(y){var g=typeof y=="function"&&y.constructor;return!!g&&(g===s||(g.displayName||g.name)==="GeneratorFunction")}var p={throw:1,return:2,break:3,continue:3};function h(y){var g,b;return function(C){g||(g={stop:function(){return b(C.a,2)},catch:function(){return C.v},abrupt:function(m,O){return b(C.a,p[m],O)},delegateYield:function(m,O,k){return g.resultName=O,b(C.d,i(m),k)},finish:function(m){return b(C.f,m)}},b=function(m,O,k){C.p=g.prev,C.n=g.next;try{return m(O,k)}finally{g.next=C.n}}),g.resultName&&(g[g.resultName]=C.v,g.resultName=void 0),g.sent=C.v,g.next=C.n;try{return y.call(this,g)}finally{C.p=g.prev,C.n=g.next}}}return(e.exports=u=function(){return{wrap:function(b,C,f,m){return c.w(h(b),C,f,m&&m.reverse())},isGeneratorFunction:v,mark:c.m,awrap:function(b,C){return new t(b,C)},AsyncIterator:o,async:function(b,C,f,m,O){return(v(C)?a:r)(h(b),C,f,m,O)},keys:l,values:i}},e.exports.__esModule=!0,e.exports.default=e.exports)()}e.exports=u,e.exports.__esModule=!0,e.exports.default=e.exports})(fp);var hA=fp.exports,$l=hA(),gA=$l;try{regeneratorRuntime=$l}catch{(typeof globalThis>"u"?"undefined":_t(globalThis))==="object"?globalThis.regeneratorRuntime=$l:Function("r","regeneratorRuntime = r")($l)}var Hn=Oi(gA);/**
 * tdesign v1.20.11
 * (c) 2026 tdesign
 * @license MIT
 */var pA={container:{type:[String,Function],default:function(){return function(){return window}}},content:{type:[String,Function]},default:{type:[String,Function]},offsetBottom:{type:Number,default:0},offsetTop:{type:Number,default:0},zIndex:{type:Number},onFixedChange:Function};/**
 * tdesign v1.20.11
 * (c) 2026 tdesign
 * @license MIT
 */var mA=ae({name:"TAffix",props:pA,emits:["fixedChange"],setup:function(t,n){var r,a=Se("affix"),o=xn(),l=K(null),i=K(null),u=K((r=document)===null||r===void 0?void 0:r.createElement("div")),c=K(!1),d=K(!1),s=K(),v=K(),p=0,h=function(){c.value||(p=window.requestAnimationFrame(function(){var C,f;p=0;var m=(C=(f=l.value)===null||f===void 0?void 0:f.getBoundingClientRect())!==null&&C!==void 0?C:{top:0,width:0,height:0},O=m.top,k=m.width,P=m.height,F=0;s.value instanceof HTMLElement&&(F=s.value.getBoundingClientRect().top);var A,E=O-F,T=s.value[s.value instanceof Window?"innerHeight":"clientHeight"]-P,j=F+T-t.offsetBottom;if(!rr(t.offsetTop)&&E<=t.offsetTop?A=F+t.offsetTop:!rr(t.offsetBottom)&&O>=j?A=j:A=!1,i.value){var D=A!==!1,S=l.value.contains(u.value);D?(i.value.className=a.value,v.value={top:"".concat(A,"px"),width:"".concat(k,"px"),height:"".concat(P,"px"),zIndex:t.zIndex},S||(u.value.style.width="".concat(k,"px"),u.value.style.height="".concat(P,"px"),l.value.appendChild(u.value))):(i.value.removeAttribute("class"),v.value=void 0,S&&u.value.remove()),n.emit("fixedChange",D,{top:Number(A)}),$e(t.onFixedChange)&&t.onFixedChange(D,{top:Number(A)})}c.value=!1}),c.value=!0)},y=function(){var b=La(Hn.mark(function C(){return Hn.wrap(function(f){for(;;)switch(f.prev=f.next){case 0:return f.next=1,Mt();case 1:if(!d.value){f.next=2;break}return f.abrupt("return");case 2:s.value=hE(t.container),yt(s.value,"scroll",h),yt(window,"resize",h),d.value=!0;case 3:case"end":return f.stop()}},C)}));return function(){return b.apply(this,arguments)}}(),g=function(){!s.value||!d.value||(ut(s.value,"scroll",h),ut(window,"resize",h),p&&window.cancelAnimationFrame(p),d.value=!1)};return fe(function(){return t.offsetTop},function(){h()}),fe(function(){return t.offsetBottom},function(){h()}),fe(function(){return t.zIndex},function(){h()}),tt(y),sy(y),cy(g),_n(g),n.expose({scrollContainer:s,affixWrapRef:l,handleScroll:h}),function(){return M("div",{ref:l},[M("div",{ref:i,style:v.value},[o("default","content")])])}}});/**
 * tdesign v1.20.11
 * (c) 2026 tdesign
 * @license MIT
 */var hl=Ct(mA),Cn="top",Yn="bottom",Zn="right",wn="left",Xs="auto",qo=[Cn,Yn,Zn,wn],Na="start",Io="end",yA="clippingParents",Ep="viewport",ro="popper",bA="reference",Ef=qo.reduce(function(e,t){return e.concat([t+"-"+Na,t+"-"+Io])},[]),Pp=[].concat(qo,[Xs]).reduce(function(e,t){return e.concat([t,t+"-"+Na,t+"-"+Io])},[]),CA="beforeRead",wA="read",_A="afterRead",xA="beforeMain",kA="main",SA="afterMain",OA="beforeWrite",EA="write",PA="afterWrite",AA=[CA,wA,_A,xA,kA,SA,OA,EA,PA];function hr(e){return e?(e.nodeName||"").toLowerCase():null}function Rn(e){if(e==null)return window;if(e.toString()!=="[object Window]"){var t=e.ownerDocument;return t&&t.defaultView||window}return e}function ua(e){var t=Rn(e).Element;return e instanceof t||e instanceof Element}function qn(e){var t=Rn(e).HTMLElement;return e instanceof t||e instanceof HTMLElement}function Js(e){if(typeof ShadowRoot>"u")return!1;var t=Rn(e).ShadowRoot;return e instanceof t||e instanceof ShadowRoot}function DA(e){var t=e.state;Object.keys(t.elements).forEach(function(n){var r=t.styles[n]||{},a=t.attributes[n]||{},o=t.elements[n];!qn(o)||!hr(o)||(Object.assign(o.style,r),Object.keys(a).forEach(function(l){var i=a[l];i===!1?o.removeAttribute(l):o.setAttribute(l,i===!0?"":i)}))})}function TA(e){var t=e.state,n={popper:{position:t.options.strategy,left:"0",top:"0",margin:"0"},arrow:{position:"absolute"},reference:{}};return Object.assign(t.elements.popper.style,n.popper),t.styles=n,t.elements.arrow&&Object.assign(t.elements.arrow.style,n.arrow),function(){Object.keys(t.elements).forEach(function(r){var a=t.elements[r],o=t.attributes[r]||{},l=Object.keys(t.styles.hasOwnProperty(r)?t.styles[r]:n[r]),i=l.reduce(function(u,c){return u[c]="",u},{});!qn(a)||!hr(a)||(Object.assign(a.style,i),Object.keys(o).forEach(function(u){a.removeAttribute(u)}))})}}const IA={name:"applyStyles",enabled:!0,phase:"write",fn:DA,effect:TA,requires:["computeStyles"]};function fr(e){return e.split("-")[0]}var ta=Math.max,Yl=Math.min,Ba=Math.round;function Lu(){var e=navigator.userAgentData;return e!=null&&e.brands&&Array.isArray(e.brands)?e.brands.map(function(t){return t.brand+"/"+t.version}).join(" "):navigator.userAgent}function Ap(){return!/^((?!chrome|android).)*safari/i.test(Lu())}function Va(e,t,n){t===void 0&&(t=!1),n===void 0&&(n=!1);var r=e.getBoundingClientRect(),a=1,o=1;t&&qn(e)&&(a=e.offsetWidth>0&&Ba(r.width)/e.offsetWidth||1,o=e.offsetHeight>0&&Ba(r.height)/e.offsetHeight||1);var l=ua(e)?Rn(e):window,i=l.visualViewport,u=!Ap()&&n,c=(r.left+(u&&i?i.offsetLeft:0))/a,d=(r.top+(u&&i?i.offsetTop:0))/o,s=r.width/a,v=r.height/o;return{width:s,height:v,top:d,right:c+s,bottom:d+v,left:c,x:c,y:d}}function Qs(e){var t=Va(e),n=e.offsetWidth,r=e.offsetHeight;return Math.abs(t.width-n)<=1&&(n=t.width),Math.abs(t.height-r)<=1&&(r=t.height),{x:e.offsetLeft,y:e.offsetTop,width:n,height:r}}function Dp(e,t){var n=t.getRootNode&&t.getRootNode();if(e.contains(t))return!0;if(n&&Js(n)){var r=t;do{if(r&&e.isSameNode(r))return!0;r=r.parentNode||r.host}while(r)}return!1}function Er(e){return Rn(e).getComputedStyle(e)}function $A(e){return["table","td","th"].indexOf(hr(e))>=0}function Wr(e){return((ua(e)?e.ownerDocument:e.document)||window.document).documentElement}function Di(e){return hr(e)==="html"?e:e.assignedSlot||e.parentNode||(Js(e)?e.host:null)||Wr(e)}function Pf(e){return!qn(e)||Er(e).position==="fixed"?null:e.offsetParent}function RA(e){var t=/firefox/i.test(Lu()),n=/Trident/i.test(Lu());if(n&&qn(e)){var r=Er(e);if(r.position==="fixed")return null}var a=Di(e);for(Js(a)&&(a=a.host);qn(a)&&["html","body"].indexOf(hr(a))<0;){var o=Er(a);if(o.transform!=="none"||o.perspective!=="none"||o.contain==="paint"||["transform","perspective"].indexOf(o.willChange)!==-1||t&&o.willChange==="filter"||t&&o.filter&&o.filter!=="none")return a;a=a.parentNode}return null}function Go(e){for(var t=Rn(e),n=Pf(e);n&&$A(n)&&Er(n).position==="static";)n=Pf(n);return n&&(hr(n)==="html"||hr(n)==="body"&&Er(n).position==="static")?t:n||RA(e)||t}function ec(e){return["top","bottom"].indexOf(e)>=0?"x":"y"}function mo(e,t,n){return ta(e,Yl(t,n))}function jA(e,t,n){var r=mo(e,t,n);return r>n?n:r}function Tp(){return{top:0,right:0,bottom:0,left:0}}function Ip(e){return Object.assign({},Tp(),e)}function $p(e,t){return t.reduce(function(n,r){return n[r]=e,n},{})}var FA=function(t,n){return t=typeof t=="function"?t(Object.assign({},n.rects,{placement:n.placement})):t,Ip(typeof t!="number"?t:$p(t,qo))};function MA(e){var t,n=e.state,r=e.name,a=e.options,o=n.elements.arrow,l=n.modifiersData.popperOffsets,i=fr(n.placement),u=ec(i),c=[wn,Zn].indexOf(i)>=0,d=c?"height":"width";if(!(!o||!l)){var s=FA(a.padding,n),v=Qs(o),p=u==="y"?Cn:wn,h=u==="y"?Yn:Zn,y=n.rects.reference[d]+n.rects.reference[u]-l[u]-n.rects.popper[d],g=l[u]-n.rects.reference[u],b=Go(o),C=b?u==="y"?b.clientHeight||0:b.clientWidth||0:0,f=y/2-g/2,m=s[p],O=C-v[d]-s[h],k=C/2-v[d]/2+f,P=mo(m,k,O),F=u;n.modifiersData[r]=(t={},t[F]=P,t.centerOffset=P-k,t)}}function LA(e){var t=e.state,n=e.options,r=n.element,a=r===void 0?"[data-popper-arrow]":r;a!=null&&(typeof a=="string"&&(a=t.elements.popper.querySelector(a),!a)||Dp(t.elements.popper,a)&&(t.elements.arrow=a))}const NA={name:"arrow",enabled:!0,phase:"main",fn:MA,effect:LA,requires:["popperOffsets"],requiresIfExists:["preventOverflow"]};function za(e){return e.split("-")[1]}var BA={top:"auto",right:"auto",bottom:"auto",left:"auto"};function VA(e,t){var n=e.x,r=e.y,a=t.devicePixelRatio||1;return{x:Ba(n*a)/a||0,y:Ba(r*a)/a||0}}function Af(e){var t,n=e.popper,r=e.popperRect,a=e.placement,o=e.variation,l=e.offsets,i=e.position,u=e.gpuAcceleration,c=e.adaptive,d=e.roundOffsets,s=e.isFixed,v=l.x,p=v===void 0?0:v,h=l.y,y=h===void 0?0:h,g=typeof d=="function"?d({x:p,y}):{x:p,y};p=g.x,y=g.y;var b=l.hasOwnProperty("x"),C=l.hasOwnProperty("y"),f=wn,m=Cn,O=window;if(c){var k=Go(n),P="clientHeight",F="clientWidth";if(k===Rn(n)&&(k=Wr(n),Er(k).position!=="static"&&i==="absolute"&&(P="scrollHeight",F="scrollWidth")),k=k,a===Cn||(a===wn||a===Zn)&&o===Io){m=Yn;var A=s&&k===O&&O.visualViewport?O.visualViewport.height:k[P];y-=A-r.height,y*=u?1:-1}if(a===wn||(a===Cn||a===Yn)&&o===Io){f=Zn;var E=s&&k===O&&O.visualViewport?O.visualViewport.width:k[F];p-=E-r.width,p*=u?1:-1}}var T=Object.assign({position:i},c&&BA),j=d===!0?VA({x:p,y},Rn(n)):{x:p,y};if(p=j.x,y=j.y,u){var D;return Object.assign({},T,(D={},D[m]=C?"0":"",D[f]=b?"0":"",D.transform=(O.devicePixelRatio||1)<=1?"translate("+p+"px, "+y+"px)":"translate3d("+p+"px, "+y+"px, 0)",D))}return Object.assign({},T,(t={},t[m]=C?y+"px":"",t[f]=b?p+"px":"",t.transform="",t))}function zA(e){var t=e.state,n=e.options,r=n.gpuAcceleration,a=r===void 0?!0:r,o=n.adaptive,l=o===void 0?!0:o,i=n.roundOffsets,u=i===void 0?!0:i,c={placement:fr(t.placement),variation:za(t.placement),popper:t.elements.popper,popperRect:t.rects.popper,gpuAcceleration:a,isFixed:t.options.strategy==="fixed"};t.modifiersData.popperOffsets!=null&&(t.styles.popper=Object.assign({},t.styles.popper,Af(Object.assign({},c,{offsets:t.modifiersData.popperOffsets,position:t.options.strategy,adaptive:l,roundOffsets:u})))),t.modifiersData.arrow!=null&&(t.styles.arrow=Object.assign({},t.styles.arrow,Af(Object.assign({},c,{offsets:t.modifiersData.arrow,position:"absolute",adaptive:!1,roundOffsets:u})))),t.attributes.popper=Object.assign({},t.attributes.popper,{"data-popper-placement":t.placement})}const KA={name:"computeStyles",enabled:!0,phase:"beforeWrite",fn:zA,data:{}};var gl={passive:!0};function WA(e){var t=e.state,n=e.instance,r=e.options,a=r.scroll,o=a===void 0?!0:a,l=r.resize,i=l===void 0?!0:l,u=Rn(t.elements.popper),c=[].concat(t.scrollParents.reference,t.scrollParents.popper);return o&&c.forEach(function(d){d.addEventListener("scroll",n.update,gl)}),i&&u.addEventListener("resize",n.update,gl),function(){o&&c.forEach(function(d){d.removeEventListener("scroll",n.update,gl)}),i&&u.removeEventListener("resize",n.update,gl)}}const HA={name:"eventListeners",enabled:!0,phase:"write",fn:function(){},effect:WA,data:{}};var UA={left:"right",right:"left",bottom:"top",top:"bottom"};function Rl(e){return e.replace(/left|right|bottom|top/g,function(t){return UA[t]})}var qA={start:"end",end:"start"};function Df(e){return e.replace(/start|end/g,function(t){return qA[t]})}function tc(e){var t=Rn(e),n=t.pageXOffset,r=t.pageYOffset;return{scrollLeft:n,scrollTop:r}}function nc(e){return Va(Wr(e)).left+tc(e).scrollLeft}function GA(e,t){var n=Rn(e),r=Wr(e),a=n.visualViewport,o=r.clientWidth,l=r.clientHeight,i=0,u=0;if(a){o=a.width,l=a.height;var c=Ap();(c||!c&&t==="fixed")&&(i=a.offsetLeft,u=a.offsetTop)}return{width:o,height:l,x:i+nc(e),y:u}}function YA(e){var t,n=Wr(e),r=tc(e),a=(t=e.ownerDocument)==null?void 0:t.body,o=ta(n.scrollWidth,n.clientWidth,a?a.scrollWidth:0,a?a.clientWidth:0),l=ta(n.scrollHeight,n.clientHeight,a?a.scrollHeight:0,a?a.clientHeight:0),i=-r.scrollLeft+nc(e),u=-r.scrollTop;return Er(a||n).direction==="rtl"&&(i+=ta(n.clientWidth,a?a.clientWidth:0)-o),{width:o,height:l,x:i,y:u}}function rc(e){var t=Er(e),n=t.overflow,r=t.overflowX,a=t.overflowY;return/auto|scroll|overlay|hidden/.test(n+a+r)}function Rp(e){return["html","body","#document"].indexOf(hr(e))>=0?e.ownerDocument.body:qn(e)&&rc(e)?e:Rp(Di(e))}function yo(e,t){var n;t===void 0&&(t=[]);var r=Rp(e),a=r===((n=e.ownerDocument)==null?void 0:n.body),o=Rn(r),l=a?[o].concat(o.visualViewport||[],rc(r)?r:[]):r,i=t.concat(l);return a?i:i.concat(yo(Di(l)))}function Nu(e){return Object.assign({},e,{left:e.x,top:e.y,right:e.x+e.width,bottom:e.y+e.height})}function ZA(e,t){var n=Va(e,!1,t==="fixed");return n.top=n.top+e.clientTop,n.left=n.left+e.clientLeft,n.bottom=n.top+e.clientHeight,n.right=n.left+e.clientWidth,n.width=e.clientWidth,n.height=e.clientHeight,n.x=n.left,n.y=n.top,n}function Tf(e,t,n){return t===Ep?Nu(GA(e,n)):ua(t)?ZA(t,n):Nu(YA(Wr(e)))}function XA(e){var t=yo(Di(e)),n=["absolute","fixed"].indexOf(Er(e).position)>=0,r=n&&qn(e)?Go(e):e;return ua(r)?t.filter(function(a){return ua(a)&&Dp(a,r)&&hr(a)!=="body"}):[]}function JA(e,t,n,r){var a=t==="clippingParents"?XA(e):[].concat(t),o=[].concat(a,[n]),l=o[0],i=o.reduce(function(u,c){var d=Tf(e,c,r);return u.top=ta(d.top,u.top),u.right=Yl(d.right,u.right),u.bottom=Yl(d.bottom,u.bottom),u.left=ta(d.left,u.left),u},Tf(e,l,r));return i.width=i.right-i.left,i.height=i.bottom-i.top,i.x=i.left,i.y=i.top,i}function jp(e){var t=e.reference,n=e.element,r=e.placement,a=r?fr(r):null,o=r?za(r):null,l=t.x+t.width/2-n.width/2,i=t.y+t.height/2-n.height/2,u;switch(a){case Cn:u={x:l,y:t.y-n.height};break;case Yn:u={x:l,y:t.y+t.height};break;case Zn:u={x:t.x+t.width,y:i};break;case wn:u={x:t.x-n.width,y:i};break;default:u={x:t.x,y:t.y}}var c=a?ec(a):null;if(c!=null){var d=c==="y"?"height":"width";switch(o){case Na:u[c]=u[c]-(t[d]/2-n[d]/2);break;case Io:u[c]=u[c]+(t[d]/2-n[d]/2);break}}return u}function $o(e,t){t===void 0&&(t={});var n=t,r=n.placement,a=r===void 0?e.placement:r,o=n.strategy,l=o===void 0?e.strategy:o,i=n.boundary,u=i===void 0?yA:i,c=n.rootBoundary,d=c===void 0?Ep:c,s=n.elementContext,v=s===void 0?ro:s,p=n.altBoundary,h=p===void 0?!1:p,y=n.padding,g=y===void 0?0:y,b=Ip(typeof g!="number"?g:$p(g,qo)),C=v===ro?bA:ro,f=e.rects.popper,m=e.elements[h?C:v],O=JA(ua(m)?m:m.contextElement||Wr(e.elements.popper),u,d,l),k=Va(e.elements.reference),P=jp({reference:k,element:f,placement:a}),F=Nu(Object.assign({},f,P)),A=v===ro?F:k,E={top:O.top-A.top+b.top,bottom:A.bottom-O.bottom+b.bottom,left:O.left-A.left+b.left,right:A.right-O.right+b.right},T=e.modifiersData.offset;if(v===ro&&T){var j=T[a];Object.keys(E).forEach(function(D){var S=[Zn,Yn].indexOf(D)>=0?1:-1,x=[Cn,Yn].indexOf(D)>=0?"y":"x";E[D]+=j[x]*S})}return E}function QA(e,t){t===void 0&&(t={});var n=t,r=n.placement,a=n.boundary,o=n.rootBoundary,l=n.padding,i=n.flipVariations,u=n.allowedAutoPlacements,c=u===void 0?Pp:u,d=za(r),s=d?i?Ef:Ef.filter(function(h){return za(h)===d}):qo,v=s.filter(function(h){return c.indexOf(h)>=0});v.length===0&&(v=s);var p=v.reduce(function(h,y){return h[y]=$o(e,{placement:y,boundary:a,rootBoundary:o,padding:l})[fr(y)],h},{});return Object.keys(p).sort(function(h,y){return p[h]-p[y]})}function eD(e){if(fr(e)===Xs)return[];var t=Rl(e);return[Df(e),t,Df(t)]}function tD(e){var t=e.state,n=e.options,r=e.name;if(!t.modifiersData[r]._skip){for(var a=n.mainAxis,o=a===void 0?!0:a,l=n.altAxis,i=l===void 0?!0:l,u=n.fallbackPlacements,c=n.padding,d=n.boundary,s=n.rootBoundary,v=n.altBoundary,p=n.flipVariations,h=p===void 0?!0:p,y=n.allowedAutoPlacements,g=t.options.placement,b=fr(g),C=b===g,f=u||(C||!h?[Rl(g)]:eD(g)),m=[g].concat(f).reduce(function(H,N){return H.concat(fr(N)===Xs?QA(t,{placement:N,boundary:d,rootBoundary:s,padding:c,flipVariations:h,allowedAutoPlacements:y}):N)},[]),O=t.rects.reference,k=t.rects.popper,P=new Map,F=!0,A=m[0],E=0;E<m.length;E++){var T=m[E],j=fr(T),D=za(T)===Na,S=[Cn,Yn].indexOf(j)>=0,x=S?"width":"height",_=$o(t,{placement:T,boundary:d,rootBoundary:s,altBoundary:v,padding:c}),R=S?D?Zn:wn:D?Yn:Cn;O[x]>k[x]&&(R=Rl(R));var I=Rl(R),$=[];if(o&&$.push(_[j]<=0),i&&$.push(_[R]<=0,_[I]<=0),$.every(function(H){return H})){A=T,F=!1;break}P.set(T,$)}if(F)for(var L=h?3:1,B=function(N){var W=m.find(function(z){var V=P.get(z);if(V)return V.slice(0,N).every(function(Y){return Y})});if(W)return A=W,"break"},U=L;U>0;U--){var q=B(U);if(q==="break")break}t.placement!==A&&(t.modifiersData[r]._skip=!0,t.placement=A,t.reset=!0)}}const nD={name:"flip",enabled:!0,phase:"main",fn:tD,requiresIfExists:["offset"],data:{_skip:!1}};function If(e,t,n){return n===void 0&&(n={x:0,y:0}),{top:e.top-t.height-n.y,right:e.right-t.width+n.x,bottom:e.bottom-t.height+n.y,left:e.left-t.width-n.x}}function $f(e){return[Cn,Zn,Yn,wn].some(function(t){return e[t]>=0})}function rD(e){var t=e.state,n=e.name,r=t.rects.reference,a=t.rects.popper,o=t.modifiersData.preventOverflow,l=$o(t,{elementContext:"reference"}),i=$o(t,{altBoundary:!0}),u=If(l,r),c=If(i,a,o),d=$f(u),s=$f(c);t.modifiersData[n]={referenceClippingOffsets:u,popperEscapeOffsets:c,isReferenceHidden:d,hasPopperEscaped:s},t.attributes.popper=Object.assign({},t.attributes.popper,{"data-popper-reference-hidden":d,"data-popper-escaped":s})}const aD={name:"hide",enabled:!0,phase:"main",requiresIfExists:["preventOverflow"],fn:rD};function oD(e,t,n){var r=fr(e),a=[wn,Cn].indexOf(r)>=0?-1:1,o=typeof n=="function"?n(Object.assign({},t,{placement:e})):n,l=o[0],i=o[1];return l=l||0,i=(i||0)*a,[wn,Zn].indexOf(r)>=0?{x:i,y:l}:{x:l,y:i}}function lD(e){var t=e.state,n=e.options,r=e.name,a=n.offset,o=a===void 0?[0,0]:a,l=Pp.reduce(function(d,s){return d[s]=oD(s,t.rects,o),d},{}),i=l[t.placement],u=i.x,c=i.y;t.modifiersData.popperOffsets!=null&&(t.modifiersData.popperOffsets.x+=u,t.modifiersData.popperOffsets.y+=c),t.modifiersData[r]=l}const iD={name:"offset",enabled:!0,phase:"main",requires:["popperOffsets"],fn:lD};function uD(e){var t=e.state,n=e.name;t.modifiersData[n]=jp({reference:t.rects.reference,element:t.rects.popper,placement:t.placement})}const sD={name:"popperOffsets",enabled:!0,phase:"read",fn:uD,data:{}};function cD(e){return e==="x"?"y":"x"}function dD(e){var t=e.state,n=e.options,r=e.name,a=n.mainAxis,o=a===void 0?!0:a,l=n.altAxis,i=l===void 0?!1:l,u=n.boundary,c=n.rootBoundary,d=n.altBoundary,s=n.padding,v=n.tether,p=v===void 0?!0:v,h=n.tetherOffset,y=h===void 0?0:h,g=$o(t,{boundary:u,rootBoundary:c,padding:s,altBoundary:d}),b=fr(t.placement),C=za(t.placement),f=!C,m=ec(b),O=cD(m),k=t.modifiersData.popperOffsets,P=t.rects.reference,F=t.rects.popper,A=typeof y=="function"?y(Object.assign({},t.rects,{placement:t.placement})):y,E=typeof A=="number"?{mainAxis:A,altAxis:A}:Object.assign({mainAxis:0,altAxis:0},A),T=t.modifiersData.offset?t.modifiersData.offset[t.placement]:null,j={x:0,y:0};if(k){if(o){var D,S=m==="y"?Cn:wn,x=m==="y"?Yn:Zn,_=m==="y"?"height":"width",R=k[m],I=R+g[S],$=R-g[x],L=p?-F[_]/2:0,B=C===Na?P[_]:F[_],U=C===Na?-F[_]:-P[_],q=t.elements.arrow,H=p&&q?Qs(q):{width:0,height:0},N=t.modifiersData["arrow#persistent"]?t.modifiersData["arrow#persistent"].padding:Tp(),W=N[S],z=N[x],V=mo(0,P[_],H[_]),Y=f?P[_]/2-L-V-W-E.mainAxis:B-V-W-E.mainAxis,J=f?-P[_]/2+L+V+z+E.mainAxis:U+V+z+E.mainAxis,ee=t.elements.arrow&&Go(t.elements.arrow),X=ee?m==="y"?ee.clientTop||0:ee.clientLeft||0:0,oe=(D=T==null?void 0:T[m])!=null?D:0,te=R+Y-oe-X,ve=R+J-oe,he=mo(p?Yl(I,te):I,R,p?ta($,ve):$);k[m]=he,j[m]=he-R}if(i){var ce,ge=m==="x"?Cn:wn,Ie=m==="x"?Yn:Zn,Fe=k[O],Ge=O==="y"?"height":"width",Ye=Fe+g[ge],gt=Fe-g[Ie],Lt=[Cn,wn].indexOf(b)!==-1,Wt=(ce=T==null?void 0:T[O])!=null?ce:0,Ee=Lt?Ye:Fe-P[Ge]-F[Ge]-Wt+E.altAxis,de=Lt?Fe+P[Ge]+F[Ge]-Wt-E.altAxis:gt,pe=p&&Lt?jA(Ee,Fe,de):mo(p?Ee:Ye,Fe,p?de:gt);k[O]=pe,j[O]=pe-Fe}t.modifiersData[r]=j}}const fD={name:"preventOverflow",enabled:!0,phase:"main",fn:dD,requiresIfExists:["offset"]};function vD(e){return{scrollLeft:e.scrollLeft,scrollTop:e.scrollTop}}function hD(e){return e===Rn(e)||!qn(e)?tc(e):vD(e)}function gD(e){var t=e.getBoundingClientRect(),n=Ba(t.width)/e.offsetWidth||1,r=Ba(t.height)/e.offsetHeight||1;return n!==1||r!==1}function pD(e,t,n){n===void 0&&(n=!1);var r=qn(t),a=qn(t)&&gD(t),o=Wr(t),l=Va(e,a,n),i={scrollLeft:0,scrollTop:0},u={x:0,y:0};return(r||!r&&!n)&&((hr(t)!=="body"||rc(o))&&(i=hD(t)),qn(t)?(u=Va(t,!0),u.x+=t.clientLeft,u.y+=t.clientTop):o&&(u.x=nc(o))),{x:l.left+i.scrollLeft-u.x,y:l.top+i.scrollTop-u.y,width:l.width,height:l.height}}function mD(e){var t=new Map,n=new Set,r=[];e.forEach(function(o){t.set(o.name,o)});function a(o){n.add(o.name);var l=[].concat(o.requires||[],o.requiresIfExists||[]);l.forEach(function(i){if(!n.has(i)){var u=t.get(i);u&&a(u)}}),r.push(o)}return e.forEach(function(o){n.has(o.name)||a(o)}),r}function yD(e){var t=mD(e);return AA.reduce(function(n,r){return n.concat(t.filter(function(a){return a.phase===r}))},[])}function bD(e){var t;return function(){return t||(t=new Promise(function(n){Promise.resolve().then(function(){t=void 0,n(e())})})),t}}function CD(e){var t=e.reduce(function(n,r){var a=n[r.name];return n[r.name]=a?Object.assign({},a,r,{options:Object.assign({},a.options,r.options),data:Object.assign({},a.data,r.data)}):r,n},{});return Object.keys(t).map(function(n){return t[n]})}var Rf={placement:"bottom",modifiers:[],strategy:"absolute"};function jf(){for(var e=arguments.length,t=new Array(e),n=0;n<e;n++)t[n]=arguments[n];return!t.some(function(r){return!(r&&typeof r.getBoundingClientRect=="function")})}function wD(e){e===void 0&&(e={});var t=e,n=t.defaultModifiers,r=n===void 0?[]:n,a=t.defaultOptions,o=a===void 0?Rf:a;return function(i,u,c){c===void 0&&(c=o);var d={placement:"bottom",orderedModifiers:[],options:Object.assign({},Rf,o),modifiersData:{},elements:{reference:i,popper:u},attributes:{},styles:{}},s=[],v=!1,p={state:d,setOptions:function(b){var C=typeof b=="function"?b(d.options):b;y(),d.options=Object.assign({},o,d.options,C),d.scrollParents={reference:ua(i)?yo(i):i.contextElement?yo(i.contextElement):[],popper:yo(u)};var f=yD(CD([].concat(r,d.options.modifiers)));return d.orderedModifiers=f.filter(function(m){return m.enabled}),h(),p.update()},forceUpdate:function(){if(!v){var b=d.elements,C=b.reference,f=b.popper;if(jf(C,f)){d.rects={reference:pD(C,Go(f),d.options.strategy==="fixed"),popper:Qs(f)},d.reset=!1,d.placement=d.options.placement,d.orderedModifiers.forEach(function(E){return d.modifiersData[E.name]=Object.assign({},E.data)});for(var m=0;m<d.orderedModifiers.length;m++){if(d.reset===!0){d.reset=!1,m=-1;continue}var O=d.orderedModifiers[m],k=O.fn,P=O.options,F=P===void 0?{}:P,A=O.name;typeof k=="function"&&(d=k({state:d,options:F,name:A,instance:p})||d)}}}},update:bD(function(){return new Promise(function(g){p.forceUpdate(),g(d)})}),destroy:function(){y(),v=!0}};if(!jf(i,u))return p;p.setOptions(c).then(function(g){!v&&c.onFirstUpdate&&c.onFirstUpdate(g)});function h(){d.orderedModifiers.forEach(function(g){var b=g.name,C=g.options,f=C===void 0?{}:C,m=g.effect;if(typeof m=="function"){var O=m({state:d,name:b,instance:p,options:f}),k=function(){};s.push(O||k)}})}function y(){s.forEach(function(g){return g()}),s=[]}return p}}var _D=[HA,sD,KA,IA,iD,nD,fD,NA,aD],xD=wD({defaultModifiers:_D});/**
 * tdesign v1.20.11
 * (c) 2026 tdesign
 * @license MIT
 */var ac={attach:{type:[String,Function],default:void 0},content:{type:[String,Function]},default:{type:[String,Function]},delay:{type:[Number,Array]},destroyOnClose:Boolean,disabled:Boolean,hideEmptyPopup:Boolean,overlayClassName:{type:[String,Object,Array]},overlayInnerClassName:{type:[String,Object,Array]},overlayInnerStyle:{type:[Boolean,Object,Function]},overlayStyle:{type:[Boolean,Object,Function]},placement:{type:String,default:"top"},popperOptions:{type:Object},showArrow:Boolean,trigger:{type:String,default:"hover",validator:function(t){return t?["hover","click","focus","mousedown","context-menu"].includes(t):!0}},triggerElement:{type:[String,Function]},visible:{type:Boolean,default:void 0},modelValue:{type:Boolean,default:void 0},defaultVisible:Boolean,zIndex:{type:Number},onOverlayClick:Function,onScroll:Function,onScrollToBottom:Function,onVisibleChange:Function};/**
 * tdesign v1.20.11
 * (c) 2026 tdesign
 * @license MIT
 */function kD(e){return typeof e=="function"||Object.prototype.toString.call(e)==="[object Object]"&&!sn(e)}function Fp(){var e=arguments.length>0&&arguments[0]!==void 0?arguments[0]:[],t=[];return e.forEach(function(n){vt(n)?t.push.apply(t,_e(n)):n.type===dt?t.push.apply(t,_e(Fp(n.children))):t.push(n)}),t.filter(function(n){return!(n&&(n.type===kh||n.type===dt&&n.children.length===0||n.type===Sh&&n.children.trim()===""))})}function SD(e,t){return!e&&!t?!1:!!(!e||!t||["width","height","x","y"].some(function(n){return e[n]!==t[n]}))}function Mp(e){var t=Qe(),n=K();return tt(function(){n.value=e(t)}),Mo(function(){var r=e(t);n.value!==r&&(n.value=r)}),n}var OD=ae({name:"TPopupTrigger",props:{forwardRef:Function},emits:["resize"],setup:function(t,n){var r=n.emit,a=n.slots,o=Mp(function(i){var u=i.parent.vnode;return u.el.nextElementSibling}),l=K();return fe(o,function(){var i;(i=t.forwardRef)===null||i===void 0||i.call(t,o.value)}),Ho(o,function(i){var u=Oe(i,1),c=u[0].contentRect;l.value=c}),fe(l,function(i,u){SD(i,u)&&r("resize")}),function(){var i,u,c=Fp((i=a.default)===null||i===void 0?void 0:i.call(a));return c.length>1||((u=c[0])===null||u===void 0?void 0:u.type)===Sh?M("span",null,[c]):c[0]}}}),ED=ae({name:"TPopupContent",emits:["resize"],setup:function(t,n){var r=n.emit,a=n.slots,o=Mp(function(l){return l.vnode.el.children[0]});return Ho(o,function(){r("resize")}),function(){return M("div",{style:"position: absolute; top: 0px; left: 0px; width: 100%"},[a.default()])}}}),PD=ae({name:"TPopupContainer",inheritAttrs:!1,props:{parent:Object,visible:Boolean,attach:ac.attach,forwardRef:Function},emits:["resize","contentMounted"],setup:function(t,n){var r=n.emit,a=n.attrs,o=n.slots,l=n.expose,i=K(),u=K(!1);function c(){r("resize")}return tt(function(){requestAnimationFrame(function(){u.value=t.visible})}),fe(function(){return t.visible},function(d){d&&(u.value=t.visible)}),l({unmountContent:function(){u.value=!1}}),function(){var d,s=function(){return Ei(t.attach,i.value)};return M(dt,null,[M(OD,{class:a.class,forwardRef:function(p){t.forwardRef(p),i.value=p},onResize:c},kD(d=o.default())?d:{default:function(){return[d]}}),u.value&&M(Bl,{disabled:!s(),to:s()},{default:function(){return[M(ED,{onResize:c,onVnodeMounted:function(){return r("contentMounted")}},{default:function(){return[o.content&&o.content()]}})]}})])}}});/**
 * tdesign v1.20.11
 * (c) 2026 tdesign
 * @license MIT
 */function Ff(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(e);t&&(r=r.filter(function(a){return Object.getOwnPropertyDescriptor(e,a).enumerable})),n.push.apply(n,r)}return n}function Ji(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?Ff(Object(n),!0).forEach(function(r){G(e,r,n[r])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):Ff(Object(n)).forEach(function(r){Object.defineProperty(e,r,Object.getOwnPropertyDescriptor(n,r))})}return e}function AD(e){return typeof e=="function"||Object.prototype.toString.call(e)==="[object Object]"&&!sn(e)}var Lp="data-td-popup",Bu="data-td-popup-parent";function DD(e){return e.key==="Escape"||e.code==="Escape"||e.keyCode===27}function Qi(e,t){var n=arguments.length>2&&arguments[2]!==void 0?arguments[2]:document,r=[],a=[Bu,Lp];if(!e)return r;return t&&a.unshift(a.pop()),o(e),r;function o(l){var i="[".concat(a[0],'="').concat(l,'"]'),u=Array.from(new Set([].concat(_e(n.querySelectorAll(i)),_e(document.querySelectorAll(i)))));u.forEach(function(c){r.push(c);var d=c.getAttribute(a[1]);d&&d!==l&&o(d)})}}function eu(e,t){return e?t.composedPath().includes(e)||e.contains(t.target):!1}var Mf=Symbol();function TD(e){return e.replace(/-(left|top)$/,"-start").replace(/-(right|bottom)$/,"-end")}function ID(e){var t=[];return{add:function(r,a){r&&(yt(e.value,r,a),t.push(function(){ut(e.value,r,a)}))},clean:function(){t.forEach(function(r){return r==null?void 0:r()}),t.length=0}}}var $D=ae({name:"TPopup",props:Ji(Ji({},ac),{},{expandAnimation:{type:Boolean}}),setup:function(t,n){var r=n.expose,a=Ke(t),o=a.visible,l=a.modelValue,i=a.onVisibleChange,u=On(o,l,t.defaultVisible,i,"visible"),c=Oe(u,2),d=c[0],s=c[1],v=wt(),p=xn(),h=rp("popup",function(){return t.attach},"body"),y,g,b,C=K(),f=K(),m=K(),O=K(),k=K(!1),P=K({}),F=Date.now().toString(36),A=en(Mf,void 0);ar(Mf,{id:F,assertMouseLeave:Y});var E=Se("popup"),T=kn(),j=T.STATUS,D=Ai(),S=D.keepExpand,x=D.keepFade,_=w(function(){return t.expandAnimation?S.value:x.value}),R=w(function(){var te,ve,he=t.trigger!=="hover"?[0,0]:[].concat((te=t.delay)!==null&&te!==void 0?te:[250,150]);return{show:he[0],hide:(ve=he[1])!==null&&ve!==void 0?ve:he[0]}}),I=ID(C);fe(function(){return[t.trigger,C.value]},function(){C.value&&(I.clean(),I.add({hover:"mouseenter",focus:"focusin","context-menu":"contextmenu",click:"click"}[t.trigger],function(te){if(!t.disabled){if(te.type==="contextmenu"&&te.preventDefault(),(te.type==="click"||te.type==="contextmenu")&&d.value){N(te);return}H(te)}}),I.add({hover:"mouseleave",focus:"focusout"}[t.trigger],N))}),fe(function(){return[t.overlayStyle,t.overlayInnerStyle,f.value]},function(){L(),U()},{immediate:!0}),fe(function(){return t.triggerElement},function(te){typeof te=="string"&&Mt(function(){C.value=document.querySelector(te)})},{immediate:!0}),fe(function(){return t.placement},function(){q(),U()}),fe(function(){return d.value},function(te){if(te){!ja&&yt(document,"mousedown",V,!0),t.trigger==="focus"&&vE(C.value,"keydown",function(ve){DD(ve)&&N(ve)});return}!ja&&ut(document,"mousedown",V,!0)},{immediate:!0}),fe(function(){return[d.value,f.value]},function(){d.value&&f.value&&X&&(X==null||X(f.value))}),pr(function(){q(),W(),ut(document,"mousedown",V,!0)}),r({update:U,getOverlay:function(){return f.value},getOverlayState:function(){return{hover:k.value}},getPopper:function(){return y},close:function(){return N()}});function $(){var te=t.overlayStyle;if(!(!C.value||!f.value)){if($e(te))return te(C.value,f.value);if(Je(te))return te}}function L(){var te=t.overlayInnerStyle;!C.value||!f.value||($e(te)?Fa(f.value,te(C.value,f.value)):Je(te)&&Fa(f.value,te))}function B(){var te;if(!C.value||!m.value)return{};var ve=C.value.getBoundingClientRect(),he=m.value.getBoundingClientRect(),ce=t.placement;if(ce.startsWith("top")||ce.startsWith("bottom")){var ge,Ie=Math.abs(ve.left+ve.width/2-he.left),Fe=(ge=m.value.offsetWidth)!==null&&ge!==void 0?ge:m.value.offsetWidth,Ge=Fe-4,Ye=12;return rd(Ie,0,Fe)?{left:"".concat(Au([Ye,Du([Ge,Ie])])-4,"px"),marginLeft:0}:{}}var gt=ve.top+ve.height/2-he.top,Lt=(te=m.value.offsetHeight)!==null&&te!==void 0?te:m.value.clientHeight,Wt=Lt-8,Ee=8;return rd(gt,0,Lt)?{top:"".concat(Au([Ee,Du([Wt,gt])])-4,"px"),marginTop:0}:{}}function U(){if(!(!m.value||!d.value)){if(y){if(C.value.getRootNode()instanceof ShadowRoot)y.state.elements.reference=C.value,y.update();else{for(var te=C.value.getBoundingClientRect(),ve=C.value;ve&&ve!==document.body;)ve=ve.parentElement;var he=ve!==document.body||te.width===0&&te.height===0;he?s(!1,{trigger:z({type:"mouseenter"})}):(y.state.elements.reference=C.value,y.update())}t.showArrow&&(P.value=B());return}y=xD(C.value,m.value,Ji({placement:TD(t.placement),onFirstUpdate:function(){Mt(U)}},t.popperOptions)),t.showArrow&&(P.value=B())}}function q(){if(y){var te;(te=y)===null||te===void 0||te.destroy(),y=null}if(t.destroyOnClose){var ve;(ve=O.value)===null||ve===void 0||ve.unmountContent()}}function H(te){W(),g=setTimeout(function(){s(!0,{trigger:z(te)})},R.value.show)}function N(te){W(),b=setTimeout(function(){s(!1,{trigger:z(te),e:te})},R.value.hide)}function W(){clearTimeout(g),clearTimeout(b)}function z(te){switch(te==null?void 0:te.type){case"mouseenter":return"trigger-element-hover";case"mouseleave":return"trigger-element-hover";case"focusin":return"trigger-element-focus";case"focusout":return"trigger-element-blur";case"click":return"trigger-element-click";case"context-menu":case"keydown":return"keydown-esc";case"mousedown":return"document";default:return"trigger-element-close"}}function V(te){var ve,he,ce=((ve=m.value)===null||ve===void 0?void 0:ve.getRootNode())||((he=C.value)===null||he===void 0?void 0:he.getRootNode());if(!eu(m.value,te)&&!eu(C.value,te)){var ge=Qi(F,!1,ce).find(function(Ie){return eu(Ie,te)});ge&&Qi(ge.getAttribute(Bu),!0,ce).some(function(Ie){return Ie===m.value})||N(te)}}function Y(te){var ve,he;if(k.value=!1,!(t.trigger!=="hover"||C.value.contains(te.target))){var ce=((ve=m.value)===null||ve===void 0?void 0:ve.getRootNode())||((he=C.value)===null||he===void 0?void 0:he.getRootNode()),ge=Qi(F,!1,ce).some(function(Ie){var Fe=Ie.getBoundingClientRect();return te.x>Fe.x&&te.x<Fe.x+Fe.width&&te.y>Fe.y&&te.y<Fe.y+Fe.height});ge||(N(te),A==null||A.assertMouseLeave(te))}}function J(){k.value=!0,d.value&&t.trigger==="hover"&&W()}function ee(te){var ve;(ve=t.onOverlayClick)===null||ve===void 0||ve.call(t,{e:te})}var X=en("updateScrollTop",void 0);function oe(te){var ve,he=te.target,ce=he.scrollTop,ge=he.clientHeight,Ie=he.scrollHeight,Fe=Za(function(Ge){var Ye;return(Ye=t.onScrollToBottom)===null||Ye===void 0?void 0:Ye.call(t,{e:Ge})},100);Math.abs(ge+ce-Ie)<1&&Fe(te),(ve=t.onScroll)===null||ve===void 0||ve.call(t,{e:te})}return function(){var te=v("content"),ve=t.hideEmptyPopup&&["",void 0,null].includes(te),he=d.value||!t.destroyOnClose?hi(M("div",Te(G(G({},Lp,F),Bu,A==null?void 0:A.id),{class:[E.value,t.overlayClassName],ref:function(ge){return m.value=ge},style:[{zIndex:t.zIndex},$(),ve&&{visibility:"hidden"}],onClick:ee,onMouseenter:J,onMouseleave:Y}),[M("div",{class:["".concat(E.value,"__content"),G(G(G({},"".concat(E.value,"__content--text"),xt(t.content)),"".concat(E.value,"__content--arrow"),t.showArrow),j.value.disabled,t.disabled),t.overlayInnerClassName],ref:f,onScroll:oe},[te,t.showArrow&&M("div",{class:"".concat(E.value,"__arrow"),style:P.value},null)])]),[[bs,d.value]]):null;return M(PD,{ref:function(ge){return O.value=ge},forwardRef:function(ge){typeof t.triggerElement!="string"&&(C.value=ge)},onContentMounted:function(){if(d.value){U();var ge=setTimeout(function(){L(),clearTimeout(ge)},60)}},onResize:function(){d.value&&U()},visible:d.value,attach:h.value},{content:function(){return M(jo,{name:"".concat(E.value,"--animation").concat(t.expandAnimation?"-expand":""),appear:!0,css:_.value,onEnter:U,onAfterLeave:q},AD(he)?he:{default:function(){return[he]}})},default:function(){return typeof t.triggerElement=="string"?null:p("default","triggerElement")}})}}});/**
 * tdesign v1.20.11
 * (c) 2026 tdesign
 * @license MIT
 */var oc=Ct($D);/**
 * tdesign v1.20.11
 * (c) 2026 tdesign
 * @license MIT
 */var RD={delay:{type:Number},destroyOnClose:{type:Boolean,default:!0},duration:{type:Number},placement:{type:String,default:"top"},showArrow:{type:Boolean,default:!0},theme:{type:String,default:"default",validator:function(t){return t?["default","primary","success","danger","warning","light"].includes(t):!0}}};/**
 * tdesign v1.20.11
 * (c) 2026 tdesign
 * @license MIT
 */var jD=function(){var t=K(0),n=K(0),r=function(o){t.value=o.clientX,n.value=o.clientY};return ja||(tt(function(){window.addEventListener("mousemove",r,{passive:!0})}),pr(function(){window.removeEventListener("mousemove",r)})),{x:t,y:n}};/**
 * tdesign v1.20.11
 * (c) 2026 tdesign
 * @license MIT
 */function Lf(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(e);t&&(r=r.filter(function(a){return Object.getOwnPropertyDescriptor(e,a).enumerable})),n.push.apply(n,r)}return n}function Gr(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?Lf(Object(n),!0).forEach(function(r){G(e,r,n[r])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):Lf(Object(n)).forEach(function(r){Object.defineProperty(e,r,Object.getOwnPropertyDescriptor(n,r))})}return e}var FD=ae({name:"TTooltip",props:Gr(Gr({},ac),RD),setup:function(t,n){var r=K(null),a=K(null),o=Ke(t),l=o.visible,i=o.modelValue,u=o.onVisibleChange,c=On(l,i,t.defaultVisible,u,"visible"),d=Oe(c,2),s=d[0],v=d[1],p=Qe(),h=K(t.visible||t.defaultVisible),y=Se(),g=wt(),b=xn(),C=jD(),f=C.x,m=K(f.value);tt(function(){t.duration&&h.value&&(r.value=setTimeout(function(){v(!1,{}),clearTimeout(r.value),r.value=null},t.duration))});var O=function(T,j){r.value&&(j==null?void 0:j.trigger)!=="document"||(T&&(m.value=f.value),v(T,j))},k=w(function(){return["".concat(y.value,"-tooltip"),G({},"".concat(y.value,"-tooltip--").concat(t.theme),t.theme),t.overlayClassName]}),P=w(function(){return Gr(Gr({},p==null?void 0:p.vnode.props),{},{placement:t.placement==="mouse"?"bottom-left":t.placement,showArrow:t.placement==="mouse"?!1:t.showArrow,overlayClassName:k.value,onVisibleChange:O,disabled:t.disabled})}),F=w(function(){if(t.placement!=="mouse"||m.value===0)return t.overlayInnerStyle;var E=function(j){return{transform:"translateX(".concat(m.value-j.getBoundingClientRect().left,"px)")}};return t.overlayInnerStyle?function(T,j){return Gr(Gr({},E(T)),$e(t.overlayInnerStyle)?t.overlayInnerStyle(T,j):t.overlayInnerStyle)}:E});fe(function(){return h.value},function(){r.value&&!h.value&&(clearTimeout(r.value),r.value=null)});var A=function(){var T,j;(T=a.value)===null||T===void 0||(j=T.update)===null||j===void 0||j.call(T)};return n.expose({updatePopper:A}),function(){var E=g("content");return M(oc,Te(fa(P.value,["content","default"]),{ref:a,hideEmptyPopup:!0,overlayInnerStyle:F.value,visible:s.value}),Gr({default:function(){return[b("default","triggerElement")]}},!E&&!t.content?{}:{content:function(){return E}}))}}});/**
 * tdesign v1.20.11
 * (c) 2026 tdesign
 * @license MIT
 */var Ti=Ct(FD);/**
 * tdesign v1.20.11
 * (c) 2026 tdesign
 * @license MIT
 */var MD=ae({name:"TFakeArrow",props:{isActive:{type:Boolean},overlayClassName:{type:[String,Object,Array]},overlayStyle:{type:[Object,String]}},setup:function(t){var n=Se("fake-arrow"),r=Ai(),a=r.keepExpand,o=w(function(){return[n.value,G(G({},"".concat(n.value,"--transform"),tP()),"".concat(n.value,"--active"),t.isActive),t.overlayClassName]});return function(){return M("svg",{class:o.value,width:"16",height:"16",viewBox:"0 0 16 16",fill:"none",xmlns:"http://www.w3.org/2000/svg",style:[t.overlayStyle,a.value?null:{transition:"none"}]},[M("path",{d:"M3.75 5.7998L7.99274 10.0425L12.2361 5.79921",stroke:"black","stroke-opacity":"0.9","stroke-width":"1.3",style:{transition:a.value?void 0:"none"}},null)])}}});/**
 * tdesign v1.20.11
 * (c) 2026 tdesign
 * @license MIT
 */var LD={align:{type:String,default:"left",validator:function(t){return t?["left","center","right"].includes(t):!0}},allowInputOverMax:Boolean,autoWidth:Boolean,autocomplete:{type:String,default:void 0},autofocus:Boolean,borderless:Boolean,clearable:Boolean,disabled:{type:Boolean,default:void 0},format:{type:Function},inputClass:{type:[String,Object,Array]},label:{type:[String,Function]},maxcharacter:{type:Number},maxlength:{type:[String,Number]},name:{type:String,default:""},placeholder:{type:String,default:void 0},prefixIcon:{type:Function},readonly:{type:Boolean,default:void 0},showClearIconOnEmpty:Boolean,showLimitNumber:Boolean,size:{type:String,default:"medium",validator:function(t){return t?["small","medium","large"].includes(t):!0}},spellCheck:Boolean,status:{type:String,default:"default",validator:function(t){return t?["default","success","warning","error"].includes(t):!0}},suffix:{type:[String,Function]},suffixIcon:{type:Function},tips:{type:[String,Function]},type:{type:String,default:"text",validator:function(t){return t?["text","number","url","tel","password","search","submit","hidden"].includes(t):!0}},value:{type:[String,Number],default:void 0},modelValue:{type:[String,Number],default:void 0},defaultValue:{type:[String,Number]},onBlur:Function,onChange:Function,onClear:Function,onClick:Function,onCompositionend:Function,onCompositionstart:Function,onEnter:Function,onFocus:Function,onKeydown:Function,onKeypress:Function,onKeyup:Function,onMouseenter:Function,onMouseleave:Function,onPaste:Function,onValidate:Function,onWheel:Function};/**
 * tdesign v1.20.11
 * (c) 2026 tdesign
 * @license MIT
 */var ND=Symbol("FormItemProvide");/**
 * tdesign v1.20.11
 * (c) 2026 tdesign
 * @license MIT
 */function BD(e){var t=function(i){var u=e.value,c=u.allowInputOverMax,d=u.maxlength,s=u.maxcharacter;if(!(d||s)||c||!i)return i;if(d)return eP(i,d);if(s){var v=po(i,s);if(Je(v))return v.characters}},n=w(function(){var l=e.value,i=l.maxlength,u=l.maxcharacter,c=l.value;if(Un(c))return String(c);if(i&&u&&Et.warn("Input","Pick one of maxlength and maxcharacter please."),i){var d=c!=null&&c.length?QE(c):0;return"".concat(d,"/").concat(i)}return u?"".concat(po(c||""),"/").concat(u):""}),r=w(function(){if(n.value){var l=n.value.split("/"),i=Oe(l,2),u=i[0],c=i[1];return Number(u)>Number(c)?"error":""}return""}),a=w(function(){var l=e.value.status;return l||r.value}),o=function(){var i,u;(i=(u=e.value).onValidate)===null||i===void 0||i.call(u,{error:r.value?"exceed-maximum":void 0})};return fe(r,o),tt(function(){r.value&&o()}),{tStatus:a,limitNumber:n,getValueByLimitNumber:t}}/**
 * tdesign v1.20.11
 * (c) 2026 tdesign
 * @license MIT
 */function jl(e,t){return t==="number"?e||e===0?Number(e):void 0:e}function VD(e,t){var n=Ke(e),r=n.value,a=n.modelValue,o=n.onChange,l=K(),i=K(!1),u=K(),c=K(null),d=K(),s=jn(),v=lr(),p=On(r,a,e.defaultValue,o),h=Oe(p,2),y=h[0],g=h[1],b=K(!1),C=K(!1),f=K(e.type),m=K(),O=w(function(){return{value:[void 0,null].includes(y.value)?void 0:String(y.value),status:e.status,maxlength:Number(e.maxlength),maxcharacter:e.maxcharacter,allowInputOverMax:e.allowInputOverMax,onValidate:e.onValidate}}),k=BD(O),P=k.limitNumber,F=k.getValueByLimitNumber,A=k.tStatus,E=w(function(){return(y.value&&!s.value&&e.clearable&&!v.value||e.showClearIconOnEmpty)&&b.value}),T=function(){var z;C.value=!0,(z=m.value)===null||z===void 0||z.focus()},j=function(){var z;C.value=!1,(z=m.value)===null||z===void 0||z.blur()},D=function(z){var V;b.value&&C.value||(l.value=y.value,!e.disabled&&(C.value=!0,(V=e.onFocus)===null||V===void 0||V.call(e,y.value,{e:z})))},S=function(z){var V,Y=z.e,J=e.type==="number"?void 0:"";g(J,{e:Y,trigger:"clear"}),(V=e.onClear)===null||V===void 0||V.call(e,{e:Y})},x=function(z){d.value=z.target},_=function(){if(!s.value){var z=f.value==="password"?"text":"password";f.value=z}},R=function(){var z=arguments.length>0&&arguments[0]!==void 0?arguments[0]:"",V=m.value;if(V){var Y=String(z);V.value&&V.value!==Y&&(V.value=Y)}},I=function(z){var V,Y=z.target,J=Y.value;e.type!=="number"&&typeof y.value=="string"&&J.length>((V=y.value)===null||V===void 0?void 0:V.length)&&(J=F(J)),g(jl(J,e.type),{e:z,trigger:"input"}),Mt(function(){e.type==="number"&&/\.(\d+)?0$/.test(J)?R(J):R(y.value)})},$=function(z){var V=z.inputType&&z.inputType==="insertCompositionText",Y=z.currentTarget.value;if(V||i.value){u.value=Y;return}I(z)},L=function(){var z,V=d.value;if(!V||!V.tagName||!((z=c.value)!==null&&z!==void 0&&z.$el)||!["path","svg"].includes(V.tagName))return!1;for(;V;){var Y;if(((Y=c.value)===null||Y===void 0?void 0:Y.$el)===V)return!0;V=V.parentNode}return!1},B=en(ND,void 0),U=function(z){if(L())T();else{var V;e.format&&(l.value=typeof y.value=="number"||e.type==="number"?y.value:e.format(y.value)),C.value=!1,i.value&&(i.value=!1,u.value=""),(V=e.onBlur)===null||V===void 0||V.call(e,y.value,{e:z}),B==null||B.handleBlur()}},q=function(z){var V;i.value=!1,u.value="",I(z),(V=e.onCompositionend)===null||V===void 0||V.call(e,String(y.value),{e:z})},H=function(z){var V;i.value=!0;var Y=z.currentTarget.value;u.value=Y,(V=e.onCompositionstart)===null||V===void 0||V.call(e,String(y.value),{e:z})},N=function(z){var V,Y;(V=m.value)===null||V===void 0||V.focus(),(Y=e.onClick)===null||Y===void 0||Y.call(e,{e:z})};return fe(function(){return e.autofocus},function(W){W===!0&&Mt(function(){var z;(z=m.value)===null||z===void 0||z.focus()})},{immediate:!0}),fe(y,function(W,z){var V=e.type==="number";z===void 0&&e.format&&typeof W!="number"&&!V?l.value=e.format(W):l.value=W;var Y=typeof W=="number"?W:F(W);Y!==W&&!V&&g(Y,{trigger:"initial"})},{immediate:!0}),fe(function(){return e.type},function(W){f.value=W},{immediate:!0}),t({inputRef:m,focus:T,blur:j}),{isHover:b,focused:C,renderType:f,showClear:E,inputRef:m,clearIconRef:c,inputValue:l,isComposition:i,compositionValue:u,limitNumber:P,tStatus:A,emitFocus:D,formatAndEmitBlur:U,onHandleCompositionend:q,onHandleCompositionstart:H,onRootClick:N,emitPassword:_,handleInput:$,emitClear:S,onClearIconMousedown:x,innerValue:y}}/**
 * tdesign v1.20.11
 * (c) 2026 tdesign
 * @license MIT
 */function zD(e,t,n){var r=function(v){if(!e.disabled){var p=v.code,h=jl(v.currentTarget.value,e.type);if(/enter/i.test(p)||/enter/i.test(v.key)){if(!(n!=null&&n.value)){var y;(y=e.onEnter)===null||y===void 0||y.call(e,h,{e:v})}}else{var g;(g=e.onKeydown)===null||g===void 0||g.call(e,h,{e:v})}}},a=function(v){var p;if(!e.disabled){var h=jl(v.currentTarget.value,e.type);(p=e.onKeyup)===null||p===void 0||p.call(e,h,{e:v})}},o=function(v){var p;if(!e.disabled){var h=jl(v.currentTarget.value,e.type);(p=e.onKeypress)===null||p===void 0||p.call(e,h,{e:v})}},l=function(v){var p;if(!e.disabled){var h=v.clipboardData||window.clipboardData;(p=e.onPaste)===null||p===void 0||p.call(e,{e:v,pasteValue:h==null?void 0:h.getData("text/plain")})}},i=function(v){return t.value=v},u=function(v){var p;return(p=e.onWheel)===null||p===void 0?void 0:p.call(e,{e:v})},c=function(v){var p;i(!0),(p=e.onMouseenter)===null||p===void 0||p.call(e,{e:v})},d=function(v){var p;i(!1),(p=e.onMouseleave)===null||p===void 0||p.call(e,{e:v})};return{isHover:t,handleKeydown:r,handleKeyUp:a,handleKeypress:o,onHandlePaste:l,onHandleMousewheel:u,onInputMouseenter:c,onInputMouseleave:d}}/**
 * tdesign v1.20.11
 * (c) 2026 tdesign
 * @license MIT
 */var KD=100;function WD(e,t,n){var r=Ke(e),a=r.autoWidth,o=r.placeholder,l=K(),i=K(null),u=function(){!l.value||!t.value||(t.value.style.width=getComputedStyle(l.value).width)};Ho(l,function(){a.value&&(i.value=setTimeout(function(){u(),clearTimeout(i.value)},KD))}),_n(function(){clearTimeout(i.value)});var c=function(){fe([n,o],function(){a.value&&Mt(function(){u()})},{immediate:!0})};return tt(function(){a.value&&c()}),{inputPreRef:l}}/**
 * tdesign v1.20.11
 * (c) 2026 tdesign
 * @license MIT
 */var HD=["isHover","tStatus","inputRef","renderType","showClear","focused","inputValue","isComposition","compositionValue","innerValue","limitNumber"];function Nf(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(e);t&&(r=r.filter(function(a){return Object.getOwnPropertyDescriptor(e,a).enumerable})),n.push.apply(n,r)}return n}function Bf(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?Nf(Object(n),!0).forEach(function(r){G(e,r,n[r])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):Nf(Object(n)).forEach(function(r){Object.defineProperty(e,r,Object.getOwnPropertyDescriptor(n,r))})}return e}var UD=ae({name:"TInput",props:Bf(Bf({},LD),{},{showInput:{type:Boolean,default:!0},keepWrapperWidth:{type:Boolean,default:!1}}),setup:function(t,n){var r=n.expose,a=At("input"),o=a.globalConfig,l=Sn({BrowseIcon:xP,BrowseOffIcon:wP,CloseCircleFilledIcon:dp}),i=l.BrowseIcon,u=l.BrowseOffIcon,c=l.CloseCircleFilledIcon,d=lr(),s=jn(),v=Se("input"),p=Se("input__wrap"),h=Se("input__tips"),y=kn(),g=y.STATUS,b=y.SIZE,C=Se(),f=wt(),m=VD(t,r),O=m.isHover,k=m.tStatus,P=m.inputRef,F=m.renderType,A=m.showClear,E=m.focused,T=m.inputValue,j=m.isComposition,D=m.compositionValue,S=m.innerValue,x=m.limitNumber,_=Kr(m,HD),R=WD(t,P,S),I=R.inputPreRef,$=zD(t,O,j),L=w(function(){var H;return(H=t.placeholder)!==null&&H!==void 0?H:o.value.placeholder}),B=w(function(){var H,N={autofocus:t.autofocus,disabled:s.value,readonly:d.value,placeholder:L.value,name:t.name||void 0,type:F.value,autocomplete:(H=t.autocomplete)!==null&&H!==void 0?H:o.value.autocomplete||void 0,unselectable:d.value?"on":"off",spellcheck:t.spellCheck};return ju(N)}),U=w(function(){return[p.value,G({},"".concat(v.value,"--auto-width"),t.autoWidth&&!t.keepWrapperWidth)]}),q=ju({onFocus:_.emitFocus,onBlur:_.formatAndEmitBlur,onKeydown:$.handleKeydown,onKeyup:$.handleKeyUp,onKeypress:$.handleKeypress,onPaste:$.onHandlePaste,onCompositionend:_.onHandleCompositionend,onCompositionstart:_.onHandleCompositionstart});return function(){var H,N,W,z=f("prefixIcon"),V=f("suffixIcon"),Y=f("passwordIcon"),J=f("label",{silent:!0}),ee=f("suffix"),X=x.value&&t.showLimitNumber?M("div",{class:["".concat(C.value,"-input__limit-number"),G({},"".concat(C.value,"-is-disabled"),s.value)]},[x.value]):null,oe=J?M("div",{class:"".concat(v.value,"__prefix")},[J]):null,te=ee||X?M("div",{class:"".concat(v.value,"__suffix")},[ee,X]):null;if(t.type==="password"){var ve=[G({},"".concat(v.value,"__suffix-clear"),!s.value)];F.value==="password"?V=M(u,{class:ve,onClick:_.emitPassword},null):F.value==="text"&&(V=M(i,{class:ve,onClick:_.emitPassword},null))}A.value&&(t.type==="password"?Y=M(c,{ref:_.clearIconRef,class:"".concat(v.value,"__suffix-clear"),onClick:_.emitClear,onMousedown:_.onClearIconMousedown},null):V=M(c,{ref:_.clearIconRef,class:"".concat(v.value,"__suffix-clear"),onClick:_.emitClear,onMousedown:_.onClearIconMousedown},null));var he=[v.value,t.inputClass,G(G(G(G(G(G(G(G(G(G({},b.value[t.size],t.size!=="medium"),g.value.disabled,s.value),g.value.focused,s.value?!1:E.value),"".concat(C.value,"-is-").concat(k.value),k.value&&k.value!=="default"),"".concat(C.value,"-align-").concat(t.align),t.align!=="left"),"".concat(C.value,"-is-readonly"),d.value),"".concat(v.value,"--prefix"),z||oe),"".concat(v.value,"--suffix"),V||te),"".concat(v.value,"--borderless"),t.borderless),"".concat(v.value,"--focused"),E.value)],ce=f("tips"),ge=[h.value,"".concat(C.value,"-tips"),"".concat(C.value,"-is-").concat(k.value||"default")];return hi(M("div",{class:U.value},[M("div",{class:he,onClick:_.onRootClick,onMouseenter:$.onInputMouseenter,onMouseleave:$.onInputMouseleave,onWheel:$.onHandleMousewheel},[z?M("span",{class:["".concat(v.value,"__prefix"),"".concat(v.value,"__prefix-icon")]},[z]):null,oe,M("input",Te({class:["".concat(v.value,"__inner"),G({},"".concat(v.value,"--soft-hidden"),!t.showInput)]},B.value,q,{ref:P,value:j.value?(H=D.value)!==null&&H!==void 0?H:"":(N=T.value)!==null&&N!==void 0?N:"",onInput:function(Fe){return _.handleInput(Fe)}}),null),t.autoWidth&&M("span",{ref:I,class:"".concat(C.value,"-input__input-pre")},[j.value?(W=D.value)!==null&&W!==void 0?W:"":S.value||L.value]),te,Y?M("span",{class:["".concat(v.value,"__suffix"),"".concat(v.value,"__suffix-icon"),"".concat(v.value,"__clear")]},[Y]):null,V?M("span",{class:["".concat(v.value,"__suffix"),"".concat(v.value,"__suffix-icon"),G({},"".concat(v.value,"__clear"),A.value)]},[V]):null]),ce&&M("div",{class:ge},[ce])]),[[bs,t.type!=="hidden"]])}}});/**
 * tdesign v1.20.11
 * (c) 2026 tdesign
 * @license MIT
 */var qD={separate:Boolean};/**
 * tdesign v1.20.11
 * (c) 2026 tdesign
 * @license MIT
 */var GD=ae({name:"TInputGroup",props:qD,setup:function(t){var n=Se("input-group"),r=wt(),a=w(function(){return[n.value,G({},"".concat(n.value,"--separate"),t.separate)]});return function(){return M("div",{class:a.value},[r("default")])}}});/**
 * tdesign v1.20.11
 * (c) 2026 tdesign
 * @license MIT
 */var Ii=Ct(UD);Ct(GD);/**
 * tdesign v1.20.11
 * (c) 2026 tdesign
 * @license MIT
 */var YD={align:{type:String,validator:function(t){return t?["left","center","right"].includes(t):!0}},allowInputOverLimit:{type:Boolean,default:!0},autoWidth:Boolean,autofocus:Boolean,decimalPlaces:{type:[Number,Object],default:void 0},disabled:{type:Boolean,default:void 0},format:{type:Function},inputProps:{type:Object},label:{type:[String,Function]},largeNumber:Boolean,max:{type:[String,Number],default:1/0},min:{type:[String,Number],default:-1/0},placeholder:{type:String,default:void 0},readonly:{type:Boolean,default:void 0},size:{type:String,default:"medium",validator:function(t){return t?["small","medium","large"].includes(t):!0}},status:{type:String,default:"default",validator:function(t){return t?["default","success","warning","error"].includes(t):!0}},step:{type:[String,Number],default:1},suffix:{type:[String,Function]},theme:{type:String,default:"row",validator:function(t){return t?["column","row","normal"].includes(t):!0}},tips:{type:[String,Function]},value:{type:[String,Number],default:void 0},modelValue:{type:[String,Number],default:void 0},defaultValue:{type:[String,Number]},onBlur:Function,onChange:Function,onEnter:Function,onFocus:Function,onKeydown:Function,onKeypress:Function,onKeyup:Function,onValidate:Function};/**
 * tdesign v1.20.11
 * (c) 2026 tdesign
 * @license MIT
 */function xr(e){return new Array(e).fill(0).join("")}function Np(e){if(!e)return!0;if(Un(e))return!Number.isNaN(e);var t=/^[0-9|e|E|-]+\.*[0-9|e|E|-]*$/.test(e);if(!t)return!1;for(var n=0,r=0,a=0,o=0,l=e.length;o<l;o++)if(e[o]==="."&&(a+=1,a>1)||/(e|E)+/.test(e[o])&&(n+=1,n>1)||e[o]==="-"&&(r+=1,r>2))return!1;return!0}function In(e){var t=arguments.length>1&&arguments[1]!==void 0?arguments[1]:!1;return e.indexOf(".")!==-1?(Et.error("InputNumber","num is not a integer number."),e):!e||e==="0"&&t?"":e==="0"?e:(t?e.replace(/0+$/,""):e.replace(/^0+/,""))||"0"}function tu(e,t){for(var n=arguments.length>2&&arguments[2]!==void 0?arguments[2]:!1,r=In(e,n),a=In(t,n),o=r.length>a.length,l=o?r:a,i=o?a:r,u=[],c=[],d=n?0:l.length-i.length,s=n?i.length:l.length,v=s-1;v>=0;v--){var p=v-d,h=Number(l[v])+(Number(i[p])||0)+(c[v]||0);h>=10&&(c[v-1]=1),u.unshift(String(h%10))}return c[-1]&&u.unshift("1"),n?u.concat(l.slice(s,l.length)).join(""):u.join("")}function Ka(e,t){var n=e.split("."),r=Oe(n,2),a=r[0],o=a===void 0?"0":a,l=r[1],i=l===void 0?"0":l,u=t.split("."),c=Oe(u,2),d=c[0],s=d===void 0?"0":d,v=c[1],p=v===void 0?"0":v,h=tu(o,s);if(i==="0"&&p==="0")return h;var y=In(i,!0),g=In(p,!0),b=tu(y,g,!0),C=b.length;return C>y.length&&C>g.length?[In(tu(h,"1")),In(b.slice(1),!0)].filter(function(f){return f}).join("."):[In(h),In(b,!0)].filter(function(f){return f}).join(".")}function Bp(e,t){var n=In(e),r=In(t);if(n.length===r.length){for(var a=0,o=n.length;a<o;a++){if(n[a]>r[a])return 1;if(n[a]<r[a])return-1}return 0}return n.length>r.length?1:-1}function Vp(e,t){for(var n=e&&e!=="0"?e.replace(/0+$/,""):"0",r=t&&t!=="0"?t.replace(/0+$/,""):"0",a=Math.max(n.length,r.length),o=0,l=a;o<l;o++){if((n[o]||0)>(r[o]||0))return 1;if((n[o]||0)<(r[o]||0))return-1}return 0}function Vu(e){var t=e.split("e"),n=Oe(t,2),r=n[0],a=n[1];if(!a)return e;var o=e.split("."),l=Oe(o,2),i=l[0],u=l[1],c=u===void 0?"":u,d=Number(a),s=c.split("e"),v=Oe(s,1),p=v[0];if(d>p.length){var h=xr(d-p.length);return r.replace(/(^0+|\.)/g,"")+h}var y=i.replace(/^0+/,"")+p.slice(0,d),g=p.slice(d);return g?[y,g].join("."):y}function ZD(e,t){var n=Vu(e).split("."),r=Oe(n,2),a=r[0],o=r[1],l=Vu(t).split("."),i=Oe(l,2),u=i[0],c=i[1],d=Bp(a.replace("-",""),u.replace("-","")),s=a.includes("-"),v=u.includes("-");return s&&!v?-1:!s&&v?1:s&&v?d===0?0:d>0?-1:1:d===0?Vp(o,c):d}function Vf(e){return[-1/0,1/0].includes(Number(e))}function zf(e){return Number(e)<Number.MAX_SAFE_INTEGER&&Number(e)>Number.MIN_SAFE_INTEGER}function sa(e,t,n){var r=zf(e)&&zf(t)&&!n,a=Vf(e)||Vf(t);return r||a?Number(e)===Number(t)?0:Number(e)>Number(t)?1:-1:ZD(String(e),String(t))}function ao(e,t,n){if(e===t)return"0";for(var r=n||{},a=r.decimal,o=r.stayZero,l=r.filledZero,i=l?e:In(e,a),u=l?t:In(t,a),c=Bp(i,u)>0,d=c?i:u,s=c?u:i,v=[],p=[],h=a?0:d.length-s.length,y=a?s.length:d.length,g=y-1;g>=0;g--){var b=g-h,C=Number(d[g])-(Number(s[b])||0)-(p[g]||0);C<0&&(p[g-1]=1,C+=10),v.unshift(String(C))}if(a)return v.concat(d.slice(y,d.length)).join("");var f=v.join("");return o||(f=f.replace(/^0+/,"")),In(c?f:"-".concat(f),a)}function Zl(e,t){if(e===t)return"0";var n=sa(e,t,!0)>0,r=n?e:t,a=n?t:e,o=r.split("."),l=Oe(o,2),i=l[0],u=l[1],c=u===void 0?"0":u,d=a.split("."),s=Oe(d,2),v=s[0],p=s[1],h=p===void 0?"0":p,y=ao(i,v);if(c==="0"&&h==="0")return n?y:"-".concat(y);var g="",b=c,C=c.length<h.length;C&&(b="".concat(c).concat(xr(h.length-c.length))),Vp(b,h)>=0?g=ao(b,h,{decimal:!0,stayZero:!0,filledZero:!0}):(C||c==="0"?(g=ao("1".concat(b),h,{stayZero:!0}),g=xr(h.length-g.length)+g):g=ao(c,h,{decimal:!0}),y=ao(y,"1"));var f=g?[y,g].join("."):y;return n?f:"-".concat(f)}function XD(e,t){var n=e[0]==="-",r=t[0]==="-";if(n&&!r){var a=Ka(e.slice(1),t);return"-".concat(a)}return n&&r?Zl(t.slice(1),e.slice(1)):!n&&r?Ka(e,t.slice(1)):Zl(e,t)}function JD(e,t){var n=e[0]==="-",r=t[0]==="-";if(n&&!r)return Zl(t,e.slice(1));if(n&&r){var a=Ka(t.slice(1),e.slice(1));return"-".concat(a)}return!n&&r?Zl(e,t.slice(1)):Ka(e,t)}function Kf(e,t){var n=arguments.length>2&&arguments[2]!==void 0?arguments[2]:!0;if(n)return e.toFixed(t);var r=e.toString().split("."),a=Oe(r,2),o=a[0],l=a[1];if(t===0)return o;if(l){var i=l.slice(0,t);return l.length<t&&(i+=xr(t-l.length)),[o,i].join(".")}return[o,xr(t)].join(".")}function QD(e,t){if(Je(t)){var n;return Kf(e,t.places,(n=t.enableRound)!==null&&n!==void 0?n:!0)}return Kf(e,t,!0)}function zu(e){var t,n=arguments.length>1&&arguments[1]!==void 0?arguments[1]:0,r=arguments.length>2&&arguments[2]!==void 0?arguments[2]:!0;if(Number.isNaN(Number(e)))return"";if(!r)return QD(Number(e),n);var a=Je(n)?n.places:n,o=Je(n)&&(t=n.enableRound)!==null&&t!==void 0?t:!0;if(!xt(e))return String(e);var l=e.split("."),i=Oe(l,2),u=i[0],c=i[1];if(!c)return a>0&&o?[e,xr(a)].join("."):e;if(a===0)return o&&Number(c[0])>=5?Ka(u,"1"):u;var d=c.slice(0,a);if(c.length<a)d+=xr(a-c.length);else if(o){var s,v=(s=d.match(/^0+/))===null||s===void 0?void 0:s[0].length,p=d.match(/^9+/),h=Number(c[a])>=5;d=h?Ka(d,"1"):d,v&&h&&v+d.length>=a&&(d="".concat(xr(a-d.length)).concat(d)),p&&d.length>a&&(u=(Number(u)+1).toString(),d=xr(a))}return[u,d].join(".")}/**
 * tdesign v1.20.11
 * (c) 2026 tdesign
 * @license MIT
 */function eT(e,t){var n=arguments.length>2&&arguments[2]!==void 0?arguments[2]:!1;return!e&&e!==0?!0:n&&xt(e)?sa(e,t,n)<0:e<t}function tT(e,t){var n=arguments.length>2&&arguments[2]!==void 0?arguments[2]:!1;return!e&&e!==0?!0:n&&xt(e)?sa(e,t,n)>0:e>t}function nT(e,t){if(e!==""){var n=t.max,r=t.min,a=t.lastValue,o=t.largeNumber;return Np(e)?o&&(xt(n)||n===1/0)&&(xt(r)||r===-1/0)?sa(n,e,o)<0?n:sa(r,e,o)>0?r:e:Math.max(Number(r),Math.min(Number(n),Number(e))):a}}function Xl(e,t){var n,r;if(!e||!t)return(e||0)+(t||0);var a=((n=e.toString().split(".")[1])===null||n===void 0?void 0:n.length)||0,o=((r=t.toString().split(".")[1])===null||r===void 0?void 0:r.length)||0;if(!a&&!o)return e+t;var l=e,i=t,u=Math.abs(a-o),c=Math.pow(10,Math.max(a,o));if(u>0){var d=Math.pow(10,u);a>o?(l=Number(e.toString().replace(".","")),i=Number(t.toString().replace(".",""))*d):(l=Number(e.toString().replace(".",""))*d,i=Number(t.toString().replace(".","")))}else l=Number(e.toString().replace(".","")),i=Number(t.toString().replace(".",""));return(l+i)/c}function Jl(e,t){var n,r;if(!e||!t)return(e||0)-(t||0);var a=((n=e.toString().split(".")[1])===null||n===void 0?void 0:n.length)||0,o=((r=t.toString().split(".")[1])===null||r===void 0?void 0:r.length)||0,l=Math.pow(10,Math.max(a,o)),i=a>=o?a:o;return Number(((e*l-t*l)/l).toFixed(i))}function rT(e,t){return e<0&&t>0?Jl(t,Math.abs(e)):e<0&&t<0?Xl(Math.abs(e),Math.abs(t))*-1:e>0&&t<0?Jl(e,Math.abs(t)):Xl(e,t)}function aT(e,t){return e<0&&t>0?Xl(Math.abs(e),t)*-1:e<0&&t<0?Jl(Math.abs(t),Math.abs(e)):e>0&&t<0?Xl(e,Math.abs(t)):Jl(e,t)}function oT(e){var t=e.op,n=e.step,r=e.lastValue,a=e.max,o=e.min,l=e.largeNumber;if(Number(n)<=0)return Et.error("InputNumber","step must be larger than 0."),r;var i=Un(n)?String(n):n,u;return t==="add"?l&&xt(r)?u=JD(String(r),String(i)):u=rT(Number(r||0),Number(n)):t==="reduce"&&(l&&xt(r)?u=XD(String(r),String(i)):u=aT(Number(r||0),Number(n))),rr(r)&&(u=nT(u,{max:a,min:o,lastValue:r,largeNumber:l})),l?u:Number(u)}function nu(e){var t=e.largeNumber,n=e.value,r=e.max,a=e.min;if(!(rr(n)||rr(t))){t&&Un(n)&&Et.warn("InputNumber","largeNumber value must be a string.");var o;return sa(n,r,t)>0?o="exceed-maximum":sa(n,a,t)<0?o="below-minimum":o=void 0,o}}var lT=["-",".","e","E","+"];function iT(e,t){var n,r;if(["",null,void 0].includes(e))return!0;if(e.slice(0,2)==="00"||e.match(/\s/g)||((n=e.match(/\./g))===null||n===void 0?void 0:n.length)>1||((r=e.match(/e/g))===null||r===void 0?void 0:r.length)>1)return!1;var a=e.slice(1),o=a.match(/(\+|-)/g);if(o&&(!/e(\+|-)/i.test(a)||o.length>1))return!1;var l=t&&Np(e)||!Number.isNaN(Number(e));return!(!l&&!lT.includes(e.slice(-1))||/e/i.test(e)&&(!/\de/i.test(e)||/e\./.test(e)))}function uT(e,t){return Number.isNaN(Number(e))?!1:t===""||t===null||rr(t)?e!=="":e===""?!0:parseFloat(e)!==Number(t)}function pl(e){var t=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{};if(!(["",null,void 0].includes(e)||!/\d+/.test(e))){var n=t.decimalPlaces,r=t.largeNumber,a=t.isToFixed,o=e.replace(/[.|+|\-|e]$/,"");return r&&(o=Vu(o)),n!==void 0&&(o=zu(o,n,r)),r||a?o:parseFloat(o)}}function sT(e){var t=/^[-+]?\d{1,3}(,\d{3})*(\.(\d*))?$/;return t.test(e)?e.replace(/,/g,""):e}/**
 * tdesign v1.20.11
 * (c) 2026 tdesign
 * @license MIT
 */function cT(e){var t=kn(),n=t.classPrefix,r=t.SIZE,a=t.STATUS,o=Ke(e),l=o.value,i=o.modelValue,u=o.max,c=o.min,d=o.onChange,s=On(l,i,e.defaultValue,d),v=Oe(s,2),p=v[0],h=v[1],y=K(),g=K(""),b=jn(),C=lr(),f=K(),m=w(function(){return b.value||!tT(p.value,e.min,e.largeNumber)}),O=w(function(){return b.value||!eT(p.value,e.max,e.largeNumber)}),k=w(function(){return["".concat(n.value,"-input-number"),r.value[e.size],G(G(G(G({},a.value.disabled,b.value),"".concat(n.value,"-is-controls-right"),e.theme==="column"),"".concat(n.value,"-input-number--").concat(e.theme),e.theme),"".concat(n.value,"-input-number--auto-width"),e.autoWidth)]}),P=w(function(){return["".concat(n.value,"-input-number__decrease"),G({},a.value.disabled,m.value)]}),F=w(function(){return["".concat(n.value,"-input-number__increase"),G({},a.value.disabled,O.value)]}),A=function(N){var W;if(!N&&N!==0)return"";var z=N||N===0?String(N):"";if(!((W=y.value)!==null&&W!==void 0&&(W=W.inputRef)!==null&&W!==void 0&&W.contains(document.activeElement))){var V=pl(z,{decimalPlaces:e.decimalPlaces,largeNumber:e.largeNumber,isToFixed:!0});z=V||V===0?String(V):"",e.format&&(z=String(e.format(N,{fixedNumber:z})))}return z};fe(p,function(H){var N=e.largeNumber,W=e.decimalPlaces,z=[void 0,null].includes(H)?"":String(H);if(!N&&!Number.isNaN(g.value)){parseFloat(g.value)!==H&&(g.value=A(z));var V=Number(zu(z,W,N));W!==void 0&&![void 0,null].includes(H)&&Number(V)!==Number(p.value)&&h(V,{type:"props",e:void 0})}if(N&&(g.value=A(z),W!==void 0&&zu(z,W,N)!==H)){var Y,J=z;(Y=y.value)!==null&&Y!==void 0&&(Y=Y.inputRef)!==null&&Y!==void 0&&Y.contains(document.activeElement)||(J=pl(J,{decimalPlaces:e.decimalPlaces,largeNumber:e.largeNumber,isToFixed:!0})),h(J,{type:"props",e:void 0})}},{immediate:!0}),fe([p,u,c],function(){var H;if(![void 0,"",null].includes(p.value)){var N=e.max,W=e.min,z=e.largeNumber,V=nu({value:p.value,largeNumber:z,max:N,min:W});f.value=V,(H=e.onValidate)===null||H===void 0||H.call(e,{error:V})}},{immediate:!0});var E=function(N){var W=oT({op:N,step:e.step,max:e.max,min:e.min,lastValue:p.value,largeNumber:e.largeNumber}),z=e.largeNumber,V=e.max,Y=e.min,J=nu({value:W,largeNumber:z,max:V,min:Y});return{overLimit:J,newValue:W}},T=function(N){if(!(m.value||C.value)){var W=E("reduce");W.overLimit&&!e.allowInputOverLimit||h(W.newValue,{type:"reduce",e:N})}},j=function(N){if(!(O.value||C.value)){var W=E("add");W.overLimit&&!e.allowInputOverLimit||h(W.newValue,{type:"add",e:N})}},D=function(N,W){var z=W.e,V=sT(N);if(iT(V,e.largeNumber)){var Y=V;if(e.decimalPlaces!==void 0&&V!==""&&V.includes(".")){var J=V.split("."),ee=typeof e.decimalPlaces=="number"?e.decimalPlaces:e.decimalPlaces.places;J[1]&&J[1].length>ee&&(Y="".concat(J[0],".").concat(J[1].substring(0,ee)))}if(g.value=Y,e.largeNumber){h(Y,{type:"input",e:z});return}var X=Y===""?void 0:Number(Y);uT(Y,p.value)&&h(X,{type:"input",e:z})}},S=function(N){return typeof N=="number"&&!Number.isNaN(N)},x=function(N,W){var z,V=e.largeNumber,Y=e.max,J=e.min,ee=e.decimalPlaces;if(!e.allowInputOverLimit){if([void 0,null].includes(p.value)&&J!==-1/0){if(S(p.value)&&p.value<J){var X;h(J,{type:"blur",e:W.e}),(X=e.onBlur)===null||X===void 0||X.call(e,J,W)}else{var oe;(oe=e.onBlur)===null||oe===void 0||oe.call(e,p.value,W)}return}if(p.value!==void 0){var te=nu({value:p.value,largeNumber:V,max:Y,min:J});if(te==="below-minimum"){if(S(p.value)&&p.value<J){var ve;h(J,{type:"blur",e:W.e}),(ve=e.onBlur)===null||ve===void 0||ve.call(e,J,W)}else{var he;(he=e.onBlur)===null||he===void 0||he.call(e,p.value,W)}return}if(te==="exceed-maximum"){var ce;h(Y,{type:"blur",e:W.e}),(ce=e.onBlur)===null||ce===void 0||ce.call(e,Y,W);return}}}var ge=pl(N,{decimalPlaces:ee,largeNumber:V});g.value=A(N===""?p.value:ge),ge!==p.value&&h(ge,{type:"blur",e:W.e}),(z=e.onBlur)===null||z===void 0||z.call(e,ge,W)},_=function(N,W){var z;g.value=p.value||p.value===0?String(p.value):"",(z=e.onFocus)===null||z===void 0||z.call(e,N,W)},R=function(N,W){var z;if(!b.value){var V=W.e,Y={ArrowUp:j,ArrowDown:T},J=V.code||V.key;Y[J]!==void 0&&Y[J](V),(z=e.onKeydown)===null||z===void 0||z.call(e,N,W)}},I=function(N,W){var z;(z=e.onKeyup)===null||z===void 0||z.call(e,N,W)},$=function(N,W){var z;(z=e.onKeypress)===null||z===void 0||z.call(e,N,W)},L=function(N,W){var z;g.value=A(N);var V=pl(N,{decimalPlaces:e.decimalPlaces,largeNumber:e.largeNumber});V!==N&&String(V)!==N&&h(V,{type:"enter",e:W.e}),(z=e.onEnter)===null||z===void 0||z.call(e,V,W)},B=function(){b.value||C.value||y.value.focus()},U=function(){y.value.blur()},q={onBlur:x,onFocus:_,onKeydown:R,onKeyup:I,onKeypress:$,onEnter:L,onClick:B};return{classPrefix:n,wrapClasses:k,reduceClasses:P,addClasses:F,tDisabled:b,isError:f,listeners:q,userInput:g,tValue:p,inputRef:y,focus:B,blur:U,handleReduce:T,handleAdd:j,onInnerInputChange:D,isReadonly:C}}/**
 * tdesign v1.20.11
 * (c) 2026 tdesign
 * @license MIT
 */function Wf(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(e);t&&(r=r.filter(function(a){return Object.getOwnPropertyDescriptor(e,a).enumerable})),n.push.apply(n,r)}return n}function Hf(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?Wf(Object(n),!0).forEach(function(r){G(e,r,n[r])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):Wf(Object(n)).forEach(function(r){Object.defineProperty(e,r,Object.getOwnPropertyDescriptor(n,r))})}return e}var dT=ae({name:"TInputNumber",props:YD,setup:function(t,n){var r=Sn({AddIcon:bP,RemoveIcon:oA,ChevronDownIcon:Ys,ChevronUpIcon:cp}),a=r.AddIcon,o=r.RemoveIcon,l=r.ChevronDownIcon,i=r.ChevronUpIcon,u=cT(t),c=u.inputRef;n.expose(Hf({},u));var d=Or(t.inputProps,Hf({onChange:u.onInnerInputChange},u.listeners));return function(){var s=t.theme==="column"?M(l,{size:t.size},null):M(o,{size:t.size},null),v=t.theme==="column"?M(i,{size:t.size},null):M(a,{size:t.size},null),p=u.isError.value?"error":t.status;return M("div",{class:u.wrapClasses.value},[t.theme!=="normal"&&M(on,{class:u.reduceClasses.value,disabled:u.tDisabled.value,onClick:u.handleReduce,variant:"outline",shape:"square",icon:function(){return s}},null),M(Ii,Te({ref:c,disabled:u.tDisabled.value,readonly:u.isReadonly.value,autocomplete:"off",autofocus:t.autofocus,placeholder:t.placeholder,unselectable:u.isReadonly.value?"on":"off",autoWidth:t.autoWidth,align:t.align||(t.theme==="row"?"center":void 0),status:p,label:t.label,suffix:t.suffix,tips:t.tips,value:u.userInput.value},d.value),n.slots),t.theme!=="normal"&&M(on,{class:u.addClasses.value,disabled:u.tDisabled.value,onClick:u.handleAdd,variant:"outline",shape:"square",icon:function(){return v}},null)])}}});/**
 * tdesign v1.20.11
 * (c) 2026 tdesign
 * @license MIT
 */var fT=Ct(dT);/**
 * tdesign v1.20.11
 * (c) 2026 tdesign
 * @license MIT
 */var vT={allowInput:Boolean,autoWidth:Boolean,autofocus:Boolean,borderless:Boolean,clearable:Boolean,collapsedItems:{type:Function},disabled:{type:Boolean,default:void 0},inputProps:{type:Object},inputValue:{type:[String,Number],default:void 0},defaultInputValue:{type:[String,Number]},keys:{type:Object},label:{type:[String,Function]},loading:Boolean,minCollapsedNum:{type:Number,default:0},multiple:Boolean,panel:{type:[String,Function]},placeholder:{type:String,default:""},popupProps:{type:Object},popupVisible:{type:Boolean,default:void 0},defaultPopupVisible:Boolean,prefixIcon:{type:Function},readonly:{type:Boolean,default:void 0},reserveKeyword:Boolean,size:{type:String,default:"medium",validator:function(t){return t?["small","medium","large"].includes(t):!0}},status:{type:String,default:"default",validator:function(t){return t?["default","success","warning","error"].includes(t):!0}},suffix:{type:[String,Function]},suffixIcon:{type:Function},tag:{type:[String,Function]},tagInputProps:{type:Object},tagProps:{type:Object},tips:{type:[String,Function]},value:{type:[String,Number,Boolean,Object,Array,Date],default:void 0},valueDisplay:{type:[String,Function]},onBlur:Function,onClear:Function,onEnter:Function,onFocus:Function,onInputChange:Function,onMouseenter:Function,onMouseleave:Function,onPaste:Function,onPopupVisibleChange:Function,onTagChange:Function};/**
 * tdesign v1.20.11
 * (c) 2026 tdesign
 * @license MIT
 */var hT={autoWidth:Boolean,borderless:Boolean,clearable:Boolean,collapsedItems:{type:Function},disabled:{type:Boolean,default:void 0},dragSort:Boolean,excessTagsDisplayType:{type:String,default:"break-line",validator:function(t){return t?["scroll","break-line"].includes(t):!0}},inputProps:{type:Object},inputValue:{type:[String,Number],default:void 0},defaultInputValue:{type:[String,Number],default:""},label:{type:[String,Function]},max:{type:Number},minCollapsedNum:{type:Number,default:0},placeholder:{type:String,default:void 0},prefixIcon:{type:Function},readonly:{type:Boolean,default:void 0},size:{type:String,default:"medium",validator:function(t){return t?["small","medium","large"].includes(t):!0}},status:{type:String,validator:function(t){return t?["default","success","warning","error"].includes(t):!0}},suffix:{type:[String,Function]},suffixIcon:{type:Function},tag:{type:[String,Function]},tagProps:{type:Object},tips:{type:[String,Function]},value:{type:Array,default:void 0},modelValue:{type:Array,default:void 0},defaultValue:{type:Array,default:function(){return[]}},valueDisplay:{type:[String,Function]},onBlur:Function,onChange:Function,onClear:Function,onClick:Function,onDragSort:Function,onEnter:Function,onFocus:Function,onInputChange:Function,onMouseenter:Function,onMouseleave:Function,onPaste:Function,onRemove:Function};/**
 * tdesign v1.20.11
 * (c) 2026 tdesign
 * @license MIT
 */function gT(e){var t=e.sortOnDraggable,n=e.onDragSort,r=e.onDragOverCheck,a=K(-1),o=K(),l=K(null),i=mr({nodeX:0,nodeWidth:0,mouseX:0}),u=function(h,y,g){if(h.preventDefault(),!(a.value===y||a.value===-1)){var b=h.target;if(!(r!=null&&r.targetClassNameRegExp&&!(r!=null&&r.targetClassNameRegExp.test(b.className)))){if(r!=null&&r.x&&b){if(!i.nodeWidth)return;var C=b.getBoundingClientRect(),f=C.x,m=C.width,O=f+m/2,k=h.clientX-(i.mouseX-i.nodeX),P=k+i.nodeWidth,F=!1;if(k>f&&k<f+m?F=k<O:F=P>O,!F)return}n==null||n({currentIndex:a.value,current:o.value,target:g,targetIndex:y}),a.value=y}}};if(!t)return{};function c(p,h,y){a.value=h,o.value=y;var g=p.target;if(r&&g){var b=g.getBoundingClientRect(),C=b.x,f=b.width;i.nodeX=C,i.nodeWidth=f,i.mouseX=p.clientX}}function d(){l.value=!0}function s(){l.value,l.value=!1,a.value=-1,o.value=void 0}function v(p,h){return t?{draggable:!0,onDragstart:function(g){c(g,p,h)},onDragover:function(g){u(g,p,h)},onDrop:function(){d()},onDragend:function(){s()}}:{}}return{onDragStart:c,onDragOver:u,onDrop:d,onDragEnd:s,getDragProps:v,dragging:a.value!==-1}}/**
 * tdesign v1.20.11
 * (c) 2026 tdesign
 * @license MIT
 */function pT(e){var t=e.disabled,n=e.readonly,r=e.onMouseenter,a=e.onMouseleave,o=K(!1),l=function(c){n||t||(o.value=!0,r==null||r(c))},i=function(c){n||t||(o.value=!1,a==null||a(c))};return{isHover:o,addHover:l,cancelHover:i}}/**
 * tdesign v1.20.11
 * (c) 2026 tdesign
 * @license MIT
 */function mT(e){var t=K(),n=Se(),r=Ke(e),a=r.excessTagsDisplayType,o=r.readonly,l=r.disabled,i=K(0),u=K(),c=K(),d=K(!1),s=function(k){var P=k.querySelector(".".concat(n.value,"-input__prefix"));u.value=P},v=function(){i.value=u.value.scrollWidth-u.value.clientWidth},p=function(k){var P;$e((P=u.value)===null||P===void 0?void 0:P.scroll)&&u.value.scroll({left:k,behavior:"smooth"})},h=function(){var k,P=(k=t.value)===null||k===void 0?void 0:k.$el;P&&s(P),u.value&&setTimeout(function(){v(),p(i.value),setTimeout(function(){d.value=!0},200)},0)},y=function(){p(0)},g=function(k){var P=k.e;if(!(o.value||l.value)&&u.value){var F=Math.abs(P.deltaX)>=Math.abs(P.deltaY)?P.deltaX:P.deltaY;if(F>0){v();var A=Math.min(u.value.scrollLeft+120,i.value);p(A)}else if(F<0){var E=Math.max(u.value.scrollLeft-120,0);p(E)}}},b=function(){a.value==="scroll"&&(c.value=setTimeout(function(){h(),clearTimeout(c.value)},100))},C=function(){a.value==="scroll"&&(d.value=!1,p(0),clearTimeout(c.value))},f=function(){var k,P=(k=t.value)===null||k===void 0?void 0:k.$el;P&&s(P)},m=function(){clearTimeout(c.value)};return tt(f),pr(m),{tagInputRef:t,scrollElement:u,scrollDistance:i,scrollTo:p,scrollToRight:h,scrollToLeft:y,updateScrollElement:s,updateScrollDistance:v,onWheel:g,scrollToRightOnEnter:b,scrollToLeftOnLeave:C,isScrollable:d}}/**
 * tdesign v1.20.11
 * (c) 2026 tdesign
 * @license MIT
 */function Ql(e){"@babel/helpers - typeof";return Ql=typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?function(t){return typeof t}:function(t){return t&&typeof Symbol=="function"&&t.constructor===Symbol&&t!==Symbol.prototype?"symbol":typeof t},Ql(e)}var yT=/^\s+/,bT=/\s+$/;function Re(e,t){if(e=e||"",t=t||{},e instanceof Re)return e;if(!(this instanceof Re))return new Re(e,t);var n=CT(e);this._originalInput=e,this._r=n.r,this._g=n.g,this._b=n.b,this._a=n.a,this._roundA=Math.round(100*this._a)/100,this._format=t.format||n.format,this._gradientType=t.gradientType,this._r<1&&(this._r=Math.round(this._r)),this._g<1&&(this._g=Math.round(this._g)),this._b<1&&(this._b=Math.round(this._b)),this._ok=n.ok}Re.prototype={isDark:function(){return this.getBrightness()<128},isLight:function(){return!this.isDark()},isValid:function(){return this._ok},getOriginalInput:function(){return this._originalInput},getFormat:function(){return this._format},getAlpha:function(){return this._a},getBrightness:function(){var t=this.toRgb();return(t.r*299+t.g*587+t.b*114)/1e3},getLuminance:function(){var t=this.toRgb(),n,r,a,o,l,i;return n=t.r/255,r=t.g/255,a=t.b/255,n<=.03928?o=n/12.92:o=Math.pow((n+.055)/1.055,2.4),r<=.03928?l=r/12.92:l=Math.pow((r+.055)/1.055,2.4),a<=.03928?i=a/12.92:i=Math.pow((a+.055)/1.055,2.4),.2126*o+.7152*l+.0722*i},setAlpha:function(t){return this._a=zp(t),this._roundA=Math.round(100*this._a)/100,this},toHsv:function(){var t=qf(this._r,this._g,this._b);return{h:t.h*360,s:t.s,v:t.v,a:this._a}},toHsvString:function(){var t=qf(this._r,this._g,this._b),n=Math.round(t.h*360),r=Math.round(t.s*100),a=Math.round(t.v*100);return this._a==1?"hsv("+n+", "+r+"%, "+a+"%)":"hsva("+n+", "+r+"%, "+a+"%, "+this._roundA+")"},toHsl:function(){var t=Uf(this._r,this._g,this._b);return{h:t.h*360,s:t.s,l:t.l,a:this._a}},toHslString:function(){var t=Uf(this._r,this._g,this._b),n=Math.round(t.h*360),r=Math.round(t.s*100),a=Math.round(t.l*100);return this._a==1?"hsl("+n+", "+r+"%, "+a+"%)":"hsla("+n+", "+r+"%, "+a+"%, "+this._roundA+")"},toHex:function(t){return Gf(this._r,this._g,this._b,t)},toHexString:function(t){return"#"+this.toHex(t)},toHex8:function(t){return kT(this._r,this._g,this._b,this._a,t)},toHex8String:function(t){return"#"+this.toHex8(t)},toRgb:function(){return{r:Math.round(this._r),g:Math.round(this._g),b:Math.round(this._b),a:this._a}},toRgbString:function(){return this._a==1?"rgb("+Math.round(this._r)+", "+Math.round(this._g)+", "+Math.round(this._b)+")":"rgba("+Math.round(this._r)+", "+Math.round(this._g)+", "+Math.round(this._b)+", "+this._roundA+")"},toPercentageRgb:function(){return{r:Math.round(Ft(this._r,255)*100)+"%",g:Math.round(Ft(this._g,255)*100)+"%",b:Math.round(Ft(this._b,255)*100)+"%",a:this._a}},toPercentageRgbString:function(){return this._a==1?"rgb("+Math.round(Ft(this._r,255)*100)+"%, "+Math.round(Ft(this._g,255)*100)+"%, "+Math.round(Ft(this._b,255)*100)+"%)":"rgba("+Math.round(Ft(this._r,255)*100)+"%, "+Math.round(Ft(this._g,255)*100)+"%, "+Math.round(Ft(this._b,255)*100)+"%, "+this._roundA+")"},toName:function(){return this._a===0?"transparent":this._a<1?!1:FT[Gf(this._r,this._g,this._b,!0)]||!1},toFilter:function(t){var n="#"+Yf(this._r,this._g,this._b,this._a),r=n,a=this._gradientType?"GradientType = 1, ":"";if(t){var o=Re(t);r="#"+Yf(o._r,o._g,o._b,o._a)}return"progid:DXImageTransform.Microsoft.gradient("+a+"startColorstr="+n+",endColorstr="+r+")"},toString:function(t){var n=!!t;t=t||this._format;var r=!1,a=this._a<1&&this._a>=0,o=!n&&a&&(t==="hex"||t==="hex6"||t==="hex3"||t==="hex4"||t==="hex8"||t==="name");return o?t==="name"&&this._a===0?this.toName():this.toRgbString():(t==="rgb"&&(r=this.toRgbString()),t==="prgb"&&(r=this.toPercentageRgbString()),(t==="hex"||t==="hex6")&&(r=this.toHexString()),t==="hex3"&&(r=this.toHexString(!0)),t==="hex4"&&(r=this.toHex8String(!0)),t==="hex8"&&(r=this.toHex8String()),t==="name"&&(r=this.toName()),t==="hsl"&&(r=this.toHslString()),t==="hsv"&&(r=this.toHsvString()),r||this.toHexString())},clone:function(){return Re(this.toString())},_applyModification:function(t,n){var r=t.apply(null,[this].concat([].slice.call(n)));return this._r=r._r,this._g=r._g,this._b=r._b,this.setAlpha(r._a),this},lighten:function(){return this._applyModification(PT,arguments)},brighten:function(){return this._applyModification(AT,arguments)},darken:function(){return this._applyModification(DT,arguments)},desaturate:function(){return this._applyModification(ST,arguments)},saturate:function(){return this._applyModification(OT,arguments)},greyscale:function(){return this._applyModification(ET,arguments)},spin:function(){return this._applyModification(TT,arguments)},_applyCombination:function(t,n){return t.apply(null,[this].concat([].slice.call(n)))},analogous:function(){return this._applyCombination(RT,arguments)},complement:function(){return this._applyCombination(IT,arguments)},monochromatic:function(){return this._applyCombination(jT,arguments)},splitcomplement:function(){return this._applyCombination($T,arguments)},triad:function(){return this._applyCombination(Zf,[3])},tetrad:function(){return this._applyCombination(Zf,[4])}};Re.fromRatio=function(e,t){if(Ql(e)=="object"){var n={};for(var r in e)e.hasOwnProperty(r)&&(r==="a"?n[r]=e[r]:n[r]=uo(e[r]));e=n}return Re(e,t)};function CT(e){var t={r:0,g:0,b:0},n=1,r=null,a=null,o=null,l=!1,i=!1;return typeof e=="string"&&(e=BT(e)),Ql(e)=="object"&&(Cr(e.r)&&Cr(e.g)&&Cr(e.b)?(t=wT(e.r,e.g,e.b),l=!0,i=String(e.r).substr(-1)==="%"?"prgb":"rgb"):Cr(e.h)&&Cr(e.s)&&Cr(e.v)?(r=uo(e.s),a=uo(e.v),t=xT(e.h,r,a),l=!0,i="hsv"):Cr(e.h)&&Cr(e.s)&&Cr(e.l)&&(r=uo(e.s),o=uo(e.l),t=_T(e.h,r,o),l=!0,i="hsl"),e.hasOwnProperty("a")&&(n=e.a)),n=zp(n),{ok:l,format:e.format||i,r:Math.min(255,Math.max(t.r,0)),g:Math.min(255,Math.max(t.g,0)),b:Math.min(255,Math.max(t.b,0)),a:n}}function wT(e,t,n){return{r:Ft(e,255)*255,g:Ft(t,255)*255,b:Ft(n,255)*255}}function Uf(e,t,n){e=Ft(e,255),t=Ft(t,255),n=Ft(n,255);var r=Math.max(e,t,n),a=Math.min(e,t,n),o,l,i=(r+a)/2;if(r==a)o=l=0;else{var u=r-a;switch(l=i>.5?u/(2-r-a):u/(r+a),r){case e:o=(t-n)/u+(t<n?6:0);break;case t:o=(n-e)/u+2;break;case n:o=(e-t)/u+4;break}o/=6}return{h:o,s:l,l:i}}function _T(e,t,n){var r,a,o;e=Ft(e,360),t=Ft(t,100),n=Ft(n,100);function l(c,d,s){return s<0&&(s+=1),s>1&&(s-=1),s<1/6?c+(d-c)*6*s:s<1/2?d:s<2/3?c+(d-c)*(2/3-s)*6:c}if(t===0)r=a=o=n;else{var i=n<.5?n*(1+t):n+t-n*t,u=2*n-i;r=l(u,i,e+1/3),a=l(u,i,e),o=l(u,i,e-1/3)}return{r:r*255,g:a*255,b:o*255}}function qf(e,t,n){e=Ft(e,255),t=Ft(t,255),n=Ft(n,255);var r=Math.max(e,t,n),a=Math.min(e,t,n),o,l,i=r,u=r-a;if(l=r===0?0:u/r,r==a)o=0;else{switch(r){case e:o=(t-n)/u+(t<n?6:0);break;case t:o=(n-e)/u+2;break;case n:o=(e-t)/u+4;break}o/=6}return{h:o,s:l,v:i}}function xT(e,t,n){e=Ft(e,360)*6,t=Ft(t,100),n=Ft(n,100);var r=Math.floor(e),a=e-r,o=n*(1-t),l=n*(1-a*t),i=n*(1-(1-a)*t),u=r%6,c=[n,l,o,o,i,n][u],d=[i,n,n,l,o,o][u],s=[o,o,i,n,n,l][u];return{r:c*255,g:d*255,b:s*255}}function Gf(e,t,n,r){var a=[tr(Math.round(e).toString(16)),tr(Math.round(t).toString(16)),tr(Math.round(n).toString(16))];return r&&a[0].charAt(0)==a[0].charAt(1)&&a[1].charAt(0)==a[1].charAt(1)&&a[2].charAt(0)==a[2].charAt(1)?a[0].charAt(0)+a[1].charAt(0)+a[2].charAt(0):a.join("")}function kT(e,t,n,r,a){var o=[tr(Math.round(e).toString(16)),tr(Math.round(t).toString(16)),tr(Math.round(n).toString(16)),tr(Kp(r))];return a&&o[0].charAt(0)==o[0].charAt(1)&&o[1].charAt(0)==o[1].charAt(1)&&o[2].charAt(0)==o[2].charAt(1)&&o[3].charAt(0)==o[3].charAt(1)?o[0].charAt(0)+o[1].charAt(0)+o[2].charAt(0)+o[3].charAt(0):o.join("")}function Yf(e,t,n,r){var a=[tr(Kp(r)),tr(Math.round(e).toString(16)),tr(Math.round(t).toString(16)),tr(Math.round(n).toString(16))];return a.join("")}Re.equals=function(e,t){return!e||!t?!1:Re(e).toRgbString()==Re(t).toRgbString()};Re.random=function(){return Re.fromRatio({r:Math.random(),g:Math.random(),b:Math.random()})};function ST(e,t){t=t===0?0:t||10;var n=Re(e).toHsl();return n.s-=t/100,n.s=$i(n.s),Re(n)}function OT(e,t){t=t===0?0:t||10;var n=Re(e).toHsl();return n.s+=t/100,n.s=$i(n.s),Re(n)}function ET(e){return Re(e).desaturate(100)}function PT(e,t){t=t===0?0:t||10;var n=Re(e).toHsl();return n.l+=t/100,n.l=$i(n.l),Re(n)}function AT(e,t){t=t===0?0:t||10;var n=Re(e).toRgb();return n.r=Math.max(0,Math.min(255,n.r-Math.round(255*-(t/100)))),n.g=Math.max(0,Math.min(255,n.g-Math.round(255*-(t/100)))),n.b=Math.max(0,Math.min(255,n.b-Math.round(255*-(t/100)))),Re(n)}function DT(e,t){t=t===0?0:t||10;var n=Re(e).toHsl();return n.l-=t/100,n.l=$i(n.l),Re(n)}function TT(e,t){var n=Re(e).toHsl(),r=(n.h+t)%360;return n.h=r<0?360+r:r,Re(n)}function IT(e){var t=Re(e).toHsl();return t.h=(t.h+180)%360,Re(t)}function Zf(e,t){if(isNaN(t)||t<=0)throw new Error("Argument to polyad must be a positive number");for(var n=Re(e).toHsl(),r=[Re(e)],a=360/t,o=1;o<t;o++)r.push(Re({h:(n.h+o*a)%360,s:n.s,l:n.l}));return r}function $T(e){var t=Re(e).toHsl(),n=t.h;return[Re(e),Re({h:(n+72)%360,s:t.s,l:t.l}),Re({h:(n+216)%360,s:t.s,l:t.l})]}function RT(e,t,n){t=t||6,n=n||30;var r=Re(e).toHsl(),a=360/n,o=[Re(e)];for(r.h=(r.h-(a*t>>1)+720)%360;--t;)r.h=(r.h+a)%360,o.push(Re(r));return o}function jT(e,t){t=t||6;for(var n=Re(e).toHsv(),r=n.h,a=n.s,o=n.v,l=[],i=1/t;t--;)l.push(Re({h:r,s:a,v:o})),o=(o+i)%1;return l}Re.mix=function(e,t,n){n=n===0?0:n||50;var r=Re(e).toRgb(),a=Re(t).toRgb(),o=n/100,l={r:(a.r-r.r)*o+r.r,g:(a.g-r.g)*o+r.g,b:(a.b-r.b)*o+r.b,a:(a.a-r.a)*o+r.a};return Re(l)};Re.readability=function(e,t){var n=Re(e),r=Re(t);return(Math.max(n.getLuminance(),r.getLuminance())+.05)/(Math.min(n.getLuminance(),r.getLuminance())+.05)};Re.isReadable=function(e,t,n){var r=Re.readability(e,t),a,o;switch(o=!1,a=VT(n),a.level+a.size){case"AAsmall":case"AAAlarge":o=r>=4.5;break;case"AAlarge":o=r>=3;break;case"AAAsmall":o=r>=7;break}return o};Re.mostReadable=function(e,t,n){var r=null,a=0,o,l,i,u;n=n||{},l=n.includeFallbackColors,i=n.level,u=n.size;for(var c=0;c<t.length;c++)o=Re.readability(e,t[c]),o>a&&(a=o,r=Re(t[c]));return Re.isReadable(e,r,{level:i,size:u})||!l?r:(n.includeFallbackColors=!1,Re.mostReadable(e,["#fff","#000"],n))};var Ku=Re.names={aliceblue:"f0f8ff",antiquewhite:"faebd7",aqua:"0ff",aquamarine:"7fffd4",azure:"f0ffff",beige:"f5f5dc",bisque:"ffe4c4",black:"000",blanchedalmond:"ffebcd",blue:"00f",blueviolet:"8a2be2",brown:"a52a2a",burlywood:"deb887",burntsienna:"ea7e5d",cadetblue:"5f9ea0",chartreuse:"7fff00",chocolate:"d2691e",coral:"ff7f50",cornflowerblue:"6495ed",cornsilk:"fff8dc",crimson:"dc143c",cyan:"0ff",darkblue:"00008b",darkcyan:"008b8b",darkgoldenrod:"b8860b",darkgray:"a9a9a9",darkgreen:"006400",darkgrey:"a9a9a9",darkkhaki:"bdb76b",darkmagenta:"8b008b",darkolivegreen:"556b2f",darkorange:"ff8c00",darkorchid:"9932cc",darkred:"8b0000",darksalmon:"e9967a",darkseagreen:"8fbc8f",darkslateblue:"483d8b",darkslategray:"2f4f4f",darkslategrey:"2f4f4f",darkturquoise:"00ced1",darkviolet:"9400d3",deeppink:"ff1493",deepskyblue:"00bfff",dimgray:"696969",dimgrey:"696969",dodgerblue:"1e90ff",firebrick:"b22222",floralwhite:"fffaf0",forestgreen:"228b22",fuchsia:"f0f",gainsboro:"dcdcdc",ghostwhite:"f8f8ff",gold:"ffd700",goldenrod:"daa520",gray:"808080",green:"008000",greenyellow:"adff2f",grey:"808080",honeydew:"f0fff0",hotpink:"ff69b4",indianred:"cd5c5c",indigo:"4b0082",ivory:"fffff0",khaki:"f0e68c",lavender:"e6e6fa",lavenderblush:"fff0f5",lawngreen:"7cfc00",lemonchiffon:"fffacd",lightblue:"add8e6",lightcoral:"f08080",lightcyan:"e0ffff",lightgoldenrodyellow:"fafad2",lightgray:"d3d3d3",lightgreen:"90ee90",lightgrey:"d3d3d3",lightpink:"ffb6c1",lightsalmon:"ffa07a",lightseagreen:"20b2aa",lightskyblue:"87cefa",lightslategray:"789",lightslategrey:"789",lightsteelblue:"b0c4de",lightyellow:"ffffe0",lime:"0f0",limegreen:"32cd32",linen:"faf0e6",magenta:"f0f",maroon:"800000",mediumaquamarine:"66cdaa",mediumblue:"0000cd",mediumorchid:"ba55d3",mediumpurple:"9370db",mediumseagreen:"3cb371",mediumslateblue:"7b68ee",mediumspringgreen:"00fa9a",mediumturquoise:"48d1cc",mediumvioletred:"c71585",midnightblue:"191970",mintcream:"f5fffa",mistyrose:"ffe4e1",moccasin:"ffe4b5",navajowhite:"ffdead",navy:"000080",oldlace:"fdf5e6",olive:"808000",olivedrab:"6b8e23",orange:"ffa500",orangered:"ff4500",orchid:"da70d6",palegoldenrod:"eee8aa",palegreen:"98fb98",paleturquoise:"afeeee",palevioletred:"db7093",papayawhip:"ffefd5",peachpuff:"ffdab9",peru:"cd853f",pink:"ffc0cb",plum:"dda0dd",powderblue:"b0e0e6",purple:"800080",rebeccapurple:"663399",red:"f00",rosybrown:"bc8f8f",royalblue:"4169e1",saddlebrown:"8b4513",salmon:"fa8072",sandybrown:"f4a460",seagreen:"2e8b57",seashell:"fff5ee",sienna:"a0522d",silver:"c0c0c0",skyblue:"87ceeb",slateblue:"6a5acd",slategray:"708090",slategrey:"708090",snow:"fffafa",springgreen:"00ff7f",steelblue:"4682b4",tan:"d2b48c",teal:"008080",thistle:"d8bfd8",tomato:"ff6347",turquoise:"40e0d0",violet:"ee82ee",wheat:"f5deb3",white:"fff",whitesmoke:"f5f5f5",yellow:"ff0",yellowgreen:"9acd32"},FT=Re.hexNames=MT(Ku);function MT(e){var t={};for(var n in e)e.hasOwnProperty(n)&&(t[e[n]]=n);return t}function zp(e){return e=parseFloat(e),(isNaN(e)||e<0||e>1)&&(e=1),e}function Ft(e,t){LT(e)&&(e="100%");var n=NT(e);return e=Math.min(t,Math.max(0,parseFloat(e))),n&&(e=parseInt(e*t,10)/100),Math.abs(e-t)<1e-6?1:e%t/parseFloat(t)}function $i(e){return Math.min(1,Math.max(0,e))}function Pn(e){return parseInt(e,16)}function LT(e){return typeof e=="string"&&e.indexOf(".")!=-1&&parseFloat(e)===1}function NT(e){return typeof e=="string"&&e.indexOf("%")!=-1}function tr(e){return e.length==1?"0"+e:""+e}function uo(e){return e<=1&&(e=e*100+"%"),e}function Kp(e){return Math.round(parseFloat(e)*255).toString(16)}function Xf(e){return Pn(e)/255}var Qn=function(){var e="[-\\+]?\\d+%?",t="[-\\+]?\\d*\\.\\d+%?",n="(?:"+t+")|(?:"+e+")",r="[\\s|\\(]+("+n+")[,|\\s]+("+n+")[,|\\s]+("+n+")\\s*\\)?",a="[\\s|\\(]+("+n+")[,|\\s]+("+n+")[,|\\s]+("+n+")[,|\\s]+("+n+")\\s*\\)?";return{CSS_UNIT:new RegExp(n),rgb:new RegExp("rgb"+r),rgba:new RegExp("rgba"+a),hsl:new RegExp("hsl"+r),hsla:new RegExp("hsla"+a),hsv:new RegExp("hsv"+r),hsva:new RegExp("hsva"+a),hex3:/^#?([0-9a-fA-F]{1})([0-9a-fA-F]{1})([0-9a-fA-F]{1})$/,hex6:/^#?([0-9a-fA-F]{2})([0-9a-fA-F]{2})([0-9a-fA-F]{2})$/,hex4:/^#?([0-9a-fA-F]{1})([0-9a-fA-F]{1})([0-9a-fA-F]{1})([0-9a-fA-F]{1})$/,hex8:/^#?([0-9a-fA-F]{2})([0-9a-fA-F]{2})([0-9a-fA-F]{2})([0-9a-fA-F]{2})$/}}();function Cr(e){return!!Qn.CSS_UNIT.exec(e)}function BT(e){e=e.replace(yT,"").replace(bT,"").toLowerCase();var t=!1;if(Ku[e])e=Ku[e],t=!0;else if(e=="transparent")return{r:0,g:0,b:0,a:0,format:"name"};var n;return(n=Qn.rgb.exec(e))?{r:n[1],g:n[2],b:n[3]}:(n=Qn.rgba.exec(e))?{r:n[1],g:n[2],b:n[3],a:n[4]}:(n=Qn.hsl.exec(e))?{h:n[1],s:n[2],l:n[3]}:(n=Qn.hsla.exec(e))?{h:n[1],s:n[2],l:n[3],a:n[4]}:(n=Qn.hsv.exec(e))?{h:n[1],s:n[2],v:n[3]}:(n=Qn.hsva.exec(e))?{h:n[1],s:n[2],v:n[3],a:n[4]}:(n=Qn.hex8.exec(e))?{r:Pn(n[1]),g:Pn(n[2]),b:Pn(n[3]),a:Xf(n[4]),format:t?"name":"hex8"}:(n=Qn.hex6.exec(e))?{r:Pn(n[1]),g:Pn(n[2]),b:Pn(n[3]),format:t?"name":"hex"}:(n=Qn.hex4.exec(e))?{r:Pn(n[1]+""+n[1]),g:Pn(n[2]+""+n[2]),b:Pn(n[3]+""+n[3]),a:Xf(n[4]+""+n[4]),format:t?"name":"hex8"}:(n=Qn.hex3.exec(e))?{r:Pn(n[1]+""+n[1]),g:Pn(n[2]+""+n[2]),b:Pn(n[3]+""+n[3]),format:t?"name":"hex"}:!1}function VT(e){var t,n;return e=e||{level:"AA",size:"small"},t=(e.level||"AA").toUpperCase(),n=(e.size||"small").toLowerCase(),t!=="AA"&&t!=="AAA"&&(t="AA"),n!=="small"&&n!=="large"&&(n="small"),{level:t,size:n}}/**
 * tdesign v1.20.11
 * (c) 2026 tdesign
 * @license MIT
 */var zT={closable:Boolean,color:{type:String,default:""},content:{type:[String,Function]},default:{type:[String,Function]},disabled:Boolean,icon:{type:Function,default:void 0},maxWidth:{type:[String,Number]},shape:{type:String,default:"square",validator:function(t){return t?["square","round","mark"].includes(t):!0}},size:{type:String,default:"medium",validator:function(t){return t?["small","medium","large"].includes(t):!0}},theme:{type:String,default:"default",validator:function(t){return t?["default","primary","warning","danger","success"].includes(t):!0}},title:{type:[String,Boolean]},variant:{type:String,default:"dark",validator:function(t){return t?["dark","light","outline","light-outline"].includes(t):!0}},onClick:Function,onClose:Function};/**
 * tdesign v1.20.11
 * (c) 2026 tdesign
 * @license MIT
 */var Wp=ae({name:"TTag",props:zT,setup:function(t){var n=At("tag"),r=n.globalConfig,a=Se("tag"),o=Sn({CloseIcon:Zs}),l=o.CloseIcon,i=wt(),u=xn(),c=kn(),d=c.SIZE,s=Qe(),v=s.vnode,p=w(function(){return["".concat(a.value),"".concat(a.value,"--").concat(t.theme),"".concat(a.value,"--").concat(t.variant),G(G(G(G({},"".concat(a.value,"--ellipsis"),t.maxWidth),"".concat(a.value,"--close"),t.closable),"".concat(a.value,"--disabled"),t.disabled),d.value[t.size],t.size!=="medium"),t.shape!=="square"&&"".concat(a.value,"--").concat(t.shape)]}),h=w(function(){return g()}),y=w(function(){return t.maxWidth?{maxWidth:isNaN(Number(t.maxWidth))?String(t.maxWidth):"".concat(t.maxWidth,"px")}:{}}),g=function(){var O=t.color,k=t.variant;if(!O)return{};var P=Re(O).getLuminance(),F={color:P>.5?"black":"white"};if((k==="outline"||k==="light-outline")&&(F.borderColor=O),k!=="outline"){var A=function(){var T=Re(O).toRgb(),j=T.r,D=T.g,S=T.b;return"rgba(".concat(j,", ").concat(D,", ").concat(S,", 0.1)")};F.backgroundColor=k==="dark"?O:A()}return k!=="dark"&&(F.color=O),F},b=function(O){var k;t.disabled||(k=t.onClick)===null||k===void 0||k.call(t,{e:O})},C=function(){if(!t.closable)return null;var O="".concat(a.value,"__icon-close");return r.value.closeIcon?ot(r.value.closeIcon(ot),{class:O}):M(l,{onClick:function(P){var F,A=P.e;A&&A.stopPropagation(),(F=t.onClose)===null||F===void 0||F.call(t,{e:A})},class:O},null)},f=function(O){var k=v.props||{};return Reflect.has(k,"title")?k.title===!1?void 0:k.title===!0?O||void 0:k.title||void 0:O||void 0};return function(){var m=C(),O=u("default","content"),k=i("icon"),P=f(Tl(O));return M("div",{class:p.value,style:h.value,onClick:b},[k,M("span",{class:t.maxWidth?"".concat(a.value,"--text"):void 0,style:y.value,title:P},[O]),!t.disabled&&m])}}});/**
 * tdesign v1.20.11
 * (c) 2026 tdesign
 * @license MIT
 */var KT={checked:{type:Boolean,default:void 0},modelValue:{type:Boolean,default:void 0},defaultChecked:Boolean,checkedProps:{type:Object},content:{type:[String,Number,Array,Function]},default:{type:[String,Function]},disabled:Boolean,size:{type:String,default:"medium",validator:function(t){return t?["small","medium","large"].includes(t):!0}},uncheckedProps:{type:Object},value:{type:[String,Number]},onChange:Function,onClick:Function};/**
 * tdesign v1.20.11
 * (c) 2026 tdesign
 * @license MIT
 */function Jf(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(e);t&&(r=r.filter(function(a){return Object.getOwnPropertyDescriptor(e,a).enumerable})),n.push.apply(n,r)}return n}function Qf(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?Jf(Object(n),!0).forEach(function(r){G(e,r,n[r])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):Jf(Object(n)).forEach(function(r){Object.defineProperty(e,r,Object.getOwnPropertyDescriptor(n,r))})}return e}function WT(e){return typeof e=="function"||Object.prototype.toString.call(e)==="[object Object]"&&!sn(e)}var Hp=ae({name:"TCheckTag",props:KT,setup:function(t){var n=Se("tag"),r=kn(),a=r.SIZE,o=xn(),l=Ke(t),i=l.checked,u=l.modelValue,c=l.onChange,d=On(i,u,t.defaultChecked,c,"checked"),s=Oe(d,2),v=s[0],p=s[1],h=w(function(){return["".concat(n.value),"".concat(n.value,"--check"),a.value[t.size],G(G({},"".concat(n.value,"--checked"),v.value),"".concat(n.value,"--disabled"),t.disabled)]}),y=w(function(){var m=Qf({theme:"primary"},t.checkedProps),O=Qf({},t.uncheckedProps);return v.value?m:O}),g=function(O){var k=O.e;if(!t.disabled){var P;(P=t.onClick)===null||P===void 0||P.call(t,{e:k}),p(!v.value,{e:k,value:t.value})}},b=function(O){var k,P=O.code||((k=O.key)===null||k===void 0?void 0:k.trim()),F=ql.test(P)||PE.test(P);F&&(O.preventDefault(),p(!v.value,{e:O,value:t.value}))},C=function(O){O.currentTarget.addEventListener("keydown",b)},f=function(O){O.currentTarget.removeEventListener("keydown",b)};return function(){var m=o("default","content");return M(Wp,Te({class:h.value,disabled:t.disabled,tabindex:t.disabled?void 0:"0",onFocus:C,onBlur:f},y.value,{onClick:g}),WT(m)?m:{default:function(){return[m]}})}}});/**
 * tdesign v1.20.11
 * (c) 2026 tdesign
 * @license MIT
 */var HT={checkedProps:{type:Object},multiple:Boolean,options:{type:Array},uncheckedProps:{type:Object},value:{type:Array,default:void 0},modelValue:{type:Array,default:void 0},defaultValue:{type:Array,default:function(){return[]}},onChange:Function};/**
 * tdesign v1.20.11
 * (c) 2026 tdesign
 * @license MIT
 */function UT(e){return typeof e=="function"||Object.prototype.toString.call(e)==="[object Object]"&&!sn(e)}var qT=ae({name:"TCheckTagGroup",props:HT,setup:function(t,n){var r=Ke(t),a=r.value,o=r.modelValue,l=r.options,i=r.onChange,u=Se("check-tag-group"),c=w(function(){return[u.value]}),d=On(a,o,t.defaultValue,i),s=Oe(d,2),v=s[0],p=s[1],h=function(b,C){var f=C.value;if(b)t.multiple?p(v.value.concat(f),{e:C.e,type:"check",value:f}):p([f],{e:C.e,type:"check",value:f});else{var m=[];t.multiple&&(m=v.value.filter(function(O){return O!==f})),p(m,{e:C.e,type:"uncheck",value:f})}},y=function(b){return n.slots.option?n.slots.option(b):n.slots.label?n.slots.label(b):b.label?$e(b.label)?b.label(ot):b.label:b.content&&$e(b.content)?b.content(ot):b.default&&$e(b.default)?b.default(ot):b.value};return function(){return M("div",{class:c.value},[(l.value||[]).map(function(g){var b;return M(Hp,{key:g.value,value:g.value,checkedProps:t.checkedProps,uncheckedProps:t.uncheckedProps,checked:v.value.includes(g.value),onChange:h,disabled:g.disabled,size:g.size,"data-value":g.value},UT(b=y(g))?b:{default:function(){return[b]}})})])}}});/**
 * tdesign v1.20.11
 * (c) 2026 tdesign
 * @license MIT
 */var Ro=Ct(Wp);Ct(Hp);Ct(qT);/**
 * tdesign v1.20.11
 * (c) 2026 tdesign
 * @license MIT
 */function ev(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(e);t&&(r=r.filter(function(a){return Object.getOwnPropertyDescriptor(e,a).enumerable})),n.push.apply(n,r)}return n}function va(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?ev(Object(n),!0).forEach(function(r){G(e,r,n[r])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):ev(Object(n)).forEach(function(r){Object.defineProperty(e,r,Object.getOwnPropertyDescriptor(n,r))})}return e}function GT(e){var t=wt(),n=Se(),r=Ke(e),a=r.value,o=r.modelValue,l=r.onRemove,i=r.max,u=r.minCollapsedNum,c=r.size,d=r.tagProps,s=r.getDragProps,v=r.onChange,p=On(a,o,e.defaultValue||[],v),h=Oe(p,2),y=h[0],g=h[1],b=w(function(){return y.value||[]}),C=K(),f=jn(),m=lr(),O=function(j){var D,S=_e(b.value),x=S.splice(j.index,1),_=Oe(x,1),R=_[0];g(S,va(va({trigger:"tag-remove"},j),{},{item:R})),(D=l.value)===null||D===void 0||D.call(l,va(va({},j),{},{item:R,trigger:"tag-remove",value:S}))},k=function(j){g([],{trigger:"clear",e:j.e})},P=function(j,D){var S,x=j?String(j).trim():"",_=i&&b.value.length>=i.value,R=b.value;!_&&x&&(R=b.value.concat(String(x)),g(R,{trigger:"enter",index:R.length-1,item:x,e:D.e})),e==null||(S=e.onEnter)===null||S===void 0||S.call(e,R,va(va({},D),{},{inputValue:j}))},F=function(j){b.value.length&&(C.value=j)},A=function(j,D){var S=D.e;if(!(!b.value.length||S.key==="Process"||m.value)){var x=/(Backspace|NumpadDelete)/i.test(S.code)||/(Backspace|NumpadDelete)/i.test(S.key);if(!j&&x){var _,R=b.value.length-1,I=b.value[R],$="backspace",L=b.value.slice(0,-1);g(L,{e:S,index:R,item:I,trigger:$}),(_=l.value)===null||_===void 0||_.call(l,{e:S,index:R,item:I,trigger:$,value:L})}C.value=j}},E=function(j){var D=j.displayNode,S=j.label,x=u.value?b.value.slice(0,u.value):b.value,_=D?[D]:x.map(function($,L){var B,U=t("tag",{params:{value:$}}),q=Or(d.value,{onClose:function(N){return O({e:N.e,index:L})}});return M(Ro,Te({key:L,size:c.value,disabled:f.value,closable:!m.value&&!f.value},(B=s.value)===null||B===void 0?void 0:B.call(s,L,$),q.value),{default:function(){return[U??$]}})})||[];if([null,void 0,""].includes(S)||_.unshift(M("div",{class:"".concat(n.value,"-tag-input__prefix"),key:"label"},[S])),x.length!==b.value.length){var R=b.value.length-x.length,I=t("collapsedItems",{params:{value:b.value,count:b.value.length-u.value,collapsedTags:b.value.slice(u.value,b.value.length),collapsedSelectedItems:b.value.slice(u.value,b.value.length),onClose:O}});_.push(I??M(Ro,Te({key:"more",size:c.value},d.value),{default:function(){return["+",R]}}))}return _};return{tagValue:b,clearAll:k,onClose:O,onInnerEnter:P,onInputBackspaceKeyUp:F,onInputBackspaceKeyDown:A,renderLabel:E}}/**
 * tdesign v1.20.11
 * (c) 2026 tdesign
 * @license MIT
 */function tv(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(e);t&&(r=r.filter(function(a){return Object.getOwnPropertyDescriptor(e,a).enumerable})),n.push.apply(n,r)}return n}function ha(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?tv(Object(n),!0).forEach(function(r){G(e,r,n[r])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):tv(Object(n)).forEach(function(r){Object.defineProperty(e,r,Object.getOwnPropertyDescriptor(n,r))})}return e}var YT=function(){return{NAME_CLASS:Se("tag-input"),CLEAR_CLASS:Se("tag-input__suffix-clear"),BREAK_LINE_CLASS:Se("tag-input--break-line"),WITH_SUFFIX_ICON_CLASS:Se("tag-input__with-suffix-icon")}},ZT=ae({name:"TTagInput",props:hT,setup:function(t,n){var r=n.slots,a=wt(),o=YT(),l=o.NAME_CLASS,i=o.CLEAR_CLASS,u=o.BREAK_LINE_CLASS,c=o.WITH_SUFFIX_ICON_CLASS,d=Sn({CloseCircleFilledIcon:dp}),s=d.CloseCircleFilledIcon,v=jn(),p=lr(),h=Ke(t),y=h.inputValue,g=h.inputProps,b=h.borderless,C=h.size,f=h.tips,m=h.status,O=h.suffix,k=h.autoWidth,P=h.onPaste,F=h.onInputChange,A=hn(y,t.defaultInputValue,F,"inputValue"),E=Oe(A,2),T=E[0],j=E[1],D=Ke(t),S=D.excessTagsDisplayType,x=D.clearable,_=D.placeholder,R=pT({readonly:p.value,disabled:v.value,onMouseenter:t.onMouseenter,onMouseleave:t.onMouseleave}),I=R.isHover,$=R.addHover,L=R.cancelHover,B=K(!1),U=At(),q=U.classPrefix,H=K(!1),N=K(0),W=K(0),z=gT(ha(ha({},t),{},{sortOnDraggable:t.dragSort,onDragOverCheck:{x:!0,targetClassNameRegExp:new RegExp("^".concat(q.value,"-tag"))}})),V=z.getDragProps,Y=mT(t),J=Y.scrollToRight,ee=Y.onWheel,X=Y.scrollToRightOnEnter,oe=Y.scrollToLeftOnLeave,te=Y.tagInputRef,ve=Y.isScrollable,he=GT(mr(ha(ha({},Ke(t)),{},{getDragProps:V}))),ce=he.tagValue,ge=he.onInnerEnter,Ie=he.onInputBackspaceKeyUp,Fe=he.onInputBackspaceKeyDown,Ge=he.clearAll,Ye=he.renderLabel,gt=he.onClose,Lt=w(function(){return S.value==="break-line"}),Wt=w(function(){var se=!(vt(ce.value)&&ce.value.length);return[l.value,G(G(G(G({},u.value,Lt.value),"".concat(q.value,"-is-empty"),se),"".concat(q.value,"-tag-input--with-tag"),!se),"".concat(q.value,"-tag-input--drag-sort"),t.dragSort&&!p.value&&!v.value)]}),Ee=w(function(){var se;return(se=ce.value)!==null&&se!==void 0&&se.length?"":_.value}),de=w(function(){var se;return!!(!p.value&&!v.value&&x.value&&I.value&&(!((se=ce.value)===null||se===void 0)&&se.length||T.value))}),pe=function(ye,xe){var be,De;(be=xe.e)===null||be===void 0||(De=be.preventDefault)===null||De===void 0||De.call(be),j("",{e:xe.e,trigger:"enter"}),!B.value&&ge(ye,xe),Mt(function(){J(),B.value=!1})},we=function(ye,xe){var be,De;B.value=!0,(be=g.value)===null||be===void 0||(De=be.onCompositionstart)===null||De===void 0||De.call(be,ye,xe)},Pe=function(ye,xe){var be,De;B.value=!1,(be=g.value)===null||be===void 0||(De=be.onCompositionend)===null||De===void 0||De.call(be,ye,xe)},Ne=function(ye){var xe,be;v.value||(H.value=!0,(xe=te.value)===null||xe===void 0||xe.focus(),(be=t.onClick)===null||be===void 0||be.call(t,ye))},qe=function(ye){var xe;Ge(ye),j("",{e:ye.e,trigger:"clear"}),(xe=t.onClear)===null||xe===void 0||xe.call(t,ye)},Xe=function(ye){$(ye),X()},We=function(ye){L(ye),oe()},nt=function(ye,xe){var be;H.value||(H.value=!0,(be=t.onFocus)===null||be===void 0||be.call(t,ce.value,{e:xe.e,inputValue:ye}))},ht=function(ye,xe){var be;H.value=!1,j("",{e:xe.e,trigger:"blur"}),(be=t.onBlur)===null||be===void 0||be.call(t,ce.value,{e:xe.e,inputValue:ye})},lt=function(ye,xe){j(ye,ha(ha({},xe),{},{trigger:"input"}))};fe(function(){return ve.value},function(se){if(t.excessTagsDisplayType==="scroll"){var ye="".concat(q.value,"-input__prefix"),xe=te.value.$el.querySelector(".".concat(ye));se?xe.classList.add("".concat(ye,"--scrollable")):xe.classList.remove("".concat(ye,"--scrollable"))}});var $t=Qe(),Ae=function(ye,xe,be){var De,Be=$t==null||(De=$t.proxy)===null||De===void 0?void 0:De.$el;if(!(!Be||Be.nodeType!==1)){var He=Be.querySelector(".".concat(q.value,"-input"));if(He){var et=He.querySelector(ye),Nt=et?et.getBoundingClientRect().width:0;Nt!==be.value&&(be.value=Nt,Nt?He.style.setProperty(xe,"".concat(Math.ceil(Nt+8),"px")):He.style.removeProperty(xe))}}},Ce=function(){Mt(function(){Lt.value&&(O.value&&Ae(".".concat(q.value,"-input__suffix:not(.").concat(q.value,"-input__suffix-icon)"),"--".concat(q.value,"-tag-input-suffix-width"),N),Ae(".".concat(q.value,"-input__suffix-icon"),"--".concat(q.value,"-tag-input-suffix-icon-width"),W))})};return fe(function(){var se;return[S.value,O.value,de.value,q.value,Lt.value,C.value,(se=ce.value)===null||se===void 0?void 0:se.length]},function(){Ce()}),tt(function(){Ce()}),function(){var se,ye,xe=de.value?M(s,{class:i.value,onClick:qe},null):a("suffixIcon"),be=a("prefixIcon"),De=c.value;xe&&!Wt.value.includes(De)&&Wt.value.push(De);var Be=a("valueDisplay",{params:{value:ce.value,onClose:function(Zt){return gt({index:Zt})}}}),He=a("label",{silent:!0}),et=p.value||((se=g.value)===null||se===void 0?void 0:se.readonly),Nt=Or(g.value,{onWheel:ee,onChange:lt,onPaste:P.value,onEnter:pe,onKeyup:Ie,onKeydown:Fe,onMouseenter:Xe,onMouseleave:We,onFocus:nt,onBlur:ht,onClick:Ne,onCompositionstart:we,onCompositionend:Pe});return M(Ii,Te({ref:te,borderless:b.value,readonly:et,showInput:!et||!ce.value||!((ye=ce.value)!==null&&ye!==void 0&&ye.length),value:T.value,autoWidth:!0,size:C.value,disabled:v.value,label:function(){return Ye({displayNode:Be,label:He})},class:Wt.value,tips:f.value,status:m.value,placeholder:Ee.value,suffix:O.value,suffixIcon:function(){return xe},prefixIcon:function(){return be},keepWrapperWidth:!k.value},Nt.value),{suffix:r.suffix})}}});/**
 * tdesign v1.20.11
 * (c) 2026 tdesign
 * @license MIT
 */var XT=Ct(ZT);/**
 * tdesign v1.20.11
 * (c) 2026 tdesign
 * @license MIT
 */var JT=["tips"];function nv(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(e);t&&(r=r.filter(function(a){return Object.getOwnPropertyDescriptor(e,a).enumerable})),n.push.apply(n,r)}return n}function Xn(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?nv(Object(n),!0).forEach(function(r){G(e,r,n[r])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):nv(Object(n)).forEach(function(r){Object.defineProperty(e,r,Object.getOwnPropertyDescriptor(n,r))})}return e}var QT={label:"label",key:"key",children:"children"};function eI(e,t,n){var r=Ke(e),a=r.inputValue,o=r.onInputChange,l=Se(),i=K(),u=K(e.autofocus),c=hn(a,e.defaultInputValue,o,"inputValue"),d=Oe(c,2),s=d[0],v=d[1],p=jn(),h=lr(),y=w(function(){return Xn(Xn({},QT),e.keys)}),g=w(function(){return e.value instanceof Array?e.value.map(function(F){return Je(F)?F[y.value.label]:F}):Je(e.value)?[e.value[y.value.label]]:[e.value]}),b=w(function(){return!g.value||!g.value.length?e.placeholder:""}),C=function(A,E){var T;if(E.trigger==="tag-remove"){var j;(j=E.e)===null||j===void 0||j.stopPropagation()}(T=e.onTagChange)===null||T===void 0||T.call(e,A,E)},f=function(A,E){E.trigger==="enter"||E.trigger==="blur"||v(A,{trigger:E.trigger,e:E.e})},m=function(A,E){var T,j,D=(T=n.value)===null||T===void 0?void 0:T.getOverlayState();D!=null&&D.hover||(u.value=!1,(j=e.onBlur)===null||j===void 0||j.call(e,e.value,Xn(Xn({},E),{},{tagInputValue:A})))},O=function(A,E){var T,j,D=(T=n.value)===null||T===void 0?void 0:T.getOverlayState();if(!(u.value||D!=null&&D.hover)){u.value=!0;var S=Xn(Xn({},E),{},{tagInputValue:A});(j=e.onFocus)===null||j===void 0||j.call(e,e.value,S)}},k=function(A,E){var T,j=Xn(Xn({},E),{},{tagInputValue:A});(T=e.onEnter)===null||T===void 0||T.call(e,e.value,j)},P=function(A){var E=Xn(Xn({},A.commonInputProps),{},{tagProps:e.tagProps,label:e.label,autoWidth:e.autoWidth,readonly:h.value,placeholder:b.value,minCollapsedNum:e.minCollapsedNum,collapsedItems:e.collapsedItems,tag:e.tag,value:g.value,valueDisplay:e.valueDisplay,inputValue:A.popupVisible&&A.allowInput?s.value:"",inputProps:Xn({readonly:!e.allowInput||h.value,inputClass:G({},"".concat(l.value,"-input--focused"),A.popupVisible),autocomplete:"off"},e.inputProps),suffixIcon:!p.value&&e.loading?function(){return M(Uo,{loading:!0,size:"small"},null)}:e.suffixIcon},e.tagInputProps),T=Or(E,{onInputChange:f,onChange:C,onClear:A.onInnerClear,onBlur:m,onEnter:k,onFocus:O}),j=t.slots;j.tips;var D=Kr(j,JT);return M(XT,Te({ref:i},T.value),D)};return{tags:g,tPlaceholder:b,tagInputRef:i,isMultipleFocus:u,multipleInputValue:s,renderSelectMultiple:P}}/**
 * tdesign v1.20.11
 * (c) 2026 tdesign
 * @license MIT
 */function rv(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(e);t&&(r=r.filter(function(a){return Object.getOwnPropertyDescriptor(e,a).enumerable})),n.push.apply(n,r)}return n}function av(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?rv(Object(n),!0).forEach(function(r){G(e,r,n[r])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):rv(Object(n)).forEach(function(r){Object.defineProperty(e,r,Object.getOwnPropertyDescriptor(n,r))})}return e}var tI=1e3,nI=0;function rI(e){var t=Ke(e),n=t.popupProps,r=t.autoWidth,a=K(!1),o=jn(),l=lr(),i=function(v,p){var h=p.scrollHeight>p.offsetHeight?nI:0,y=p.offsetWidth+h>=v.offsetWidth?p.offsetWidth:v.offsetWidth,g={};return n.value&&_t(n.value.overlayInnerStyle)==="object"&&!n.value.overlayInnerStyle.width&&(g=n.value.overlayInnerStyle),av({width:"".concat(Math.min(y,tI),"px")},g)},u=function(v,p){if(!(vt(o.value)&&o.value.every(Boolean)||Wn(o.value)&&o.value)&&!l.value){var h=p.trigger==="trigger-element-click"&&e.allowInput?!0:v;if(e.popupVisible!==h){var y;a.value=h,(y=e.onPopupVisibleChange)===null||y===void 0||y.call(e,h,p)}}},c=function(v,p){var h;return av({width:"".concat(Math.max(v.offsetWidth,p.offsetWidth),"px")},(h=n.value)===null||h===void 0?void 0:h.overlayInnerStyle)},d=w(function(){var s,v={},p=((s=n.value)===null||s===void 0?void 0:s.overlayInnerStyle)||{};return $e(p)||Je(p)&&p.width?v=p:r.value?v=c:v=i,v});return{tOverlayInnerStyle:d,innerPopupVisible:a,onInnerPopupVisibleChange:u}}/**
 * tdesign v1.20.11
 * (c) 2026 tdesign
 * @license MIT
 */var aI=["tips"];function ov(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(e);t&&(r=r.filter(function(a){return Object.getOwnPropertyDescriptor(e,a).enumerable})),n.push.apply(n,r)}return n}function mn(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?ov(Object(n),!0).forEach(function(r){G(e,r,n[r])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):ov(Object(n)).forEach(function(r){Object.defineProperty(e,r,Object.getOwnPropertyDescriptor(n,r))})}return e}var oI=["status","clearable","disabled","label","placeholder","readonly","prefixIcon","suffix","suffixIcon","onPaste","onMouseenter","onMouseleave","size","autofocus"],lI={label:"label",value:"value",children:"children"};function iI(e,t){var n=mn(mn({},lI),t);return Je(e)?e[n.label]:e}function uI(e,t,n){var r,a=Ke(e),o=a.value,l=a.keys,i=a.inputValue,u=a.onInputChange,c=Se(),d=K(e.autofocus),s=K(),v=hn(i,(r=e.defaultInputValue)!==null&&r!==void 0?r:"",u,"inputValue"),p=Oe(v,2),h=p[0],y=p[1],g=wt(),b=jn(),C=lr(),f=w(function(){return mn(mn({},Vr(e,oI)),{},{disabled:b.value,readonly:C.value})}),m=function(T){var j,D;T==null||(j=T.e)===null||j===void 0||j.stopPropagation(),(D=e.onClear)===null||D===void 0||D.call(e,T),y("",{trigger:"clear"})},O=function(T,j){e.allowInput&&y(T,mn(mn({},j),{},{trigger:j.trigger||"input"}))},k=function(T){var j,D=g("valueDisplay"),S=T&&e.allowInput?h.value:iI(o.value,l.value),x=P(D,T),_=mn(mn({},f.value),{},{value:F(D,S,T),label:x.length?function(){return x}:void 0,autoWidth:e.autoWidth,readonly:!e.allowInput||C.value,placeholder:A(D),suffixIcon:!b.value&&e.loading?function(){return M(Uo,{loading:!0,size:"small"},null)}:e.suffixIcon,showClearIconOnEmpty:!!(e.clearable&&(h.value||S)&&!b.value&&!C.value),autocomplete:"off"},e.inputProps),R=t.slots;R.tips;var I=Kr(R,aI),$=T?["".concat(c.value,"-input--focused"),"".concat(c.value,"-is-focused"),_==null?void 0:_.inputClass]:_==null?void 0:_.inputClass,L=function(N,W){var z;(z=e.onEnter)===null||z===void 0||z.call(e,o.value,mn(mn({},W),{},{inputValue:N}))},B=function(N,W){var z,V,Y=(z=n.value)===null||z===void 0?void 0:z.getOverlayState();d.value||Y!=null&&Y.hover||(d.value=!0,(V=e.onFocus)===null||V===void 0||V.call(e,o.value,mn(mn({},W),{},{inputValue:N})))},U=function(N,W){var z,V,Y=(z=n.value)===null||z===void 0?void 0:z.getOverlayState();d.value=!1,!(Y!=null&&Y.hover)&&((V=e.onBlur)===null||V===void 0||V.call(e,o.value,mn(mn({},W),{},{inputValue:N})))},q=Or(_,{onChange:O,onClear:m,onEnter:L,onFocus:B,onBlur:U});return M(Ii,Te({ref:s,style:(j=t.attrs)===null||j===void 0?void 0:j.style},q.value,{inputClass:$}),I)},P=function(T,j){var D=g("label");if(!D&&!T)return[];if(T){var S;if(!o.value||(S=e.valueDisplayOptions)!==null&&S!==void 0&&S.useInputDisplay&&j||j&&e.allowInput)return[D]}return[D,T]},F=function(T,j,D){if(T){var S,x;if(D&&e.allowInput)return j;if(!((S=e.valueDisplayOptions)!==null&&S!==void 0&&S.useInputDisplay)||(x=e.valueDisplayOptions)!==null&&x!==void 0&&x.useInputDisplay&&!D)return}return j},A=function(T){if(T){var j,D;if(!o.value||e.allowInput&&e.popupVisible)return e.placeholder;if(!((j=e.valueDisplayOptions)!==null&&j!==void 0&&j.usePlaceholder)||(D=e.valueDisplayOptions)!==null&&D!==void 0&&D.usePlaceholder&&o.value)return""}return e.placeholder};return{inputRef:s,isSingleFocus:d,commonInputProps:f,singleInputValue:h,onInnerClear:m,renderSelectSingle:k}}/**
 * tdesign v1.20.11
 * (c) 2026 tdesign
 * @license MIT
 */function lv(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(e);t&&(r=r.filter(function(a){return Object.getOwnPropertyDescriptor(e,a).enumerable})),n.push.apply(n,r)}return n}function wr(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?lv(Object(n),!0).forEach(function(r){G(e,r,n[r])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):lv(Object(n)).forEach(function(r){Object.defineProperty(e,r,Object.getOwnPropertyDescriptor(n,r))})}return e}var sI=function(){return{NAME_CLASS:Se("select-input"),BASE_CLASS_BORDERLESS:Se("select-input--borderless"),BASE_CLASS_MULTIPLE:Se("select-input--multiple"),BASE_CLASS_POPUP_VISIBLE:Se("select-input--popup-visible"),BASE_CLASS_EMPTY:Se("select-input--empty")}},cI=ae({name:"TSelectInput",props:wr(wr({},vT),{},{valueDisplayOptions:{type:Object}}),setup:function(t,n){var r=sI(),a=r.NAME_CLASS,o=r.BASE_CLASS_BORDERLESS,l=r.BASE_CLASS_MULTIPLE,i=r.BASE_CLASS_POPUP_VISIBLE,u=r.BASE_CLASS_EMPTY,c=Se(),d=wt(),s=K(),v=K(),p=Ke(t),h=p.multiple,y=p.value,g=p.popupVisible,b=p.borderless,C=p.popupProps,f=p.panel,m=p.allowInput,O=p.status,k=rI(t),P=k.tOverlayInnerStyle,F=k.innerPopupVisible,A=k.onInnerPopupVisibleChange,E=uI(t,n,v),T=E.isSingleFocus,j=E.commonInputProps,D=E.onInnerClear,S=E.renderSelectSingle,x=eI(t,n,v),_=x.isMultipleFocus,R=x.tagInputRef,I=x.renderSelectMultiple,$=w(function(){return t.multiple?_.value:T.value}),L=w(function(){var q;return["".concat(a.value),G(G(G(G({},l.value,h.value),o.value,b.value),i.value,(q=g.value)!==null&&q!==void 0?q:F.value),u.value,y.value instanceof Array?!y.value.length:!y.value)]}),B=function(H){var N,W=H.code||((N=H.key)===null||N===void 0?void 0:N.trim());if(/(ArrowDown|ArrowUp)/.test(W)&&!g.value){var z,V=wr(wr({},n),{},{trigger:"trigger-element-focus"});(z=t.onPopupVisibleChange)===null||z===void 0||z.call(t,!0,V)}};fe([$],function(q){var H=Oe(q,1),N=H[0];g.value||(N?s.value.addEventListener("keydown",B):s.value.removeEventListener("keydown",B))}),tt(function(){!g.value&&$&&s.value.addEventListener("keydown",B)}),_n(function(){var q;(q=s.value)===null||q===void 0||q.removeEventListener("keydown",B)});var U=function(H){var N,W,z;(N=H.e)===null||N===void 0||N.stopPropagation(),!(H.e.target.tabIndex>=0)&&t.multiple&&((W=R.value)===null||W===void 0||(z=W.focus)===null||z===void 0||z.call(W))};return n.expose({popupRef:v,allowInput:m}),function(){var q,H,N={visible:(q=g.value)!==null&&q!==void 0?q:F.value},W=M(oc,Te({ref:v,trigger:((H=C.value)===null||H===void 0?void 0:H.trigger)||"click",placement:"bottom-left"},N,{content:f.value,hideEmptyPopup:!0},wr(wr({onVisibleChange:A,onOverlayClick:U},C.value),{},{overlayInnerStyle:P.value})),wr({default:function(){return[h.value?I({commonInputProps:j.value,onInnerClear:D,popupVisible:N.visible,allowInput:m.value}):S(N.visible)]}},wr(wr({},n.slots),{},{content:n.slots.panel}))),z=d("tips"),V=["".concat(c.value,"-input__tips"),"".concat(c.value,"-tips"),"".concat(c.value,"-is-").concat(O.value)];return M("div",{ref:s,class:L.value},[W,z&&M("div",{class:V},[z])])}}});/**
 * tdesign v1.20.11
 * (c) 2026 tdesign
 * @license MIT
 */var dI=Ct(cI);/**
 * tdesign v1.20.11
 * (c) 2026 tdesign
 * @license MIT
 */var fI={checkAll:Boolean,content:{type:[String,Function]},default:{type:[String,Function]},disabled:Boolean,label:{type:String,default:""},title:{type:String,default:""},value:{type:[String,Number,Boolean,BigInt]}};/**
 * tdesign v1.20.11
 * (c) 2026 tdesign
 * @license MIT
 */var vI={checkAll:Boolean,checked:{type:Boolean,default:void 0},modelValue:{type:Boolean,default:void 0},defaultChecked:Boolean,default:{type:[String,Function]},disabled:{type:Boolean,default:void 0},indeterminate:Boolean,label:{type:[String,Function]},lazyLoad:Boolean,name:{type:String,default:""},readonly:{type:Boolean,default:void 0},title:{type:String,default:""},value:{type:[String,Number,Boolean]},onChange:Function};/**
 * tdesign v1.20.11
 * (c) 2026 tdesign
 * @license MIT
 */var Up=Symbol("CheckboxGroupProvide");/**
 * tdesign v1.20.11
 * (c) 2026 tdesign
 * @license MIT
 */function hI(e,t){var n=K(),r=K(!0),a=function(){if(t.value){r.value=!1;var l=Us(e.value,null,function(){r.value=!0},0);n.value=l}};return tt(a),fe([t,e],a),_n(function(){t.value&&n.value.unobserve(e.value)}),{showCheckbox:r}}/**
 * tdesign v1.20.11
 * (c) 2026 tdesign
 * @license MIT
 */function gI(e){var t=function(o){var l=Gl.test(o.key)||Gl.test(o.code);if(l){o.preventDefault();var i=o.currentTarget.querySelector("input"),u=i.disabled;!u&&e(o)}},n=function(o){o.currentTarget.addEventListener("keydown",t)},r=function(o){o.currentTarget.removeEventListener("keydown",t)};return{onCheckboxFocus:n,onCheckboxBlur:r}}/**
 * tdesign v1.20.11
 * (c) 2026 tdesign
 * @license MIT
 */function iv(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(e);t&&(r=r.filter(function(a){return Object.getOwnPropertyDescriptor(e,a).enumerable})),n.push.apply(n,r)}return n}function uv(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?iv(Object(n),!0).forEach(function(r){G(e,r,n[r])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):iv(Object(n)).forEach(function(r){Object.defineProperty(e,r,Object.getOwnPropertyDescriptor(n,r))})}return e}var qp=ae({name:"TCheckbox",props:uv(uv({},vI),{},{needRipple:Boolean,stopLabelTrigger:Boolean,index:Number,data:Object}),setup:function(t){var n=K();t.needRipple&&Gs(n);var r=kn(),a=r.STATUS,o=Ke(t),l=o.checked,i=o.modelValue,u=o.lazyLoad,c=o.onChange,d=On(l,i,t.defaultChecked,c,"checked"),s=Oe(d,2),v=s[0],p=s[1],h=en(Up,void 0),y=K();fe(function(){return[t.name,h==null?void 0:h.value.name].join("_")},function(){var I=t.name||(h==null?void 0:h.value.name);I&&(y.value=I)},{immediate:!0});var g=K(!1),b=function(){var $=t.value,L=t.checkAll;return L?h==null?void 0:h.value.isCheckAll:h!=null&&h.value?h.value.checkedValues.includes($):v.value};fe(function(){var I;return[v.value,h==null?void 0:h.value.isCheckAll,h==null||(I=h.value.checkedValues)===null||I===void 0?void 0:I.join(",")]},function(){g.value=b()},{immediate:!0});var C=w(function(){return!t.checkAll&&!g.value&&h!==null&&h!==void 0&&h.value.maxExceeded?!0:null}),f=w(function(){return h==null?void 0:h.value.disabled}),m=jn({beforeDisabled:C,afterDisabled:f}),O=w(function(){return h==null?void 0:h.value.readonly}),k=lr({afterReadonly:O}),P=K(!1);fe(function(){return[t.checkAll,t.indeterminate,h==null?void 0:h.value.indeterminate]},function(){P.value=t.checkAll?h==null?void 0:h.value.indeterminate:t.indeterminate},{immediate:!0});var F=Se("checkbox"),A=K({});fe([g,m,P],function(){A.value=["".concat(F.value),G(G(G({},a.value.checked,g.value),a.value.disabled,m.value),a.value.indeterminate,P.value)]},{immediate:!0});var E=function($){if(!(k.value||m.value)){var L=!g.value;p(L,{e:$}),h!=null&&h.value.handleCheckboxChange&&h.value.onCheckedChange({checked:L,checkAll:t.checkAll,e:$,option:t})}},T=xn(),j=function($){t.stopLabelTrigger&&$.preventDefault()},D=hI(n,u),S=D.showCheckbox,x=gI(E),_=x.onCheckboxFocus,R=x.onCheckboxBlur;return function(){var I=xt(t.title)&&t.title?t.title:null;return M("label",{ref:n,class:A.value,tabindex:m.value?void 0:"0",onFocus:_,onBlur:R,onClick:j,title:I},[S.value?[M("input",{type:"checkbox",tabindex:"-1",class:"".concat(F.value,"__former"),disabled:m.value,readonly:k.value,indeterminate:P.value,name:y.value,value:t.value?t.value:void 0,checked:g.value,onChange:E,onClick:function(L){return L.stopPropagation()},key:"input"},null),M("span",{class:"".concat(F.value,"__input"),key:"input-span",onClick:t.stopLabelTrigger&&E},null),M("span",{class:"".concat(F.value,"__label"),key:"label"},[T("default","label")])]:null])}}});/**
 * tdesign v1.20.11
 * (c) 2026 tdesign
 * @license MIT
 */var pI={disabled:{type:Boolean,default:void 0},lazyLoad:Boolean,max:{type:Number,default:void 0},name:{type:String,default:""},options:{type:Array},readonly:{type:Boolean,default:void 0},value:{type:Array,default:void 0},modelValue:{type:Array,default:void 0},defaultValue:{type:Array,default:function(){return[]}},onChange:Function};/**
 * tdesign v1.20.11
 * (c) 2026 tdesign
 * @license MIT
 */var mI=ae({name:"TCheckboxGroup",props:pI,setup:function(t){var n=Se("checkbox-group"),r=wt(),a=Array.isArray,o=Ke(t),l=o.value,i=o.modelValue,u=o.onChange,c=On(l,i,t.defaultValue,u),d=Oe(c,2),s=d[0],v=d[1],p=w(function(){return a(s.value)?s.value:[]}),h=K([]),y=w(function(){var A=h.value.map(function(T){return T.value}),E=ia(p.value,A);return E.length}),g=w(function(){var A=h.value.filter(function(T){return!T.disabled&&!T.readonly&&!T.checkAll}).map(function(T){return T.value}),E=ia(A,p.value);return E.length===A.length}),b=w(function(){return!g.value&&y.value<h.value.length&&y.value!==0}),C=w(function(){return!rr(t.max)&&p.value.length===t.max});Fo(function(){if(!t.options)return[];h.value=t.options.map(function(A){return Je(A)?A:{label:String(A),value:A}})});var f=function(){for(var E=new Set,T=new Set,j=0,D=h.value.length;j<D;j++){var S=h.value[j];if(!S.checkAll){if(S.disabled)if(p.value.includes(S.value))T.add(S.value);else continue;if(S.readonly)if(p.value.includes(S.value))T.add(S.value);else continue;if(E.add(S.value),C.value)break}}return{checkAllVal:_e(E),uncheckAllVal:_e(T)}},m=function(E,T){var j=f(),D=j.checkAllVal,S=j.uncheckAllVal,x=E?D:S;v(x,{e:T.e,type:E?"check":"uncheck",current:void 0,option:void 0})},O=function(E){var T=E.option.value,j=_e(p.value);if(E.checked)j.push(T);else{var D=j.indexOf(T);j.splice(D,1)}v(j,{e:E.e,current:E.option.value,option:E.option,type:E.checked?"check":"uncheck"})},k=function(E){var T=E.checked,j=E.checkAll,D=E.e;j?m(T,{e:D}):O(E)},P=qs(),F=function(){var E=P("Checkbox"),T=[];return E==null||E.forEach(function(j){var D=j.props;D&&((D["check-all"]===""||D["check-all"]===!0)&&(D.checkAll=!0),T.push(D))}),T};return ar(Up,w(function(){return{name:t.name,isCheckAll:g.value,checkedValues:p.value,maxExceeded:C.value,disabled:t.disabled,readonly:t.readonly,indeterminate:b.value,handleCheckboxChange:O,onCheckedChange:k}})),function(){var A,E=null;if((A=t.options)!==null&&A!==void 0&&A.length){var T;E=(T=h.value)===null||T===void 0?void 0:T.map(function(D,S){return M(qp,Te({key:"".concat(D.value||"").concat(S),lazyLoad:t.lazyLoad},D,{index:S,checked:p.value.includes(D.value),data:D}),null)})}else{var j=r("default");h.value=F(),E=j}return M("div",{class:n.value,role:"group","aria-label":"checkbox-group"},[E])}}});/**
 * tdesign v1.20.11
 * (c) 2026 tdesign
 * @license MIT
 */var ei=Ct(qp),Gp=Ct(mI);/**
 * tdesign v1.20.11
 * (c) 2026 tdesign
 * @license MIT
 */function yI(e,t){var n=typeof Symbol<"u"&&e[Symbol.iterator]||e["@@iterator"];if(!n){if(Array.isArray(e)||(n=bI(e))||t){n&&(e=n);var r=0,a=function(){};return{s:a,n:function(){return r>=e.length?{done:!0}:{done:!1,value:e[r++]}},e:function(c){throw c},f:a}}throw new TypeError(`Invalid attempt to iterate non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}var o,l=!0,i=!1;return{s:function(){n=n.call(e)},n:function(){var c=n.next();return l=c.done,c},e:function(c){i=!0,o=c},f:function(){try{l||n.return==null||n.return()}finally{if(i)throw o}}}}function bI(e,t){if(e){if(typeof e=="string")return sv(e,t);var n={}.toString.call(e).slice(8,-1);return n==="Object"&&e.constructor&&(n=e.constructor.name),n==="Map"||n==="Set"?Array.from(e):n==="Arguments"||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)?sv(e,t):void 0}}function sv(e,t){(t==null||t>e.length)&&(t=e.length);for(var n=0,r=Array(t);n<t;n++)r[n]=e[n];return r}var Wu=function(t,n,r,a){if(n){var o;return((o=r.value.filter(function(i){return i.value===t})[0])===null||o===void 0?void 0:o.label)||(t==null?void 0:t.toString())}var l=a.value.get(t);return(l==null?void 0:l.label)||(t==null?void 0:t.toString())},CI=function(t,n,r,a){var o=[],l=yI(t),i;try{for(l.s();!(i=l.n()).done;){var u=i.value,c=Wu(u,n,r,a);c&&o.push(c)}}catch(d){l.e(d)}finally{l.f()}return o},Yp=function(t,n){var r=Ya(t),a=r.indexOf(n);return a<0?r.push(n):r.splice(a,1),{value:r,isCheck:a<0}};/**
 * tdesign v1.20.11
 * (c) 2026 tdesign
 * @license MIT
 */var Ri=Symbol("selectProvide");/**
 * tdesign v1.20.11
 * (c) 2026 tdesign
 * @license MIT
 */function cv(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(e);t&&(r=r.filter(function(a){return Object.getOwnPropertyDescriptor(e,a).enumerable})),n.push.apply(n,r)}return n}function dv(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?cv(Object(n),!0).forEach(function(r){G(e,r,n[r])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):cv(Object(n)).forEach(function(r){Object.defineProperty(e,r,Object.getOwnPropertyDescriptor(n,r))})}return e}function wI(e){return typeof e=="function"||Object.prototype.toString.call(e)==="[object Object]"&&!sn(e)}var Hu=ae({name:"TOption",props:dv(dv({},fI),{},{createAble:Boolean,multiple:Boolean,index:Number,rowIndex:Number,trs:Map,scrollType:String,isVirtual:Boolean,bufferSize:Number,checkAll:Boolean,onRowMounted:Function}),emits:["row-mounted"],setup:function(t,n){var r=en(Ri),a=jn(),o=Qe(),l=o.vnode,i=w(function(){return r.value.max!==0&&r.value.max<=r.value.selectValue.length}),u=w(function(){return a.value||t.multiple&&i.value&&!g.value&&!r.value.isCheckAll}),c=xn(),d=Se("select"),s=kn(),v=s.STATUS,p=s.SIZE,h=K(),y=K(!1),g=w(function(){return r.value.isCheckAll&&!t.disabled?!0:t.multiple?r.value.selectValue.includes(t.value):r.value.selectValue===t.value}),b=w(function(){return t.checkAll?r.value.indeterminate:!1}),C=w(function(){return["".concat(d.value,"-option"),[p.value[r.value.size]],G(G(G({},v.value.disabled,u.value),v.value.selected,g.value),"".concat(d.value,"-option__hover"),(y.value||r.value.hoverIndex===t.index)&&!u.value)]}),f=w(function(){return t.label||t.value}),m=function(F){if(!(t.disabled||u.value)){if(t.multiple){O(!g.value,{e:F}),F.preventDefault();return}if(t.createAble){var A,E;if((A=(E=r.value).handleCreate)===null||A===void 0||A.call(E,t.value),r.value.multiple){r.value.handleValueChange([].concat(_e(r.value.selectValue),[t.value]),{selectedOptions:r.value.getSelectedOptions(),trigger:"check",e:F});return}}var T=r.value.getSelectedOptions(t.value);r.value.handleValueChange(t.value,{option:T==null?void 0:T[0],selectedOptions:T,trigger:"check",e:F}),r.value.handlePopupVisibleChange(!1,{e:F}),r.value.emitBlur(F)}},O=function(F,A){var E;if(t.checkAll){r.value.onCheckAllChange(F);return}var T=Yp(r.value.selectValue,t.value),j=r.value.getSelectedOptions(T.value),D=(E=r.value.getSelectedOptions(t.value))===null||E===void 0?void 0:E[0];r.value.handleValueChange(T.value,{option:D,selectedOptions:j,trigger:F?"check":"uncheck",e:A.e})},k=function(){var F=l.props||{};return Reflect.has(F,"title")?t.title:typeof f.value=="string"?f.value:null};return tt(function(){var P=t.trs,F=t.rowIndex,A=t.isVirtual;A&&(P.set(F,h.value),n.emit("row-mounted"))}),_n(function(){if(t.isVirtual){var P=t.trs,F=t.rowIndex;P.delete(F)}}),Gs(h),function(){var P=c("default","content")||f.value;return M("li",{ref:h,class:C.value,title:k(),onMouseenter:function(){return y.value=!0},onMouseleave:function(){return y.value=!1},onClick:m},[r&&t.multiple?M(ei,{checked:g.value,disabled:u.value,onChange:O,indeterminate:b.value},wI(P)?P:{default:function(){return[P]}}):M("span",null,[P])])}}});/**
 * tdesign v1.20.11
 * (c) 2026 tdesign
 * @license MIT
 */var _I={divider:{type:Boolean,default:!0},label:{type:String}};/**
 * tdesign v1.20.11
 * (c) 2026 tdesign
 * @license MIT
 */var Zp=ae({name:"TOptionGroup",props:_I,setup:function(t){var n=en(Ri),r=Se("select-option-group"),a=kn(),o=a.SIZE,l=wt(),i=w(function(){return[r.value,o.value[n.value.size],G({},"".concat(r.value,"__divider"),t.divider)]});return function(){var u;return M("li",{class:i.value},[((u=t.label)!==null&&u!==void 0?u:!1)&&M("div",{class:"".concat(r.value,"__header")},[t.label]),l("default")])}}});/**
 * tdesign v1.20.11
 * (c) 2026 tdesign
 * @license MIT
 */var An={autoWidth:Boolean,autofocus:Boolean,borderless:Boolean,clearable:Boolean,collapsedItems:{type:Function},creatable:Boolean,disabled:{type:Boolean,default:void 0},empty:{type:[String,Function]},filter:{type:Function},filterable:Boolean,inputProps:{type:Object},inputValue:{type:[String,Number],default:void 0},defaultInputValue:{type:[String,Number]},keys:{type:Object},label:{type:[String,Function]},loading:Boolean,loadingText:{type:[String,Function]},max:{type:Number,default:0},minCollapsedNum:{type:Number,default:0},multiple:Boolean,options:{type:Array},panelBottomContent:{type:[String,Function]},panelTopContent:{type:[String,Function]},placeholder:{type:String,default:void 0},popupProps:{type:Object},popupVisible:{type:Boolean,default:void 0},defaultPopupVisible:Boolean,prefixIcon:{type:Function},readonly:{type:Boolean,default:void 0},reserveKeyword:Boolean,scroll:{type:Object},selectInputProps:{type:Object},showArrow:{type:Boolean,default:!0},size:{type:String,default:"medium",validator:function(t){return t?["small","medium","large"].includes(t):!0}},status:{type:String,default:"default",validator:function(t){return t?["default","success","warning","error"].includes(t):!0}},suffix:{type:[String,Function]},suffixIcon:{type:Function},tagInputProps:{type:Object},tagProps:{type:Object},tips:{type:[String,Function]},value:{type:[String,Number,Boolean,BigInt,Object,Array],default:void 0},modelValue:{type:[String,Number,Boolean,BigInt,Object,Array],default:void 0},defaultValue:{type:[String,Number,Boolean,BigInt,Object,Array],default:void 0},valueDisplay:{type:[String,Function]},valueType:{type:String,default:"value",validator:function(t){return t?["value","object"].includes(t):!0}},onBlur:Function,onChange:Function,onClear:Function,onCreate:Function,onEnter:Function,onFocus:Function,onInputChange:Function,onPopupVisibleChange:Function,onRemove:Function,onSearch:Function};/**
 * tdesign v1.20.11
 * (c) 2026 tdesign
 * @license MIT
 */function xI(e){var t=e.displayOptions,n=e.optionsList,r=e.innerPopupVisible,a=e.setInnerPopupVisible,o=e.selectPanelRef,l=e.isFilterable,i=e.isRemoteSearch,u=e.getSelectedOptions,c=e.setInnerValue,d=e.onCheckAllChange,s=e.innerValue,v=e.popupContentRef,p=e.multiple,h=e.max,y=e.isCheckAll,g=K(-1),b=K([]),C=K([]),f=Se(),m=function(k){var P,F,A=t.value.length,E=g.value;switch(k.code){case"ArrowUp":k.preventDefault(),g.value===-1?E=0:g.value===0||g.value>t.value.length-1?E=A-1:E--,(P=n.value[E])!==null&&P!==void 0&&P.disabled&&E--,g.value=E;break;case"ArrowDown":k.preventDefault(),g.value===-1||g.value>=A-1?E=0:E++,(F=n.value[E])!==null&&F!==void 0&&F.disabled&&E++,g.value=E;break;case"Enter":if(g.value===-1)break;var T=o.value.isVirtual&&l.value&&C.value.length?C.value:i.value?n.value:b.value;if(T.length||(T=n.value),!r.value){a(!0,{e:k});break}if(p){var D;if(g.value===-1)return;if(T[g.value].checkAll){d(!y.value);return}var S=(D=T[g.value])===null||D===void 0?void 0:D.value;if(!S)return;var x=Yp(s.value,S);if(h>0&&x.value.length>h)return;var _=u(x.value);c(x.value,{option:_.find(function(I){return I.value==S}),selectedOptions:_,trigger:x.isCheck?"check":"uncheck",e:k}),b.value=[]}else{var j=u(T[g.value].value);c(T[g.value].value,{option:j==null?void 0:j[0],selectedOptions:u(T[g.value].value),trigger:"check",e:k}),a(!1,{e:k})}break;case"Escape":if(r.value){var R;k==null||(R=k.stopImmediatePropagation)===null||R===void 0||R.call(k)}a(!1,{e:k});break}};return fe(r,function(O){O&&(g.value=-1,C.value=[],b.value=[])}),fe(g,function(O){var k,P=(k=o.value)===null||k===void 0||(k=k.innerRef)===null||k===void 0||(k=k.querySelector(".".concat(f.value,"-select-option")))===null||k===void 0?void 0:k.clientHeight;if(!(!v.value||!P)){var F=P*O;v.value.scrollTo({top:F,behavior:"smooth"})}}),{hoverIndex:g,handleKeyDown:m,virtualFilteredOptions:C,filteredOptions:b}}/**
 * tdesign v1.20.11
 * (c) 2026 tdesign
 * @license MIT
 */var kI=function(t){var n,r,a,o,l,i=w(function(){var A,E,T;return((A=t.scroll)===null||A===void 0?void 0:A.type)==="virtual"&&((E=t.options.value)===null||E===void 0?void 0:E.length)>(((T=t.scroll)===null||T===void 0?void 0:T.threshold)||100)}),u=((n=t.scroll)===null||n===void 0?void 0:n.type)==="virtual"?YE({container:t.popupContentRef,data:t.options,fixedHeight:((r=t.scroll)===null||r===void 0?void 0:r.isFixedRowHeight)||!1,lineHeight:((a=t.scroll)===null||a===void 0?void 0:a.rowHeight)||28,bufferSize:((o=t.scroll)===null||o===void 0?void 0:o.bufferSize)||20,threshold:((l=t.scroll)===null||l===void 0?void 0:l.threshold)||100}):{},c=u.trs,d=c===void 0?null:c,s=u.visibleData,v=s===void 0?null:s,p=u.handleScroll,h=p===void 0?null:p,y=u.scrollHeight,g=y===void 0?null:y,b=u.translateY,C=b===void 0?null:b,f=u.handleRowMounted,m=f===void 0?null:f,O=-1,k=function(E){if(i.value){var T=E.target,j=T.scrollTop;Math.abs(O-j)>5?(h(),O=j):O=-1}};tt(function(){var A;(A=t.popupContentRef.value)===null||A===void 0||A.addEventListener("scroll",k)}),_n(function(){var A;(A=t.popupContentRef.value)===null||A===void 0||A.removeEventListener("scroll",k)});var P=w(function(){return{position:"absolute",width:"1px",height:"1px",transition:"transform 0.2s",transform:"translate(0, ".concat(g.value,"px)"),"-ms-transform":"translate(0, ".concat(g.value,"px)"),"-moz-transform":"translate(0, ".concat(g.value,"px)"),"-webkit-transform":"translate(0, ".concat(g.value,"px)")}}),F=w(function(){return{transform:"translate(0, ".concat(C.value,"px)"),"-ms-transform":"translate(0, ".concat(C.value,"px)"),"-moz-transform":"translate(0, ".concat(C.value,"px)"),"-webkit-transform":"translate(0, ".concat(C.value,"px)")}});return{trs:d,scrollHeight:g,translateY:C,visibleData:v,handleRowMounted:m,isVirtual:i,cursorStyle:P,panelStyle:F}};/**
 * tdesign v1.20.11
 * (c) 2026 tdesign
 * @license MIT
 */function ml(e,t){var n=typeof Symbol<"u"&&e[Symbol.iterator]||e["@@iterator"];if(!n){if(Array.isArray(e)||(n=SI(e))||t){n&&(e=n);var r=0,a=function(){};return{s:a,n:function(){return r>=e.length?{done:!0}:{done:!1,value:e[r++]}},e:function(c){throw c},f:a}}throw new TypeError(`Invalid attempt to iterate non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}var o,l=!0,i=!1;return{s:function(){n=n.call(e)},n:function(){var c=n.next();return l=c.done,c},e:function(c){i=!0,o=c},f:function(){try{l||n.return==null||n.return()}finally{if(i)throw o}}}}function SI(e,t){if(e){if(typeof e=="string")return fv(e,t);var n={}.toString.call(e).slice(8,-1);return n==="Object"&&e.constructor&&(n=e.constructor.name),n==="Map"||n==="Set"?Array.from(e):n==="Arguments"||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)?fv(e,t):void 0}}function fv(e,t){(t==null||t>e.length)&&(t=e.length);for(var n=0,r=Array(t);n<t;n++)r[n]=e[n];return r}function vv(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(e);t&&(r=r.filter(function(a){return Object.getOwnPropertyDescriptor(e,a).enumerable})),n.push.apply(n,r)}return n}function Ln(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?vv(Object(n),!0).forEach(function(r){G(e,r,n[r])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):vv(Object(n)).forEach(function(r){Object.defineProperty(e,r,Object.getOwnPropertyDescriptor(n,r))})}return e}var OI=function(t,n,r,a){var o=qs(),l=K([]),i=w(function(){var y,g=0,b=((y=t.options)===null||y===void 0?void 0:y.map(function(_){var R=function($){var L=n.value,B=L.value,U=L.label,q=L.disabled,H=Ln(Ln({},$),{},{index:g,label:ue($,U),value:ue($,B),disabled:ue($,q)||!1});return g++,H};return _.children?Ln(Ln({},_),{},{children:_.children.map(function(I){return R(I)})}):R(_)}))||[],C=o("Option"),f=o("OptionGroup");if(vt(f)){var m=ml(f),O;try{for(m.s();!(O=m.n()).done;){var k,P=O.value,F=Ln(Ln({group:(k=P.props)===null||k===void 0?void 0:k.label},P.props),{},{children:[]}),A=o("Option",P.children);if(vt(A)){var E=ml(A),T;try{for(E.s();!(T=E.n()).done;){var j=T.value;F.children.push(Ln(Ln({},j.props),{},{slots:j.children,index:g})),g++}}catch(_){E.e(_)}finally{E.f()}b.push(F)}}}catch(_){m.e(_)}finally{m.f()}}if(vt(C)){var D=ml(C),S;try{for(D.s();!(S=D.n()).done;){var x=S.value;b.push(Ln(Ln({},x.props),{},{slots:x.children,index:g})),g++}}catch(_){D.e(_)}finally{D.f()}}return b}),u=w(function(){var y=[],g=function(C){var f=ml(C),m;try{for(f.s();!(m=f.n()).done;){var O=m.value;O.children?g(O.children):y.push(O)}}catch(k){f.e(k)}finally{f.f()}};return g(i.value),y}),c=w(function(){var y=new Map;return l.value.concat(u.value).forEach(function(g){y.set(g.value,g)}),y}),d=function(g){var b,C;return $e(t.filter)?t.filter("".concat(r.value),g):((b=g.label)===null||b===void 0||(C=b.toLowerCase)===null||C===void 0?void 0:C.call(b).indexOf("".concat(r.value).toLowerCase()))>-1},s=K([]),v=function(g,b){return g.filter(function(C){if(!C.checkAll)return vt(b)?b.includes(C.value):b===C.value})},p=w(function(){var y=v(u.value,a.value);s.value=ad([].concat(_e(y),_e(s.value)),"value");var g=v(s.value,a.value);return ad([].concat(_e(g),_e(u.value)),"value")}),h=w(function(){if(t.onSearch&&t.filterable||!r.value||!(t.filterable||$e(t.filter)))return i.value;var y,g=[];if(i.value.forEach(function(f){f.children&&g.push(Ln(Ln({},f),{},{children:f.children.filter(d)})),(f==null?void 0:f.checkAll)===!0&&(y=f),d(f)&&g.push(f)}),!$e(t.filter)){var b=g.filter(function(f){return f.label===r.value}),C=g.filter(function(f){return f.label!==r.value});g=b.concat(C)}return g.length&&y?[y].concat(_e(g)):g});return{options:i,optionsMap:c,optionsList:u,optionsCache:l,displayOptions:h,filterMethods:d,searchDisplayOptions:p}};/**
 * tdesign v1.20.11
 * (c) 2026 tdesign
 * @license MIT
 */function EI(e){return typeof e=="function"||Object.prototype.toString.call(e)==="[object Object]"&&!sn(e)}var PI=ae({name:"TSelectPanel",props:{inputValue:An.inputValue,panelTopContent:An.panelTopContent,panelBottomContent:An.panelBottomContent,empty:An.empty,creatable:An.creatable,loading:An.loading,loadingText:An.loadingText,multiple:An.multiple,filterable:An.filterable,filter:An.filter,scroll:An.scroll,keys:An.keys},setup:function(t,n){var r=n.expose,a=Se("select"),o=wt(),l=Xa(),i=At("select"),u=i.t,c=i.globalConfig,d=en(Ri),s=K(null),v=w(function(){return t.keys}),p=w(function(){return d.value.popupContentRef.value}),h=w(function(){return t.creatable&&t.filterable&&t.inputValue}),y=w(function(){return d.value.displayOptions}),g=kI({scroll:t.scroll,popupContentRef:p,options:y}),b=g.trs,C=g.visibleData,f=g.handleRowMounted,m=g.isVirtual,O=g.panelStyle,k=g.cursorStyle,P=w(function(){return!y.value.length}),F=function(){return M("ul",{class:["".concat(a.value,"__create-option"),"".concat(a.value,"__list")]},[M(Hu,{value:t.inputValue,label:"".concat(t.inputValue),createAble:!0,class:"".concat(a.value,"__create-option--special")},null)])},A=function(D){return M("ul",{class:"".concat(a.value,"__list")},[D.map(function(S,x){var _,R;if(S.children){var I;return M(Zp,{label:S.group,divider:S.divider},EI(I=A(S.children))?I:{default:function(){return[I]}})}var $=["index","$index","className","tagName"],L=v.value||{},B=L.value,U=L.label,q=L.disabled,H=[B,U,q].includes("content"),N=fa(S,$.concat(H?"content":[]));return M(Hu,Te(N,m.value?{rowIndex:S.$index,trs:b,scrollType:(_=t.scroll)===null||_===void 0?void 0:_.type,isVirtual:m.value,bufferSize:(R=t.scroll)===null||R===void 0?void 0:R.bufferSize,key:"".concat(S.$index||"","_").concat(x,"_").concat(S.value)}:{key:"".concat(x,"_").concat(S.value)},{index:x,multiple:t.multiple,onRowMounted:f}),S.slots)})])},E=w(function(){return{small:"s",medium:"m",large:"l"}[d.value.size]});r({innerRef:s,visibleData:C,isVirtual:m,displayOptions:y});var T=function(D,S){return M("div",{ref:s,class:["".concat(a.value,"__dropdown-inner"),"".concat(a.value,"__dropdown-inner--size-").concat(E.value)],style:S},[h.value&&F(),t.loading&&l("loadingText",{defaultNode:M("div",{class:"".concat(a.value,"__loading-tips")},[u(c.value.loadingText)])}),!t.loading&&P.value&&!h.value&&M("div",{class:"".concat(a.value,"__empty")},[o("empty")||u(c.value.empty)]),!P.value&&A(D)])};return function(){return m.value?M(dt,null,[o("panelTopContent"),M("div",null,[M("div",{style:k.value},null),T(C.value,O.value)]),o("panelBottomContent")]):M(dt,null,[o("panelTopContent"),T(y.value),o("panelBottomContent")])}}});/**
 * tdesign v1.20.11
 * (c) 2026 tdesign
 * @license MIT
 */var AI=["overlayClassName"];function DI(e,t){var n=typeof Symbol<"u"&&e[Symbol.iterator]||e["@@iterator"];if(!n){if(Array.isArray(e)||(n=TI(e))||t){n&&(e=n);var r=0,a=function(){};return{s:a,n:function(){return r>=e.length?{done:!0}:{done:!1,value:e[r++]}},e:function(c){throw c},f:a}}throw new TypeError(`Invalid attempt to iterate non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}var o,l=!0,i=!1;return{s:function(){n=n.call(e)},n:function(){var c=n.next();return l=c.done,c},e:function(c){i=!0,o=c},f:function(){try{l||n.return==null||n.return()}finally{if(i)throw o}}}}function TI(e,t){if(e){if(typeof e=="string")return hv(e,t);var n={}.toString.call(e).slice(8,-1);return n==="Object"&&e.constructor&&(n=e.constructor.name),n==="Map"||n==="Set"?Array.from(e):n==="Arguments"||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)?hv(e,t):void 0}}function hv(e,t){(t==null||t>e.length)&&(t=e.length);for(var n=0,r=Array(t);n<t;n++)r[n]=e[n];return r}function gv(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(e);t&&(r=r.filter(function(a){return Object.getOwnPropertyDescriptor(e,a).enumerable})),n.push.apply(n,r)}return n}function Nn(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?gv(Object(n),!0).forEach(function(r){G(e,r,n[r])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):gv(Object(n)).forEach(function(r){Object.defineProperty(e,r,Object.getOwnPropertyDescriptor(n,r))})}return e}var II=ae({name:"TSelect",props:Nn(Nn({},An),{},{valueDisplayOptions:{type:Object}}),setup:function(t,n){var r=n.slots,a=Se(),o=jn(),l=lr(),i=wt(),u=Se("select"),c=At("select"),d=c.globalConfig,s=c.t,v=Ke(t),p=v.popupVisible,h=v.inputValue,y=v.modelValue,g=v.value,b=v.onInputChange,C=v.onChange,f=hn(h,t.defaultInputValue,b,"inputValue"),m=Oe(f,2),O=m[0],k=m[1],P=On(g,y,t.defaultValue,C),F=Oe(P,2),A=F[0],E=F[1],T=K(null),j=K(null),D=w(function(){var Ae,Ce,se;return{label:((Ae=t.keys)===null||Ae===void 0?void 0:Ae.label)||"label",value:((Ce=t.keys)===null||Ce===void 0?void 0:Ce.value)||"value",disabled:((se=t.keys)===null||se===void 0?void 0:se.disabled)||"disabled"}}),S=w(function(){return t.valueType==="object"}),x=w(function(){return A.value===void 0?t.multiple?[]:void 0:S.value?t.multiple?A.value.map(function(Ae){return Ae[D.value.value]}):A.value[D.value.value]:A.value}),_=OI(t,D,O,x),R=_.optionsMap,I=_.optionsList,$=_.optionsCache,L=_.displayOptions,B=_.filterMethods,U=_.searchDisplayOptions,q=function(Ce,se){if(!o.value){if(S.value){var ye=D.value,xe=ye.value,be=ye.label,De=function(et){if(et!==void 0){var Nt=R.value.get(et);return G(G({},xe,ue(Nt,"value")),be,ue(Nt,"label"))}};Ce=t.multiple?Ce.map(function(He){return De(He)}):De(Ce)}if(Ce!==A.value&&(t.multiple&&!t.reserveKeyword&&se.trigger=="check"&&k(""),E(Ce,Nn({selectedOptions:ce(Ce)},se)),t.multiple&&se.trigger==="uncheck"&&se.option)){var Be;(Be=t.onRemove)===null||Be===void 0||Be.call(t,{value:ue(se.option,D.value.value),data:se.option,e:se.e})}}},H=hn(p,!1,function(Ae,Ce){var se;(se=t.onPopupVisibleChange)===null||se===void 0||se.call(t,Ae,Ce)},"popupVisible"),N=Oe(H,2),W=N[0],z=N[1],V=w(function(){var Ae;return(Ae=!t.multiple&&W.value&&Wu(x.value,X.value,lt,R)||t.placeholder)!==null&&Ae!==void 0?Ae:s(d.value.placeholder)}),Y=w(function(){return t.multiple?CI(x.value,X.value,lt,R):Wu(x.value,X.value,lt,R)}),J=w(function(){if(!t.multiple)return Nn(Nn({},R.value.get(x.value)),{},{value:x.value,label:Y.value});var Ae=vt(x.value)?x.value.map(function(se){return R.value.get(se)}):[],Ce={value:Ae,onClose:t.multiple?function(se){return oe(se)}:function(){}};return t.minCollapsedNum&&vt(x.value)?Nn(Nn({},Ce),{},{displayValue:Array.isArray(Ae)?Ae.slice(0,t.minCollapsedNum):[]}):Ce}),ee=w(function(){return!!(t.filterable||d.value.filterable||$e(t.filter))}),X=w(function(){return!!((t.filterable||d.value.filterable)&&$e(t.onSearch))}),oe=function(Ce,se){var ye,xe=se||{},be=xe.e,De=xe.trigger,Be=De===void 0?"tag-remove":De;be&&be.stopPropagation();var He=Ya(x.value),et=He[Ce];if(He.splice(Ce,1),Be==="backspace"){for(var Nt,Ht=-1,Zt=Ce,ln=ge();Zt>=0;){var rt;if(!((rt=ln[Zt])!==null&&rt!==void 0&&rt.disabled)){Ht=Zt;break}Zt-=1}if(Ht<0)return;var Ve=ln[Ht],St=ln.filter(function(zt){return zt.value!==Ve.value});q(St.map(function(zt){return zt.value}),{selectedOptions:St,trigger:Be,e:be}),(Nt=t.onRemove)===null||Nt===void 0||Nt.call(t,{value:Ve.value,data:Ve,e:be});return}Be!=="clear"&&q(He,{selectedOptions:ce(He),trigger:Be,e:be}),(ye=t.onRemove)===null||ye===void 0||ye.call(t,{value:et,data:R.value.get(et),e:be})},te=function(){var Ce;O.value&&((Ce=t.onCreate)===null||Ce===void 0||Ce.call(t,O.value),W.value||k(""))},ve=w(function(){var Ae;return(Ae=j.value)===null||Ae===void 0?void 0:Ae.popupRef.getOverlay()}),he=w(function(){return I.value.filter(function(Ae){return!Ae.disabled&&!(Ae["check-all"]||Ae["check-all"]==="")&&!Ae.checkAll&&B(Ae)})}),ce=function(){var Ce=arguments.length>0&&arguments[0]!==void 0?arguments[0]:x.value;return I.value.filter(function(se){if(!se.checkAll)return vt(Ce)?Ce.includes(se.value):Ce===se.value})},ge=function(){var Ce=[],se=S.value?A.value:x.value,ye=vt(se)?se:[se];return ye.forEach(function(xe){var be=R.value.get(S.value?xe.value:xe);be?Ce.push(be):Ce.push(S.value?xe:{value:xe})}),Ce},Ie=function(Ce){if(t.multiple){var se=D.value.value,ye=x.value.filter(function(Be){return I.value.find(function(He){return He.value===Be&&He.disabled})}),xe=he.value.map(function(Be){return Be.value}),be=S.value?A.value.map(function(Be){return ue(Be,se)}):A.value,De=_e(Ce?new Set([].concat(_e(be),_e(xe),_e(ye))):ye);q(De,{selectedOptions:ce(De),trigger:Ce?"check":"clear"})}},Fe=w(function(){return Ee.value===0?!1:Ee.value===(X.value?U.value.length:he.value.length)}),Ge=xI({displayOptions:L,optionsList:I,innerPopupVisible:W,setInnerPopupVisible:z,selectPanelRef:T,isFilterable:ee,isRemoteSearch:X,getSelectedOptions:ce,setInnerValue:q,onCheckAllChange:Ie,isCheckAll:Fe,innerValue:x,popupContentRef:ve,multiple:t.multiple,max:t.max}),Ye=Ge.hoverIndex,gt=Ge.virtualFilteredOptions,Lt=Ge.handleKeyDown,Wt=Ge.filteredOptions,Ee=w(function(){var Ae=he.value.map(function(se){return se.value}),Ce=ia(x.value,Ae);return Ce.length}),de=w(function(){return!Fe.value&&Ee.value!==0}),pe=w(function(){return{max:t.max,multiple:t.multiple,hoverIndex:Ye.value,selectValue:x.value,reserveKeyword:t.reserveKeyword,handleValueChange:q,handlerInputChange:k,handlePopupVisibleChange:z,handleCreate:te,size:t.size,popupContentRef:ve,indeterminate:de.value,isCheckAll:Fe.value,onCheckAllChange:Ie,getSelectedOptions:ce,displayOptions:L.value,emitBlur:qe}});ar(Ri,pe);var we=function(){!t.multiple&&vt(A.value)&&E(void 0,{selectedOptions:[],trigger:"default"}),t.multiple&&!vt(A.value)&&E([],{selectedOptions:[],trigger:"default"})},Pe=Za(function(Ae,Ce){var se,ye=Ce.e;(se=t.onSearch)===null||se===void 0||se.call(t,"".concat(Ae),{e:ye})},300),Ne=function(Ce,se){Ce&&!W.value&&z(!0,{e:se.e}),k(Ce),Pe("".concat(Ce),{e:se.e}),Mt(function(){var ye,xe;gt.value=(ye=T.value)===null||ye===void 0?void 0:ye.visibleData,Wt.value=(xe=T.value)===null||xe===void 0?void 0:xe.displayOptions})},qe=function(Ce){var se;(se=t.onBlur)===null||se===void 0||se.call(t,{e:Ce,value:x.value})},Xe=function(Ce,se){z(Ce,se),Ce&&se.trigger==="trigger-element-click"&&k("")},We=function(){var Ae=La(Hn.mark(function Ce(se){var ye,xe,be;return Hn.wrap(function(De){for(;;)switch(De.prev=De.next){case 0:if(be=t.popupProps,!t.loading){De.next=1;break}return De.abrupt("return");case 1:be==null||(ye=be["on-scroll-to-bottom"])===null||ye===void 0||ye.call(be,se),be==null||(xe=be.onScrollToBottom)===null||xe===void 0||xe.call(be,se);case 2:case"end":return De.stop()}},Ce)}));return function(se){return Ae.apply(this,arguments)}}(),nt=function(Ce){if(t.multiple){var se=[],ye=DI(Ce||[]),xe;try{for(ye.s();!(xe=ye.n()).done;){var be=xe.value,De=R.value.get(be);De&&se.push(De)}}catch(He){ye.e(He)}finally{ye.f()}$.value=Array.from(new Set([].concat(se,_e($.value))))}else{var Be=R.value.get(Ce);Be&&($.value=Array.from(new Set([Be].concat(_e($.value)))))}};fe(A,function(Ae){we(),Mt(function(){nt(Ae)})},{immediate:!0}),fe(function(){return t.multiple},function(){we()});var ht=function(Ce){var se;if(T.value){var ye=(se=T.value)===null||se===void 0||(se=se.innerRef)===null||se===void 0?void 0:se.querySelector(".".concat(a.value,"-is-selected"));Mt(function(){if(ye&&Ce){var xe=getComputedStyle(ye),be=xe.paddingBottom,De=getComputedStyle(Ce),Be=De.marginBottom,He=parseInt(be,10)+parseInt(Be,10),et=ye.offsetTop-Ce.offsetTop-(Ce.clientHeight-ye.clientHeight)+He;Ce.scrollTop=et}})}},lt=w(function(){return X.value?U.value:ge()}),$t=function(){var Ce=function(){var ye,xe,be;if(!(!t.multiple||((ye=t.selectInputProps)===null||ye===void 0?void 0:ye.multiple)===!1))return(xe=(be=x.value.slice(0,t.minCollapsedNum?t.minCollapsedNum:x.value.length)).map)===null||xe===void 0?void 0:xe.call(be,function(De,Be){var He,et=lt.value.find(function(Nt){if(Nt.value===De)return!0});return M(Ro,Te({key:Be,closable:!(et!=null&&et.disabled)&&!o.value&&!l.value,size:t.size},t.tagProps,{onClose:function(Ht){var Zt,ln,rt=Ht.e;rt.stopPropagation(),(Zt=t.tagProps)===null||Zt===void 0||(ln=Zt.onClose)===null||ln===void 0||ln.call(Zt,{e:rt}),oe(Be)}}),{default:function(){return[et?(He=et.label)!==null&&He!==void 0?He:et==null?void 0:et.value:De]}})})};return i("valueDisplay",{params:J.value})||Ce()};return ar("updateScrollTop",ht),function(){var Ae=t.popupProps||{},Ce=Ae.overlayClassName,se=Kr(Ae,AI),ye=Or(se,{onScrollToBottom:We}),xe=Or(t.selectInputProps,{onTagChange:function(De,Be){oe(Be.index,Be)},onPopupVisibleChange:Xe,onInputChange:Ne,onClear:function(De){var Be,He=De.e;q(t.multiple?[]:void 0,{option:null,selectedOptions:ce(t.multiple?[]:void 0),trigger:"clear",e:He}),(Be=t.onClear)===null||Be===void 0||Be.call(t,{e:He})},onEnter:function(De,Be){var He=Be.e;setTimeout(function(){var et;(et=t.onEnter)===null||et===void 0||et.call(t,{inputValue:"".concat(O.value),e:He,value:x.value}),te()},0)},onBlur:function(De,Be){var He,et=Be.e;(He=t.onBlur)===null||He===void 0||He.call(t,{e:et,value:x.value})},onFocus:function(De,Be){var He,et=Be.e;(He=t.onFocus)===null||He===void 0||He.call(t,{e:et,value:x.value})}});return M("div",{class:"".concat(u.value,"__wrap")},[M(dI,Te({autoWidth:t.autoWidth,readonly:l.value,borderless:t.borderless,multiple:t.multiple,clearable:t.clearable,loading:t.loading,status:t.status,tips:function(){return i("tips")},minCollapsedNum:t.minCollapsedNum,autofocus:t.autofocus,suffix:t.suffix,valueDisplayOptions:t.valueDisplayOptions},{ref:j,class:u.value,value:Y.value,disabled:o.value,popupVisible:W.value,inputValue:W.value?O.value:"",placeholder:"".concat(V.value),allowInput:ee.value,"collapsed-items":t.collapsedItems,inputProps:Nn(Nn({size:t.size,autofocus:t.autofocus},t.inputProps),{},{onKeydown:function(De,Be){var He=Be.e;return Lt(He)}}),tagInputProps:Nn({size:t.size},t.tagInputProps),tagProps:Nn({},t.tagProps),popupProps:Nn({overlayClassName:["".concat(u.value,"__dropdown"),Ce]},ye.value),label:t.label,prefixIcon:t.prefixIcon,suffix:t.suffix,suffixIcon:function(){return t.suffixIcon||r.suffixIcon?i("suffixIcon"):t.showArrow&&M(MD,{overlayClassName:"".concat(u.value,"__right-icon"),isActive:W.value},null)},valueDisplay:$t},xe.value),{label:r.label,prefixIcon:r.prefixIcon,suffix:r.suffix,panel:function(){return M(PI,Te({ref:T},Vr(t,["multiple","empty","loading","loadingText","filterable","creatable","panelTopContent","panelBottomContent","filter","scroll","keys"]),{inputValue:O.value}),r)},collapsedItems:r.collapsedItems})])}}});/**
 * tdesign v1.20.11
 * (c) 2026 tdesign
 * @license MIT
 */var $I=Ct(II);Ct(Hu);Ct(Zp);/**
 * tdesign v1.20.11
 * (c) 2026 tdesign
 * @license MIT
 */var RI={append:{type:[String,Function]},prepend:{type:[String,Function]}};/**
 * tdesign v1.20.11
 * (c) 2026 tdesign
 * @license MIT
 */var jI=ae({name:"TInputAdornment",props:RI,setup:function(t,n){var r=n.slots,a=Se("input-adornment"),o=wt(),l=function(u,c,d){var s,v=xt(d)||Un(d);return!r[c]&&xt(d)&&!d?null:(r[c]?r[c](null).length===1&&typeof r[c](null)[0].children=="string"?s=M("span",{class:"".concat(a.value,"__text")},[r[c](null)]):s=r[c](null):$e(d)?s=d(u):s=v?M("span",{class:"".concat(a.value,"__text")},[d]):d,s&&M("span",{class:"".concat(a.value,"__").concat(c)},[s]))};return function(){var i=l(ot,"prepend",t.prepend),u=l(ot,"append",t.append),c=o("default")||[null],d=[a.value,G(G({},"".concat(a.value,"--prepend"),i),"".concat(a.value,"--append"),u)];return!i&&!u?c[0]:M("div",{class:d},[i,c[0],u])}}});/**
 * tdesign v1.20.11
 * (c) 2026 tdesign
 * @license MIT
 */var FI=Ct(jI);/**
 * tdesign v1.20.11
 * (c) 2026 tdesign
 * @license MIT
 */var MI={current:{type:Number,default:void 0},modelValue:{type:Number,default:void 0},defaultCurrent:{type:Number,default:1},disabled:Boolean,foldedMaxPageBtn:{type:Number,default:5},maxPageBtn:{type:Number,default:10},pageEllipsisMode:{type:String,default:"mid",validator:function(t){return t?["mid","both-ends"].includes(t):!0}},pageSize:{type:Number,default:void 0},defaultPageSize:{type:Number,default:10},pageSizeOptions:{type:Array,default:function(){return[5,10,20,50]}},selectProps:{type:Object},showFirstAndLastPageBtn:Boolean,showJumper:Boolean,showPageNumber:{type:Boolean,default:!0},showPageSize:{type:Boolean,default:!0},showPreviousAndNextBtn:{type:Boolean,default:!0},size:{type:String,default:"medium",validator:function(t){return t?["small","medium"].includes(t):!0}},theme:{type:String,default:"default",validator:function(t){return t?["default","simple"].includes(t):!0}},total:{type:Number,default:0},totalContent:{type:[Boolean,Function],default:!0},onChange:Function,onCurrentChange:Function,onPageSizeChange:Function};/**
 * tdesign v1.20.11
 * (c) 2026 tdesign
 * @license MIT
 */function LI(e,t,n){var r=K(!1),a=K(!1),o=w(function(){return Math.ceil((e.foldedMaxPageBtn-1)/2)}),l=w(function(){return Math.floor((e.foldedMaxPageBtn-1)/2)}),i=w(function(){return 2+o.value<n.value}),u=w(function(){return t.value-1-l.value>n.value});return{prevMore:r,nextMore:a,curPageLeftCount:o,curPageRightCount:l,isPrevMoreShow:i,isNextMoreShow:u}}/**
 * tdesign v1.20.11
 * (c) 2026 tdesign
 * @license MIT
 */function NI(e,t,n,r){var a=kn(),o=a.SIZE,l=a.STATUS,i=w(function(){var f=Math.ceil(e.total/n.value);return f>0?f:1}),u=w(function(){return["".concat(r.value),o.value[e.size],G(G({},l.value.disabled,e.disabled),"".concat(r.value,"-ie"),Ma()<11),e.theme==="simple"?"".concat(r.value,"--simple"):""]}),c=w(function(){return["".concat(r.value,"__total")]}),d=w(function(){return["".concat(r.value,"__select")]}),s=w(function(){return["".concat(r.value,"__btn"),"".concat(r.value,"__btn-prev"),G({},l.value.disabled,e.disabled||t.value===1)]}),v=w(function(){return["".concat(r.value,"__btn"),"".concat(r.value,"__btn-next"),G({},l.value.disabled,e.disabled||t.value===i.value)]}),p=w(function(){return["".concat(r.value,"__pager")]}),h=w(function(){return["".concat(r.value,"__number"),"".concat(r.value,"__number--more"),G({},l.value.disabled,e.disabled)]}),y=w(function(){return["".concat(r.value,"__jump")]}),g=w(function(){return["".concat(r.value,"__input")]}),b=w(function(){return["".concat(r.value,"__select")]}),C=function(m){return["".concat(r.value,"__number"),G(G({},l.value.disabled,e.disabled),l.value.current,t.value===m)]};return{pageCount:i,paginationClass:u,totalClass:c,sizerClass:d,preBtnClass:s,nextBtnClass:v,btnWrapClass:p,btnMoreClass:h,jumperClass:y,jumperInputClass:g,simpleClass:b,getButtonClass:C}}/**
 * tdesign v1.20.11
 * (c) 2026 tdesign
 * @license MIT
 */var BI=["pageCount"],ga=1,VI=ae({name:"TPagination",props:MI,setup:function(t){var n=Ke(t),r=n.modelValue,a=n.pageSize,o=n.current,l=n.onCurrentChange,i=n.onPageSizeChange,u=wt(),c=On(o,r,t.defaultCurrent,l,"current"),d=Oe(c,2),s=d[0],v=d[1],p=hn(a,t.defaultPageSize,i,"pageSize"),h=Oe(p,2),y=h[0],g=h[1],b=At("pagination"),C=b.t,f=b.globalConfig,m=Se("pagination"),O=Sn({PageFirstIcon:tA,PageLastIcon:rA,ChevronLeftIcon:up,ChevronRightIcon:sp,ChevronLeftDoubleIcon:DP,ChevronRightDoubleIcon:jP,EllipsisIcon:HP}),k=O.PageFirstIcon,P=O.PageLastIcon,F=O.ChevronLeftIcon,A=O.ChevronRightIcon,E=O.ChevronLeftDoubleIcon,T=O.ChevronRightDoubleIcon,j=O.EllipsisIcon,D=NI(t,s,y,m),S=D.pageCount,x=Kr(D,BI),_=LI(t,S,s),R=_.prevMore,I=_.isPrevMoreShow,$=_.curPageLeftCount,L=_.nextMore,B=_.isNextMoreShow,U=_.curPageRightCount,q=K(s.value),H=K(),N=w(function(){return S.value>t.maxPageBtn}),W=w(function(){var he=t.pageSizeOptions,ce=he.map(function(ge){return Je(ge)?ge:{label:C(f.value.itemsPerPage,{size:ge}),value:Number(ge)}});return ce.sort(function(ge,Ie){return ge.value-Ie.value})}),z=w(function(){return t.pageEllipsisMode==="mid"}),V=w(function(){var he=[],ce,ge;if(N.value)if(I.value&&B.value)ce=s.value-$.value,ge=s.value+U.value;else{var Ie=z.value?2:1,Fe=z.value?S.value-1:S.value;I.value?ce=Math.min(s.value-1,S.value-t.foldedMaxPageBtn+1):ce=Ie,B.value?ge=Math.max(s.value+1,t.foldedMaxPageBtn):ge=Fe}else ce=1,ge=S.value;for(var Ge=ce;Ge<=ge;Ge++)he.push(Ge);return he});fe(function(){return s.value},function(he){return q.value=he});var Y=function(ce,ge){var Ie;if(!t.disabled){var Fe=ce;ce<ga?Fe=ga:ce>S.value&&(Fe=S.value),Fe!==s.value&&(ge=ge||{current:Fe,previous:s.value,pageSize:y.value},v(Fe,ge),(Ie=t.onChange)===null||Ie===void 0||Ie.call(t,ge))}},J=function(ce){var ge={prevPage:function(){return Y(s.value-1)},nextPage:function(){return Y(s.value+1)},prevMorePage:function(){return Y(Math.max(2,s.value-t.foldedMaxPageBtn))},nextMorePage:function(){return Y(Math.min(s.value+t.foldedMaxPageBtn,S.value-1))}};ge[ce]()},ee=function(ce){if(!t.disabled){var ge=Number(ce),Ie=ge>0?Math.max(Math.ceil(t.total/ge),1):1,Fe=s.value,Ge=Fe>Ie;g(ge,{current:Ge?Ie:Fe,previous:Fe,pageSize:ge}),Mt(function(){var Ye=s.value!==Fe,gt=Ye?s.value:Ge?Ie:s.value,Lt={current:gt,previous:Fe,pageSize:ge};if(Ye||!Ge){var Wt;(Wt=t.onChange)===null||Wt===void 0||Wt.call(t,Lt)}else Y(gt,Lt)})}},X=function(ce){var ge=Math.trunc(+ce);if(!V2(ge))return Math.min(Math.max(ge,ga),S.value)},oe=function(ce){var ge=X(ce);ge!==void 0&&(q.value=ge,Y(ge))},te=function(ce){H.value=X(ce),oe(ce)},ve=function(ce){var ge=X(ce);if(ge===H.value){H.value=void 0;return}H.value=void 0,oe(ce)};return function(){var he=t.total,ce=t.pageSizeOptions,ge=t.size,Ie=t.disabled,Fe=t.showPageSize;if(S.value<1)return null;var Ge=M("div",{class:x.jumperClass.value},[C(f.value.jumpTo),M(FI,{append:"/ ".concat(S.value," ").concat(C(f.value.page))},{default:function(){return[M(fT,{class:x.jumperInputClass.value,modelValue:q.value,"onUpdate:modelValue":function(Lt){return q.value=Lt},onBlur:ve,onEnter:te,max:S.value,min:ga,size:ge,disabled:Ie,theme:"normal",placeholder:""},null)]}})]);return M("div",{class:x.paginationClass.value},[u("totalContent",M("div",{class:x.totalClass.value},[C(f.value.total,he)])),Fe&&ce.length>0&&M($I,Te({size:ge,value:y,disabled:Ie,class:x.sizerClass.value,autoWidth:!0,onChange:ee,options:W.value},t.selectProps),null),t.showFirstAndLastPageBtn?M("div",{class:x.preBtnClass.value,onClick:function(){return Y(1)}},[M(k,null,null)]):null,t.showPreviousAndNextBtn?M("div",{class:x.preBtnClass.value,onClick:function(){return J("prevPage")}},[M(F,null,null)]):null,t.showPageNumber&&t.theme==="default"?M("ul",{class:x.btnWrapClass.value},[N.value&&z.value&&M("li",{class:x.getButtonClass(1),onClick:function(){return Y(ga)}},[ga]),N.value&&I.value&&z.value?M("li",{class:x.btnMoreClass.value,onClick:function(){return J("prevMorePage")},onMouseover:function(){return R.value=!0},onMouseout:function(){return R.value=!1}},[R.value?M(E,null,null):M(j,null,null)]):null,V.value.map(function(Ye){return M("li",{class:x.getButtonClass(Ye),key:Ye,onClick:function(){return Y(Ye)}},[Ye])}),N.value&&B.value&&z.value?M("li",{class:x.btnMoreClass.value,onClick:function(){return J("nextMorePage")},onMouseover:function(){return L.value=!0},onMouseout:function(){return L.value=!1}},[L.value?M(T,null,null):M(j,null,null)]):null,N.value&&z.value?M("li",{class:x.getButtonClass(S.value),onClick:function(){return Y(S.value)}},[S.value]):null]):null,t.theme==="simple"&&Ge,t.showPreviousAndNextBtn?M("div",{class:x.nextBtnClass.value,onClick:function(){return J("nextPage")}},[M(A,null,null)]):null,t.showFirstAndLastPageBtn?M("div",{class:x.nextBtnClass.value,onClick:function(){return Y(S.value)}},[M(P,null,null)]):null,t.theme==="default"&&t.showJumper&&Ge])}}});/**
 * tdesign v1.20.11
 * (c) 2026 tdesign
 * @license MIT
 */var zI={disabled:{type:[Boolean,Object]},layout:{type:String,default:"horizontal",validator:function(t){return t?["horizontal","vertical"].includes(t):!0}},showCurrent:{type:Boolean,default:!0},size:{type:String,default:"medium",validator:function(t){return t?["small","medium","large"].includes(t):!0}},tips:{type:Object},variant:{type:String,default:"text",validator:function(t){return t?["text","outline"].includes(t):!0}},onChange:Function};/**
 * tdesign v1.20.11
 * (c) 2026 tdesign
 * @license MIT
 */function KI(e){return typeof e=="function"||Object.prototype.toString.call(e)==="[object Object]"&&!sn(e)}var WI=ae({name:"TPaginationMini",props:zI,setup:function(t){var n=Se("pagination-mini"),r=Sn({ChevronLeftIcon:up,RoundIcon:iA,ChevronRightIcon:sp,ChevronUpIcon:cp,ChevronDownIcon:Ys}),a=r.ChevronLeftIcon,o=r.RoundIcon,l=r.ChevronRightIcon,i=r.ChevronUpIcon,u=r.ChevronDownIcon,c=w(function(){return Je(t.tips)?t.tips:t.tips===!0?{prev:"上一页",current:"当前",next:"下一页"}:{}}),d=w(function(){return Je(t.disabled)?t.disabled:t.disabled===!0?{prev:!0,current:!0,next:!0}:{prev:!1,current:!1,next:!1}}),s=function(p,h){return p?M(Ti,{content:p,showArrow:!1},KI(h)?h:{default:function(){return[h]}}):h};return function(){var v=[n.value,G({},"".concat(n.value,"--outline"),t.variant==="outline")];return M("div",{class:v},[s(c.value.prev,M(on,{variant:t.variant,size:t.size,shape:"square",onClick:function(h){var y;return(y=t.onChange)===null||y===void 0?void 0:y.call(t,{e:h,trigger:"prev"})},icon:t.layout==="horizontal"?function(){return M(a,null,null)}:function(){return M(i,null,null)},class:"".concat(n.value,"__prev"),disabled:d.value.prev},null)),t.showCurrent&&s(c.value.current,M(on,{variant:t.variant,size:t.size,shape:"square",onClick:function(h){var y;return(y=t.onChange)===null||y===void 0?void 0:y.call(t,{e:h,trigger:"current"})},icon:function(){return M(o,null,null)},class:"".concat(n.value,"__current"),disabled:d.value.current},null)),s(c.value.next,M(on,{variant:t.variant,size:t.size,shape:"square",onClick:function(h){var y;return(y=t.onChange)===null||y===void 0?void 0:y.call(t,{e:h,trigger:"next"})},icon:t.layout==="horizontal"?function(){return M(l,null,null)}:function(){return M(u,null,null)},class:"".concat(n.value,"__next"),disabled:d.value.next},null))])}}});/**
 * tdesign v1.20.11
 * (c) 2026 tdesign
 * @license MIT
 */var HI=Ct(VI);Ct(WI);/**
 * tdesign v1.20.11
 * (c) 2026 tdesign
 * @license MIT
 */var UI={current:{type:[String,Number],default:void 0},modelValue:{type:[String,Number],default:void 0},defaultCurrent:{type:[String,Number]},layout:{type:String,default:"horizontal",validator:function(t){return t?["horizontal","vertical"].includes(t):!0}},options:{type:Array},readonly:{type:Boolean,default:void 0},separator:{type:String,default:"line",validator:function(t){return t?["line","dashed","arrow"].includes(t):!0}},sequence:{type:String,default:"positive",validator:function(t){return t?["positive","reverse"].includes(t):!0}},theme:{type:String,default:"default",validator:function(t){return t?["default","dot"].includes(t):!0}},onChange:Function};/**
 * tdesign v1.20.11
 * (c) 2026 tdesign
 * @license MIT
 */var Xp={content:{type:[String,Function],default:""},default:{type:[String,Function]},extra:{type:[String,Function]},icon:{type:[Boolean,Function],default:!0},status:{type:String,default:"default",validator:function(t){return t?["default","process","finish","error"].includes(t):!0}},title:{type:[String,Function],default:""},value:{type:[String,Number]}};/**
 * tdesign v1.20.11
 * (c) 2026 tdesign
 * @license MIT
 */function pv(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(e);t&&(r=r.filter(function(a){return Object.getOwnPropertyDescriptor(e,a).enumerable})),n.push.apply(n,r)}return n}function mv(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?pv(Object(n),!0).forEach(function(r){G(e,r,n[r])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):pv(Object(n)).forEach(function(r){Object.defineProperty(e,r,Object.getOwnPropertyDescriptor(n,r))})}return e}var Jp=ae({name:"TStepItem",props:mv(mv({},Xp),{},{index:Number}),setup:function(t){var n=en("StepsState",void 0),r=en("StepsProps",void 0),a=At("steps"),o=a.globalConfig,l=Sn({CheckIcon:EP,CloseIcon:Zs}),i=l.CheckIcon,u=l.CloseIcon,c=w(function(){return t.status!=="process"&&!(r!=null&&r.readonly)}),d=function(f){if(c.value){var m=t.value===void 0?t.index:t.value;n.setCurrent(m,n.current,{e:f})}},s=Se("steps-item"),v=w(function(){return G({},"".concat(s.value,"--").concat(t.status),t.status)}),p=w(function(){return[s.value,v.value]}),h=w(function(){return["".concat(s.value,"__icon"),v.value]}),y=wt(),g=xn(),b=function(){var f;if(r.theme==="default"){var m="";switch(t.status){case"finish":$e(o.value.checkIcon)?m=o.value.checkIcon(ot):m=M(i,null,null);break;case"error":$e(o.value.errorIcon)?m=o.value.errorIcon(ot):m=M(u,null,null);break;default:m=String(t.index+1);break}f=M("span",{class:"".concat(s.value,"__icon--number")},[m])}return y("icon",f)};return function(){return M("div",{class:p.value},[M("div",{class:"".concat(s.value,"__inner ").concat(c.value?"".concat(s.value,"--clickable"):""),onClick:d},[M("div",{class:h.value},[b()]),M("div",{class:"".concat(s.value,"__content")},[M("div",{class:"".concat(s.value,"__title")},[y("title")]),M("div",{class:"".concat(s.value,"__description")},[g("default","content")]),M("div",{class:"".concat(s.value,"__extra")},[y("extra")])])])])}}});/**
 * tdesign v1.20.11
 * (c) 2026 tdesign
 * @license MIT
 */var qI=ae({name:"TSteps",props:UI,setup:function(t){var n=Se("steps"),r=Ke(t),a=r.current,o=r.modelValue,l=r.onChange,i=On(a,o,t.defaultCurrent,l,"current"),u=Oe(i,2),c=u[0],d=u[1];ar("StepsState",mr({current:c,setCurrent:d})),ar("StepsProps",t);var s=K({}),v=function(m,O){if(m.status&&m.status!=="default")return m.status;if(c.value==="FINISH"||m.value===void 0&&O<Number(c.value))return"finish";if(m.value!==void 0){var k=Number(s.value[c.value]);if(k===void 0)return console.warn("TDesign Steps Warn: The current `value` is not exist."),"default";if(t.sequence==="positive"&&O<k||t.sequence==="reverse"&&O>k)return"finish"}var P=m.value===void 0?O:m.value;return P===c.value?"process":"default"},p=qs(),h=function(m){var O=[];return m==null||m.forEach(function(k){var P=(k==null?void 0:k.props)||{},F=k==null?void 0:k.children;if(!(!P&&!F)){if(F&&Je(F))for(var A in F)A in Xp&&!P[A]&&(P[A]=F[A]);t.sequence==="reverse"?O.unshift(P):O.push(P)}}),O},y=function(){var m,O;if((m=t.options)!==null&&m!==void 0&&m.length)O=t.sequence==="reverse"?t.options.slice().reverse():t.options;else{var k=p("StepItem");O=h(k)}return(O||[]).forEach(function(P,F){P.value!==void 0&&(s.value[P.value]=F)}),O},g=function(){var m=y();return m.map(function(O,k){var P=t.sequence==="reverse"?m.length-k-1:k;return k=O.value!==void 0?k:P,M(Jp,Te(O,{index:P,status:v(O,k),key:O.value||k}),null)})},b=function(){var m=t.theme,O=y();return O.forEach(function(k){(k==null?void 0:k.icon)!==void 0&&(m="default")}),m},C=w(function(){return[n.value,"".concat(n.value,"--").concat(t.layout),"".concat(n.value,"--").concat(b(),"-anchor"),"".concat(n.value,"--").concat(t.sequence),"".concat(n.value,"--").concat(t.separator,"-separator")]});return function(){return M("div",{class:C.value},[g()])}}});/**
 * tdesign v1.20.11
 * (c) 2026 tdesign
 * @license MIT
 */var GI=Ct(qI),YI=Ct(Jp);/**
 * tdesign v1.20.11
 * (c) 2026 tdesign
 * @license MIT
 */var Uu={exports:{}},qu={exports:{}};(function(e,t){Object.defineProperty(t,"__esModule",{value:!0}),t.default=n;function n(){var r=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{},a=arguments.length>1?arguments[1]:void 0;for(var o in a)typeof r[o]>"u"&&(r[o]=a[o]);return r}e.exports=t.default,e.exports.default=t.default})(qu,qu.exports);var ji=qu.exports;(function(e,t){Object.defineProperty(t,"__esModule",{value:!0}),t.default=h;var n=r(ji);function r(y){return y&&y.__esModule?y:{default:y}}function a(y,g){return i(y)||l(y,g)||c(y,g)||o()}function o(){throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}function l(y,g){var b=y==null?null:typeof Symbol<"u"&&y[Symbol.iterator]||y["@@iterator"];if(b!=null){var C,f,m,O,k=[],P=!0,F=!1;try{if(m=(b=b.call(y)).next,g!==0)for(;!(P=(C=m.call(b)).done)&&(k.push(C.value),k.length!==g);P=!0);}catch(A){F=!0,f=A}finally{try{if(!P&&b.return!=null&&(O=b.return(),Object(O)!==O))return}finally{if(F)throw f}}return k}}function i(y){if(Array.isArray(y))return y}function u(y,g){var b=typeof Symbol<"u"&&y[Symbol.iterator]||y["@@iterator"];if(!b){if(Array.isArray(y)||(b=c(y))||g){b&&(y=b);var C=0,f=function(){};return{s:f,n:function(){return C>=y.length?{done:!0}:{done:!1,value:y[C++]}},e:function(F){throw F},f}}throw new TypeError(`Invalid attempt to iterate non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}var m,O=!0,k=!1;return{s:function(){b=b.call(y)},n:function(){var F=b.next();return O=F.done,F},e:function(F){k=!0,m=F},f:function(){try{O||b.return==null||b.return()}finally{if(k)throw m}}}}function c(y,g){if(y){if(typeof y=="string")return d(y,g);var b={}.toString.call(y).slice(8,-1);return b==="Object"&&y.constructor&&(b=y.constructor.name),b==="Map"||b==="Set"?Array.from(y):b==="Arguments"||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(b)?d(y,g):void 0}}function d(y,g){(g==null||g>y.length)&&(g=y.length);for(var b=0,C=Array(g);b<g;b++)C[b]=y[b];return C}var s={format:"YYYY/MM/DD",delimiters:["/","-"],strictMode:!1};function v(y){return/(^(y{4}|y{2})[.\/-](m{1,2})[.\/-](d{1,2})$)|(^(m{1,2})[.\/-](d{1,2})[.\/-]((y{4}|y{2})$))|(^(d{1,2})[.\/-](m{1,2})[.\/-]((y{4}|y{2})$))/gi.test(y)}function p(y,g){for(var b=[],C=Math.max(y.length,g.length),f=0;f<C;f++)b.push([y[f],g[f]]);return b}function h(y,g){if(typeof g=="string"?g=(0,n.default)({format:g},s):g=(0,n.default)(g,s),typeof y=="string"&&v(g.format)){if(g.strictMode&&y.length!==g.format.length)return!1;var b=g.delimiters.find(function(x){return g.format.indexOf(x)!==-1}),C=g.strictMode?b:g.delimiters.find(function(x){return y.indexOf(x)!==-1}),f=p(y.split(C),g.format.toLowerCase().split(b)),m={},O=u(f),k;try{for(O.s();!(k=O.n()).done;){var P=a(k.value,2),F=P[0],A=P[1];if(!F||!A||F.length!==A.length)return!1;m[A.charAt(0)]=F}}catch(x){O.e(x)}finally{O.f()}var E=m.y;if(E.startsWith("-"))return!1;if(m.y.length===2){var T=parseInt(m.y,10);if(isNaN(T))return!1;var j=new Date().getFullYear()%100;T<j?E="20".concat(m.y):E="19".concat(m.y)}var D=m.m;m.m.length===1&&(D="0".concat(m.m));var S=m.d;return m.d.length===1&&(S="0".concat(m.d)),new Date("".concat(E,"-").concat(D,"-").concat(S,"T00:00:00.000Z")).getUTCDate()===+m.d}return g.strictMode?!1:Object.prototype.toString.call(y)==="[object Date]"&&isFinite(y)}e.exports=t.default,e.exports.default=t.default})(Uu,Uu.exports);var ZI=Uu.exports,XI=Oi(ZI),Gu={exports:{}},Yu={exports:{}};(function(e,t){Object.defineProperty(t,"__esModule",{value:!0}),t.default=n;function n(r){if(r==null)throw new TypeError("Expected a string but received a ".concat(r));if(r.constructor.name!=="String")throw new TypeError("Expected a string but received a ".concat(r.constructor.name))}e.exports=t.default,e.exports.default=t.default})(Yu,Yu.exports);var Yo=Yu.exports,Zu={exports:{}};(function(e,t){Object.defineProperty(t,"__esModule",{value:!0}),t.default=r;function n(a){return Object.prototype.toString.call(a)==="[object RegExp]"}function r(a,o){for(var l=0;l<o.length;l++){var i=o[l];if(a===i||n(i)&&i.test(a))return!0}return!1}e.exports=t.default,e.exports.default=t.default})(Zu,Zu.exports);var Qp=Zu.exports,Xu={exports:{}};(function(e,t){Object.defineProperty(t,"__esModule",{value:!0}),t.default=o;var n=r(Yo);function r(l){return l&&l.__esModule?l:{default:l}}function a(l){"@babel/helpers - typeof";return a=typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?function(i){return typeof i}:function(i){return i&&typeof Symbol=="function"&&i.constructor===Symbol&&i!==Symbol.prototype?"symbol":typeof i},a(l)}function o(l,i){(0,n.default)(l);var u,c;a(i)==="object"?(u=i.min||0,c=i.max):(u=arguments[1],c=arguments[2]);var d=encodeURI(l).split(/%..|./).length-1;return d>=u&&(typeof c>"u"||d<=c)}e.exports=t.default,e.exports.default=t.default})(Xu,Xu.exports);var JI=Xu.exports,Ju={exports:{}};(function(e,t){Object.defineProperty(t,"__esModule",{value:!0}),t.default=l;var n=a(Yo),r=a(ji);function a(i){return i&&i.__esModule?i:{default:i}}var o={require_tld:!0,allow_underscores:!1,allow_trailing_dot:!1,allow_numeric_tld:!1,allow_wildcard:!1,ignore_max_length:!1};function l(i,u){(0,n.default)(i),u=(0,r.default)(u,o),u.allow_trailing_dot&&i[i.length-1]==="."&&(i=i.substring(0,i.length-1)),u.allow_wildcard===!0&&i.indexOf("*.")===0&&(i=i.substring(2));var c=i.split("."),d=c[c.length-1];return u.require_tld&&(c.length<2||!u.allow_numeric_tld&&!/^([a-z\u00A1-\u00A8\u00AA-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF]{2,}|xn[a-z0-9-]{2,})$/i.test(d)||/\s/.test(d))||!u.allow_numeric_tld&&/^\d+$/.test(d)?!1:c.every(function(s){return!(s.length>63&&!u.ignore_max_length||!/^[a-z_\u00a1-\uffff0-9-]+$/i.test(s)||/[\uff01-\uff5e]/.test(s)||/^-|-$/.test(s)||!u.allow_underscores&&/_/.test(s))})}e.exports=t.default,e.exports.default=t.default})(Ju,Ju.exports);var em=Ju.exports,Qu={exports:{}};(function(e,t){Object.defineProperty(t,"__esModule",{value:!0}),t.default=d;var n=r(Yo);function r(s){return s&&s.__esModule?s:{default:s}}function a(s){"@babel/helpers - typeof";return a=typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?function(v){return typeof v}:function(v){return v&&typeof Symbol=="function"&&v.constructor===Symbol&&v!==Symbol.prototype?"symbol":typeof v},a(s)}var o="(?:[0-9]|[1-9][0-9]|1[0-9][0-9]|2[0-4][0-9]|25[0-5])",l="(".concat(o,"[.]){3}").concat(o),i=new RegExp("^".concat(l,"$")),u="(?:[0-9a-fA-F]{1,4})",c=new RegExp("^("+"(?:".concat(u,":){7}(?:").concat(u,"|:)|")+"(?:".concat(u,":){6}(?:").concat(l,"|:").concat(u,"|:)|")+"(?:".concat(u,":){5}(?::").concat(l,"|(:").concat(u,"){1,2}|:)|")+"(?:".concat(u,":){4}(?:(:").concat(u,"){0,1}:").concat(l,"|(:").concat(u,"){1,3}|:)|")+"(?:".concat(u,":){3}(?:(:").concat(u,"){0,2}:").concat(l,"|(:").concat(u,"){1,4}|:)|")+"(?:".concat(u,":){2}(?:(:").concat(u,"){0,3}:").concat(l,"|(:").concat(u,"){1,5}|:)|")+"(?:".concat(u,":){1}(?:(:").concat(u,"){0,4}:").concat(l,"|(:").concat(u,"){1,6}|:)|")+"(?::((?::".concat(u,"){0,5}:").concat(l,"|(?::").concat(u,"){1,7}|:))")+")(%[0-9a-zA-Z.]{1,})?$");function d(s){var v=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{};(0,n.default)(s);var p=(a(v)==="object"?v.version:arguments[1])||"";return p?p.toString()==="4"?i.test(s):p.toString()==="6"?c.test(s):!1:d(s,{version:4})||d(s,{version:6})}e.exports=t.default,e.exports.default=t.default})(Qu,Qu.exports);var tm=Qu.exports;(function(e,t){Object.defineProperty(t,"__esModule",{value:!0}),t.default=C;var n=u(Yo),r=u(Qp),a=u(JI),o=u(em),l=u(tm),i=u(ji);function u(f){return f&&f.__esModule?f:{default:f}}var c={allow_display_name:!1,allow_underscores:!1,require_display_name:!1,allow_utf8_local_part:!0,require_tld:!0,blacklisted_chars:"",ignore_max_length:!1,host_blacklist:[],host_whitelist:[]},d=/^([^\x00-\x1F\x7F-\x9F\cX]+)</i,s=/^[a-z\d!#\$%&'\*\+\-\/=\?\^_`{\|}~]+$/i,v=/^[a-z\d]+$/,p=/^([\s\x01-\x08\x0b\x0c\x0e-\x1f\x7f\x21\x23-\x5b\x5d-\x7e]|(\\[\x01-\x09\x0b\x0c\x0d-\x7f]))*$/i,h=/^[a-z\d!#\$%&'\*\+\-\/=\?\^_`{\|}~\u00A1-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF]+$/i,y=/^([\s\x01-\x08\x0b\x0c\x0e-\x1f\x7f\x21\x23-\x5b\x5d-\x7e\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF]|(\\[\x01-\x09\x0b\x0c\x0d-\x7f\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF]))*$/i,g=254;function b(f){var m=f.replace(/^"(.+)"$/,"$1");if(!m.trim())return!1;var O=/[\.";<>]/.test(m);if(O){if(m===f)return!1;var k=m.split('"').length===m.split('\\"').length;if(!k)return!1}return!0}function C(f,m){if((0,n.default)(f),m=(0,i.default)(m,c),m.require_display_name||m.allow_display_name){var O=f.match(d);if(O){var k=O[1];if(f=f.replace(k,"").replace(/(^<|>$)/g,""),k.endsWith(" ")&&(k=k.slice(0,-1)),!b(k))return!1}else if(m.require_display_name)return!1}if(!m.ignore_max_length&&f.length>g)return!1;var P=f.split("@"),F=P.pop(),A=F.toLowerCase();if(m.host_blacklist.length>0&&(0,r.default)(A,m.host_blacklist)||m.host_whitelist.length>0&&!(0,r.default)(A,m.host_whitelist))return!1;var E=P.join("@");if(m.domain_specific_validation&&(A==="gmail.com"||A==="googlemail.com")){E=E.toLowerCase();var T=E.split("+")[0];if(!(0,a.default)(T.replace(/\./g,""),{min:6,max:30}))return!1;for(var j=T.split("."),D=0;D<j.length;D++)if(!v.test(j[D]))return!1}if(m.ignore_max_length===!1&&(!(0,a.default)(E,{max:64})||!(0,a.default)(F,{max:254})))return!1;if(!(0,o.default)(F,{require_tld:m.require_tld,ignore_max_length:m.ignore_max_length,allow_underscores:m.allow_underscores})){if(!m.allow_ip_domain)return!1;if(!(0,l.default)(F)){if(!F.startsWith("[")||!F.endsWith("]"))return!1;var S=F.slice(1,-1);if(S.length===0||!(0,l.default)(S))return!1}}if(m.blacklisted_chars&&E.search(new RegExp("[".concat(m.blacklisted_chars,"]+"),"g"))!==-1)return!1;if(E[0]==='"'&&E[E.length-1]==='"')return E=E.slice(1,E.length-1),m.allow_utf8_local_part?y.test(E):p.test(E);for(var x=m.allow_utf8_local_part?h:s,_=E.split("."),R=0;R<_.length;R++)if(!x.test(_[R]))return!1;return!0}e.exports=t.default,e.exports.default=t.default})(Gu,Gu.exports);var QI=Gu.exports,e$=Oi(QI),es={exports:{}},ts={exports:{}};(function(e,t){Object.defineProperty(t,"__esModule",{value:!0}),t.default=void 0;var n=function(a,o){return a.indexOf(o)!==-1};t.default=n,e.exports=t.default,e.exports.default=t.default})(ts,ts.exports);var t$=ts.exports;(function(e,t){Object.defineProperty(t,"__esModule",{value:!0}),t.default=b;var n=u(Yo),r=u(Qp),a=u(t$),o=u(em),l=u(tm),i=u(ji);function u(C){return C&&C.__esModule?C:{default:C}}function c(C,f){return h(C)||p(C,f)||s(C,f)||d()}function d(){throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}function s(C,f){if(C){if(typeof C=="string")return v(C,f);var m={}.toString.call(C).slice(8,-1);return m==="Object"&&C.constructor&&(m=C.constructor.name),m==="Map"||m==="Set"?Array.from(C):m==="Arguments"||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(m)?v(C,f):void 0}}function v(C,f){(f==null||f>C.length)&&(f=C.length);for(var m=0,O=Array(f);m<f;m++)O[m]=C[m];return O}function p(C,f){var m=C==null?null:typeof Symbol<"u"&&C[Symbol.iterator]||C["@@iterator"];if(m!=null){var O,k,P,F,A=[],E=!0,T=!1;try{if(P=(m=m.call(C)).next,f!==0)for(;!(E=(O=P.call(m)).done)&&(A.push(O.value),A.length!==f);E=!0);}catch(j){T=!0,k=j}finally{try{if(!E&&m.return!=null&&(F=m.return(),Object(F)!==F))return}finally{if(T)throw k}}return A}}function h(C){if(Array.isArray(C))return C}var y={protocols:["http","https","ftp"],require_tld:!0,require_protocol:!1,require_host:!0,require_port:!1,require_valid_protocol:!0,allow_underscores:!1,allow_trailing_dot:!1,allow_protocol_relative_urls:!1,allow_fragments:!0,allow_query_components:!0,validate_length:!0,max_allowed_length:2084},g=/^\[([^\]]+)\](?::([0-9]+))?$/;function b(C,f){if((0,n.default)(C),!C||/[\s<>]/.test(C)||C.indexOf("mailto:")===0||(f=(0,i.default)(f,y),f.validate_length&&C.length>f.max_allowed_length)||!f.allow_fragments&&(0,a.default)(C,"#")||!f.allow_query_components&&((0,a.default)(C,"?")||(0,a.default)(C,"&")))return!1;var m,O,k,P,F,A,E,T;E=C.split("#"),C=E.shift(),E=C.split("?"),C=E.shift();var j=C.match(/^([a-z][a-z0-9+\-.]*):/i),D=!1,S=function(ee){return D=!0,m=ee.toLowerCase(),f.require_valid_protocol&&f.protocols.indexOf(m)===-1?!1:C.substring(j[0].length)};if(j){var x=j[1],_=C.substring(j[0].length),R=_.slice(0,2)==="//";if(R){if(C=S(x),C===!1)return!1}else{var I=_.indexOf("/"),$=I===-1?_:_.substring(0,I),L=$.indexOf("@");if(L!==-1){var B=$.substring(0,L),U=/^[a-zA-Z0-9\-_.%:]*$/,q=U.test(B);if(q){if(f.require_protocol)return!1}else if(C=S(x),C===!1)return!1}else{var H=/^[0-9]/.test(_);if(H){if(f.require_protocol)return!1}else if(C=S(x),C===!1)return!1}}}else if(f.require_protocol)return!1;if(C.slice(0,2)==="//"){if(!D&&!f.allow_protocol_relative_urls)return!1;C=C.slice(2)}if(C==="")return!1;if(E=C.split("/"),C=E.shift(),C===""&&!f.require_host)return!0;if(E=C.split("@"),E.length>1){if(f.disallow_auth||E[0]===""||(O=E.shift(),O.indexOf(":")>=0&&O.split(":").length>2))return!1;var N=O.split(":"),W=c(N,2),z=W[0],V=W[1];if(z===""&&V==="")return!1}P=E.join("@"),A=null,T=null;var Y=P.match(g);if(Y?(k="",T=Y[1],A=Y[2]||null):(E=P.split(":"),k=E.shift(),E.length&&(A=E.join(":"))),A!==null&&A.length>0){if(F=parseInt(A,10),!/^[0-9]+$/.test(A)||F<=0||F>65535)return!1}else if(f.require_port)return!1;return f.host_whitelist?(0,r.default)(k,f.host_whitelist):k===""&&!f.require_host?!0:!(!(0,l.default)(k)&&!(0,o.default)(k,f)&&(!T||!(0,l.default)(T,6))||(k=k||T,f.host_blacklist&&(0,r.default)(k,f.host_blacklist)))}e.exports=t.default,e.exports.default=t.default})(es,es.exports);var n$=es.exports,r$=Oi(n$);function yv(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(e);t&&(r=r.filter(function(a){return Object.getOwnPropertyDescriptor(e,a).enumerable})),n.push.apply(n,r)}return n}function bv(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?yv(Object(n),!0).forEach(function(r){G(e,r,n[r])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):yv(Object(n)).forEach(function(r){Object.defineProperty(e,r,Object.getOwnPropertyDescriptor(n,r))})}return e}function nm(e){var t=Object.prototype.toString.call(e),n={Date:"[object Date]"};return t===n.Date?!1:Je(e)?Bg(e):["",void 0,null].includes(e)}var a$={date:XI,url:r$,email:e$,required:function(t){return!nm(t)},whitespace:function(t){return!(/^\s+$/.test(t)||t==="")},boolean:function(t){return Wn(t)},max:function(t,n){return Un(t)?t<=n:po(t)<=n},min:function(t,n){return Un(t)?t>=n:po(t)>=n},len:function(t,n){return po(String(t))===n},number:function(t){return Un(t)},enum:function(t,n){return n.includes(t)},idcard:function(t){return/^(\d{18,18}|\d{15,15}|\d{17,17}x)$/i.test(t)},telnumber:function(t){return/^1[3-9]\d{9}$/.test(t)},pattern:function(t,n){var r=typeof n=="string"?new RegExp(n):n;return r.lastIndex=0,r.test(String(t))},validator:function(t,n,r){return n(t,r)}};function o$(e,t,n){return ns.apply(this,arguments)}function ns(){return ns=La(Hn.mark(function e(t,n,r){var a,o,l,i,u,c,d;return Hn.wrap(function(s){for(;;)switch(s.prev=s.next){case 0:a={result:!0},o=Object.keys(n),u=0;case 1:if(!(u<o.length)){s.next=4;break}if(c=o[u],!(!n.required&&nm(t)&&!n.validator)){s.next=2;break}return s.abrupt("return",a);case 2:if(d=a$[c],!(d&&(n[c]||n[c]===0))){s.next=3;break}return l=n[c]===!0?void 0:n[c],i=d,s.abrupt("continue",4);case 3:u++,s.next=1;break;case 4:if(!i){s.next=7;break}return s.next=5,i(t,l,r);case 5:if(a=s.sent,!Wn(a)){s.next=6;break}return s.abrupt("return",bv(bv({},n),{},{result:a}));case 6:if(!Je(a)){s.next=7;break}return s.abrupt("return",a);case 7:return s.abrupt("return",a);case 8:case"end":return s.stop()}},e)})),ns.apply(this,arguments)}function rs(e,t,n){return as.apply(this,arguments)}function as(){return as=La(Hn.mark(function e(t,n,r){var a,o;return Hn.wrap(function(l){for(;;)switch(l.prev=l.next){case 0:return a=n.map(function(i){return o$(t,i,r)}),l.next=1,Promise.all(a);case 1:return o=l.sent,l.abrupt("return",o);case 2:case"end":return l.stop()}},e)})),as.apply(this,arguments)}/**
 * tdesign v1.20.11
 * (c) 2026 tdesign
 * @license MIT
 */var rm={allowUncheck:Boolean,checked:{type:Boolean,default:void 0},modelValue:{type:Boolean,default:void 0},defaultChecked:Boolean,default:{type:[String,Function]},disabled:{type:Boolean,default:void 0},label:{type:[String,Function]},name:{type:String,default:""},readonly:{type:Boolean,default:void 0},value:{type:[String,Number,Boolean],default:void 0},onChange:Function,onClick:Function};/**
 * tdesign v1.20.11
 * (c) 2026 tdesign
 * @license MIT
 */var am=Symbol("RadioGroupProvide"),om=Symbol("RadioButtonProvide");/**
 * tdesign v1.20.11
 * (c) 2026 tdesign
 * @license MIT
 */var lc=ae({name:"TRadio",inheritAttrs:!1,props:rm,setup:function(t,n){var r=n.attrs,a=K(),o=Ke(t),l=o.checked,i=o.modelValue,u=o.onChange,c=On(l,i,t.defaultChecked,u,"checked"),d=Oe(c,2),s=d[0],v=d[1],p=w(function(){return h?t.value===h.value:s.value}),h=en(am,void 0),y=w(function(){return!!(t.allowUncheck||h!=null&&h.allowUncheck)}),g=function(I){I.stopPropagation()},b=function(I){var $;if(!(k.value||P.value)&&(($=t.onClick)===null||$===void 0||$.call(t,{e:I}),!(p.value&&!y.value)))if(h){var L=p.value&&y.value?void 0:t.value;h.setValue(L,{e:I,name:h.name})}else{var B=y.value?!p.value:!0;v(B,{e:I})}},C=w(function(){return ju({onFocus:r.onFocus,onBlur:r.onBlur,onKeydown:r.onKeydown,onKeyup:r.onKeyup,onKeypress:r.onKeypress})}),f=w(function(){var R=[].concat(_e(Object.keys(C.value)),["onInput","onChange"]);return fa(r,R)}),m=w(function(){return h==null?void 0:h.disabled}),O=w(function(){return h==null?void 0:h.readonly}),k=jn({afterDisabled:m}),P=lr({afterReadonly:O}),F=w(function(){return{name:h?h.name:t.name,checked:p.value,disabled:k.value,readonly:P.value,value:t.value}}),A=kn(),E=A.STATUS,T=en(om,void 0),j=Se("radio-button"),D=Se("radio"),S=w(function(){return T?j.value:D.value}),x=w(function(){return["".concat(S.value),G(G({},E.value.checked,F.value.checked),E.value.disabled,F.value.disabled)]}),_=xn();return function(){return M("label",Te({ref:a,class:x.value},f.value,{tabindex:k.value?void 0:"0",onClick:b}),[M("input",Te({type:"radio",class:"".concat(S.value,"__former")},C.value,F.value,{onClick:g,tabindex:"-1","data-value":xt(t.value)?"'".concat(t.value,"'"):t.value,"data-allow-uncheck":y.value||void 0}),null),M("span",{class:"".concat(S.value,"__input")},null),M("span",{class:"".concat(S.value,"__label")},[_("default","label")])])}}});/**
 * tdesign v1.20.11
 * (c) 2026 tdesign
 * @license MIT
 */var l$={allowUncheck:Boolean,direction:{type:String,default:"horizontal",validator:function(t){return t?["horizontal","vertical"].includes(t):!0}},disabled:{type:Boolean,default:void 0},name:{type:String,default:""},options:{type:Array},readonly:{type:Boolean,default:void 0},size:{type:String,default:"medium",validator:function(t){return t?["small","medium","large"].includes(t):!0}},theme:{type:String,default:"radio",validator:function(t){return t?["radio","button"].includes(t):!0}},value:{type:[String,Number,Boolean],default:void 0},modelValue:{type:[String,Number,Boolean],default:void 0},defaultValue:{type:[String,Number,Boolean],default:void 0},variant:{type:String,default:"outline",validator:function(t){return t?["outline","primary-filled","default-filled"].includes(t):!0}},onChange:Function};/**
 * tdesign v1.20.11
 * (c) 2026 tdesign
 * @license MIT
 */function Cv(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(e);t&&(r=r.filter(function(a){return Object.getOwnPropertyDescriptor(e,a).enumerable})),n.push.apply(n,r)}return n}function wv(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?Cv(Object(n),!0).forEach(function(r){G(e,r,n[r])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):Cv(Object(n)).forEach(function(r){Object.defineProperty(e,r,Object.getOwnPropertyDescriptor(n,r))})}return e}function i$(e){return typeof e=="function"||Object.prototype.toString.call(e)==="[object Object]"&&!sn(e)}var lm=ae({name:"TRadioButton",inheritAttrs:!1,props:rm,setup:function(t,n){var r=n.attrs;ar(om,mr({}));var a=w(function(){var l=wv(wv({},t),fa(r,Object.keys(r).filter(function(i){return i.startsWith("on")})));return l}),o=xn();return function(){var l;return M(lc,a.value,i$(l=o("default","label"))?l:{default:function(){return[l]}})}}});/**
 * tdesign v1.20.11
 * (c) 2026 tdesign
 * @license MIT
 */function u$(e,t){var n=function(a){var o=a.target.querySelector("input");if(o){var l=Gl.test(a.key)||Gl.test(a.code);if(l){a.preventDefault();var i=o.dataset;if(o.checked&&i.allowUncheck)t(void 0,{e:a});else{var u=isNaN(Number(i.value))?i.value:Number(i.value);u==="true"&&(u=!0),u==="false"&&(u=!1),u=xt(u)&&u[0]==="'"?u.replace(/'/g,""):u,t(u,{e:a})}}}};tt(function(){yt(e.value,"keydown",n)}),_n(function(){ut(e.value,"keydown",n)})}/**
 * tdesign v1.20.11
 * (c) 2026 tdesign
 * @license MIT
 */var s$=["window"],c$=typeof window<"u"?window:void 0;function d$(e){var t,n=Q(e);return(t=n==null?void 0:n.$el)!==null&&t!==void 0?t:n}function f$(e){return dy()?(Oh(e),!0):!1}function v$(e,t){var n=arguments.length>2&&arguments[2]!==void 0?arguments[2]:{},r=n.window,a=r===void 0?c$:r,o=Kr(n,s$),l,i=a&&"MutationObserver"in a,u=function(){l&&(l.disconnect(),l=void 0)},c=fe(function(){return d$(e)},function(s){u(),i&&a&&s&&(l=new a.MutationObserver(t),l.observe(s,o))},{immediate:!0}),d=function(){u(),c()};return f$(d),{isSupported:i,stop:d}}/**
 * tdesign v1.20.11
 * (c) 2026 tdesign
 * @license MIT
 */function _v(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(e);t&&(r=r.filter(function(a){return Object.getOwnPropertyDescriptor(e,a).enumerable})),n.push.apply(n,r)}return n}function xv(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?_v(Object(n),!0).forEach(function(r){G(e,r,n[r])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):_v(Object(n)).forEach(function(r){Object.defineProperty(e,r,Object.getOwnPropertyDescriptor(n,r))})}return e}var h$=ae({name:"TRadioGroup",props:l$,setup:function(t){var n=Ke(t),r=n.value,a=n.modelValue,o=n.onChange,l=On(r,a,t.defaultValue,o),i=Oe(l,2),u=i[0],c=i[1],d=K(),s=Se("radio-button"),v=kn(),p=v.STATUS,h=v.SIZE,y=function(_,R){Vs(_,u.value)||c(_,R)};u$(d,y);var g=w(function(){return".".concat(s.value,".").concat(p.value.checked)}),b=K({width:"0px",height:"0px",left:"0px",top:"0px","transition-property":"none"}),C=function(){var _=document.createElement("div");_.setAttribute("style","position: absolute; visibility: hidden;"),_.appendChild(d.value.cloneNode(!0)),document.body.appendChild(_);var R=_.querySelector(g.value),I=R.offsetWidth,$=R.offsetHeight,L=R.offsetLeft,B=R.offsetTop;b.value=xv(xv({},b.value),{},{width:"".concat(I,"px"),height:"".concat($,"px"),left:"".concat(L,"px"),top:"".concat(B,"px")}),document.body.removeChild(_)},f=function(){var _=arguments.length>0&&arguments[0]!==void 0?arguments[0]:!1;if(t.variant!=="outline"){var R=d.value.querySelector(g.value),I=_?"none":"all";if(!R){b.value={"transition-property":I,width:"0px",height:"9px",left:"0px",top:"0px"};return}var $=R.offsetWidth,L=R.offsetHeight,B=R.offsetLeft,U=R.offsetTop;$?b.value={"transition-property":I,width:"".concat($,"px"),height:"".concat(L,"px"),left:"".concat(B,"px"),top:"".concat(U,"px")}:C()}},m;fe(u,La(Hn.mark(function x(){return Hn.wrap(function(_){for(;;)switch(_.prev=_.next){case 0:return _.next=1,Mt();case 1:f();case 2:case"end":return _.stop()}},x)}))),tt(function(){f(!0),Ho(d,zs(La(Hn.mark(function _(){return Hn.wrap(function(R){for(;;)switch(R.prev=R.next){case 0:return R.next=1,Mt();case 1:f();case 2:case"end":return R.stop()}},_)})),300));var x=d.value.querySelector("".concat(g.value," .").concat(s.value,"__label"));x&&(m=v$(x,function(_){_.forEach(function(R){R.type==="characterData"&&f()})},{attributes:!0,childList:!0,characterData:!0,subtree:!0}))}),pr(function(){var x;(x=m)===null||x===void 0||x.stop()});var O=Ke(t),k=O.name,P=O.disabled,F=O.readonly,A=O.allowUncheck;ar(am,mr({name:k,disabled:P,readonly:F,value:u,allowUncheck:A,setValue:y}));var E=Se("radio-group"),T=Xa(),j=function(){if(t.variant.includes("filled")&&!z2(u.value))return M("div",{style:b.value,class:"".concat(E.value,"__bg-block")},null)},D=function(){var _;return(_=t.options)===null||_===void 0?void 0:_.map(function(R){var I=R;(Un(R)||xt(R))&&(I={value:R,label:R.toString()});var $=t.theme==="button"?lm:lc;return M($,{key:"radio-group-options-".concat(I.value,"-").concat(Math.random()),name:t.name,checked:u.value===I.value,disabled:"disabled"in I?I.disabled:t.disabled,value:I.value},{default:function(){return[$e(I.label)?I.label(ot):I.label]}})})},S=w(function(){return["".concat(E.value),h.value[t.size],G(G(G(G({},"".concat(E.value,"__outline"),t.variant==="outline"),"".concat(E.value,"--filled"),t.variant.includes("filled")),"".concat(E.value,"--primary-filled"),t.variant==="primary-filled"),"".concat(E.value,"--vertical"),t.direction==="vertical")]});return function(){return M("div",{ref:d,class:S.value},[T("default")||D(),j()])}}});/**
 * tdesign v1.20.11
 * (c) 2026 tdesign
 * @license MIT
 */var g$=Ct(lc),p$=Ct(h$);Ct(lm);/**
 * tdesign v1.20.11
 * (c) 2026 tdesign
 * @license MIT
 */var im={attach:{type:[String,Function]},body:{type:[String,Function]},cancelBtn:{type:[String,Object,Function,null]},closeBtn:{type:[String,Boolean,Function],default:!0},closeOnEscKeydown:{type:Boolean,default:void 0},closeOnOverlayClick:{type:Boolean,default:void 0},confirmBtn:{type:[String,Object,Function,null]},confirmLoading:{type:Boolean,default:void 0},confirmOnEnter:Boolean,default:{type:[String,Function]},destroyOnClose:Boolean,dialogClassName:{type:String,default:""},dialogStyle:{type:Object},draggable:Boolean,footer:{type:[Boolean,Function],default:!0},header:{type:[String,Boolean,Function],default:!0},lazy:Boolean,mode:{type:String,default:"modal",validator:function(t){return t?["modal","modeless","normal","full-screen"].includes(t):!0}},placement:{type:String,validator:function(t){return t?["top","center"].includes(t):!0}},preventScrollThrough:{type:Boolean,default:!0},showInAttachedElement:Boolean,showOverlay:{type:Boolean,default:!0},theme:{type:String,default:"default",validator:function(t){return t?["default","info","warning","danger","success"].includes(t):!0}},top:{type:[String,Number]},visible:Boolean,width:{type:[String,Number]},zIndex:{type:Number},onBeforeClose:Function,onBeforeOpen:Function,onCancel:Function,onClose:Function,onCloseBtnClick:Function,onClosed:Function,onConfirm:Function,onEscKeydown:Function,onOpened:Function,onOverlayClick:Function};/**
 * tdesign v1.20.11
 * (c) 2026 tdesign
 * @license MIT
 */function kv(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(e);t&&(r=r.filter(function(a){return Object.getOwnPropertyDescriptor(e,a).enumerable})),n.push.apply(n,r)}return n}function pa(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?kv(Object(n),!0).forEach(function(r){G(e,r,n[r])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):kv(Object(n)).forEach(function(r){Object.defineProperty(e,r,Object.getOwnPropertyDescriptor(n,r))})}return e}function m$(e){var t=Qe(),n=wt(),r=function(c){var d=c.globalConfirm,s=c.theme,v=c.globalConfirmBtnTheme,p=np(fa(v,["info"]),s)||"primary",h={theme:p,size:c.size,onClick:function(g){e.confirmBtnAction(g)}};return xt(d)?h.content=d:Je(d)&&(h=pa(pa({},h),d)),h},a=function(c){var d=c.globalCancel,s={theme:"default",size:c.size,onClick:function(p){e.cancelBtnAction(p)}};return xt(d)?s.content=d:Je(d)&&(s=pa(pa({},s),d)),s},o=function(c,d){var s=d.defaultButtonProps,v=d.className,p=d.confirmLoading,h=s;return xt(c)?h.content=c:Je(c)&&(h=pa(pa({},h),c)),p!==void 0&&(h.loading=p),M(on,Te({class:v},h),null)},l=function(c){var d=c.confirmBtn,s=c.className,v=c.confirmLoading;if(d===null)return null;d&&t.slots.confirmBtn&&console.warn("Both $props.confirmBtn and $scopedSlots.confirmBtn exist, $props.confirmBtn is preferred.");var p=r(c);return!d&&!t.slots.confirmBtn?M(on,Te({class:s,loading:v},p),null):d&&["string","object"].includes(_t(d))?o(d,{defaultButtonProps:p,className:s,confirmLoading:v}):n("confirmBtn")},i=function(c){var d=c.cancelBtn,s=c.className;if(d===null)return null;d&&t.slots.cancelBtn&&console.warn("Both $props.cancelBtn and $scopedSlots.cancelBtn exist, $props.cancelBtn is preferred.");var v=a(c);return!d&&!t.slots.cancelBtn?M(on,Te({class:s},v),null):d&&["string","object"].includes(_t(d))?o(d,{defaultButtonProps:v,className:s}):n("cancelBtn")};return{getConfirmBtn:l,getCancelBtn:i}}/**
 * tdesign v1.20.11
 * (c) 2026 tdesign
 * @license MIT
 */function y$(e){var t=!1,n=!1,r=function(i){t&&n&&(e==null||e(i)),t=!1,n=!1},a=function(i){t=i.target===i.currentTarget},o=function(i){n=i.target===i.currentTarget};return{onClick:r,onMousedown:a,onMouseup:o}}/**
 * tdesign v1.20.11
 * (c) 2026 tdesign
 * @license MIT
 */function b$(){var e=6;if(typeof navigator>"u"||!navigator||/(Chrome|Safari)/i.test(navigator.userAgent))return e;var t=document.createElement("div");t.style.cssText="width: 99px; height: 99px; overflow: scroll; position: absolute; top: -9999px;",document.body.appendChild(t);var n=t.offsetWidth-t.clientWidth;return document.body.removeChild(t),/Firefox/.test(navigator.userAgent)&&(n-=4),Ma()<=11&&(n=12),n}function C$(){var e=arguments.length>0&&arguments[0]!==void 0?arguments[0]:document.body;return e===document.body?window.innerWidth-document.documentElement.clientWidth:e.offsetWidth-e.clientWidth}/**
 * tdesign v1.20.11
 * (c) 2026 tdesign
 * @license MIT
 */function um(e){return Number.isNaN(Number(e))?e:"".concat(Number(e),"px")}function w$(e){var t=e,n=window.innerWidth||document.documentElement.clientWidth,r=window.innerHeight||document.documentElement.clientHeight;t.addEventListener("mousedown",function(a){var o=a.clientX-t.offsetLeft,l=a.clientY-t.offsetTop,i=t.offsetWidth,u=t.offsetHeight;if(i>n||u>r)return;function c(s){var v=s.clientX-o,p=s.clientY-l;v<0&&(v=0),p<0&&(p=0),n-t.offsetWidth-v<0&&(v=n-t.offsetWidth),r-t.offsetHeight-p<0&&(p=r-t.offsetHeight),t.style.position="absolute",t.style.left="".concat(v,"px"),t.style.top="".concat(p,"px")}function d(){document.removeEventListener("mousemove",c),document.removeEventListener("mouseup",d)}document.addEventListener("mousemove",c),document.addEventListener("mouseup",d),document.addEventListener("dragend",d)})}/**
 * tdesign v1.20.11
 * (c) 2026 tdesign
 * @license MIT
 */var _$={body:{type:[String,Function]},cancelBtn:{type:[String,Object,Function]},closeBtn:{type:[String,Boolean,Function],default:!0},confirmBtn:{type:[String,Object,Function]},confirmLoading:{type:Boolean,default:void 0},footer:{type:[Boolean,Function]},header:{type:[String,Boolean,Function],default:!0},theme:{type:String,default:"default",validator:function(t){return t?["default","info","warning","danger","success"].includes(t):!0}},onCancel:Function,onCloseBtnClick:Function,onConfirm:Function};/**
 * tdesign v1.20.11
 * (c) 2026 tdesign
 * @license MIT
 */function Sv(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(e);t&&(r=r.filter(function(a){return Object.getOwnPropertyDescriptor(e,a).enumerable})),n.push.apply(n,r)}return n}function yl(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?Sv(Object(n),!0).forEach(function(r){G(e,r,n[r])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):Sv(Object(n)).forEach(function(r){Object.defineProperty(e,r,Object.getOwnPropertyDescriptor(n,r))})}return e}var x$=ae({name:"TDialogCard",directives:{draggable:function(t,n){t&&n&&n.value&&w$(t)}},props:yl(yl({},im),_$),setup:function(t,n){var r=n.expose,a=Qe(),o=K(null),l=Se("dialog"),i=Se(),u=wt(),c=xn(),d=At("dialog"),s=d.globalConfig,v=Sn({CloseIcon:Zs,InfoCircleFilledIcon:XP,CheckCircleFilledIcon:SP,ErrorCircleFilledIcon:qP}),p=v.CloseIcon,h=v.InfoCircleFilledIcon,y=v.CheckCircleFilledIcon,g=v.ErrorCircleFilledIcon,b=Ke(t),C=b.cancelBtn,f=b.confirmBtn,m=b.confirmLoading,O=function(B){var U;return(U=t.onConfirm)===null||U===void 0?void 0:U.call(t,{e:B})},k=function(B){var U;return(U=t.onCancel)===null||U===void 0?void 0:U.call(t,{e:B})},P=m$({confirmBtnAction:O,cancelBtnAction:k}),F=P.getConfirmBtn,A=P.getCancelBtn,E=w(function(){return t.mode==="modeless"}),T=w(function(){return["modal","modeless"].includes(t.mode)}),j=w(function(){return t.mode==="full-screen"}),D=w(function(){var L;return(L=t.placement)!==null&&L!==void 0?L:s.value.placement}),S=function(B){var U;return t==null||(U=t.onCloseBtnClick)===null||U===void 0?void 0:U.call(t,{e:B})},x=function(B){T.value&&t!==null&&t!==void 0&&t.draggable&&B.stopPropagation()},_=function(){!o.value&&E.value&&t.draggable||(o.value.style.position="relative",o.value.style.left="unset",o.value.style.top="unset")};r({$el:o,resetPosition:_});var R=w(function(){var L=["".concat(l.value),"".concat(l.value,"__modal-").concat(t.theme),T.value&&t.draggable&&"".concat(l.value,"--draggable"),t.dialogClassName];return j.value?L.push("".concat(l.value,"__fullscreen")):L.push("".concat(l.value,"--default"),"".concat(l.value,"--").concat(D.value)),L}),I=w(function(){return j.value?yl({},t.dialogStyle):yl({width:um(t.width)},t.dialogStyle)}),$=function(){var B=w(function(){var z;return((z=f.value)===null||z===void 0?void 0:z.loading)||m.value}),U=M("div",null,[A({cancelBtn:C.value,globalCancel:s.value.cancel,className:"".concat(l.value,"__cancel")}),F({theme:t==null?void 0:t.theme,confirmBtn:f.value,globalConfirm:s.value.confirm,globalConfirmBtnTheme:s.value.confirmBtnTheme,className:"".concat(l.value,"__confirm"),confirmLoading:B.value})]),q=u("footer",U),H=function(){var V,Y,J,ee=(V=u("header",M("h5",{class:"title"},null)))!==null&&V!==void 0?V:!1,X=j.value?["".concat(l.value,"__header"),"".concat(l.value,"__header--fullscreen")]:"".concat(l.value,"__header"),oe=j.value?["".concat(l.value,"__close"),"".concat(l.value,"__close--fullscreen")]:"".concat(l.value,"__close"),te=typeof(t==null?void 0:t.closeBtn)=="function"||!!(!(a==null||(Y=a.slots)===null||Y===void 0)&&Y.closeBtn||!(a==null||(J=a.slots)===null||J===void 0)&&J["close-btn"]),ve=function(){var ce={info:M(h,{class:"".concat(i.value,"-is-info")},null),warning:M(g,{class:"".concat(i.value,"-is-warning")},null),danger:M(g,{class:"".concat(i.value,"-is-error")},null),success:M(y,{class:"".concat(i.value,"-is-success")},null)};return ce[t==null?void 0:t.theme]};return(ee||(t==null?void 0:t.closeBtn))&&M("div",{class:X},[M("div",{class:"".concat(l.value,"__header-content")},[ve(),ee]),t!=null&&t.closeBtn?M("span",{class:te?void 0:oe,onClick:S,onMousedown:x},[u("closeBtn",M(p,null,null))]):null])},N=function(){var V=c("default","body"),Y=(t==null?void 0:t.theme)==="default"?["".concat(l.value,"__body")]:["".concat(l.value,"__body__icon")];return j.value&&q?Y.push("".concat(l.value,"__body--fullscreen")):j.value&&Y.push("".concat(l.value,"__body--fullscreen--without-footer")),M("div",{class:Y,onMousedown:x},[V])},W=function(){var V=j.value?["".concat(l.value,"__footer"),"".concat(l.value,"__footer--fullscreen")]:"".concat(l.value,"__footer");return q&&M("div",{class:V,onMousedown:x},[q])};return M(dt,null,[H(),N(),!!t.footer&&W()])};return function(){return hi(M("div",{key:"dialog",ref:o,class:R.value,style:I.value},[$()]),[[fy("draggable"),T.value&&t.draggable]])}}});/**
 * tdesign v1.20.11
 * (c) 2026 tdesign
 * @license MIT
 */var k$=["theme","onConfirm","onCancel","onCloseBtnClick"],bo,S$=function(t){bo={x:t.clientX,y:t.clientY},setTimeout(function(){bo=null},100)};typeof window<"u"&&window.document&&window.document.documentElement&&document.documentElement.addEventListener("click",S$,!0);var O$=1,E$=ae({name:"TDialog",inheritAttrs:!1,props:im,emits:["update:visible"],setup:function(t,n){var r=Se("dialog"),a=Se(),o=K(null),l=At("dialog"),i=l.globalConfig,u=Ai(),c=u.keepFade,d=function(X){var oe;(oe=t.onConfirm)===null||oe===void 0||oe.call(t,X)},s=function(X){var oe;(oe=t.onCancel)===null||oe===void 0||oe.call(t,X),V({e:X.e,trigger:"cancel"})},v=rp("dialog",function(){return t.attach}),p=op(v);IE();var h=K(),y=K(),g=w(function(){return t.mode==="modal"}),b=w(function(){return t.mode==="modeless"}),C=w(function(){return t.mode==="full-screen"}),f=w(function(){var ee;return(ee=t.placement)!==null&&ee!==void 0?ee:i.value.placement}),m=w(function(){return t.visible}),O=w(function(){return["".concat(r.value,"__mask"),!t.showOverlay&&"".concat(a.value,"-is-hidden")]}),k=w(function(){return C.value?["".concat(r.value,"__position_fullscreen")]:g.value||b.value?["".concat(r.value,"__position"),!!t.top&&"".concat(r.value,"--top"),"".concat(f.value&&!t.top?"".concat(r.value,"--").concat(f.value):"")]:[]}),P=w(function(){return C.value||g.value||b.value?["".concat(r.value,"__wrap")]:null}),F=w(function(){if(C.value)return{};var ee=t.top,X={};if(ee!==void 0){var oe=um(ee);X={paddingTop:oe}}return X}),A=VE("dialog",{visible:m}),E=A.isTopInteractivePopup,T=K(!1),j=K(!t.lazy||t.visible);fe(function(){return t.visible},function(ee){if(ee){var X;T.value=!0,j.value=!0,(g.value&&!t.showInAttachedElement||C.value)&&(t.preventScrollThrough&&document.body.appendChild(y.value),Mt(function(){var oe;if(bo&&(oe=o.value)!==null&&oe!==void 0&&oe.$el){var te=o.value.$el;te.style.transformOrigin="".concat(bo.x-te.offsetLeft,"px ").concat(bo.y-te.offsetTop,"px")}})),(X=document.activeElement)===null||X===void 0||X.blur()}else S();x(ee)});function D(){var ee,X;(ee=y.value.parentNode)===null||ee===void 0||(X=ee.removeChild)===null||X===void 0||X.call(ee,y.value)}function S(){clearTimeout(h.value),h.value=setTimeout(function(){D()},150)}var x=function(X){X?(document.addEventListener("keydown",R),t.confirmOnEnter&&document.addEventListener("keydown",_)):(document.removeEventListener("keydown",R),t.confirmOnEnter&&document.removeEventListener("keydown",_))},_=function(X){var oe,te=X.target,ve=te==null||(oe=te.tagName)===null||oe===void 0?void 0:oe.toLowerCase();if(!(ve==="input"||ve==="textarea")){var he=X.code;if((he==="Enter"||he==="NumpadEnter")&&E()){var ce;(ce=t.onConfirm)===null||ce===void 0||ce.call(t,{e:X})}}},R=function(X){if(!(X.code==="Escape"&&X.isComposing)&&X.code==="Escape"&&E()){var oe,te;(oe=t.onEscKeydown)===null||oe===void 0||oe.call(t,{e:X}),((te=t.closeOnEscKeydown)!==null&&te!==void 0?te:i.value.closeOnEscKeydown)&&(V({e:X,trigger:"esc"}),X.stopImmediatePropagation())}},I=function(X){var oe;if(t.showOverlay&&((oe=t.closeOnOverlayClick)!==null&&oe!==void 0?oe:i.value.closeOnOverlayClick)){var te;(te=t.onOverlayClick)===null||te===void 0||te.call(t,{e:X}),V({e:X,trigger:"overlay"})}},$=y$(I),L=$.onClick,B=$.onMousedown,U=$.onMouseup,q=function(X){var oe;(oe=t.onCloseBtnClick)===null||oe===void 0||oe.call(t,X),V({trigger:"close-btn",e:X.e})},H=function(){var X;(X=t.onBeforeOpen)===null||X===void 0||X.call(t)},N=function(){var X;(X=t.onOpened)===null||X===void 0||X.call(t)},W=function(){var X;(X=t.onBeforeClose)===null||X===void 0||X.call(t)},z=function(){var X,oe,te;j.value=!t.destroyOnClose,(X=o.value)===null||X===void 0||(oe=X.resetPosition)===null||oe===void 0||oe.call(X),(te=t.onClosed)===null||te===void 0||te.call(t)},V=function(X){var oe;(oe=t.onClose)===null||oe===void 0||oe.call(t,X),n.emit("update:visible",!1)},Y=function(){var X=t.theme;t.onConfirm,t.onCancel,t.onCloseBtnClick;var oe=Kr(t,k$);return M("div",{class:P.value},[M("div",{class:k.value,style:F.value,onClick:L,onMousedown:B,onMouseup:U},[j.value&&M(x$,Te({ref:o,theme:X},oe,{onConfirm:d,onCancel:s,onCloseBtnClick:q}),n.slots)])])};tt(function(){var ee=document.documentElement.scrollHeight>document.documentElement.clientHeight,X=ee?C$():0;y.value=document.createElement("style"),y.value.dataset.id="td_dialog_".concat(+new Date,"_").concat(O$+=1),y.value.innerHTML=`
        html body {
          overflow-y: hidden;
          width: calc(100% - `.concat(X,`px);
        }
      `),t.visible&&x(t.visible)}),_n(function(){x(!1),D()});var J=w(function(){var ee=t.destroyOnClose,X=t.visible,oe=t.lazy;return T.value?X||!ee:!oe});return function(){var ee=(g.value||C.value)&&M("div",{key:"mask",class:O.value},null),X=Y(),oe=[ee,X],te={zIndex:t.zIndex},ve=["".concat(r.value,"__ctx"),G(G(G({},"".concat(r.value,"__ctx--fixed"),g.value||C.value||b.value),"".concat(r.value,"__ctx--absolute"),g.value&&t.showInAttachedElement),"".concat(r.value,"__ctx--modeless"),b.value)];return M(Bl,{disabled:!v.value||!p.value,to:p.value},{default:function(){return[M(jo,{duration:c.value?300:0,name:"".concat(r.value,"-zoom__vue"),css:c.value,onBeforeEnter:H,onAfterEnter:N,onBeforeLeave:W,onAfterLeave:z},{default:function(){return[J.value&&hi(M("div",Te({class:ve,style:te},n.attrs),[oe]),[[bs,t.visible]])]}})]}})}}});/**
 * tdesign v1.20.11
 * (c) 2026 tdesign
 * @license MIT
 */function Ov(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(e);t&&(r=r.filter(function(a){return Object.getOwnPropertyDescriptor(e,a).enumerable})),n.push.apply(n,r)}return n}function _a(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?Ov(Object(n),!0).forEach(function(r){G(e,r,n[r])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):Ov(Object(n)).forEach(function(r){Object.defineProperty(e,r,Object.getOwnPropertyDescriptor(n,r))})}return e}var Fi=function(t,n){var r=_a({},t),a=document.createElement("div"),o=K(!1),l=r.className,i=r.style,u=K(l),c=K(i),d=function(b,C){b&&(u.value=b),C&&(c.value="".concat(c.value||"",";").concat(C))};function s(){Vl(null,a),a.remove()}var v=ae({setup:function(b,C){var f=C.expose,m=K(r);tt(function(){o.value=!0,document.activeElement.blur()});var O=function(P){m.value=_a(_a({},r),P)};return f({update:O}),function(){var k,P=r.onClose||function(){o.value=!1,r.destroyOnClose&&setTimeout(function(){s()},300)};return delete r.className,delete r.style,ot(E$,_a(_a({},m.value),{},{class:u.value,style:c.value,onClose:P,lazy:(k=m.value.lazy)!==null&&k!==void 0?k:!0,visible:o.value}))}}}),p=M(v);(n??Wa._context)&&(p.appContext=n??Wa._context);var h=Ei(r.attach);h?h.appendChild(a):console.error("attach is not exist"),Vl(p,a);var y={show:function(){o.value=!0},hide:function(){o.value=!1},update:function(b){p.component.exposed.update(fa(b,["className","style"])),d(b.className,b.style)},destroy:function(){o.value=!1,setTimeout(function(){s()},300)},setConfirmLoading:function(b){p.component.exposed.update({confirmLoading:b})}};return y},P$=function(t,n){return Fi(t,n)},A$=function(t,n){var r=_a({},t);return r.cancelBtn=null,Fi(r,n)},ti={confirm:P$,alert:A$},Wa=Fi;Wa.install=function(e){e.config.globalProperties.$dialog=Fi,Wa._context=e._context,Object.keys(ti).forEach(function(t){e.config.globalProperties.$dialog[t]=ti[t]})};Object.keys(ti).forEach(function(e){Wa[e]=ti[e]});/**
 * tdesign v1.20.11
 * (c) 2026 tdesign
 * @license MIT
 */var Zo={activeRowKeys:{type:Array,default:void 0},defaultActiveRowKeys:{type:Array,default:function(){return[]}},activeRowType:{type:String,default:""},allowResizeColumnWidth:{type:Boolean,default:void 0},attach:{type:[String,Function]},bordered:Boolean,bottomContent:{type:[String,Function]},cellEmptyContent:{type:[String,Function]},columns:{type:Array,default:function(){return[]}},data:{type:Array,default:function(){return[]}},disableDataPage:Boolean,disableSpaceInactiveRow:{type:Boolean,default:void 0},empty:{type:[String,Function],default:""},firstFullRow:{type:[String,Function]},fixedRows:{type:Array},footData:{type:Array,default:function(){return[]}},footerAffixProps:{type:Object},footerAffixedBottom:{type:[Boolean,Object],default:!1},footerSummary:{type:[String,Function]},headerAffixProps:{type:Object},headerAffixedTop:{type:[Boolean,Object],default:!1},height:{type:[String,Number]},horizontalScrollAffixedBottom:{type:[Boolean,Object]},hover:Boolean,keyboardRowHover:{type:Boolean,default:!0},lastFullRow:{type:[String,Function]},lazyLoad:Boolean,loading:{type:[Boolean,Function],default:void 0},loadingProps:{type:Object},locale:{type:Object},maxHeight:{type:[String,Number]},pagination:{type:Object},paginationAffixedBottom:{type:[Boolean,Object]},resizable:Boolean,rowAttributes:{type:[Object,Array,Function]},rowClassName:{type:[String,Object,Array,Function]},rowKey:{type:String,default:"id",required:!0},rowspanAndColspan:{type:Function},rowspanAndColspanInFooter:{type:Function},scroll:{type:Object},showHeader:{type:Boolean,default:!0},size:{type:String,validator:function(t){return t?["small","medium","large"].includes(t):!0}},stripe:Boolean,tableContentWidth:{type:String,default:""},tableLayout:{type:String,default:"fixed",validator:function(t){return t?["auto","fixed"].includes(t):!0}},topContent:{type:[String,Function]},verticalAlign:{type:String,default:"middle",validator:function(t){return t?["top","middle","bottom"].includes(t):!0}},onActiveChange:Function,onActiveRowAction:Function,onCellClick:Function,onColumnResizeChange:Function,onPageChange:Function,onRowClick:Function,onRowDblclick:Function,onRowMousedown:Function,onRowMouseenter:Function,onRowMouseleave:Function,onRowMouseover:Function,onRowMouseup:Function,onScroll:Function,onScrollX:Function,onScrollY:Function};/**
 * tdesign v1.20.11
 * (c) 2026 tdesign
 * @license MIT
 */function sm(e,t){for(var n=arguments.length>2&&arguments[2]!==void 0?arguments[2]:1,r=n,a=0,o=e.length;a<o;a++){var l,i=e[a];if(t.set(i,n),i!=null&&(l=i.children)!==null&&l!==void 0&&l.length){var u=sm(i.children,t,n+1);u>r&&(r=u)}}return r}function cm(e){for(var t=arguments.length>1&&arguments[1]!==void 0?arguments[1]:0,n=t,r=(e==null?void 0:e.children)||[],a=0,o=r.length;a<o;a++){var l=r[a];l.children?n=cm(l,n):n+=1}return n}function D$(e){var t=new Map,n=sm(e,t),r=new Map,a=function(i,u){for(var c=0,d=i.length;c<d;c++){var s,v=i[c],p=v.children?1:n-t.get(v)+1,h=v.children?cm(v):1,y={};p>1&&(y.rowspan=p),h>1&&(y.colspan=h),r.set(v,y),v!=null&&(s=v.children)!==null&&s!==void 0&&s.length?a(v.children,u):u.push(v)}},o=[];return a(e,o),{rowspanAndColspanMap:r,leafColumns:o}}function T$(e){var t=function(a,o){for(var l,i=[],u=[],c=0,d=a.length;c<d;c++){var s,v=a[c],p=[v];i=i.concat(p),v!=null&&(s=v.children)!==null&&s!==void 0&&s.length&&(u=u.concat(v.children))}return(l=u)!==null&&l!==void 0&&l.length&&t(u,o),o.push(i),i},n=[];return t(e,n),n=n.reverse(),n}/**
 * tdesign v1.20.11
 * (c) 2026 tdesign
 * @license MIT
 */function En(){var e=Se(),t={classPrefix:e.value,tableBaseClass:{table:"".concat(e.value,"-table"),columnResizableTable:"".concat(e.value,"-table--column-resizable"),overflowVisible:"".concat(e.value,"-table--overflow-visible"),body:"".concat(e.value,"-table__body"),content:"".concat(e.value,"-table__content"),topContent:"".concat(e.value,"-table__top-content"),bottomContent:"".concat(e.value,"-table__bottom-content"),paginationWrap:"".concat(e.value,"-table__pagination-wrap"),tdLastRow:"".concat(e.value,"-table__td-last-row"),tdFirstCol:"".concat(e.value,"-table__td-first-col"),thCellInner:"".concat(e.value,"-table__th-cell-inner"),tableRowEdit:"".concat(e.value,"-table--row-edit"),cellEditable:"".concat(e.value,"-table__cell--editable"),cellEditWrap:"".concat(e.value,"-table__cell-wrap"),bordered:"".concat(e.value,"-table--bordered"),striped:"".concat(e.value,"-table--striped"),hover:"".concat(e.value,"-table--hoverable"),loading:"".concat(e.value,"-table--loading"),rowspanAndColspan:"".concat(e.value,"-table--rowspan-colspan"),empty:"".concat(e.value,"-table__empty"),emptyRow:"".concat(e.value,"-table__empty-row"),headerFixed:"".concat(e.value,"-table--header-fixed"),columnFixed:"".concat(e.value,"-table--column-fixed"),widthOverflow:"".concat(e.value,"-table--width-overflow"),multipleHeader:"".concat(e.value,"-table--multiple-header"),footerAffixed:"".concat(e.value,"-table--footer-affixed"),horizontalBarAffixed:"".concat(e.value,"-table--horizontal-bar-affixed"),affixedHeader:"".concat(e.value,"-table--affixed-header"),affixedHeaderElm:"".concat(e.value,"-table__affixed-header-elm"),affixedFooterElm:"".concat(e.value,"-table__affixed-footer-elm"),affixedFooterWrap:"".concat(e.value,"-table__affixed-footer-wrap"),scrollbarDivider:"".concat(e.value,"-table__scroll-bar-divider"),fullHeight:"".concat(e.value,"-table--full-height"),resizeLine:"".concat(e.value,"-table__resize-line"),obviousScrollbar:"".concat(e.value,"-table__scrollbar--obvious"),affixedHeaderWrap:"".concat(e.value,"-table__affixed-header-elm-wrap")},tdAlignClasses:{left:"".concat(e.value,"-align-left"),right:"".concat(e.value,"-align-right"),center:"".concat(e.value,"-align-center")},tableHeaderClasses:{header:"".concat(e.value,"-table__header"),thBordered:"".concat(e.value,"-table__header-th--bordered"),fixed:"".concat(e.value,"-table__header--fixed"),multipleHeader:"".concat(e.value,"-table__header--multiple")},tableFooterClasses:{footer:"".concat(e.value,"-table__footer"),fixed:"".concat(e.value,"-table__footer--fixed")},tableAlignClasses:{top:"".concat(e.value,"-vertical-align-top"),middle:"".concat(e.value,"-vertical-align-middle"),bottom:"".concat(e.value,"-vertical-align-bottom")},tableRowFixedClasses:{top:"".concat(e.value,"-table__row--fixed-top"),bottom:"".concat(e.value,"-table__row--fixed-bottom"),firstBottom:"".concat(e.value,"-table__row--fixed-bottom-first"),withoutBorderBottom:"".concat(e.value,"-table__row--without-border-bottom")},tableColFixedClasses:{left:"".concat(e.value,"-table__cell--fixed-left"),right:"".concat(e.value,"-table__cell--fixed-right"),lastLeft:"".concat(e.value,"-table__cell--fixed-left-last"),firstRight:"".concat(e.value,"-table__cell--fixed-right-first"),leftShadow:"".concat(e.value,"-table__content--scrollable-to-left"),rightShadow:"".concat(e.value,"-table__content--scrollable-to-right")},tableLayoutClasses:{auto:"".concat(e.value,"-table--layout-auto"),fixed:"".concat(e.value,"-table--layout-fixed")},tdEllipsisClass:"".concat(e.value,"-table-td--ellipsis"),tableFullRowClasses:{base:"".concat(e.value,"-table__row--full"),innerFullRow:"".concat(e.value,"-table__row-full-inner"),innerFullElement:"".concat(e.value,"-table__row-full-element"),firstFullRow:"".concat(e.value,"-table__first-full-row"),lastFullRow:"".concat(e.value,"-table__last-full-row")},tableExpandClasses:{iconBox:"".concat(e.value,"-table__expand-box"),iconCell:"".concat(e.value,"-table__expandable-icon-cell"),rowExpanded:"".concat(e.value,"-table__row--expanded"),rowFolded:"".concat(e.value,"-table__row--folded"),row:"".concat(e.value,"-table__expanded-row"),rowInner:"".concat(e.value,"-table__expanded-row-inner"),expanded:"".concat(e.value,"-table__row--expanded"),collapsed:"".concat(e.value,"-table__row--collapsed")},tableSortClasses:{sortable:"".concat(e.value,"-table__cell--sortable"),sortColumn:"".concat(e.value,"-table__sort-column"),title:"".concat(e.value,"-table__cell--title"),trigger:"".concat(e.value,"-table__cell--sort-trigger"),doubleIcon:"".concat(e.value,"-table__double-icons"),sortIcon:"".concat(e.value,"-table__sort-icon"),iconDirection:{asc:"".concat(e.value,"-table-sort-asc"),desc:"".concat(e.value,"-table-sort-desc")},iconActive:"".concat(e.value,"-table__sort-icon--active"),iconDefault:"".concat(e.value,"-icon-sort--default")},tableSelectedClasses:{selected:"".concat(e.value,"-table__row--selected"),disabled:"".concat(e.value,"-table__row--disabled"),checkCell:"".concat(e.value,"-table__cell-check")},tableFilterClasses:{filterable:"".concat(e.value,"-table__cell--filterable"),popup:"".concat(e.value,"-table__filter-pop"),icon:"".concat(e.value,"-table__filter-icon"),popupContent:"".concat(e.value,"-table__filter-pop-content"),result:"".concat(e.value,"-table__filter-result"),inner:"".concat(e.value,"-table__row-filter-inner"),bottomButtons:"".concat(e.value,"-table__filter--bottom-buttons"),contentInner:"".concat(e.value,"-table__filter-pop-content-inner"),iconWrap:"".concat(e.value,"-table__filter-icon-wrap")},asyncLoadingClass:"".concat(e.value,"-table__async-loading"),isFocusClass:"".concat(e.value,"-is-focus"),isLoadingClass:"".concat(e.value,"-is-loading"),isLoadMoreClass:"".concat(e.value,"-is-load-more"),tableTreeClasses:{col:"".concat(e.value,"-table__tree-col"),inlineCol:"".concat(e.value,"-table__tree-col--inline"),icon:"".concat(e.value,"-table__tree-op-icon"),leafNode:"".concat(e.value,"-table__tree-leaf-node")},tableDraggableClasses:{rowDraggable:"".concat(e.value,"-table--row-draggable"),rowHandlerDraggable:"".concat(e.value,"-table--row-handler-draggable"),colDraggable:"".concat(e.value,"-table--col-draggable"),handle:"".concat(e.value,"-table__handle-draggable"),ghost:"".concat(e.value,"-table__ele--draggable-ghost"),chosen:"".concat(e.value,"-table__ele--draggable-chosen"),dragging:"".concat(e.value,"-table__ele--draggable-dragging"),dragSortTh:"".concat(e.value,"-table__th--drag-sort")},virtualScrollClasses:{cursor:"".concat(e.value,"-table__virtual-scroll-cursor"),header:"".concat(e.value,"-table__virtual-scroll-header")},positiveRotate90:"".concat(e.value,"-positive-rotate-90"),negativeRotate180:"".concat(e.value,"-negative-rotate-180")};return t}/**
 * tdesign v1.20.11
 * (c) 2026 tdesign
 * @license MIT
 */function Ev(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(e);t&&(r=r.filter(function(a){return Object.getOwnPropertyDescriptor(e,a).enumerable})),n.push.apply(n,r)}return n}function I$(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?Ev(Object(n),!0).forEach(function(r){G(e,r,n[r])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):Ev(Object(n)).forEach(function(r){Object.defineProperty(e,r,Object.getOwnPropertyDescriptor(n,r))})}return e}function $$(e){return typeof e=="function"||Object.prototype.toString.call(e)==="[object Object]"&&!sn(e)}var ic=ae({name:"TEllipsis",props:{content:{type:[String,Function]},default:{type:[String,Function]},tooltipContent:{type:[String,Number,Function]},placement:String,attach:[String,Function],tooltipProps:Object,zIndex:Number,overlayClassName:String,classPrefix:{type:String,default:"t"}},setup:function(t){var n=K(),r=K(!1),a=K(!1),o=xn(),l=w(function(){return["".concat(t.classPrefix,"-table__ellipsis"),"".concat(t.classPrefix,"-text-ellipsis")]}),i=w(function(){return["".concat(t.classPrefix,"-table__ellipsis-content"),t.overlayClassName]});tt(function(){a.value=Zi(n.value)}),Mo(function(){a.value=Zi(n.value)});var u=function(){n.value&&(a.value=Zi(n.value),r.value=!0)},c=function(){n.value},d=function(p){p||(r.value=!1)},s=Za(function(v){v.type==="mouseleave"?c():u()},80);return function(){var v=o("default","content"),p=M("div",{ref:n,class:l.value,onMouseenter:s,onMouseleave:s,style:{textOverflow:a.value?"ellipsis":"clip"}},[v]),h=t.tooltipProps,y=I$({content:a.value&&r.value?t.tooltipContent||function(){return v}:"",destroyOnClose:!0,hideEmptyPopup:!0,zIndex:t.zIndex,attach:t.attach,placement:t.placement,overlayClassName:h!=null&&h.overlayClassName?i.value.concat(h.overlayClassName):i.value,onVisibleChange:d},h);return M(Ti,y,$$(p)?p:{default:function(){return[p]}})}}});/**
 * tdesign v1.20.11
 * (c) 2026 tdesign
 * @license MIT
 */function Pv(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(e);t&&(r=r.filter(function(a){return Object.getOwnPropertyDescriptor(e,a).enumerable})),n.push.apply(n,r)}return n}function Av(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?Pv(Object(n),!0).forEach(function(r){G(e,r,n[r])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):Pv(Object(n)).forEach(function(r){Object.defineProperty(e,r,Object.getOwnPropertyDescriptor(n,r))})}return e}function R$(e){return typeof e=="function"||Object.prototype.toString.call(e)==="[object Object]"&&!sn(e)}function Mi(e,t,n){var r={col:t,colIndex:n};return $e(t.title)?t.title(ot,r):xt(t.title)&&e[t.title]?e[t.title](r):$e(t.render)&&t.render(ot,Av(Av({},r),{},{type:"title",row:{},rowIndex:-1}))||t.title}function dm(e){var t=En(),n=t.tableSortClasses,r=t.tableFilterClasses,a=w(function(){return D$(e.columns)}),o=w(function(){return T$(e.columns)}),l=w(function(){return o.value.length>1}),i=function(c,d,s,v,p,h){var y,g=Oe(c,3),b=g[0],C=g[1],f=g[2],m=G(G({},n.sortable,C),r.filterable,f),O=v&&_t(v)==="object"&&"props"in v&&"content"in v?v:void 0,k=O?O.content(ot,{col:d,colIndex:s}):$e(v)?v(ot,{col:d,colIndex:s}):void 0,P=(y=O==null?void 0:O.props)!==null&&y!==void 0?y:_t(v)==="object"?v:void 0,F=v!==void 0?!!v:!!d.ellipsis;return M("div",{class:m},[M("div",{class:n.title},[F?M(ic,{placement:"bottom",attach:e.attach||(p?function(){return p}:void 0),tooltipContent:k&&function(){return k},tooltipProps:P,classPrefix:h==null?void 0:h.classPrefix,overlayClassName:h==null?void 0:h.ellipsisOverlayClassName},R$(b)?b:{default:function(){return[b]}}):M("div",null,[b]),!!(C||f)&&M("div",{class:r.iconWrap},[C,f])])])};return{thList:o,isMultipleHeader:l,spansAndLeafNodes:a,renderTitleWidthIcon:i}}/**
 * tdesign v1.20.11
 * (c) 2026 tdesign
 * @license MIT
 */function Dv(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(e);t&&(r=r.filter(function(a){return Object.getOwnPropertyDescriptor(e,a).enumerable})),n.push.apply(n,r)}return n}function j$(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?Dv(Object(n),!0).forEach(function(r){G(e,r,n[r])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):Dv(Object(n)).forEach(function(r){Object.defineProperty(e,r,Object.getOwnPropertyDescriptor(n,r))})}return e}var F$=80,M$=600,Tv=8;function L$(e){var t=e.isWidthOverflow,n=e.tableContentRef,r=e.showColumnShadow,a=e.getThWidthList,o=e.updateThWidthList,l=e.setTableElmWidth,i=e.updateTableAfterColumnResize,u=e.onColumnResizeChange,c=K(),d=K({}),s=K([]),v,p;tt(function(){var j=typeof document<"u";v=j?document.onselectstart:null,p=j?document.ondragstart:null});var h=function(D,S,x){for(var _=S;D[_]&&D[_].resizable===!1;)x==="next"?_+=1:_-=1;return D[_]},y=function(D,S){D&&(s.value=D,D.forEach(function(x,_){var R=h(D,_-1,"prev"),I=h(D,_+1,"next"),$=S?d.value[S.colKey].prev:I,L=S?d.value[S.colKey].next:R,B=_===0?$:R,U=_===D.length-1?L:I;d.value[x.colKey]={prev:B,next:U,current:{prevSibling:h(D,_-1,"prev"),nextSibling:h(D,_+1,"next")}},y(x.children,x)}))},g={isDragging:!1,draggingCol:null,draggingStart:0,effectCol:"next"},b=mr({display:"none",height:"10px",left:"10px",bottom:"0"}),C=function(D){return D.fixed==="right"&&r.right},f=function(D,S){if(!(!c.value||g.isDragging||!D.target)){var x=D.target.closest("th"),_=x.getAttribute("data-colkey");if(s.value.find(function(Y){return Y.colKey===_})){var R=x.getBoundingClientRect(),I=R.right-D.pageX<=Tv,$=D.pageX-R.left<=Tv,L=C(S);if(I||L){var B,U=(B=S.resizable)!==null&&B!==void 0?B:!0;if(U){x.style.cursor=I||L&&$?"col-resize":"";var q=I&&!L||L&&$;g.draggingCol=q?x:x.nextElementSibling,g.effectCol="next";return}}else if($){var H=x.previousElementSibling;if(H){var N,W,z=(N=d.value[S.colKey])===null||N===void 0?void 0:N.prev,V=(W=z==null?void 0:z.resizable)!==null&&W!==void 0?W:!0;if(V){x.style.cursor="col-resize",g.draggingCol=H,g.effectCol="prev";return}}}x.style.cursor="",g.draggingCol=null,g.effectCol=null}}},m=function(D){var S,x,_=Un(D.minWidth)?D.minWidth:parseInt(D.minWidth||"0",10);return{minColWidth:Math.max(((S=D.resize)===null||S===void 0?void 0:S.minWidth)||F$,_),maxColWidth:((x=D.resize)===null||x===void 0?void 0:x.maxWidth)||M$}},O=function(D,S,x,_){var R=x.right-_.left,I=x.left-_.left,$=g.effectCol==="next"?D:S,L=m($),B=L.minColWidth,U=L.maxColWidth;return{resizeLinePos:R,minResizeLineLeft:I+B,maxResizeLineLeft:I+U}},k=function(D,S,x,_,R){var I=_.left-R.left,$=D.dataset.colkey===S.colKey?S:x,L=_.left-R.left,B=m($),U=B.minColWidth,q=B.maxColWidth;return{resizeLinePos:I,minResizeLineLeft:L+(_.width-q),maxResizeLineLeft:L+(_.width-U)}},P=function(D,S){var x=D.left-S.left,_=D.left-S.left;return{resizeLinePos:x,minResizeLineLeft:_,maxResizeLineLeft:_}},F=function(D){var S=0;return s.value.forEach(function(x){S+=D[x.colKey]}),S},A=function(D,S,x,_){var R=!0;if(S){var I=m(S),$=I.minColWidth,L=I.maxColWidth,B=D[S.colKey]+x;R=B<$||B>L}return!(R||t.value||_===s.value.length-1)},E=function(D,S,x,_){return S?O(D,S,x,_):P(x,_)},T=function(D,S,x){var _,R,I;if(g.draggingCol){var $=g.draggingCol,L=$.getBoundingClientRect(),B=(_=n.value)===null||_===void 0?void 0:_.getBoundingClientRect(),U=(R=d.value[S.colKey])===null||R===void 0?void 0:R.next,q=(I=d.value[S.colKey])===null||I===void 0?void 0:I.prev,H=C(S)?k($,S,U,L,B):E(S,U,L,B),N=H.resizeLinePos,W=H.minResizeLineLeft,z=H.maxResizeLineLeft;if(g.isDragging=!0,g.draggingStart=D.x,c!=null&&c.value){b.display="block",b.height="".concat(B.bottom-L.top,"px"),b.left="".concat(N,"px");var V=n.value.parentElement.getBoundingClientRect();b.bottom="".concat(V.bottom-B.bottom,"px")}var Y=function(){var X;if(g.isDragging){var oe=N-parseFloat(b.left)||0,te=a("calculate"),ve=(X=d.value[S.colKey])===null||X===void 0?void 0:X.current;if(ve){var he=g.effectCol==="next"?ve.nextSibling:ve.prevSibling,ce=j$({},te),ge=S.resizable!==!1?S:he,Ie=g.effectCol==="next"?ve.nextSibling:S,Fe=A(ce,Ie,oe,x);g.effectCol==="next"?C(S)?$.dataset.colkey!==S.colKey?ce[U.colKey]+=oe:ce[ge.colKey]+=oe:(ce[ge.colKey]-=oe,Fe&&(ce[U.colKey]+=oe)):g.effectCol==="prev"&&(Fe&&(ce[ge.colKey]+=oe),q&&(ce[q.colKey]-=oe)),o(ce);var Ge=F(ce);l(Math.round(Ge)),i(),g.isDragging=!1,g.draggingCol=null,g.effectCol=null,$.style.cursor="",b.display="none",b.left="0",ut(document,"mouseup",Y),ut(document,"mousemove",J),document.onselectstart=v,document.ondragstart=p,u==null||u({columnsWidth:ce})}}},J=function(X){if(g.isDragging){var oe=N+X.x-g.draggingStart;b.left="".concat(Math.min(Math.max(oe,W),z),"px")}};yt(document,"mouseup",Y),yt(document,"mousemove",J),document.onselectstart=function(){return!1},document.ondragstart=function(){return!1}}};return{resizeLineRef:c,resizeLineStyle:b,onColumnMouseover:f,onColumnMousedown:T,setEffectColMap:y}}/**
 * tdesign v1.20.11
 * (c) 2026 tdesign
 * @license MIT
 */function Iv(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(e);t&&(r=r.filter(function(a){return Object.getOwnPropertyDescriptor(e,a).enumerable})),n.push.apply(n,r)}return n}function ma(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?Iv(Object(n),!0).forEach(function(r){G(e,r,n[r])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):Iv(Object(n)).forEach(function(r){Object.defineProperty(e,r,Object.getOwnPropertyDescriptor(n,r))})}return e}function uc(e,t,n,r){var a=n==null?void 0:n.get(e.colKey||t);if(!a)return{};var o=G(G(G(G({},r.left,e.fixed==="left"),r.right,e.fixed==="right"),r.lastLeft,e.fixed==="left"&&a.lastLeftFixedCol),r.firstRight,e.fixed==="right"&&a.firstRightFixedCol),l={left:e.fixed==="left"?"".concat(a.left,"px"):void 0,right:e.fixed==="right"?"".concat(a.right,"px"):void 0};return{style:l,classes:o}}function N$(e,t,n,r,a,o){var l=arguments.length>6&&arguments[6]!==void 0?arguments[6]:0;if(!r||!r.length)return{style:void 0,classes:void 0};var i=t<r[0],u=t>n-1-r[1],c=n-r[1],d=(a==null?void 0:a.get(e))||{},s=G(G(G(G({},o.top,i),o.bottom,u),o.firstBottom,t===c),o.withoutBorderBottom,t===c-1),v={top:i?"".concat(d.top-l,"px"):void 0,bottom:u?"".concat(d.bottom+l,"px"):void 0};return{style:v,classes:s}}function B$(e,t,n,r){var a=Ke(e),o=a.columns,l=a.tableLayout,i=a.tableContentWidth,u=a.fixedRows,c=a.firstFullRow,d=a.lastFullRow,s=a.maxHeight,v=a.headerAffixedTop,p=a.footerAffixedBottom,h=a.bordered,y=a.resizable,g=a.allowResizeColumnWidth,b=K([]),C=K(),f=K(),m=K(!1),O=K(!1),k=K(),P=K(6),F=K(new Map),A=mr({left:!1,right:!1}),E=K({left:0,top:0}),T=K(0),j=K(0),D=K({}),S=K(!1),x=K(!1),_=K(!1),R=w(function(){var Ee,de;return(Ee=(de=g.value)!==null&&de!==void 0?de:y.value)!==null&&Ee!==void 0?Ee:!1}),I=w(function(){var Ee;return!(e.headerAffixedTop||e.footerAffixedBottom||e.horizontalScrollAffixedBottom||((Ee=e.scroll)===null||Ee===void 0?void 0:Ee.type)==="virtual")});function $(Ee){k.value=Ee}function L(Ee){for(var de=arguments.length>1&&arguments[1]!==void 0?arguments[1]:new Map,pe=arguments.length>2&&arguments[2]!==void 0?arguments[2]:[],we=arguments.length>3&&arguments[3]!==void 0?arguments[3]:0,Pe=arguments.length>4?arguments[4]:void 0,Ne=0,qe=Ee.length;Ne<qe;Ne++){var Xe,We=Ee[Ne];["left","right"].includes(We.fixed)&&(S.value=!0),We.fixed==="right"&&(x.value=!0),We.fixed==="left"&&(_.value=!0);var nt=We.colKey||Ne,ht={col:We,parent:Pe,index:Ne};de.set(nt,ht),(Xe=We.children)!==null&&Xe!==void 0&&Xe.length&&L(We.children,de,pe,we+1,ht),pe[we]?pe[we].push(ht):pe[we]=[ht]}return{newColumnsMap:de,levelNodes:pe}}var B=function(de,pe){for(var we=arguments.length>2&&arguments[2]!==void 0?arguments[2]:{},Pe=0,Ne=de.length;Pe<Ne;Pe++){var qe,Xe=de[Pe];if(Xe.fixed==="right")return;for(var We=pe.get(Xe.colKey||Pe),nt=Pe-1;nt>=0&&de[nt].fixed!=="left";)nt-=1;var ht=de[nt],lt=Pe===0&&(we==null?void 0:we.left)||0,$t=pe.get((ht==null?void 0:ht.colKey)||Pe-1);We&&(We.left=(($t==null?void 0:$t.left)||lt)+(($t==null?void 0:$t.width)||0)),(qe=Xe.children)!==null&&qe!==void 0&&qe.length&&B(Xe.children,pe,We)}},U=function(de,pe){for(var we=arguments.length>2&&arguments[2]!==void 0?arguments[2]:{},Pe=de.length-1;Pe>=0;Pe--){var Ne,qe=de[Pe];if(qe.fixed==="left")return;for(var Xe=pe.get(qe.colKey||Pe),We=Pe+1;We<de.length&&de[We].fixed!=="right";)We+=1;var nt=de[We],ht=Pe===de.length-1&&(we==null?void 0:we.right)||0,lt=pe.get((nt==null?void 0:nt.colKey)||Pe+1);Xe&&(Xe.right=((lt==null?void 0:lt.right)||ht)+((lt==null?void 0:lt.width)||0)),(Ne=qe.children)!==null&&Ne!==void 0&&Ne.length&&U(qe.children,pe,Xe)}},q=function(de,pe){if(de){for(var we=0,Pe=de.length;we<Pe;we++)for(var Ne=de[we].children,qe=0,Xe=Ne.length;qe<Xe;qe++){var We,nt=Ne[qe],ht=nt.dataset.colkey;ht||Et.warn("TDesign Table","".concat(nt.innerText," missing colKey. colKey is required for fixed column feature."));var lt=pe.get(ht||qe);lt!=null&&(We=lt.col)!==null&&We!==void 0&&We.fixed&&pe.set(ht,ma(ma({},lt),{},{width:nt.getBoundingClientRect().width}))}B(o.value,pe),U(o.value,pe)}},H=function(de,pe,we,Pe){for(var Ne=u.value||[],qe=Oe(Ne,2),Xe=qe[0],We=qe[1],nt=e.data,ht=e.rowKey,lt=ht===void 0?"id":ht,$t=0;$t<Xe;$t++){var Ae=de[$t],Ce=ue(nt[$t],lt),se=pe.get(Ce)||{},ye=ue(nt[$t-1],lt),xe=pe.get(ye)||{},be=0;$t===0&&(be=(we==null?void 0:we.getBoundingClientRect().height)||0),se.top=(xe.top||be)+(xe.height||0),pe.set(Ce,ma(ma({},se),{},{height:(Ae==null?void 0:Ae.getBoundingClientRect().height)||0}))}for(var De=nt.length-1;De>=nt.length-We;De--){var Be=de[de.length-(nt.length-De)],He=ue(nt[De],lt),et=pe.get(He)||{},Nt=ue(nt[De+1],lt),Ht=pe.get(Nt)||{},Zt=0;De===nt.length-1&&(Zt=(Pe==null?void 0:Pe.getBoundingClientRect().height)||0),et.bottom=(Ht.bottom||Zt)+(Ht.height||0),pe.set(He,ma(ma({},et),{},{height:(Be==null?void 0:Be.getBoundingClientRect().height)||0}))}},N=function(de,pe){if(F.value.clear(),!!de){var we=de.querySelector("thead");we&&q(we.children,pe);var Pe=de.querySelector("tbody"),Ne=de.querySelector("tfoot");Pe&&H(Pe.children,pe,we,Ne),F.value=pe}},W,z=function(de,pe){if(!(!S.value||!de)){var we=de.scrollLeft;if(!(W===we&&(!pe||!pe.skipScrollLimit))){W=we;var Pe=de.clientWidth+we<de.scrollWidth,Ne=we>0;A.left===Ne&&A.right===Pe||(A.left=Ne&&_.value,A.right=Pe&&x.value)}}},V=function(de){for(var pe=0;pe<de.length;pe++)for(var we=de[pe],Pe=0,Ne=we.length;Pe<Ne;Pe++){var qe=we[Pe],Xe=we[Pe+1],We=qe.parent,nt=!We||(We==null?void 0:We.lastLeftFixedCol);nt&&qe.col.fixed==="left"&&(Xe==null?void 0:Xe.col.fixed)!=="left"&&(qe.lastLeftFixedCol=!0);var ht=we[Pe-1],lt=!We||(We==null?void 0:We.firstRightFixedCol);lt&&qe.col.fixed==="right"&&(ht==null?void 0:ht.col.fixed)!=="right"&&(qe.firstRightFixedCol=!0)}},Y=function(){var de=L(o.value),pe=de.newColumnsMap,we=de.levelNodes;V(we);var Pe=setTimeout(function(){var Ne;(S.value||(Ne=u.value)!==null&&Ne!==void 0&&Ne.length)&&N(f.value,pe),clearTimeout(Pe)},0);return function(){clearTimeout(Pe)}},J=function(){var de=setTimeout(function(){if(f.value){m.value=f.value.scrollHeight>f.value.clientHeight,O.value=f.value.scrollWidth>f.value.clientWidth;var pe=f.value.getBoundingClientRect();E.value={top:pe.top,left:pe.left},clearTimeout(de)}},0)},ee=function(de){j.value!==de&&(j.value=de)},X=function(){var de,pe,we=(de=f.value)===null||de===void 0?void 0:de.getBoundingClientRect();if(we){var Pe=m.value?P.value:0;T.value=we.width-Pe-(e.bordered?1:0);var Ne=k==null||(pe=k.value)===null||pe===void 0?void 0:pe.getBoundingClientRect();Ne!=null&&Ne.width&&ee(Ne.width)}},oe=function(){var de,pe,we,Pe,Ne,qe,Xe,We;(de=r.paginationAffixRef.value)===null||de===void 0||(pe=de.handleScroll)===null||pe===void 0||pe.call(de),(we=r.horizontalScrollAffixRef.value)===null||we===void 0||(Pe=we.handleScroll)===null||Pe===void 0||Pe.call(we),(Ne=r.headerTopAffixRef.value)===null||Ne===void 0||(qe=Ne.handleScroll)===null||qe===void 0||qe.call(Ne),(Xe=r.footerBottomAffixRef.value)===null||Xe===void 0||(We=Xe.handleScroll)===null||We===void 0||We.call(Xe)},te=function(de){for(var pe={},we=0,Pe=de.length;we<Pe;we++)for(var Ne=de[we].children,qe=0,Xe=Ne.length;qe<Xe;qe++){var We=Ne[qe],nt=We.dataset.colkey;pe[nt]=We.getBoundingClientRect().width}return pe},ve=function(de){if(de instanceof HTMLCollection){if(R.value)return;D.value=te(de)}else D.value=D.value||{},Object.entries(de).forEach(function(pe){var we=Oe(pe,2),Pe=we[0],Ne=we[1];D.value[Pe]=Ne});return D.value},he=function(){var de=setTimeout(function(){var pe;if(X(),!I.value){var we=(pe=f.value)===null||pe===void 0?void 0:pe.querySelector("thead");we&&(ve(we.children),clearTimeout(de))}},0)},ce=function(){D.value={}},ge=function(de){var pe,we,Pe;(pe=e.onScrollX)===null||pe===void 0||pe.call(e,{e:de}),(we=e.onScrollY)===null||we===void 0||we.call(e,{e:de}),(Pe=e.onScroll)===null||Pe===void 0||Pe.call(e,{e:de})},Ie=function(de){if(de==="calculate"){var pe,we=(pe=f.value)===null||pe===void 0||(pe=pe.querySelector("thead"))===null||pe===void 0?void 0:pe.children;return we?te(we):{}}return D.value||{}};fe([b,o,h,l,i,m,O,S,u,c,d],Y,{immediate:!0}),fe([S,o],function(){var Ee=setTimeout(function(){S.value&&z(f.value),clearTimeout(Ee)},0)},{immediate:!0}),fe([s,b,o,h,f],function(){f.value&&J()},{immediate:!0}),fe(n,function(){ce()}),fe([b,h,l,u,m,v,p,i],function(){var Ee=setTimeout(function(){he(),oe(),clearTimeout(Ee)},60)},{immediate:!0}),fe([n],function(Ee,de){var pe=Oe(Ee,1),we=pe[0],Pe=Oe(de,1),Ne=Pe[0],qe=we.map(function(se){return se.colKey}),Xe=Ne.map(function(se){return se.colKey});if(qe.length<Xe.length){var We=iE(Xe,qe),nt=Ie("calculate"),ht=0;We.forEach(function(se){ht+=nt[se]});var lt=Vr(nt,Xe),$t=Object.values(lt).reduce(function(){var se=arguments.length>0&&arguments[0]!==void 0?arguments[0]:0,ye=arguments.length>1?arguments[1]:void 0;return se+ye},0),Ae=f.value.clientWidth,Ce=$t-ht;ee(Math.max(Ae,Ce))}});var Fe=function(){he(),J(),oe(),(S.value||m.value)&&(Y(),z(f.value,{skipScrollLimit:!0})),l.value==="auto"&&ve(Ie("calculate"))},Ge=Za(function(){Fe()},30),Ye=null;function gt(Ee){typeof window>"u"||Ma()<11||typeof window.ResizeObserver>"u"||(ut(window,"resize",Ge),Ye=new window.ResizeObserver(function(){var de=setTimeout(function(){Fe(),clearTimeout(de)},200)}),Ye.observe(Ee),C.value=Ee)}tt(function(){var Ee=b$();P.value=Ee,he();var de=S.value||m.value||!I.value||!b.value.length,pe=typeof window<"u",we=pe&&typeof window.ResizeObserver<"u";(de&&Ma()<11||!we)&&yt(window,"resize",Ge)}),_n(function(){var Ee,de;typeof window<"u"&&ut(window,"resize",Ge),(Ee=Ye)===null||Ee===void 0||Ee.unobserve(C.value),(de=Ye)===null||de===void 0||de.disconnect()});var Lt=function(de){b.value=de},Wt=function(){Y(),J()};return{tableWidth:T,tableElmWidth:j,thWidthList:D,isFixedHeader:m,isWidthOverflow:O,tableContentRef:f,isFixedColumn:S,showColumnShadow:A,rowAndColFixedPosition:F,virtualScrollHeaderPos:E,scrollbarWidth:P,setData:Lt,refreshTable:Fe,setTableElmWidth:ee,emitScrollEvent:ge,updateThWidthListHandler:he,updateColumnFixedShadow:z,setUseFixedTableElmRef:$,getThWidthList:Ie,updateThWidthList:ve,addTableResizeObserver:gt,updateTableAfterColumnResize:Wt}}/**
 * tdesign v1.20.11
 * (c) 2026 tdesign
 * @license MIT
 */function sc(e,t){if(e){for(var n=e instanceof Array?e:[e],r={},a=0;a<n.length;a++){var o=n[a];if(o){var l=$e(o)?o(t):o;r=l instanceof Array?sc(l,t):Object.assign(r,l)}}return r}}function cc(e,t,n){for(var r=e instanceof Array?e:[e],a=t.row,o=t.rowIndex,l=[],i=0,u=r.length;i<u;i++){var c=r[i],d=$e(c)?c(t):c;if(Je(d)&&!(d instanceof Array)){d[o]&&(d=d[o]);var s=ue(a,n||"id");d[s]&&(d=d[s])}else d instanceof Array&&(d=cc(d,t,n));l=l.concat(d)}return l}function os(e,t){for(var n=e instanceof Array?e:[e],r=[],a=0,o=n.length;a<o;a++){var l=n[a];$e(l)?r.push(l(t)):r.push(l)}return r}function fm(e,t){if(!(!e||!t)){var n=e==null?void 0:e.find(function(i){return i.colKey===t});if(n)return n;for(var r=0,a=e.length;r<a;r++){var o;if((o=e[r])!==null&&o!==void 0&&(o=o.children)!==null&&o!==void 0&&o.length){var l;return fm((l=e[r])===null||l===void 0?void 0:l.children,t)}}}}function ls(e,t,n){var r,a,o,l;if(!t)return e;var i=(r=(a=t.current)!==null&&a!==void 0?a:t.defaultCurrent)!==null&&r!==void 0?r:1,u=(o=(l=t.pageSize)!==null&&l!==void 0?l:t.defaultPageSize)!==null&&o!==void 0?o:10,c=!n&&e.length>u;if(!c)return e;var d=(i-1)*u,s=i*u;return e.slice(d,s)}function bl(e,t){return _t(e)==="object"?e:_t(t)==="object"?t:{}}/**
 * tdesign v1.20.11
 * (c) 2026 tdesign
 * @license MIT
 */function $v(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(e);t&&(r=r.filter(function(a){return Object.getOwnPropertyDescriptor(e,a).enumerable})),n.push.apply(n,r)}return n}function V$(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?$v(Object(n),!0).forEach(function(r){G(e,r,n[r])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):$v(Object(n)).forEach(function(r){Object.defineProperty(e,r,Object.getOwnPropertyDescriptor(n,r))})}return e}function z$(e,t,n){var r=Ke(e),a=r.pagination,o=r.data,l=r.disableDataPage,i=At(),u=i.classPrefix,c=K(e.pagination),d=K([]),s=K(!1),v=function(){var y=arguments.length>0&&arguments[0]!==void 0?arguments[0]:1,g=arguments.length>1&&arguments[1]!==void 0?arguments[1]:10,b=e.data,C=!l.value&&b.length>g;s.value=C,d.value=ls(b,{current:y,pageSize:g},l.value)};fe([o,function(){return o.value.length},function(){var h;return(h=a.value)===null||h===void 0?void 0:h.current},function(){var h;return(h=a.value)===null||h===void 0?void 0:h.pageSize},l],function(){if(!(!a.value||!a.value.current)){var h=a.value,y=h.current,g=h.pageSize,b={current:y,pageSize:g};c.value=b,v(a.value.current,a.value.pageSize||a.value.defaultPageSize)}},{immediate:!0}),fe([o],function(){var h,y;if(!(!a.value||!a.value.defaultCurrent)){var g=!!a.value.current;g||v((h=c.value.current)!==null&&h!==void 0?h:a.value.defaultCurrent,(y=c.value.pageSize)!==null&&y!==void 0?y:a.value.defaultPageSize)}},{immediate:!0});var p=function(){if(!e.pagination)return null;var y=V$({},e.pagination);return delete y.onChange,M("div",{class:"".concat(u.value,"-table__pagination")},[M(HI,Te({size:e.size==="large"?null:e.size},y,{onChange:function(b){var C,f,m;(C=e.pagination)===null||C===void 0||(f=C.onChange)===null||f===void 0||f.call(C,b),c.value=b,v(b.current,b.pageSize),(m=e.onPageChange)===null||m===void 0||m.call(e,b,d.value);var O=n.value;O.scrollTo?O.scrollTo({top:0,left:0}):(O.scrollTop=0,O.scrollLeft=0)}}),{totalContent:t.slots.totalContent})])};return{isPaginateData:s,dataSource:d,innerPagination:c,renderPagination:p}}/**
 * tdesign v1.20.11
 * (c) 2026 tdesign
 * @license MIT
 */function K$(e){var t=K(),n=K(),r=K(),a=K(),o=K(),l=K(!0),i=K(!0),u=K(!0),c=!1,d=!1,s=w(function(){return e.scroll&&e.scroll.type==="virtual"&&(e.scroll.threshold||100)<e.data.length}),v=w(function(){return!!(e.headerAffixedTop||e.footerAffixedBottom||e.horizontalScrollAffixedBottom)}),p=0,h=function(V){if(!(!v.value&&!s.value)){var Y=V;if(!Y&&t.value&&(p=0,Y=t.value),!!Y){var J=Y.scrollLeft;if(p!==J){p=J;for(var ee=[t.value,n.value,r.value,a.value],X=0,oe=ee.length;X<oe;X++)ee[X]&&V!==ee[X]&&(ee[X].scrollLeft=J)}}}},y=function(V,Y,J){return Y.top+J<V.top&&V.top>V.height},g=function(V){return Wn(V)?0:V.offsetTop||0},b=function(){var V,Y,J;if(!(!v.value&&!s.value&&!t.value)){var ee=(V=t.value)===null||V===void 0?void 0:V.getBoundingClientRect();if(ee){var X=(Y=t.value)===null||Y===void 0||(Y=Y.querySelector("thead"))===null||Y===void 0?void 0:Y.getBoundingClientRect(),oe=(X==null?void 0:X.height)||0,te=(J=r.value)===null||J===void 0?void 0:J.getBoundingClientRect();if((e.headerAffixedTop||s.value)&&n.value){var ve=g(e.headerAffixProps||e.headerAffixedTop),he=(te==null?void 0:te.height)||0,ce=Math.abs(ee.top)<ee.height-oe-ve-he;s.value&&(ce=ee.top>-1*X.height),l.value=ce}if(e.footerAffixedBottom&&r!==null&&r!==void 0&&r.value)i.value=y(te,ee,oe);else if(e.horizontalScrollAffixedBottom&&a!==null&&a!==void 0&&a.value){var ge=a.value.getBoundingClientRect();i.value=y(ge,ee,oe)}if(e.paginationAffixedBottom&&o.value){var Ie=o.value.getBoundingClientRect();u.value=y(Ie,ee,oe)}}}},C=function(){b()},f=function(){h(r.value)},m=function(){h(n.value)},O=function(){h(a.value)},k=function(){h(t.value)},P=function(){yt(r.value,"scroll",f)},F=function(){ut(r.value,"scroll",f)},A=function(){yt(n.value,"scroll",m),R()},E=function(){c||ut(n.value,"scroll",m),I()},T=function(){yt(a.value,"scroll",O)},j=function(){ut(a.value,"scroll",O)},D=function(){yt(t.value,"scroll",k),R()},S=function(){c||ut(t.value,"scroll",k),I()},x=function(){c=!0},_=function(){c=!1,d||(ut(n.value,"scroll",m),ut(t.value,"scroll",k))},R=function(){d=!0},I=function(){d=!1},$=[],L=function(V){var Y=Za(function(oe){ut(V,"scroll",oe)},200);function J(){h(V),Y(J)}function ee(oe){oe.composedPath().includes(V)&&($.forEach(function(te){return te()}),$.length=0,yt(V,"scroll",J),Y(J),$.push(function(){ut(V,"scroll",J)}))}yt(V,"touchstart",ee);function X(){ut(V,"touchstart",ee)}return{removeElementTouchScrollListener:X}},B=[],U=function(){B.forEach(function(V){return V()}),B.length=0},q=function(){ut(window,"mousedown",x),ut(window,"mouseup",_),U(),n.value&&(ut(n.value,"mouseenter",A),ut(n.value,"mouseleave",E)),r.value&&(ut(r.value,"mouseenter",P),ut(r.value,"mouseleave",F)),t.value&&(ut(t.value,"mouseenter",D),ut(t.value,"mouseleave",S)),a.value&&(ut(a.value,"mouseenter",T),ut(a.value,"mouseleave",j))},H=function(){if(yt(window,"mousedown",x),yt(window,"mouseup",_),q(),n.value){yt(n.value,"mouseenter",A),yt(n.value,"mouseleave",E);var V=L(n.value),Y=V.removeElementTouchScrollListener;B.push(Y)}if(e.footerAffixedBottom&&r.value){yt(r.value,"mouseenter",P),yt(r.value,"mouseleave",F);var J=L(r.value),ee=J.removeElementTouchScrollListener;B.push(ee)}if(e.horizontalScrollAffixedBottom&&a.value){yt(a.value,"mouseenter",T),yt(a.value,"mouseleave",j);var X=L(a.value),oe=X.removeElementTouchScrollListener;B.push(oe)}if((v.value||s.value)&&t.value){yt(t.value,"mouseenter",D),yt(t.value,"mouseleave",S);var te=L(t.value),ve=te.removeElementTouchScrollListener;B.push(ve)}},N=function(){if(!(!v.value&&!e.paginationAffixedBottom))var V=setTimeout(function(){v.value||e.paginationAffixedBottom?yt(document,"scroll",C):ut(document,"scroll",C),clearTimeout(V)})};fe([n,r,a,t],function(){H(),h(),b()}),fe(v,N),fe(function(){return[e.data,e.columns,e.headerAffixedTop,e.footerAffixedBottom,e.horizontalScrollAffixedBottom]},function(){h()}),_n(function(){ut(document,"scroll",C),q(),n.value=null,r.value=null,a.value=null,t.value=null});var W=function(V){t.value=V,N()};return{showAffixHeader:l,showAffixFooter:i,showAffixPagination:u,affixHeaderRef:n,affixFooterRef:r,horizontalScrollbarRef:a,paginationRef:o,onHorizontalScroll:h,setTableContentRef:W,updateAffixHeaderOrFooter:b}}/**
 * tdesign v1.20.11
 * (c) 2026 tdesign
 * @license MIT
 */function W$(e,t,n){var r=w(function(){return Math.max(n.rowHeight||48,48)}),a=K(!1),o=w(function(){return(n==null?void 0:n.type)==="lazy"&&!a.value}),l=!ja&&window.requestAnimationFrame||function(u){return setTimeout(u,16.6)},i=function(){a.value||l(function(){a.value=!0})};return tt(function(){(n==null?void 0:n.type)==="lazy"&&Mt(function(){var u=Math.max(10,n.bufferSize||10),c=r.value*u;!(t!=null&&t.value)||!(e!=null&&e.value)||Us(t.value,e.value,i,c)})}),{hasLazyLoadHolder:o,tRowHeight:r}}/**
 * tdesign v1.20.11
 * (c) 2026 tdesign
 * @license MIT
 */function Pr(e,t,n,r,a){var o=ue(e,t);return o===void 0?(a===void 0&&Et.error("Table","rowKey is wrong, can not get unique identifier of row."),["__row_".concat(a,"__"),n||r].join("_")):[o,n||r].join("_")}function H$(e){var t;return(t=e.split("_"))===null||t===void 0?void 0:t[0]}function vm(e,t,n,r){var a=K(new Map),o=function(u,c){var d=u.rowIndex,s=u.colIndex;if(!(!c.rowspan&&!c.colspan)){for(var v=d+(c.rowspan||1),p=s+(c.colspan||1),h=d;h<v;h++)for(var y=s;y<p;y++)if(h!==d||y!==s){if(!e.value[h]||!t.value[y])return;var g=Pr(e.value[h],n.value,t.value[y].colKey,y,h),b=a.value.get(g)||{};b.skipped=!0,b.startRowIndex=d,b.startColIndex=s,a.value.set(g,b)}}},l=function(u,c,d){var s;if((s=a.value)===null||s===void 0||s.clear(),!(!u||!d))for(var v=0,p=u.length;v<p;v++)for(var h=u[v],y=0,g=c.length;y<g;y++){var b=c[y],C={row:h,col:b,rowIndex:v,colIndex:y},f=Pr(h,n.value,b.colKey,y,v),m=a.value.get(f)||{},O=d(C)||{};(O.rowspan||O.colspan||m.rowspan||m.colspan)&&(O.rowspan&&(m.rowspan=O.rowspan),O.colspan&&(m.colspan=O.colspan),a.value.set(f,m)),o==null||o(C,m)}};return fe(function(){return[e.value,t.value,r]},function(){l(e.value,t.value,r==null?void 0:r.value)},{immediate:!0}),{skipSpansMap:a}}/**
 * tdesign v1.20.11
 * (c) 2026 tdesign
 * @license MIT
 */function Rv(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(e);t&&(r=r.filter(function(a){return Object.getOwnPropertyDescriptor(e,a).enumerable})),n.push.apply(n,r)}return n}function yn(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?Rv(Object(n),!0).forEach(function(r){G(e,r,n[r])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):Rv(Object(n)).forEach(function(r){Object.defineProperty(e,r,Object.getOwnPropertyDescriptor(n,r))})}return e}function U$(e){return typeof e=="function"||Object.prototype.toString.call(e)==="[object Object]"&&!sn(e)}var hm=["rowKey","rowClassName","columns","fixedRows","footData","rowAttributes","rowspanAndColspan","scroll","cellEmptyContent","pagination","attach","onCellClick","onRowClick","onRowDblclick","onRowMouseover","onRowMousedown","onRowMouseenter","onRowMouseleave","onRowMouseup"],dc=["click","dblclick","mouseover","mousedown","mouseenter","mouseleave","mouseup"];function ni(e,t,n){var r=e.col,a=e.row,o=e.rowIndex;if(r.colKey==="serial-number"){var l=(n==null?void 0:n.pagination)||{},i=l.current,u=l.pageSize,c=l.defaultCurrent,d=l.defaultPageSize,s=i||c,v=u||d;return v&&s?v*(s-1)+o+1:o+1}if($e(r.cell))return r.cell(ot,e);if(t[r.colKey])return t[r.colKey](e);if(xt(r.cell)&&t[r.cell])return t[r.cell](e);if($e(r.render))return r.render(ot,yn(yn({},e),{},{type:"cell"}));var p=ue(a,r.colKey);return[void 0,"",null].includes(p)?n!=null&&n.cellEmptyContent?$e(n.cellEmptyContent)?n.cellEmptyContent(ot,e):n.cellEmptyContent:t.cellEmptyContent?t.cellEmptyContent(e):t["cell-empty-content"]?t["cell-empty-content"](e):p:p}var q$=ae({name:"TR",props:yn(yn({row:Object,rowIndex:Number,dataLength:Number,ellipsisOverlayClassName:String,classPrefix:String,rowAndColFixedPosition:Map,skipSpansMap:Map,reviveCells:Map,virtualConfig:Object,active:Boolean,isHover:Boolean},Vr(Zo,hm)),{},{tableElm:{},tableContentElm:{},onRowMounted:Function}),emits:["row-mounted"],setup:function(t,n){var r=Ke(t),a=r.tableContentElm,o=r.active,l=r.isHover,i=K(null),u=En(),c=u.tdEllipsisClass,d=u.tableBaseClass,s=u.tableColFixedClasses,v=u.tableRowFixedClasses,p=u.tdAlignClasses,h=u.tableDraggableClasses,y=w(function(){return N$(ue(t.row,t.rowKey||"id"),t.rowIndex,t.dataLength,t.fixedRows,t.rowAndColFixedPosition,v,t.virtualConfig.isVirtualScroll.value?t.virtualConfig.translateY.value:0)}),g=w(function(){return sc(t.rowAttributes,{row:t.row,rowIndex:t.rowIndex,type:"body"})||{}}),b=w(function(){var A,E=cc(t.rowClassName,{row:t.row,rowKey:t.rowKey,rowIndex:t.rowIndex,type:"body"},t.rowKey||"id");return[(A=y.value)===null||A===void 0?void 0:A.classes,E,G(G({},"".concat(t.classPrefix,"-table__row--active"),o.value),"".concat(t.classPrefix,"-table__row--hover"),l.value)].filter(function(T){return T})}),C=W$(a,i,mr(yn(yn({},t.scroll),{},{rowIndex:t.rowIndex}))),f=C.hasLazyLoadHolder,m=C.tRowHeight,O=function(E,T){var j={};return dc.forEach(function(D){j["on".concat(xu(D))]=function(S){var x,_={e:S,row:E,index:T};(x=t["onRow".concat(xu(D))])===null||x===void 0||x.call(t,_)}}),j},k=function(){var E;(E=t.virtualConfig)!==null&&E!==void 0&&E.isVirtualScroll.value&&n.emit("row-mounted",{ref:i,data:t.row})};tt(function(){Mt(function(){k()})}),Mo(function(){Mt(function(){k()})});function P(A,E){var T=E.cellNode,j=A.col,D=A.colIndex,S;$e(j.ellipsis)?S=j.ellipsis(ot,A):_t(j.ellipsis)==="object"&&$e(j.ellipsis.content)?S=j.ellipsis.content(ot,A):n.slots["ellipsis-".concat(j.colKey)]?S=n.slots["ellipsis-".concat(j.colKey)](A):n.slots.ellipsis&&(S=n.slots.ellipsis(A));var x={};_t(j.ellipsis)==="object"&&(x="props"in j.ellipsis?j.ellipsis.props:j.ellipsis||void 0);var _=t.tableElm,R=D===0?"top-left":"top";return R=D===t.columns.length-1?"top-right":R,M(ic,{placement:R,attach:_?function(){return _}:void 0,tooltipContent:S&&function(){return S},tooltipProps:x,overlayClassName:t.ellipsisOverlayClassName,classPrefix:t.classPrefix},U$(T)?T:{default:function(){return[T]}})}function F(A,E){var T=A.col,j=A.colIndex,D=A.rowIndex,S=E.cellSpans,x=E.dataLength,_=E.rowAndColFixedPosition,R=ni(A,n.slots,{cellEmptyContent:E.cellEmptyContent,pagination:t.pagination}),I=uc(T,j,_,s),$=os(T.className,yn(yn({},A),{},{type:"td"})),L=[I.classes,$,G(G(G(G(G({},c,T.ellipsis),d.tdLastRow,D+S.rowspan===x),d.tdFirstCol,j===0&&t.rowspanAndColspan),p[T.align],T.align&&T.align!=="left"),h.handle,T.colKey==="drag")],B=function(N){var W,z=yn(yn({},A),{},{e:N});T.stopPropagation&&N.stopPropagation(),(W=t.onCellClick)===null||W===void 0||W.call(t,z)},U=$e(T.attrs)?T.attrs(yn(yn({},A),{},{type:"td"})):T.attrs,q=yn(yn({},U),S);return M("td",Te({key:T.colKey||j,class:L,style:I.style},q,{onClick:B}),[T.ellipsis?P(A,{cellNode:R}):R])}return function(){var A,E=t.columns,T=t.skipSpansMap,j=t.row,D=t.dataLength,S=t.rowAndColFixedPosition,x=E==null?void 0:E.map(function(_,R){var I,$={},L={row:j,col:_,rowIndex:t.rowIndex,colIndex:R},B=(I=t.reviveCells)===null||I===void 0?void 0:I.get(R);if(B)return B.rowspan>1&&($.rowspan=B.rowspan),B.colspan>1&&($.colspan=B.colspan),F({row:B.row,col:_,rowIndex:t.rowIndex,colIndex:R},{dataLength:D,rowAndColFixedPosition:S,columnLength:E.length,cellSpans:$,cellEmptyContent:t.cellEmptyContent});var U=null;if(t.skipSpansMap.size){var q,H,N=Pr(j,t.rowKey,_.colKey,R);if(U=T.get(N)||{},((q=U)===null||q===void 0?void 0:q.rowspan)>1&&($.rowspan=U.rowspan),((H=U)===null||H===void 0?void 0:H.colspan)>1&&($.colspan=U.colspan),U.skipped)return null}return F(L,{dataLength:D,rowAndColFixedPosition:S,columnLength:E.length,cellSpans:$,cellEmptyContent:t.cellEmptyContent})});return M("tr",Te({ref:i},g.value,{style:(A=y.value)===null||A===void 0?void 0:A.style,class:b.value},O(j,t.rowIndex)),[f.value?[M("td",{style:{height:"".concat(m.value,"px"),border:"none"}},null)]:x])}}});/**
 * tdesign v1.20.11
 * (c) 2026 tdesign
 * @license MIT
 */function jv(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(e);t&&(r=r.filter(function(a){return Object.getOwnPropertyDescriptor(e,a).enumerable})),n.push.apply(n,r)}return n}function Cl(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?jv(Object(n),!0).forEach(function(r){G(e,r,n[r])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):jv(Object(n)).forEach(function(r){Object.defineProperty(e,r,Object.getOwnPropertyDescriptor(n,r))})}return e}[].concat(_e(dc),["cell-click"]);var gm=["bordered","rowKey","rowClassName","rowAttributes","loading","empty","fixedRows","firstFullRow","lastFullRow","rowspanAndColspan","scroll","cellEmptyContent","pagination","attach","onCellClick","onPageChange","onRowClick","onRowDblclick","onRowMouseover","onRowMousedown","onRowMouseenter","onRowMouseleave","onRowMouseup","onScroll","onScrollX","onScrollY"],G$=ae({name:"TBody",props:Cl({classPrefix:String,data:Array,columns:Array,ellipsisOverlayClassName:String,rowAndColFixedPosition:Map,showColumnShadow:Object,tableElm:{},tableWidth:Number,isWidthOverflow:Boolean,virtualConfig:Object,tableContentElm:{},handleRowMounted:Function,renderExpandedRow:Function,firstFullRow:[String,Function],lastFullRow:[String,Function],activeRow:[Array],hoverRow:[String,Number]},Vr(Zo,gm)),setup:function(t,n){var r=n.slots,a=wt(),o=Ke(t),l=o.data,i=o.columns,u=o.rowKey,c=o.rowspanAndColspan,d=At("table",t.locale),s=d.t,v=d.globalConfig,p=En(),h=p.tableFullRowClasses,y=p.tableBaseClass,g=vm(l,i,u,c),b=g.skipSpansMap,C=w(function(){return[y.body]});return function(){var f,m,O,k,P=function(B){var U=t.bordered?t.tableWidth-2:t.tableWidth;return M("tr",{class:[y.emptyRow,G({},h.base,t.isWidthOverflow)]},[M("td",{colspan:B.length},[M("div",{class:[y.empty,G({},h.innerFullRow,t.isWidthOverflow)],style:t.isWidthOverflow?{width:"".concat(U,"px")}:{}},[a("empty")||s(v.value.empty)])])])},F=function(B,U){var q=Oa(U),H=a(q);if(["",null,void 0,!1].includes(H))return null;var N=t.isWidthOverflow&&i.value.find(function(V){return V.fixed==="left"}),W=[h.base,h[q]],z=t.bordered?t.tableWidth-2:t.tableWidth;return M("tr",{class:W,key:"key-full-row-".concat(U)},[M("td",{colspan:B},[M("div",{class:G({},h.innerFullRow,N),style:N?{width:"".concat(z,"px")}:{}},[M("div",{class:h.innerFullElement},[H])])])])},A=i.value.length,E=(f=l.value)===null||f===void 0?void 0:f.length,T=[],j=["classPrefix","ellipsisOverlayClassName","rowAndColFixedPosition","scroll","tableElm","tableContentElm","pagination","attach"],D=t.virtualConfig.isVirtualScroll.value?t.virtualConfig.visibleData.value:l.value,S=function(){var B;if(!t.virtualConfig.isVirtualScroll.value||!(D!=null&&D.length)||!b.value.size)return null;for(var U=0,q=1;q<D.length;q++){var H,N;if(((H=D[q].VIRTUAL_SCROLL_INDEX)!==null&&H!==void 0?H:q)!==((N=D[q-1].VIRTUAL_SCROLL_INDEX)!==null&&N!==void 0?N:q-1)+1){U=q;break}}var W=D[U],z=(B=W.VIRTUAL_SCROLL_INDEX)!==null&&B!==void 0?B:0,V=null;return i.value.forEach(function(Y,J){var ee=Pr(W,u.value,Y.colKey,J,z),X=b.value.get(ee);if(!(!(X!=null&&X.skipped)||X.startColIndex!==J||!(X.startRowIndex<z))){var oe=l.value[X.startRowIndex];if(oe){var te=Pr(oe,u.value,Y.colKey,J,X.startRowIndex),ve=b.value.get(te)||{},he=(ve.rowspan||1)-(z-X.startRowIndex);V||(V=new Map),V.set(J,{row:oe,rowspan:he,colspan:ve.colspan})}}}),V?{renderIndex:U,reviveCells:V}:null},x=S();D==null||D.forEach(function(L,B){var U,q=t.rowKey||"id",H=ue(L,q),N=Cl(Cl({},Vr(t,hm)),{},{rowKey:q,row:L,columns:i.value,rowIndex:L.VIRTUAL_SCROLL_INDEX||B,dataLength:E,skipSpansMap:b.value,reviveCells:(x==null?void 0:x.renderIndex)===B?x.reviveCells:null,virtualConfig:t.virtualConfig,active:(U=t.activeRow)===null||U===void 0?void 0:U.includes(H),isHover:t.hoverRow===H},Vr(t,j));t.onCellClick&&(N.onCellClick=t.onCellClick);var W=M(q$,Te({key:ue(L,q)||B},N,{"onRow-mounted":t.handleRowMounted}),r);if(T.push(W),t.renderExpandedRow){var z={row:L,index:B,columns:i.value,tableWidth:t.tableWidth,isWidthOverflow:t.isWidthOverflow},V=t.renderExpandedRow(z);V&&T.push(V)}});var _=[F(A,"first-full-row")].concat(T,[F(A,"last-full-row")]),R=!((m=l.value)!==null&&m!==void 0&&m.length)&&!t.loading&&!t.firstFullRow&&!t.lastFullRow,I="translateY(".concat((O=t.virtualConfig)===null||O===void 0?void 0:O.translateY.value,"px)"),$=(k=t.virtualConfig)!==null&&k!==void 0&&k.isVirtualScroll.value?{transform:I,"-ms-transform":I,"-moz-transform":I,"-webkit-transform":I}:void 0;return M("tbody",{class:C.value,style:Cl({},$)},[R?P(i.value):_])}}});/**
 * tdesign v1.20.11
 * (c) 2026 tdesign
 * @license MIT
 */function Co(e){return e&&(isNaN(Number(e))?e:"".concat(e,"px"))}function pm(e){var t=Ke(e),n=t.size,r=t.bordered,a=t.stripe,o=t.hover,l=t.verticalAlign,i=t.height,u=t.maxHeight,c=t.tableContentWidth,d=En(),s=d.tableBaseClass,v=d.tableAlignClasses,p=kn(),h=p.SIZE,y=At("table",e.locale),g=y.globalConfig,b=w(function(){var O;return(O=n.value)!==null&&O!==void 0?O:g.value.size}),C=w(function(){return[s.table,G(G(G(G(G(G(G(G({},h.value[b.value],b.value!=="medium"),s.bordered,r.value),s.striped,a.value),s.hover,o.value),s.loading,e.loading),s.affixedHeader,e.headerAffixedTop),s.rowspanAndColspan,e.rowspanAndColspan),v[l.value],l.value!=="middle")]}),f=w(function(){return{height:Co(i.value),maxHeight:Co(u.value),overflowAnchor:"none"}}),m=w(function(){return{width:Co(c.value)}});return{tableClasses:C,sizeClassNames:h.value,tableElementStyles:m,tableContentStyles:f}}/**
 * tdesign v1.20.11
 * (c) 2026 tdesign
 * @license MIT
 */function Fv(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(e);t&&(r=r.filter(function(a){return Object.getOwnPropertyDescriptor(e,a).enumerable})),n.push.apply(n,r)}return n}function Mr(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?Fv(Object(n),!0).forEach(function(r){G(e,r,n[r])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):Fv(Object(n)).forEach(function(r){Object.defineProperty(e,r,Object.getOwnPropertyDescriptor(n,r))})}return e}function Y$(e){return typeof e=="function"||Object.prototype.toString.call(e)==="[object Object]"&&!sn(e)}var Mv=ae({name:"THead",props:{classPrefix:String,ellipsisOverlayClassName:String,isFixedHeader:Boolean,thDraggable:Boolean,maxHeight:[String,Number],height:[String,Number],rowAndColFixedPosition:Map,thWidthList:Object,bordered:Boolean,isMultipleHeader:Boolean,resizable:Boolean,attach:[String,Function],spansAndLeafNodes:Object,thList:Array,columnResizeParams:Object,showColumnShadow:Object},setup:function(t,n){var r=n.slots,a=K(),o=En(),l=o.tableHeaderClasses,i=o.tableBaseClass,u=w(function(){return[l.header,G(G(G({},l.fixed,t.isFixedHeader),i.bordered,t.bordered&&t.isMultipleHeader),l.multipleHeader,t.isMultipleHeader)]}),c=w(function(){var s={},v=function(y){for(var g=0,b=y.length;g<b;g++){var C=y[g];if(C.colspan>1)for(var f=g+1;f<g+C.colspan;f++)y[f]&&(s[y[f].colKey]=!0);C.children&&v(C.children)}},p=t.thList[0];return v(p),s}),d=function(v){for(var p=v;p;){var h;if(p=p.parentNode,(h=p)!==null&&h!==void 0&&(h=h.classList)!==null&&h!==void 0&&h.contains("".concat(t.classPrefix,"-table")))break}return p};return function(){var s=function(p,h){var y=new Map,g=t.spansAndLeafNodes.rowspanAndColspanMap;return t.thList.map(function(b,C){var f=b.map(function(m,O){var k,P;if(c.value[m.colKey])return null;var F=g.get(m);if(O===0&&F.rowspan>1)for(var A=C+1;A<C+F.rowspan;A++)y.set(t.thList[A][0],!0);var E=uc(m,O,t.rowAndColFixedPosition,o.tableColFixedClasses),T={col:m,colIndex:O,row:{},rowIndex:-1},j=os(m.className,Mr(Mr({},T),{},{type:"th"})),D=os(m.thClassName,Mr(Mr({},T),{},{type:"th"})),S=t.showColumnShadow.left&&m.fixed==="left",x=t.showColumnShadow.right&&m.fixed==="right",_=t.thDraggable&&!(S||x),R=[E.classes,j,D,G(G(G(G({},l.thBordered,y.get(m)),"".concat(t.classPrefix,"-table__th-").concat(m.colKey),m.colKey),o.tdAlignClasses[m.align],m.align&&m.align!=="left"),o.tableDraggableClasses.dragSortTh,_)],I=!((k=m.children)!==null&&k!==void 0&&k.length),$=I&&h!==null&&h!==void 0&&h[m.colKey]?"".concat(h==null?void 0:h[m.colKey],"px"):void 0,L=Mr(Mr({},E.style),{},{width:$}),B=Mi(r,m,O),U=t.resizable||!_?{onMousedown:function(Y){if(t.resizable){var J,ee;(J=t.columnResizeParams)===null||J===void 0||(ee=J.onColumnMousedown)===null||ee===void 0||ee.call(J,Y,m,O)}if(!_)var X=setTimeout(function(){var oe,te=a.value.querySelectorAll("th");(oe=te[O])===null||oe===void 0||oe.removeAttribute("draggable"),clearTimeout(X)},10)},onMousemove:function(Y){var J,ee;t.resizable&&((J=t.columnResizeParams)===null||J===void 0||(ee=J.onColumnMouseover)===null||ee===void 0||ee.call(J,Y,m))}}:{},q=m.ellipsisTitle&&_t(m.ellipsisTitle)==="object"&&"props"in m.ellipsisTitle&&"content"in m.ellipsisTitle?m.ellipsisTitle:void 0,H=q?q.content(ot,{col:m,colIndex:O}):$e(m.ellipsisTitle)?m.ellipsisTitle(ot,{col:m,colIndex:O}):void 0,N=(P=q==null?void 0:q.props)!==null&&P!==void 0?P:_t(m.ellipsisTitle)==="object"?m.ellipsisTitle:void 0,W=m.ellipsisTitle!==void 0?!!m.ellipsisTitle:!!m.ellipsis,z=($e(m.attrs)?m.attrs(Mr(Mr({},T),{},{type:"th"})):m.attrs)||{};return m.colspan>1&&(z.colspan=m.colspan),M("th",Te({key:m.colKey,"data-colkey":m.colKey,class:R,style:L},z,F,U),[M("div",{class:i.thCellInner},[W?M(ic,{placement:"bottom",attach:t.attach||(a.value?function(){return d(a.value)}:void 0),tooltipContent:H&&function(){return H},tooltipProps:N,overlayClassName:t.ellipsisOverlayClassName,classPrefix:t.classPrefix},Y$(B)?B:{default:function(){return[B]}}):B])])});return M("tr",{key:C},[f])})};return M("thead",{ref:a,class:u.value},[s(t.rowAndColFixedPosition,t.thWidthList)])}}});/**
 * tdesign v1.20.11
 * (c) 2026 tdesign
 * @license MIT
 */function Lv(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(e);t&&(r=r.filter(function(a){return Object.getOwnPropertyDescriptor(e,a).enumerable})),n.push.apply(n,r)}return n}function Nv(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?Lv(Object(n),!0).forEach(function(r){G(e,r,n[r])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):Lv(Object(n)).forEach(function(r){Object.defineProperty(e,r,Object.getOwnPropertyDescriptor(n,r))})}return e}var Bv=ae({name:"TFoot",props:{rowKey:String,isFixedHeader:Boolean,rowAndColFixedPosition:Map,footData:Array,columns:Array,rowAttributes:[Array,Object,Function],rowClassName:[Array,String,Object,Function],thWidthList:[Object],footerSummary:[String,Function],rowspanAndColspanInFooter:Function,virtualScroll:Boolean},setup:function(t,n){var r=wt(),a=En(),o=Ke(t),l=o.footData,i=o.columns,u=o.rowKey,c=o.rowspanAndColspanInFooter,d=vm(l,i,u,c),s=d.skipSpansMap,v=function(h){var y=h.col,g=h.row;return $e(y.foot)?y.foot(ot,h):xt(y.foot)&&n.slots[y.foot]?n.slots[y.foot](h)||y.foot:y.foot||ue(g,y.colKey)};return function(){var p;if(!i.value)return null;var h=[a.tableFooterClasses.footer,G({},a.tableFooterClasses.fixed,t.isFixedHeader)],y=(p=t.footData)===null||p===void 0?void 0:p.map(function(b,C){var f=sc(t.rowAttributes,{row:b,rowIndex:C,type:"foot"}),m=cc(t.rowClassName,{row:b,rowIndex:C,type:"foot"},u.value||"id");return M("tr",Te(f,{key:C,class:m}),[i.value.map(function(O,k){var P,F={},A=null;if(s.value.size){var E,T,j=Pr(b,u.value,O.colKey,k,C);if(A=s.value.get(j)||{},((E=A)===null||E===void 0?void 0:E.rowspan)>1&&(F.rowspan=A.rowspan),((T=A)===null||T===void 0?void 0:T.colspan)>1&&(F.colspan=A.colspan),A.skipped)return null}var D=uc(O,k,t.rowAndColFixedPosition,a.tableColFixedClasses),S=Nv({},D.style);return(P=t.thWidthList)!==null&&P!==void 0&&P[O.colKey]&&(S.width="".concat(t.thWidthList[O.colKey],"px")),M("td",Te(Nv({key:O.colKey},F),{class:D.classes,style:S}),[v({row:b,rowIndex:C,col:O,colIndex:k})])})])}),g=r("footerSummary");return!g&&(!t.footData||!t.footData.length)?null:M("tfoot",{class:h,style:{visibility:t.virtualScroll?"hidden":"visible"}},[g&&M("tr",{class:a.tableFullRowClasses.base},[M("td",{colspan:i.value.length},[M("div",{class:a.tableFullRowClasses.innerFullElement},[g])])]),y])}}});/**
 * tdesign v1.20.11
 * (c) 2026 tdesign
 * @license MIT
 */function Z$(e,t){var n=Ke(e),r=n.data,a=n.activeRowType,o=n.activeRowKeys,l=n.defaultActiveRowKeys,i=n.disableSpaceInactiveRow,u=n.onActiveChange,c=K(-1),d=K(!1),s=K(!1),v=K(-1),p=hn(o,l.value,u,"activeRowKeys"),h=Oe(p,2),y=h[0],g=h[1],b=function(S){var x=S.row,_=ue(x,e.rowKey);if(a.value==="single"){for(var R=y.value.length>1?[_]:[],I=[],$=0,L=r.value.length;$<L;$++){var B=r.value[$];R.includes(ue(B,e.rowKey))&&I.push({row:B,rowIndex:$})}g(R,{type:"inactive",activeRowList:I,currentRowData:x})}else if(a.value==="multiple"){for(var U=y.value.filter(function(z){return z!==_}),q=[],H=0,N=r.value.length;H<N;H++){var W=r.value[H];U.includes(ue(W,e.rowKey))&&q.push({row:W,rowIndex:H})}g(U,{type:"inactive",activeRowList:q,currentRowData:x})}},C=function(S){var x=S.row,_=ue(x,e.rowKey);if(a.value==="single")g([_],{activeRowList:[{row:x,rowIndex:S.index}],currentRowData:x,type:"active"});else{for(var R=y.value.concat(_),I=[],$=0,L=r.value.length;$<L;$++){var B=r.value[$];R.includes(ue(B,e.rowKey))&&I.push({row:B,rowIndex:$})}g(R,{activeRowList:I,currentRowData:x,type:"active"})}},f=function(S){document.getSelection().removeAllRanges();for(var x=S.row,_=c.value,R=Math.min(v.value,_),I=Math.max(v.value,_),$=[],L=R;L<=I;L++)$.push({row:r.value[L],rowIndex:L});var B=$.map(function(U){return ue(U.row,e.rowKey)});g(B,{activeRowList:$,type:"active",currentRowData:x})},m=function(){for(var S=[],x=0,_=r.value.length;x<_;x++){var R=r.value[x],I=ue(R,e.rowKey);y.value.includes(I)&&S.push({row:R,rowIndex:x})}return S},O=function(S,x){if(a.value){var _=S.row,R=S.index,I=ue(_,e.rowKey);d.value?(c.value=R,f(S),s.value=!0):y.value.includes(I)&&(x==null?void 0:x.action)!=="active"?i.value||(b(S),c.value=R):(C(S),c.value=R)}},k=function(){var S;g([],{activeRowList:[],currentRowData:void 0,type:"inactive"}),(S=e.onActiveRowAction)===null||S===void 0||S.call(e,{action:"clear",activeRowList:[]}),c.value=-1},P=function(){var S,x=r.value.map(function(R){return ue(R,e.rowKey)}),_=r.value.map(function(R,I){return{row:R,rowIndex:I}});g(x,{activeRowList:_,currentRowData:void 0,type:"active"}),(S=e.onActiveRowAction)===null||S===void 0||S.call(e,{action:"select-all",activeRowList:_}),c.value=-1},F=function(){s.value=!1},A=function(S){var x,_=S.code||((x=S.key)===null||x===void 0?void 0:x.trim());if(Xg.test(_)){S.preventDefault();var R=Math.min(r.value.length-1,c.value+1);a.value==="single"?O({row:r.value[R],index:R},{action:"active"}):c.value=R}else if(Jg.test(_)){S.preventDefault();var I=Math.max(0,c.value-1);a.value==="single"?O({row:r.value[I],index:I},{action:"active"}):c.value=I}else if(ql.test(_)){S.preventDefault();var $=c.value;if(s.value){var L;(L=e.onActiveRowAction)===null||L===void 0||L.call(e,{action:"shift-area-selection",activeRowList:m()})}else if(!i.value)O({row:r.value[$],index:$});else{var B;(B=e.onActiveRowAction)===null||B===void 0||B.call(e,{action:"space-one-selection",activeRowList:m()})}}else id.test(_)?(d.value=!0,v.value=c.value):Qg.test(_)||ep.test(_)?(k(),F()):tp.test(_)&&a.value==="multiple"&&P();ql.test(_)||F()},E=function(S){var x,_=S.code||((x=S.key)===null||x===void 0?void 0:x.trim());id.test(_)&&(d.value=!1)},T=function(){yt(t.value,"keydown",A),yt(t.value,"keyup",E)},j=function(){ut(t.value,"keydown",A),ut(t.value,"keyup",E)};return{tActiveRow:y,onHighlightRow:O,addHighlightKeyboardListener:T,removeHighlightKeyboardListener:j}}/**
 * tdesign v1.20.11
 * (c) 2026 tdesign
 * @license MIT
 */function X$(e,t){var n=Ke(e),r=n.hover,a=n.data,o=n.activeRowType,l=n.keyboardRowHover,i=n.disableSpaceInactiveRow,u=K(),c=K(-1),d=K(0),s=w(function(){return o.value==="single"?!1:o.value==="multiple"?!0:r.value||l.value}),v=function(C,f){var m=ue(C.row,e.rowKey);u.value===m&&(f==null?void 0:f.action)!=="hover"?i.value||(u.value=void 0):u.value=m,c.value=C.index},p=function(){u.value=void 0,c.value=-1},h=function(C){var f;if(s.value){var m=C.code||((f=C.key)===null||f===void 0?void 0:f.trim());if(Xg.test(m)){C.preventDefault();var O=Math.min(a.value.length-1,c.value+1);v({row:a.value[O],index:O},{action:"hover"})}else if(Jg.test(m)){C.preventDefault();var k=Math.max(0,c.value-1);v({row:a.value[k],index:k},{action:"hover"})}else if(ql.test(m)&&e.activeRowType!=="multiple"){var P=c.value;if(v({row:a.value[P],index:P}),!e.activeRowType){var F;(F=e.onActiveRowAction)===null||F===void 0||F.call(e,{action:"space-one-selection",activeRowList:[{row:a.value[P],rowIndex:P}]})}}else if(Qg.test(m)&&!e.activeRowType){var A;u.value=void 0,(A=e.onActiveRowAction)===null||A===void 0||A.call(e,{action:"clear",activeRowList:[]})}else if(tp.test(m)&&!e.activeRowType){var E;(E=e.onActiveRowAction)===null||E===void 0||E.call(e,{action:"select-all",activeRowList:[]})}else if(ep.test(m)&&!e.activeRowType&&!C.ctrlKey&&!C.metaKey){var T;(T=e.onActiveRowAction)===null||T===void 0||T.call(e,{action:"clear",activeRowList:[]})}OE.test(m)||EE.test(m)?d.value=void 0:d.value=0}},y=function(){yt(t.value,"keydown",h)},g=function(){ut(t.value,"keydown",h)};return{hoverRow:u,needKeyboardRowHover:s,clearHoverRow:p,addRowHoverKeyboardListener:y,removeRowHoverKeyboardListener:g,tableRefTabIndex:d}}/**
 * tdesign v1.20.11
 * (c) 2026 tdesign
 * @license MIT
 */function Vv(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(e);t&&(r=r.filter(function(a){return Object.getOwnPropertyDescriptor(e,a).enumerable})),n.push.apply(n,r)}return n}function Qt(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?Vv(Object(n),!0).forEach(function(r){G(e,r,n[r])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):Vv(Object(n)).forEach(function(r){Object.defineProperty(e,r,Object.getOwnPropertyDescriptor(n,r))})}return e}function zv(e){return typeof e=="function"||Object.prototype.toString.call(e)==="[object Object]"&&!sn(e)}var J$=["page-change","cell-click","scroll","scrollX","scrollY"];dc.map(function(e){return"row-".concat(e)}).concat(J$);var mm=ae({name:"TBaseTable",props:Qt(Qt({},Zo),{},{renderExpandedRow:Function,onLeafColumnsChange:Function,thDraggable:Boolean}),emits:["show-element-change","update:activeRowKeys"],setup:function(t,n){var r=Ke(t),a=r.lazyLoad,o=wt(),l=K(),i=K(),u=K(),c=K(),d=K(0),s=En(),v=s.classPrefix,p=s.virtualScrollClasses,h=s.tableLayoutClasses,y=s.tableBaseClass,g=s.tableColFixedClasses,b=pm(t),C=b.tableClasses,f=b.sizeClassNames,m=b.tableContentStyles,O=b.tableElementStyles,k=At("table",t.locale),P=k.globalConfig,F=dm(t),A=F.isMultipleHeader,E=F.spansAndLeafNodes,T=F.thList,j=w(function(){var st;return((st=E.value)===null||st===void 0?void 0:st.leafColumns)||t.columns}),D=w(function(){var st;return(st=t.size)!==null&&st!==void 0?st:P.value.size}),S=$E(l,a),x=S.showElement,_=K(),R=K(),I=K(),$=K(),L=B$(t,n,j,{paginationAffixRef:_,horizontalScrollAffixRef:R,headerTopAffixRef:I,footerBottomAffixRef:$}),B=L.scrollbarWidth,U=L.tableWidth,q=L.tableElmWidth,H=L.tableContentRef,N=L.isFixedHeader,W=L.isWidthOverflow,z=L.isFixedColumn,V=L.thWidthList,Y=L.showColumnShadow,J=L.rowAndColFixedPosition,ee=L.setData,X=L.refreshTable,oe=L.setTableElmWidth,te=L.emitScrollEvent,ve=L.setUseFixedTableElmRef,he=L.updateColumnFixedShadow,ce=L.getThWidthList,ge=L.updateThWidthList,Ie=L.addTableResizeObserver,Fe=L.updateTableAfterColumnResize,Ge=K$(t),Ye=Ge.affixHeaderRef,gt=Ge.affixFooterRef,Lt=Ge.horizontalScrollbarRef,Wt=Ge.paginationRef,Ee=Ge.showAffixHeader,de=Ge.showAffixFooter,pe=Ge.showAffixPagination,we=Ge.onHorizontalScroll,Pe=Ge.setTableContentRef,Ne=Ge.updateAffixHeaderOrFooter,qe=z$(t,n,H),Xe=qe.dataSource,We=qe.innerPagination,nt=qe.isPaginateData,ht=qe.renderPagination,lt=L$({isWidthOverflow:W,tableContentRef:H,showColumnShadow:Y,getThWidthList:ce,updateThWidthList:ge,setTableElmWidth:oe,updateTableAfterColumnResize:Fe,onColumnResizeChange:t.onColumnResizeChange}),$t=lt.resizeLineRef,Ae=lt.resizeLineStyle,Ce=lt.setEffectColMap,se=w(function(){return[C.value,G(G(G(G(G(G(G(G({},y.headerFixed,N.value),y.columnFixed,z.value),y.widthOverflow,W.value),y.multipleHeader,A.value),g.leftShadow,Y.left),g.rightShadow,Y.right),y.columnResizableTable,t.resizable),"".concat(v,"-table__row--active-").concat(t.activeRowType),t.activeRowType)]}),ye=w(function(){return[[h[t.tableLayout]]]}),xe=w(function(){return t.bordered&&N.value&&(A.value&&W.value||!A.value)}),be=w(function(){var st,ft;if(!t.bordered)return 0;var Ot=(st=c.value)===null||st===void 0?void 0:st.getBoundingClientRect(),nn=(ft=Wt.value)===null||ft===void 0?void 0:ft.clientHeight;return((Ot==null?void 0:Ot.height)||0)+(nn||0)}),De=Z$(t,l),Be=De.tActiveRow,He=De.onHighlightRow,et=De.addHighlightKeyboardListener,Nt=De.removeHighlightKeyboardListener,Ht=X$(t,l),Zt=Ht.hoverRow,ln=Ht.needKeyboardRowHover,rt=Ht.clearHoverRow,Ve=Ht.addRowHoverKeyboardListener,St=Ht.removeRowHoverKeyboardListener,zt=Ht.tableRefTabIndex;fe(i,function(){ve(i.value)}),fe(function(){return[t.data,Xe]},function(){ee(nt.value?Xe.value:t.data)}),fe(E,function(){var st;(st=t.onLeafColumnsChange)===null||st===void 0||st.call(t,E.value.leafColumns),Ce(E.value.leafColumns,null)},{immediate:!0});var Xt=function(){Mt(function(){we(),Ne()})},Bt=zs(function(){ge(ce("calculate"))}),gn=w(function(){return{data:t.data,scroll:Qt(Qt({},t.scroll),{},{fixedRows:t.fixedRows})}}),Ut=ZE(H,gn),Fn=-1,br=function(ft){var Ot=ft.target||ft.srcElement,nn=Ot.scrollTop;Fn!==nn?Ut.isVirtualScroll.value&&Ut.handleScroll():(Fn=-1,he(Ot)),Fn=nn,te(ft),t.tableLayout==="auto"&&Bt()},ir=function(){var ft;i.value&&(d.value=(ft=i.value.querySelector("tfoot"))===null||ft===void 0?void 0:ft.getBoundingClientRect().height)},Rr=function(ft){if(H.value){for(var Ot=H.value.querySelector('th[data-colkey="'.concat(ft,'"]')),nn=H.value.querySelectorAll("th.t-table__cell--fixed-left"),Mn=0,Jt=0,cn=nn.length;Jt<cn;Jt++)Mn+=nn[Jt].getBoundingClientRect().width;var Yt=Ot.getBoundingClientRect(),dn=H.value.getBoundingClientRect(),rn=Yt.left-dn.left-Mn;H.value.scrollTo?H.value.scrollTo({left:rn,behavior:"smooth"}):H.value.scrollLeft=rn}};fe(H,function(){Pe(H.value),t.tableLayout==="auto"&&Bt()}),fe(function(){return[i.value,t.footData,t.footerSummary,t.columns]},function(){var st=setTimeout(function(){ir(),clearTimeout(st)},0)}),fe(l,function(st){Ie(st)}),tt(function(){ir(),Pe(H.value),Ie(l.value)});var Ja=function(){t.activeRowType&&et(),ln.value&&Ve()},pt=function(){t.activeRowType&&Nt(),ln.value&&St()},Ni=function(ft){var Ot;(Ot=t.onRowClick)===null||Ot===void 0||Ot.call(t,ft),t.activeRowType&&He(ft),ln.value&&rt()};fe([x],function(st){var ft=Oe(st,1),Ot=ft[0];n.emit("show-element-change",Ot)},{immediate:!0});var Qa=w(function(){return nt.value?Xe.value:t.data}),Bi=function(ft){var Ot=ft.index;if(!Ot&&Ot!==0){var nn;if(ft.key===void 0||ft.key===null){Et.error("Table","scrollToElement: one of `index` or `key` must exist.");return}if(Ot=(nn=Qa.value)===null||nn===void 0?void 0:nn.findIndex(function(eo){return ue(eo,t.rowKey)===ft.key}),Ot<0){Et.error("Table","".concat(ft.key," does not exist in data, check `rowKey` or `data` please."));return}}if(Ut.isVirtualScroll.value){var Mn,Jt,cn,Yt=(Mn=(Jt=i.value)===null||Jt===void 0||(Jt=Jt.querySelector("thead"))===null||Jt===void 0?void 0:Jt.offsetHeight)!==null&&Mn!==void 0?Mn:0;Ut.scrollToElement(Qt(Qt({},ft),{},{index:Ot-1,top:((cn=ft.top)!==null&&cn!==void 0?cn:0)-Yt}))}else{var dn,rn,ur=(dn=u.value)===null||dn===void 0?void 0:dn.$el,sr=ur==null||(rn=ur.children)===null||rn===void 0?void 0:rn[Ot];if(sr){var jr,Hr,Qo=sr.offsetTop,el=H.value.scrollTop,Vi=Qo-el-((jr=ft.top)!==null&&jr!==void 0?jr:0);H.value.scrollBy({top:Vi,behavior:(Hr=ft.behavior)!==null&&Hr!==void 0?Hr:"auto"})}}};return n.expose({refreshTable:X,scrollColumnIntoView:Rr,scrollToElement:Bi}),function(){var st,ft,Ot,nn,Mn,Jt,cn;if(!x.value)return M("div",{ref:l},null);var Yt=nt.value?Xe.value:t.data,dn=(E==null?void 0:E.value.leafColumns)||t.columns,rn=(st=t.allowResizeColumnWidth)!==null&&st!==void 0?st:t.resizable;rn&&t.tableLayout==="auto"&&Et.warn("Table","table-layout can not be `auto`, cause you are using column resizable, set `table-layout: fixed` please.");var ur=t.tableLayout==="fixed"&&W.value?"100px":void 0,sr=function(){var al=arguments.length>0&&arguments[0]!==void 0?arguments[0]:!0;return M("colgroup",null,[dn.map(function(Ur){var ol={width:Co((al||rn?V.value[Ur.colKey]:void 0)||Ur.width)||ur};return Ur.minWidth&&(ol.minWidth=Co(Ur.minWidth)),!ol.width&&!Ur.minWidth&&t.tableLayout==="fixed"&&(ol.minWidth="80px"),M("col",{key:Ur.colKey,style:ol},null)})])},jr=function(){if(t.showHeader===!1)return null;var al=Or(bl(t.headerAffixedTop),{onFixedChange:Xt});return!!(Ut.isVirtualScroll.value||t.headerAffixedTop)&&(t.headerAffixedTop?M(hl,Te({ref:I,offsetTop:0},al.value),zv(tl)?tl:{default:function(){return[tl]}}):N.value&&tl)},Hr=function(){return M(hl,Te({offsetBottom:0},bl(t.horizontalScrollAffixedBottom),{style:{marginTop:"-".concat(B.value*2,"px")},ref:R}),{default:function(){return[M("div",{ref:Lt,class:["scrollbar",y.obviousScrollbar],style:{width:"".concat(U.value,"px"),overflow:"auto",opacity:Number(de.value)}},[M("div",{style:{width:"".concat(q.value,"px"),height:"5px"}},null)])]}})},Qo={isFixedHeader:N.value,rowAndColFixedPosition:J.value,isMultipleHeader:A.value,bordered:t.bordered,maxHeight:t.maxHeight,height:t.height,spansAndLeafNodes:E.value,thList:T.value,thWidthList:V.value,resizable:t.resizable,columnResizeParams:lt,classPrefix:v,ellipsisOverlayClassName:D.value!=="medium"?f[D.value]:"",attach:t.attach,showColumnShadow:Y,thDraggable:t.thDraggable},el=Ma()<=11?4:0,Vi=W.value?B.value:0,eo=K((((ft=Ye.value)===null||ft===void 0?void 0:ft.getBoundingClientRect().height)||0)-el),Lm=setTimeout(function(){var Fr;eo.value=(((Fr=Ye.value)===null||Fr===void 0?void 0:Fr.getBoundingClientRect().height)||0)-el,clearTimeout(Lm)},0),Nm=w(function(){return eo.value-Vi}),Bm=t.headerAffixedTop?Number(Ee.value):1,Vm=w(function(){return{width:"".concat(U.value,"px"),height:"".concat(Nm.value,"px"),opacity:Bm}}),yc=t.bordered?1:0,zm=!!((t.headerAffixedTop||Ut.isVirtualScroll.value)&&U.value)&&M("div",{ref:Ye,style:{width:"".concat(U.value-yc,"px"),opacity:Number(Ee.value)},class:["scrollbar",G({},y.affixedHeaderElm,t.headerAffixedTop||Ut.isVirtualScroll.value)]},[M("table",{class:ye.value,style:Qt(Qt({},O.value),{},{width:"".concat(q.value,"px")})},[sr(!0),M(Mv,Qo,n.slots)])]),tl=M("div",{class:y.affixedHeaderWrap,style:Vm.value},[zm]),zi=W.value?B.value:0;t.bordered&&(zi+=1);var Km=!!(Ut.isVirtualScroll.value||t.footerAffixedBottom),Wm=((Ot=t.footData)===null||Ot===void 0?void 0:Ot.length)||t.footerSummary||n.slots.footerSummary,Hm=Or(bl(t.footerAffixedBottom),{onFixedChange:Xt}),Um=!!(Km&&Wm&&U.value)&&M(hl,Te({ref:$,class:y.affixedFooterWrap,offsetBottom:zi||0,style:{marginTop:"".concat(-1*(((nn=d.value)!==null&&nn!==void 0?nn:0)+zi),"px")}},Hm.value),{default:function(){return[M("div",{ref:gt,style:{width:"".concat(U.value-yc,"px"),opacity:Number(de.value)},class:["scrollbar",G({},y.affixedFooterElm,t.footerAffixedBottom||Ut.isVirtualScroll.value)]},[M("table",{class:ye.value,style:Qt(Qt({},O.value),{},{width:"".concat(q.value,"px")})},[sr(!0),M(Bv,{rowKey:t.rowKey,isFixedHeader:N.value,rowAndColFixedPosition:J.value,footData:t.footData,columns:E.value.leafColumns,rowAttributes:t.rowAttributes,rowClassName:t.rowClassName,thWidthList:V.value,footerSummary:t.footerSummary,rowspanAndColspanInFooter:t.rowspanAndColspanInFooter},n.slots)])])]}}),nl="translate(0, ".concat(Ut.scrollHeight.value+((Mn=d.value)!==null&&Mn!==void 0?Mn:0)+((Jt=eo.value)!==null&&Jt!==void 0?Jt:0),"px)"),qm={transform:nl,"-ms-transform":nl,"-moz-transform":nl,"-webkit-transform":nl},Gm=Vr(t,gm),Ym=Qt(Qt({classPrefix:v,ellipsisOverlayClassName:D.value!=="medium"?f[D.value]:"",rowAndColFixedPosition:J.value,showColumnShadow:Y,data:Yt,virtualConfig:Ut,columns:E.value.leafColumns,tableElm:l.value,tableWidth:U.value,isWidthOverflow:W.value,scroll:t.scroll,cellEmptyContent:t.cellEmptyContent,tableContentElm:H.value,handleRowMounted:Ut.handleRowMounted,renderExpandedRow:t.renderExpandedRow},Gm),{},{pagination:We.value,attach:t.attach,hoverRow:Zt.value,activeRow:Be.value,onRowClick:Ni}),Zm=M("div",{ref:H,class:y.content,style:Qt(Qt({},m.value),{},{overflowAnchor:"none"}),onScroll:br},[Ut.isVirtualScroll.value&&M("div",{class:p.cursor,style:qm},null),M("table",{ref:i,class:ye.value,style:Qt(Qt({},O.value),{},{width:t.resizable&&W.value&&q.value?"".concat(q.value,"px"):O.value.width})},[sr(!1),t.showHeader&&M(Mv,Qt(Qt({},Qo),{},{thWidthList:rn?V.value:{}}),n.slots),M(G$,Te({ref:u},Ym),n.slots),M(Bv,{rowKey:t.rowKey,isFixedHeader:N.value,rowAndColFixedPosition:J.value,footData:t.footData,columns:E.value.leafColumns,rowAttributes:t.rowAttributes,rowClassName:t.rowClassName,footerSummary:t.footerSummary,rowspanAndColspanInFooter:t.rowspanAndColspanInFooter,virtualScroll:Ut.isVirtualScroll.value},n.slots)])]),Xm=$e(t.loading)?t.loading:n.slots.loading,Jm=t.loading!==void 0&&M(Uo,Te({loading:!!t.loading,text:Xm,attach:l.value?function(){return l.value}:void 0,showOverlay:!0,size:"small"},t.loadingProps),null),bc=o("topContent"),Cc=o("bottomContent"),rl=M("div",{ref:Wt,class:y.paginationWrap,style:{opacity:Number(pe.value)}},[ht()]),Qm=!!Cc&&M("div",{ref:c,class:y.bottomContent},[Cc]);return M("div",{ref:l,tabindex:zt.value,class:se.value,onFocus:Ja,onBlur:pt},[!!bc&&M("div",{class:y.topContent},[bc]),jr(),Zm,Um,Jm,Qm,xe.value&&M("div",{class:y.scrollbarDivider,style:{right:"".concat(B.value,"px"),bottom:be.value?"".concat(be.value,"px"):void 0,height:"".concat((cn=H.value)===null||cn===void 0?void 0:cn.getBoundingClientRect().height,"px")}},null),t.horizontalScrollAffixedBottom&&Hr(),t.paginationAffixedBottom?M(hl,Te({offsetBottom:0},bl(t.paginationAffixedBottom),{ref:_}),zv(rl)?rl:{default:function(){return[rl]}}):rl,M("div",{ref:$t,class:y.resizeLine,style:Ae},null)])}}});/**
 * tdesign v1.20.11
 * (c) 2026 tdesign
 * @license MIT
 */var ym={asyncLoading:{type:[String,Function]},columnController:{type:Object},columnControllerVisible:{type:Boolean,default:void 0},defaultColumnControllerVisible:{type:Boolean,default:void 0},columns:{type:Array,default:function(){return[]}},displayColumns:{type:Array,default:void 0},defaultDisplayColumns:{type:Array},dragSort:{type:String,validator:function(t){return t?["row","row-handler","col","row-handler-col","drag-col"].includes(t):!0}},dragSortOptions:{type:Object},editableCellState:{type:Function},editableRowKeys:{type:Array},expandIcon:{type:[Boolean,Function],default:!0},expandOnRowClick:Boolean,expandedRow:{type:[String,Function]},expandedRowKeys:{type:Array,default:void 0},defaultExpandedRowKeys:{type:Array,default:function(){return[]}},filterIcon:{type:Function},filterRow:{type:[String,Function]},filterValue:{type:Object,default:void 0},defaultFilterValue:{type:Object},hideSortTips:Boolean,indeterminateSelectedRowKeys:{type:Array},multipleSort:Boolean,reserveSelectedRowOnPaginate:{type:Boolean,default:!0},rowSelectionAllowUncheck:Boolean,rowSelectionType:{type:String,validator:function(t){return t?["single","multiple"].includes(t):!0}},selectOnRowClick:Boolean,selectedRowKeys:{type:Array,default:void 0},defaultSelectedRowKeys:{type:Array,default:function(){return[]}},showSortColumnBgColor:Boolean,sort:{type:[Object,Array],default:void 0},defaultSort:{type:[Object,Array]},sortIcon:{type:Function},sortOnRowDraggable:Boolean,onAsyncLoadingClick:Function,onCellClick:Function,onChange:Function,onColumnChange:Function,onColumnControllerVisibleChange:Function,onDataChange:Function,onDisplayColumnsChange:Function,onDragSort:Function,onExpandChange:Function,onFilterChange:Function,onRowEdit:Function,onRowValidate:Function,onSelectChange:Function,onSortChange:Function,onValidate:Function};/**
 * tdesign v1.20.11
 * (c) 2026 tdesign
 * @license MIT
 */function Kv(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(e);t&&(r=r.filter(function(a){return Object.getOwnPropertyDescriptor(e,a).enumerable})),n.push.apply(n,r)}return n}function Wv(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?Kv(Object(n),!0).forEach(function(r){G(e,r,n[r])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):Kv(Object(n)).forEach(function(r){Object.defineProperty(e,r,Object.getOwnPropertyDescriptor(n,r))})}return e}var Q$=ae({name:"ColumnCheckboxGroup",props:{checkboxProps:Object,options:{type:Array,default:function(){return[]}},label:String,uniqueKey:String,value:Array,onChange:Function},setup:function(t){var n=Ke(t),r=n.checkboxProps,a=n.value,o=n.options,l=Se(),i=w(function(){var h=[];return o.value.forEach(function(y){if(_t(y)==="object"){if(y.disabled)return;y.value?h.push(y.value):typeof y.label=="string"&&h.push(y.label)}else h.push(y)}),h}),u=w(function(){return ia(i.value,a.value)}),c=w(function(){var h=u.value.length;return!!(h&&i.value.length===h)}),d=w(function(){var h=u.value.length;return!!(h<i.value.length&&h)}),s=function(y,g){var b={e:g.e,type:"check",current:void 0,option:void 0};if(y){var C,f=_e(new Set(a.value.concat(i.value)));(C=t.onChange)===null||C===void 0||C.call(t,f,b)}else{var m,O=a.value.filter(function(k){return!i.value.includes(k)});(m=t.onChange)===null||m===void 0||m.call(t,O,Wv(Wv({},b),{},{type:"uncheck"}))}},v=function(y,g){var b;(b=t.onChange)===null||b===void 0||b.call(t,y,g)},p=w(function(){return["".concat(l.value,"-table__column-controller-item"),G({},"".concat(l.value,"-table__").concat(t.uniqueKey),t.uniqueKey)]});return function(){return M("div",{class:p.value},[M("div",{class:"".concat(l.value,"-table__column-controller-block")},[M(ei,{indeterminate:d.value,checked:c.value,onChange:s,disabled:!i.value.length},{default:function(){return[t.label]}})]),M("div",{class:"".concat(l.value,"-table__column-controller-block")},[M(Gp,Te({options:o.value},r.value,{modelValue:a.value,onChange:v}),null)])])}}});/**
 * tdesign v1.20.11
 * (c) 2026 tdesign
 * @license MIT
 */function Hv(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(e);t&&(r=r.filter(function(a){return Object.getOwnPropertyDescriptor(e,a).enumerable})),n.push.apply(n,r)}return n}function ru(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?Hv(Object(n),!0).forEach(function(r){G(e,r,n[r])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):Hv(Object(n)).forEach(function(r){Object.defineProperty(e,r,Object.getOwnPropertyDescriptor(n,r))})}return e}function is(e){for(var t=arguments.length>1&&arguments[1]!==void 0?arguments[1]:new Set,n=0,r=e.length;n<r;n++){var a,o=e[n];(a=o.children)!==null&&a!==void 0&&a.length?is(o.children,t):o.colKey&&t.add(o.colKey)}return t}function eR(e,t){var n=At("table",e.locale),r=n.classPrefix,a=n.globalConfig,o=Sn({SettingIcon:sA}),l=o.SettingIcon,i=Ke(e),u=i.columns,c=i.columnController,d=i.displayColumns,s=i.columnControllerVisible,v=i.onDisplayColumnsChange,p=K(null),h=wt(),y=w(function(){var D,S=(((D=c.value)===null||D===void 0?void 0:D.fields)||_e(is(u.value))).filter(function(x){return x});return new Set(S)}),g=_e(is(u.value)),b=hn(d,e.defaultDisplayColumns||g,v,"displayColumns"),C=Oe(b,2),f=C[0],m=C[1],O=K(d.value||e.defaultDisplayColumns||g),k=w(function(){var D;if((D=c.value)!==null&&D!==void 0&&(D=D.groupColumns)!==null&&D!==void 0&&D.length)return F(u.value);var S={label:a.value.selectAllText,options:A(u.value)};return[S]});fe([d],function(D){var S=Oe(D,1),x=S[0];O.value=x||e.defaultDisplayColumns||g});function P(D,S){return{label:function(){return Mi(t.slots,D,S)},value:D.colKey,disabled:!y.value.has(D.colKey)}}function F(D){var S,x=(S=c.value)===null||S===void 0?void 0:S.groupColumns;if(!(x!=null&&x.length))return[];var _=[],R=function($){for(var L=0,B=$.length;L<B;L++){for(var U,q=$[L],H=P(q,L),N=0,W=x.length;N<W;N++){var z,V=x[N];V.columns.includes(q.colKey)&&((z=_[N])!==null&&z!==void 0&&(z=z.options)!==null&&z!==void 0&&z.length?_[N].options.push(H):_[N]=ru(ru({},x[N]),{},{options:[H]}))}(U=q.children)!==null&&U!==void 0&&U.length&&R(q.children)}};return R(D),_}function A(D){var S,x=arguments.length>1&&arguments[1]!==void 0?arguments[1]:[];if((S=c.value)!==null&&S!==void 0&&(S=S.groupColumns)!==null&&S!==void 0&&S.length)return[];for(var _=0,R=D.length;_<R;_++){var I,$=D[_];(I=$.children)!==null&&I!==void 0&&I.length?A($.children,x):$.colKey&&x.push(P($,_))}return x}var E=function(S,x){var _;O.value=S;var R={columns:S,type:x.type,currentColumn:fm(u.value,String(x.current)),e:x.e};(_=e.onColumnChange)===null||_===void 0||_.call(e,R)},T=function(){var S;if(s.value!==void 0){var x;(x=e.onColumnControllerVisibleChange)===null||x===void 0||x.call(e,!0,{trigger:"open"}),t.emit("update:columnControllerVisible",!0)}if(p.value){p.value.show();return}p.value=Wa.confirm(ru({header:a.value.columnConfigTitleText,body:function(){var R,I=((R=c.value)===null||R===void 0?void 0:R.displayType)==="fixed-width"?"fixed":"auto",$=c.value||{},L=$.columnControllerTopContent,B=$.columnControllerBottomContent,U=M("div",{class:["".concat(r.value,"-table__column-controller"),"".concat(r.value,"-table__column-controller--").concat(I)]},[M("div",{class:"".concat(r.value,"-table__column-controller-body")},[$e(L)?L(ot):h("columnControllerTopContent"),a.value.columnConfigDescriptionText&&M("p",{class:"".concat(r.value,"-table__column-controller-desc")},[a.value.columnConfigDescriptionText]),k.value.map(function(q,H){var N,W,z=(N=c.value)!==null&&N!==void 0&&(N=N.groupColumns)!==null&&N!==void 0&&N.length?String(q.value||H):void 0;return M(Q$,{key:q.value||H,uniqueKey:z,value:O.value,label:q.label,options:q.options,onChange:E,checkboxProps:(W=c.value)===null||W===void 0?void 0:W.checkboxProps},null)}),$e(B)?B(ot):h("columnControllerBottomContent")])]);return U},confirmBtn:a.value.confirmText,cancelBtn:a.value.cancelText,width:612,onConfirm:function(){if(m(_e(O.value)),s.value===void 0)p.value.hide();else{var R;(R=e.onColumnControllerVisibleChange)===null||R===void 0||R.call(e,!1,{trigger:"confirm"}),t.emit("update:columnControllerVisible",!1)}},onClose:function(){if(O.value=f.value,s.value===void 0)p.value.hide();else{var R;(R=e.onColumnControllerVisibleChange)===null||R===void 0||R.call(e,!1,{trigger:"cancel"}),t.emit("update:columnControllerVisible",!1)}}},(S=c.value)===null||S===void 0?void 0:S.dialogProps))};fe([s],function(D,S){var x=Oe(D,1),_=x[0],R=Oe(S,1),I=R[0];_!==void 0&&_!==I&&(p.value?_?p.value.show():p.value.hide():_&&T())},{immediate:!0});var j=function(){var S,x=!!(c.value&&Object.keys(c.value).length),_=x?c.value.placement||"top-right":"";if(x&&c.value.hideTriggerButton)return null;var R=["".concat(r.value,"-table__column-controller-trigger"),G({},"".concat(r.value,"-align-").concat(_),!!_)];return M("div",{class:R},[M(on,Te({theme:"default",variant:"outline",onClick:T,content:a.value.columnConfigButtonText},(S=e.columnController)===null||S===void 0?void 0:S.buttonProps),{icon:function(){return M(l,null,null)}})])};return{tDisplayColumns:f,columnCheckboxKeys:O,renderColumnController:j}}/**
 * tdesign v1.20.11
 * (c) 2026 tdesign
 * @license MIT
 */function tR(e,t){var n=Ke(e),r=n.expandedRowKeys,a=n.onExpandChange,o=wt(),l=At("table",e.locale),i=l.t,u=l.globalConfig,c=Sn({ChevronRightCircleIcon:$P}),d=c.ChevronRightCircleIcon,s=En(),v=s.tableExpandClasses,p=s.positiveRotate90,h=s.tableFullRowClasses,y=hn(r,e.defaultExpandedRowKeys||[],a,"expandedRowKeys"),g=Oe(y,2),b=g[0],C=g[1],f=w(function(){return!!(e.expandedRow||t.slots.expandedRow||t.slots["expanded-row"])}),m=w(function(){return e.expandIcon!==!1&&f.value}),O=w(function(){var j;return((j=e.columns)===null||j===void 0||(j=j[0])===null||j===void 0?void 0:j.fixed)==="left"}),k=function(D){var S;if(!f.value)return null;var x=D.row,_=D.rowKey,R=ue(x,_||"id");return v[(S=b.value)!==null&&S!==void 0&&S.includes(R)?"rowExpanded":"rowFolded"]},P=function(D,S){e.expandOnRowClick&&D.stopPropagation();var x=ue(S,e.rowKey||"id"),_=b.value.indexOf(x),R=_e(b.value);_!==-1?R.splice(_,1):R.push(x),C(R,{expandedRowData:e.data.filter(function(I){return R.includes(ue(I,e.rowKey||"id"))}),currentRowData:S})},F=function(D,S){var x=S.row,_=S.rowIndex,R=ue(x,e.rowKey||"id"),I=b.value.includes(R),$=o("expandIcon",{defaultNode:i(u.value.expandIcon)||M(d,null,null),params:{row:x,index:_}});if(!$)return null;var L=[v.iconBox,v[I?"expanded":"collapsed"],G({},p,I)];return M("span",{class:L,onClick:function(U){return P(U,x)}},[$])},A=function(){var D={colKey:"__EXPAND_ROW_ICON_COLUMN__",width:46,className:v.iconCell,fixed:O.value?"left":void 0,cell:F,stopPropagation:!0};return D},E=function(D){var S=ue(D.row,e.rowKey||"id");if(!b.value||!b.value.includes(S))return null;var x=D.isWidthOverflow&&e.columns.find(function(_){return _.fixed==="left"});return M("tr",{key:"expand_".concat(S),class:[v.row,G({},h.base,x)]},[M("td",{colspan:D.columns.length},[M("div",{class:[v.rowInner,G({},h.innerFullRow,x)],style:x?{width:"".concat(D.tableWidth,"px")}:{}},[M("div",{class:h.innerFullElement},[o("expandedRow",{params:D})])])])])},T=function(D){P(D.e,D.row)};return{showExpandedRow:f,showExpandIconColumn:m,getExpandColumn:A,renderExpandedRow:E,onInnerExpandRowClick:T,getExpandedRowClass:k}}/**
 * tdesign v1.20.11
 * (c) 2026 tdesign
 * @license MIT
 */function us(e,t,n){if(!e)return!1;var r=$e(e.disabled)?e.disabled({row:t,rowIndex:n}):e.disabled;return e.checkProps&&($e(e.checkProps)?r=r||e.checkProps({row:t,rowIndex:n}).disabled:e.checkProps==="object"&&(r=r||e.checkProps.disabled)),!!r}function nR(e,t,n){for(var r={},a=0,o=t.length;a<o;a++){var l=ue(t[a],n);e.includes(l)&&(r[l]=!0)}return r}function ri(e,t){for(var n=0,r=e.length;n<r;n++){var a;if(e[n].colKey===t)return e[n];if((a=e[n].children)!==null&&a!==void 0&&a.length){var o=ri(e[n].children,t);if(o)return o}}return null}function Uv(e,t){for(var n=0,r=e.length;n<r;n++){var a;if(e[n].colKey===t)return n;if((a=e[n].children)!==null&&a!==void 0&&a.length){var o=ri(e[n].children,t);if(o)return n}}return-1}function bm(e){for(var t=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},n=0,r=e.length;n<r;n++){var a,o=e[n];o.filter&&"resetValue"in o.filter&&(t[o.colKey]=o.filter.resetValue),(a=o.children)!==null&&a!==void 0&&a.length&&bm(o.children,t)}return t}/**
 * tdesign v1.20.11
 * (c) 2026 tdesign
 * @license MIT
 */function qv(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(e);t&&(r=r.filter(function(a){return Object.getOwnPropertyDescriptor(e,a).enumerable})),n.push.apply(n,r)}return n}function wl(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?qv(Object(n),!0).forEach(function(r){G(e,r,n[r])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):qv(Object(n)).forEach(function(r){Object.defineProperty(e,r,Object.getOwnPropertyDescriptor(n,r))})}return e}function rR(e,t){var n=Ke(e),r=n.selectedRowKeys,a=n.columns,o=n.rowKey,l=n.data,i=n.reserveSelectedRowOnPaginate,u=n.pagination,c=n.disableDataPage,d=n.onSelectChange,s=K(ls(l.value,u.value,c.value)),v=K(),p=hn(r,e.defaultSelectedRowKeys||[],d,"selectedRowKeys"),h=Oe(p,2),y=h[0],g=h[1],b=K(new Map),C=w(function(){return e.columns.find(function($){var L=$.type;return["multiple","single"].includes(L)})}),f=w(function(){var $;return e.rowSelectionType||(($=C.value)===null||$===void 0?void 0:$.type)||"single"}),m=w(function(){var $=i.value?l.value:s.value;return $.filter(function(L,B){return!F(L,B)})}),O=w(function(){return ia(y.value,m.value.map(function($){return ue($,e.rowKey||"id")}))}),k=w(function(){var $,L;if(e.rowSelectionAllowUncheck)return!0;var B=f.value==="single";return!B||!(($=C.value)!==null&&$!==void 0&&$.checkProps)||!("allowUncheck"in((L=C.value)===null||L===void 0?void 0:L.checkProps))?!1:C.value.checkProps.allowUncheck});fe([l,a,y,C,o],function(){var $,L=function(W){return C.value.disabled(W)?t.disabled:""},B=($=C.value)!==null&&$!==void 0&&$.disabled?L:void 0,U=new Set(y.value),q=function(W){var z=W.row,V=ue(z,e.rowKey||"id");return U.has(V)?t.selected:""},H=U.size?q:void 0;v.value=[B,H]},{immediate:!0});var P=function(){s.value=ls(l.value,u.value,c.value)};fe([l,function(){var $;return($=u.value)===null||$===void 0?void 0:$.current},function(){var $;return($=u.value)===null||$===void 0?void 0:$.pageSize},c],function(){P()});function F($,L){return us(C.value,$,L)}function A(){return function(){var $=O.value.length>0&&O.value.length<m.value.length,L=m.value.length!==0&&O.value.length===m.value.length;return M(ei,{checked:L,indeterminate:$,disabled:!m.value.length,onChange:D},null)}}function E($){var L=$.col,B=$.row,U=$.rowIndex,q=$e(L.disabled)?L.disabled({row:B,rowIndex:U}):L.disabled,H=$e(L.checkProps)?L.checkProps({row:B,rowIndex:U}):L.checkProps;return{disabled:q||(H==null?void 0:H.disabled),checkProps:H}}function T($){var L=$.col,B=$.row,U=B===void 0?{}:B,q=y.value.includes(ue(U,e.rowKey||"id")),H=E($),N=H.disabled,W=H.checkProps,z=wl(wl({checked:q,disabled:N},W),{},{onClick:function(ee){if(_t(ee)==="object"&&"e"in ee){var X;(X=ee.e)===null||X===void 0||X.stopPropagation()}else ee==null||ee.stopPropagation()},onChange:function(){return j(U)}});if(L.type==="single")return M(g$,z,null);if(L.type==="multiple"){var V,Y=(V=e.indeterminateSelectedRowKeys)!==null&&V!==void 0&&V.length?e.indeterminateSelectedRowKeys.includes(ue(U,e.rowKey)):!1;return M(ei,Te({indeterminate:Y},z),null)}return null}function j(){var $=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{},L=_e(y.value),B=e.rowKey||"id",U=ue($,B),q=L.indexOf(U),H=q!==-1;if(f.value==="multiple")H?L.splice(q,1):L.push(U);else if(f.value==="single")L=H&&k.value?[]:[U];else{Et.warn("Table","`column.type` must be one of `multiple` and `single`");return}g(L,{selectedRowData:L.map(function(N){return b.value.get(N)}),currentRowKey:U,currentRowData:$,type:H?"uncheck":"check"})}function D($){var L,B=e.rowKey||"id",U=m.value.map(function(N){return ue(N,B)}),q=((L=r.value)===null||L===void 0?void 0:L.filter(function(N){return!U.includes(N)}))||[],H=$?[].concat(_e(q),_e(U)):_e(q);g(H,{selectedRowData:$?H.map(function(N){return b.value.get(N)}):[],type:$?"check":"uncheck",currentRowKey:"CHECK_ALL_BOX"})}function S($){var L=["multiple","single"].includes($.type);return L?wl(wl({},$),{},{width:$.width||64,className:[t.checkCell,$.className],cell:function(U,q){return T(q)},title:$.type==="multiple"?A():$.title}):$}var x=function(L){var B=L.row,U=L.index,q=e.columns.findIndex(function(W){return W.colKey==="row-select"}),H=!1;if(q!==-1){var N;H=(N=E({row:B,rowIndex:U,col:e.columns[q]}))===null||N===void 0?void 0:N.disabled}H||j(B)};fe([l,o],function(){for(var $=0,L=l.value.length;$<L;$++)b.value.set(ue(l.value[$],o.value||"id"),l.value[$])},{immediate:!0});var _=w(function(){return!!(C.value||e.selectOnRowClick||e.selectedRowKeys)}),R=function(){g([],{selectedRowData:[],currentRowKey:void 0,currentRowData:void 0,type:"uncheck"})},I=function(L){var B=L.activeRowList,U=L.action;if(_.value){if(U==="clear"){R();return}if(U==="select-all"){D(!0);return}if(f.value==="single"){U==="space-one-selection"&&j(B[0].row);return}var q=B.filter(function(J){var ee=J.row,X=J.rowIndex;return!E({row:ee,rowIndex:X,col:C.value}).disabled});if(q.length){var H=q.map(function(J){var ee=J.row;return ue(ee,e.rowKey)}),N=ia(y.value,H),W=N.length!==H.length,z=y.value.filter(function(J){return!H.includes(J)}),V=W?_e(new Set(y.value.concat(H))):z,Y=U==="space-one-selection"?B[0].row:void 0;g(V,{selectedRowData:B,currentRowKey:ue(Y,e.rowKey),currentRowData:Y,type:W?"check":"uncheck"})}}};return{selectColumn:C,showRowSelect:_,selectedRowClassNames:v,currentPaginateData:s,setTSelectedRowKeys:g,formatToRowSelectColumn:S,onInnerSelectRowClick:x,handleRowSelectWithAreaSelection:I}}/**
 * tdesign v1.20.11
 * (c) 2026 tdesign
 * @license MIT
 */function aR(e){return typeof e=="function"||Object.prototype.toString.call(e)==="[object Object]"&&!sn(e)}var oR=ae({name:"TSorterButton",props:{sortType:{type:String,default:"all"},sortOrder:{type:String,default:function(){return""}},locale:Object,sortIcon:Function,tooltipProps:Object,hideSortTips:Boolean},emits:["sort-icon-click"],setup:function(t,n){var r=En(),a=r.tableSortClasses,o=r.negativeRotate180,l=Xa(),i=At("table",t.locale),u=i.t,c=i.globalConfig,d=Sn({ChevronDownIcon:Ys}),s=d.ChevronDownIcon,v=w(function(){return t.sortType==="all"?["asc","desc"]:[t.sortType]}),p=function(g,b){n.emit("sort-icon-click",g,{descending:b==="desc"})},h=function(g,b){var C=u(c.value.sortIcon)||M(s,null,null),f=l("sortIcon",C),m=[b,a.sortIcon,a.iconDirection[g],G({},o,g==="asc")];return M("span",{class:m,onClick:function(k){return p(k,g)}},[f])};return function(){var y=[a.trigger,G({},a.doubleIcon,v.value.length>1)],g={asc:c.value.sortAscendingOperationText,desc:c.value.sortDescendingOperationText},b=v.value.map(function(C){var f,m,O=C===t.sortOrder?a.iconActive:a.iconDefault,k=c.value.sortCancelOperationText,P=C===t.sortOrder?k:g[C];return((m=t.hideSortTips)!==null&&m!==void 0?m:c.value.hideSortTips)?h(C,O):M(Ti,Te({content:P,placement:"right",showArrow:!1,class:a.iconDirection[C]},t.tooltipProps),aR(f=h(C,O))?f:{default:function(){return[f]}})});return M("div",{class:y},[b])}}});/**
 * tdesign v1.20.11
 * (c) 2026 tdesign
 * @license MIT
 */function Gv(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(e);t&&(r=r.filter(function(a){return Object.getOwnPropertyDescriptor(e,a).enumerable})),n.push.apply(n,r)}return n}function lR(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?Gv(Object(n),!0).forEach(function(r){G(e,r,n[r])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):Gv(Object(n)).forEach(function(r){Object.defineProperty(e,r,Object.getOwnPropertyDescriptor(n,r))})}return e}function iR(e,t){var n=t.slots,r=Ke(e),a=r.sort,o=r.data,l=r.onSortChange,i=r.onDataChange,u=K(),c=hn(a,e.defaultSort,l,"sort"),d=Oe(c,2),s=d[0],v=d[1],p=hn(o,[],i,"data"),h=Oe(p,2),y=h[0],g=h[1],b=w(function(){return k(e.columns)}),C=K(),f=!1,m=w(function(){var S=s.value;return S?vt(S)?S:[S]:[]}),O=w(function(){var S={};return m.value.forEach(function(x,_){var R=x.sortBy;S[R]=lR({index:_},x)}),S});function k(S){for(var x=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},_=0,R=S.length;_<R;_++){var I,$=S[_];$e($.sorter)&&(x[$.colKey]=$.sorter),(I=$.children)!==null&&I!==void 0&&I.length&&k($.children,x)}return x}function P(S){var x=S;if(Object.keys(b.value).length){u.value||(u.value=y.value);var _=!x||x instanceof Array&&!x.length,R=!(x instanceof Array)&&!(x!=null&&x.sortBy);if(_||R)return f=!0,g(u.value,{trigger:"sort"}),u.value;var I=x instanceof Array?x:[x],$=y.value.slice().sort(function(L,B){for(var U=0,q=0,H=I.length;q<H;q++){var N=I[q],W=b.value[N.sortBy];if(U===0&&W)U=N.descending?W(B,L):W(L,B);else break}return U});if(JSON.stringify($)!==JSON.stringify(y.value))return f=!0,g($,{trigger:"sort"}),$}}function F(S,x){var _,R;if(e.multipleSort)R=T(S,x);else{var I=s.value instanceof Array?s.value[0]:s.value;R=E(S,I,x)}var $=P(R),L=$||y.value,B=L;v(R,{currentDataSource:B,col:S}),(_=e.onChange)===null||_===void 0||_.call(e,{sorter:R},{currentData:L,trigger:"sorter"}),C.value=R}function A(S){if(S!==void 0)return S?"desc":"asc"}function E(S,x,_){if(!(x&&x.sortBy===S.colKey&&x.descending===_.descending))return{sortBy:S.colKey,descending:_.descending}}function T(S,x){Array.isArray(s.value)||(s.value=s.value?[s.value]:[]);for(var _=s.value,R=S.colKey,I=_e(_),$=0,L=_.length;$<L;$++)if(_[$].sortBy===R){var B=E(S,_[$],x);return B?I[$]=B:I.splice($,1),I}return I.push({sortBy:R,descending:x.descending}),I}function j(S){var x,_=S.col;if(!_.sorter)return null;var R={sortType:_.sortType,sortOrder:A((x=O.value[_.colKey])===null||x===void 0?void 0:x.descending),sortIcon:e.sortIcon,hideSortTips:e.hideSortTips,locale:e.locale};return M(oR,Te(R,{onSortIconClick:function($,L){return F(_,L)}}),{sortIcon:n.sortIcon})}var D=function(x,_){var R=vt(x)?x:[x],I=vt(_)?_:[_];if(R.length&&!_)return!1;for(var $=function(){var H=R[B],N=I.find(function(W){return W.sortBy===H.sortBy});return N?{v:H.descending===N.descending}:{v:!1}},L,B=0,U=R.length;B<U;B++)if(L=$(),L)return L.v};return fe(function(){return[s,e.data]},function(){!s.value||!Object.keys(s.value).length||!y.value.length||D(s.value,C.value)||P(s.value)},{immediate:!0}),fe(function(){return e.data},function(S){if(f){f=!1;return}u.value=S}),{renderSortIcon:j}}/**
 * tdesign v1.20.11
 * (c) 2026 tdesign
 * @license MIT
 */function Yv(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(e);t&&(r=r.filter(function(a){return Object.getOwnPropertyDescriptor(e,a).enumerable})),n.push.apply(n,r)}return n}function _l(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?Yv(Object(n),!0).forEach(function(r){G(e,r,n[r])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):Yv(Object(n)).forEach(function(r){Object.defineProperty(e,r,Object.getOwnPropertyDescriptor(n,r))})}return e}var uR=ae({name:"TableFilterController",props:{locale:Object,column:Object,colIndex:Number,tFilterValue:Object,innerFilterValue:Object,tableFilterClasses:Object,isFocusClass:String,primaryTableElement:{},popupProps:Object,attach:[String,Function],onVisibleChange:Function,onInnerFilterChange:Function,filterIcon:[Function]},emits:["inner-filter-change","reset","confirm"],setup:function(t,n){var r=K(null),a=Xa(),o=At("table",t.locale),l=o.t,i=o.globalConfig,u=Sn({FilterIcon:YP}),c=u.FilterIcon,d=K(!1),s=function(b){var C;d.value=b,(C=t.onVisibleChange)===null||C===void 0||C.call(t,b)},v=function(b,C,f){if(!f)return null;var m=!!f.setup;if($e(b.filter.component)&&!m)return b.filter.component(function(k,P){var F=_t(P)==="object"&&"attrs"in P?P.attrs:{};return ot(k,{props:_l(_l({},C),F)})});var O=b.filter||{};return M(f,Te({class:O.classNames,style:O.style},O.attrs,C),null)},p=function(b){var C,f,m,O=["single","multiple","input"];if((C=b.filter)!==null&&C!==void 0&&C.type&&!O.includes(b.filter.type)){console.error("TDesign Table Error: column.filter.type must be the following: ".concat(JSON.stringify(O)));return}var k=t.innerFilterValue,P=k===void 0?{}:k,F={single:p$,multiple:Gp,input:Ii}[b.filter.type]||b.filter.component;if(!(!F&&!b.filter.component)){var A=_l(_l({options:["single","multiple"].includes(b.filter.type)?(f=b.filter)===null||f===void 0?void 0:f.list:void 0},(m=b.filter)===null||m===void 0?void 0:m.props),{},{onChange:function(T,j){var D,S;if(n.emit("inner-filter-change",T,b),(D=b.filter.props)!==null&&D!==void 0&&D.onChange){var x,_;(x=(_=b.filter.props).onChange)===null||x===void 0||x.call(_,T,j)}(S=b.filter)!==null&&S!==void 0&&(S=S.confirmEvents)!==null&&S!==void 0&&S.includes("onChange")&&(d.value=!1)}});return b.colKey&&P&&b.colKey in P&&(A.value=P==null?void 0:P[b.colKey]),b.filter.confirmEvents&&b.filter.confirmEvents.forEach(function(E){E!=="onChange"&&(A[E]=function(){n.emit("confirm",b),d.value=!1})}),M("div",{class:t.tableFilterClasses.contentInner},[v(b,A,F)])}},h=function(b){if(b.filter.showConfirmAndReset)return M("div",{class:t.tableFilterClasses.bottomButtons},[M(on,{theme:"default",size:"small",onClick:function(){n.emit("reset",b),d.value=!1}},{default:function(){return[i.value.resetText]}}),M(on,{theme:"primary",size:"small",onClick:function(){n.emit("confirm",b),d.value=!1}},{default:function(){return[i.value.confirmText]}})])},y=function(){return M("div",{class:t.tableFilterClasses.popupContent},[p(t.column),h(t.column)])};return function(){var g;if(!t.column.filter||t.column.filter&&!Object.keys(t.column.filter).length)return null;var b=l(i.value.filterIcon)||M(c,null,null),C=(g=t.tFilterValue)===null||g===void 0?void 0:g[t.column.colKey],f=_t(C)==="object"&&!Bg(C),m=![null,void 0,""].includes(C)&&_t(C)!=="object";return M(oc,Te({attach:t.attach||(t.primaryTableElement?function(){return t.primaryTableElement}:void 0),visible:d.value,destroyOnClose:!0,trigger:"click",placement:"bottom-right",showArrow:!0,overlayClassName:t.tableFilterClasses.popup,onVisibleChange:function(k){return s(k)},class:[t.tableFilterClasses.icon,G({},t.isFocusClass,f||m)],content:y},t.popupProps),{default:function(){return[M("div",{ref:r},[a("filterIcon",{defaultNode:b,params:{col:t.column,colIndex:t.colIndex}})])]}})}}});/**
 * tdesign v1.20.11
 * (c) 2026 tdesign
 * @license MIT
 */function Zv(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(e);t&&(r=r.filter(function(a){return Object.getOwnPropertyDescriptor(e,a).enumerable})),n.push.apply(n,r)}return n}function xl(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?Zv(Object(n),!0).forEach(function(r){G(e,r,n[r])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):Zv(Object(n)).forEach(function(r){Object.defineProperty(e,r,Object.getOwnPropertyDescriptor(n,r))})}return e}function Cm(e){var t=e instanceof Array&&e.length,n=_t(e)==="object"&&!(e instanceof Array),r=e!==null&&n&&Object.keys(e).length;return t||r||!["null","","undefined"].includes(String(e))}function sR(e){var t={};return Object.keys(e).forEach(function(n){var r=e[n];Cm(r)&&(t[n]=r)}),t}function cR(e,t){var n=K(null),r=At("table",e.locale),a=r.t,o=r.globalConfig,l=Xa(),i=Ke(e),u=i.filterValue,c=i.columns,d=i.onFilterChange,s=En(),v=s.tableFilterClasses,p=s.isFocusClass,h=K(),y=hn(u,e.defaultFilterValue,d,"filterValue"),g=Oe(y,2),b=g[0],C=g[1],f=K(b.value),m=w(function(){var _=sR(b.value||{});return!b.value||!Object.keys(_).length});fe([b],function(_){var R=Oe(_,1),I=R[0];f.value=I});function O(){var _,R;if(m.value)return null;var I=M("div",{class:v.result},[M("span",null,[a(o.value.searchResultText,{result:k(),count:((_=e.pagination)===null||_===void 0?void 0:_.total)||((R=e.data)===null||R===void 0?void 0:R.length)})]),M(on,{theme:"primary",variant:"text",onClick:T},{default:function(){return[o.value.clearFilterResultButtonText]}})]),$=l("filterRow");return e.filterRow&&!$||e.filterRow===null?null:M("div",{class:v.inner},[$||I])}function k(){var _=[],R=[];return P(e.columns,R),R.filter(function(I){return I.filter}).forEach(function(I,$){var L=b.value[I.colKey];if(I.filter.list&&!["null"].includes(String(L))){var B=L instanceof Array?L:[L],U=[];I.filter.list.forEach(function(z){B.includes(z.value)&&U.push(z.label)}),L=U.join()}if(Cm(L)){var q,H,N=$e((q=I.filter)===null||q===void 0?void 0:q.label)?I.filter.label(ot):(H=I.filter)===null||H===void 0?void 0:H.label,W=Mi(t.slots,I,$);_.push("".concat(N||W,"：").concat(L))}}),_.join("；")}function P(_,R){_.forEach(function(I){I.children&&P(I.children,R),R.push(I)})}function F(_,R){var I=xl(xl({},f.value),{},G({},R.colKey,_));f.value=I,R.filter.showConfirmAndReset||A(I,"filter-change",R)}function A(_,R,I){var $;C(_,{col:I,trigger:R}),($=e.onChange)===null||$===void 0||$.call(e,{filter:_},{trigger:"filter"})}function E(_){var R,I,$=xl(xl({},b.value),{},G({},_.colKey,(R=(I=_.filter.resetValue)!==null&&I!==void 0?I:{single:"",multiple:[],input:""}[_.filter.type])!==null&&R!==void 0?R:""));A($,"reset",_)}function T(){var _=bm(c.value);A(_,"clear",void 0)}function j(_){A(f.value,"confirm",_)}function D(_){var R,I=_.col,$=_.colIndex;return M(uR,{column:I,colIndex:$,filterIcon:e.filterIcon,tFilterValue:b.value,innerFilterValue:f.value,tableFilterClasses:v,isFocusClass:p,popupProps:I.filter.popupProps,attach:e.attach,locale:e.locale,onInnerFilterChange:F,onReset:E,onConfirm:j,primaryTableElement:(R=n.value)===null||R===void 0?void 0:R.$el,onVisibleChange:x},{filterIcon:t.slots.filterIcon})}function S(_){n.value=_}function x(_){_&&!h.value&&(h.value=!_)}return{hasEmptyCondition:m,isTableOverflowHidden:h,renderFilterIcon:D,renderFirstFilterRow:O,setFilterPrimaryTableRef:S}}/**!
 * Sortable 1.15.7
 * @author	RubaXa   <trash@rubaxa.org>
 * @author	owenm    <owen23355@gmail.com>
 * @license MIT
 */function dR(e,t,n){return(t=gR(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function Ar(){return Ar=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var r in n)({}).hasOwnProperty.call(n,r)&&(e[r]=n[r])}return e},Ar.apply(null,arguments)}function Xv(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(e);t&&(r=r.filter(function(a){return Object.getOwnPropertyDescriptor(e,a).enumerable})),n.push.apply(n,r)}return n}function gr(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?Xv(Object(n),!0).forEach(function(r){dR(e,r,n[r])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):Xv(Object(n)).forEach(function(r){Object.defineProperty(e,r,Object.getOwnPropertyDescriptor(n,r))})}return e}function fR(e,t){if(e==null)return{};var n,r,a=vR(e,t);if(Object.getOwnPropertySymbols){var o=Object.getOwnPropertySymbols(e);for(r=0;r<o.length;r++)n=o[r],t.indexOf(n)===-1&&{}.propertyIsEnumerable.call(e,n)&&(a[n]=e[n])}return a}function vR(e,t){if(e==null)return{};var n={};for(var r in e)if({}.hasOwnProperty.call(e,r)){if(t.indexOf(r)!==-1)continue;n[r]=e[r]}return n}function hR(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var r=n.call(e,t);if(typeof r!="object")return r;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}function gR(e){var t=hR(e,"string");return typeof t=="symbol"?t:t+""}function ss(e){"@babel/helpers - typeof";return ss=typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?function(t){return typeof t}:function(t){return t&&typeof Symbol=="function"&&t.constructor===Symbol&&t!==Symbol.prototype?"symbol":typeof t},ss(e)}var pR="1.15.7";function Sr(e){if(typeof window<"u"&&window.navigator)return!!navigator.userAgent.match(e)}var $r=Sr(/(?:Trident.*rv[ :]?11\.|msie|iemobile|Windows Phone)/i),Xo=Sr(/Edge/i),Jv=Sr(/firefox/i),wo=Sr(/safari/i)&&!Sr(/chrome/i)&&!Sr(/android/i),fc=Sr(/iP(ad|od|hone)/i),wm=Sr(/chrome/i)&&Sr(/android/i),_m={capture:!1,passive:!1};function ct(e,t,n){e.addEventListener(t,n,!$r&&_m)}function it(e,t,n){e.removeEventListener(t,n,!$r&&_m)}function ai(e,t){if(t){if(t[0]===">"&&(t=t.substring(1)),e)try{if(e.matches)return e.matches(t);if(e.msMatchesSelector)return e.msMatchesSelector(t);if(e.webkitMatchesSelector)return e.webkitMatchesSelector(t)}catch{return!1}return!1}}function xm(e){return e.host&&e!==document&&e.host.nodeType&&e.host!==e?e.host:e.parentNode}function er(e,t,n,r){if(e){n=n||document;do{if(t!=null&&(t[0]===">"?e.parentNode===n&&ai(e,t):ai(e,t))||r&&e===n)return e;if(e===n)break}while(e=xm(e))}return null}var Qv=/\s+/g;function Dn(e,t,n){if(e&&t)if(e.classList)e.classList[n?"add":"remove"](t);else{var r=(" "+e.className+" ").replace(Qv," ").replace(" "+t+" "," ");e.className=(r+(n?" "+t:"")).replace(Qv," ")}}function Ue(e,t,n){var r=e&&e.style;if(r){if(n===void 0)return document.defaultView&&document.defaultView.getComputedStyle?n=document.defaultView.getComputedStyle(e,""):e.currentStyle&&(n=e.currentStyle),t===void 0?n:n[t];!(t in r)&&t.indexOf("webkit")===-1&&(t="-webkit-"+t),r[t]=n+(typeof n=="string"?"":"px")}}function Aa(e,t){var n="";if(typeof e=="string")n=e;else do{var r=Ue(e,"transform");r&&r!=="none"&&(n=r+" "+n)}while(!t&&(e=e.parentNode));var a=window.DOMMatrix||window.WebKitCSSMatrix||window.CSSMatrix||window.MSCSSMatrix;return a&&new a(n)}function km(e,t,n){if(e){var r=e.getElementsByTagName(t),a=0,o=r.length;if(n)for(;a<o;a++)n(r[a],a);return r}return[]}function vr(){var e=document.scrollingElement;return e||document.documentElement}function Gt(e,t,n,r,a){if(!(!e.getBoundingClientRect&&e!==window)){var o,l,i,u,c,d,s;if(e!==window&&e.parentNode&&e!==vr()?(o=e.getBoundingClientRect(),l=o.top,i=o.left,u=o.bottom,c=o.right,d=o.height,s=o.width):(l=0,i=0,u=window.innerHeight,c=window.innerWidth,d=window.innerHeight,s=window.innerWidth),(t||n)&&e!==window&&(a=a||e.parentNode,!$r))do if(a&&a.getBoundingClientRect&&(Ue(a,"transform")!=="none"||n&&Ue(a,"position")!=="static")){var v=a.getBoundingClientRect();l-=v.top+parseInt(Ue(a,"border-top-width")),i-=v.left+parseInt(Ue(a,"border-left-width")),u=l+o.height,c=i+o.width;break}while(a=a.parentNode);if(r&&e!==window){var p=Aa(a||e),h=p&&p.a,y=p&&p.d;p&&(l/=y,i/=h,s/=h,d/=y,u=l+d,c=i+s)}return{top:l,left:i,bottom:u,right:c,width:s,height:d}}}function eh(e,t,n){for(var r=Br(e,!0),a=Gt(e)[t];r;){var o=Gt(r)[n],l=void 0;if(l=a>=o,!l)return r;if(r===vr())break;r=Br(r,!1)}return!1}function Ha(e,t,n,r){for(var a=0,o=0,l=e.children;o<l.length;){if(l[o].style.display!=="none"&&l[o]!==ze.ghost&&(r||l[o]!==ze.dragged)&&er(l[o],n.draggable,e,!1)){if(a===t)return l[o];a++}o++}return null}function vc(e,t){for(var n=e.lastElementChild;n&&(n===ze.ghost||Ue(n,"display")==="none"||t&&!ai(n,t));)n=n.previousElementSibling;return n||null}function zn(e,t){var n=0;if(!e||!e.parentNode)return-1;for(;e=e.previousElementSibling;)e.nodeName.toUpperCase()!=="TEMPLATE"&&e!==ze.clone&&(!t||ai(e,t))&&n++;return n}function th(e){var t=0,n=0,r=vr();if(e)do{var a=Aa(e),o=a.a,l=a.d;t+=e.scrollLeft*o,n+=e.scrollTop*l}while(e!==r&&(e=e.parentNode));return[t,n]}function mR(e,t){for(var n in e)if(e.hasOwnProperty(n)){for(var r in t)if(t.hasOwnProperty(r)&&t[r]===e[n][r])return Number(n)}return-1}function Br(e,t){if(!e||!e.getBoundingClientRect)return vr();var n=e,r=!1;do if(n.clientWidth<n.scrollWidth||n.clientHeight<n.scrollHeight){var a=Ue(n);if(n.clientWidth<n.scrollWidth&&(a.overflowX=="auto"||a.overflowX=="scroll")||n.clientHeight<n.scrollHeight&&(a.overflowY=="auto"||a.overflowY=="scroll")){if(!n.getBoundingClientRect||n===document.body)return vr();if(r||t)return n;r=!0}}while(n=n.parentNode);return vr()}function yR(e,t){if(e&&t)for(var n in t)t.hasOwnProperty(n)&&(e[n]=t[n]);return e}function au(e,t){return Math.round(e.top)===Math.round(t.top)&&Math.round(e.left)===Math.round(t.left)&&Math.round(e.height)===Math.round(t.height)&&Math.round(e.width)===Math.round(t.width)}var _o;function Sm(e,t){return function(){if(!_o){var n=arguments,r=this;n.length===1?e.call(r,n[0]):e.apply(r,n),_o=setTimeout(function(){_o=void 0},t)}}}function bR(){clearTimeout(_o),_o=void 0}function Om(e,t,n){e.scrollLeft+=t,e.scrollTop+=n}function Em(e){var t=window.Polymer,n=window.jQuery||window.Zepto;return t&&t.dom?t.dom(e).cloneNode(!0):n?n(e).clone(!0)[0]:e.cloneNode(!0)}function Pm(e,t,n){var r={};return Array.from(e.children).forEach(function(a){var o,l,i,u;if(!(!er(a,t.draggable,e,!1)||a.animated||a===n)){var c=Gt(a);r.left=Math.min((o=r.left)!==null&&o!==void 0?o:1/0,c.left),r.top=Math.min((l=r.top)!==null&&l!==void 0?l:1/0,c.top),r.right=Math.max((i=r.right)!==null&&i!==void 0?i:-1/0,c.right),r.bottom=Math.max((u=r.bottom)!==null&&u!==void 0?u:-1/0,c.bottom)}}),r.width=r.right-r.left,r.height=r.bottom-r.top,r.x=r.left,r.y=r.top,r}var bn="Sortable"+new Date().getTime();function CR(){var e=[],t;return{captureAnimationState:function(){if(e=[],!!this.options.animation){var r=[].slice.call(this.el.children);r.forEach(function(a){if(!(Ue(a,"display")==="none"||a===ze.ghost)){e.push({target:a,rect:Gt(a)});var o=gr({},e[e.length-1].rect);if(a.thisAnimationDuration){var l=Aa(a,!0);l&&(o.top-=l.f,o.left-=l.e)}a.fromRect=o}})}},addAnimationState:function(r){e.push(r)},removeAnimationState:function(r){e.splice(mR(e,{target:r}),1)},animateAll:function(r){var a=this;if(!this.options.animation){clearTimeout(t),typeof r=="function"&&r();return}var o=!1,l=0;e.forEach(function(i){var u=0,c=i.target,d=c.fromRect,s=Gt(c),v=c.prevFromRect,p=c.prevToRect,h=i.rect,y=Aa(c,!0);y&&(s.top-=y.f,s.left-=y.e),c.toRect=s,c.thisAnimationDuration&&au(v,s)&&!au(d,s)&&(h.top-s.top)/(h.left-s.left)===(d.top-s.top)/(d.left-s.left)&&(u=_R(h,v,p,a.options)),au(s,d)||(c.prevFromRect=d,c.prevToRect=s,u||(u=a.options.animation),a.animate(c,h,s,u)),u&&(o=!0,l=Math.max(l,u),clearTimeout(c.animationResetTimer),c.animationResetTimer=setTimeout(function(){c.animationTime=0,c.prevFromRect=null,c.fromRect=null,c.prevToRect=null,c.thisAnimationDuration=null},u),c.thisAnimationDuration=u)}),clearTimeout(t),o?t=setTimeout(function(){typeof r=="function"&&r()},l):typeof r=="function"&&r(),e=[]},animate:function(r,a,o,l){if(l){Ue(r,"transition",""),Ue(r,"transform","");var i=Aa(this.el),u=i&&i.a,c=i&&i.d,d=(a.left-o.left)/(u||1),s=(a.top-o.top)/(c||1);r.animatingX=!!d,r.animatingY=!!s,Ue(r,"transform","translate3d("+d+"px,"+s+"px,0)"),this.forRepaintDummy=wR(r),Ue(r,"transition","transform "+l+"ms"+(this.options.easing?" "+this.options.easing:"")),Ue(r,"transform","translate3d(0,0,0)"),typeof r.animated=="number"&&clearTimeout(r.animated),r.animated=setTimeout(function(){Ue(r,"transition",""),Ue(r,"transform",""),r.animated=!1,r.animatingX=!1,r.animatingY=!1},l)}}}}function wR(e){return e.offsetWidth}function _R(e,t,n,r){return Math.sqrt(Math.pow(t.top-e.top,2)+Math.pow(t.left-e.left,2))/Math.sqrt(Math.pow(t.top-n.top,2)+Math.pow(t.left-n.left,2))*r.animation}var ya=[],ou={initializeByDefault:!0},Jo={mount:function(t){for(var n in ou)ou.hasOwnProperty(n)&&!(n in t)&&(t[n]=ou[n]);ya.forEach(function(r){if(r.pluginName===t.pluginName)throw"Sortable: Cannot mount plugin ".concat(t.pluginName," more than once")}),ya.push(t)},pluginEvent:function(t,n,r){var a=this;this.eventCanceled=!1,r.cancel=function(){a.eventCanceled=!0};var o=t+"Global";ya.forEach(function(l){n[l.pluginName]&&(n[l.pluginName][o]&&n[l.pluginName][o](gr({sortable:n},r)),n.options[l.pluginName]&&n[l.pluginName][t]&&n[l.pluginName][t](gr({sortable:n},r)))})},initializePlugins:function(t,n,r,a){ya.forEach(function(i){var u=i.pluginName;if(!(!t.options[u]&&!i.initializeByDefault)){var c=new i(t,n,t.options);c.sortable=t,c.options=t.options,t[u]=c,Ar(r,c.defaults)}});for(var o in t.options)if(t.options.hasOwnProperty(o)){var l=this.modifyOption(t,o,t.options[o]);typeof l<"u"&&(t.options[o]=l)}},getEventProperties:function(t,n){var r={};return ya.forEach(function(a){typeof a.eventProperties=="function"&&Ar(r,a.eventProperties.call(n[a.pluginName],t))}),r},modifyOption:function(t,n,r){var a;return ya.forEach(function(o){t[o.pluginName]&&o.optionListeners&&typeof o.optionListeners[n]=="function"&&(a=o.optionListeners[n].call(t[o.pluginName],r))}),a}};function xR(e){var t=e.sortable,n=e.rootEl,r=e.name,a=e.targetEl,o=e.cloneEl,l=e.toEl,i=e.fromEl,u=e.oldIndex,c=e.newIndex,d=e.oldDraggableIndex,s=e.newDraggableIndex,v=e.originalEvent,p=e.putSortable,h=e.extraEventProperties;if(t=t||n&&n[bn],!!t){var y,g=t.options,b="on"+r.charAt(0).toUpperCase()+r.substr(1);window.CustomEvent&&!$r&&!Xo?y=new CustomEvent(r,{bubbles:!0,cancelable:!0}):(y=document.createEvent("Event"),y.initEvent(r,!0,!0)),y.to=l||n,y.from=i||n,y.item=a||n,y.clone=o,y.oldIndex=u,y.newIndex=c,y.oldDraggableIndex=d,y.newDraggableIndex=s,y.originalEvent=v,y.pullMode=p?p.lastPutMode:void 0;var C=gr(gr({},h),Jo.getEventProperties(r,t));for(var f in C)y[f]=C[f];n&&n.dispatchEvent(y),g[b]&&g[b].call(t,y)}}var kR=["evt"],pn=function(t,n){var r=arguments.length>2&&arguments[2]!==void 0?arguments[2]:{},a=r.evt,o=fR(r,kR);Jo.pluginEvent.bind(ze)(t,n,gr({dragEl:me,parentEl:Kt,ghostEl:Ze,rootEl:jt,nextEl:Qr,lastDownEl:Fl,cloneEl:Vt,cloneHidden:Nr,dragStarted:so,putSortable:an,activeSortable:ze.active,originalEvent:a,oldIndex:Sa,oldDraggableIndex:xo,newIndex:Tn,newDraggableIndex:Lr,hideGhostForTarget:Im,unhideGhostForTarget:$m,cloneNowHidden:function(){Nr=!0},cloneNowShown:function(){Nr=!1},dispatchSortableEvent:function(i){fn({sortable:n,name:i,originalEvent:a})}},o))};function fn(e){xR(gr({putSortable:an,cloneEl:Vt,targetEl:me,rootEl:jt,oldIndex:Sa,oldDraggableIndex:xo,newIndex:Tn,newDraggableIndex:Lr},e))}var me,Kt,Ze,jt,Qr,Fl,Vt,Nr,Sa,Tn,xo,Lr,kl,an,xa=!1,oi=!1,li=[],Yr,Jn,lu,iu,nh,rh,so,ba,ko,So=!1,Sl=!1,Ml,un,uu=[],cs=!1,ii=[],Li=typeof document<"u",Ol=fc,ah=Xo||$r?"cssFloat":"float",SR=Li&&!wm&&!fc&&"draggable"in document.createElement("div"),Am=function(){if(Li){if($r)return!1;var e=document.createElement("x");return e.style.cssText="pointer-events:auto",e.style.pointerEvents==="auto"}}(),Dm=function(t,n){var r=Ue(t),a=parseInt(r.width)-parseInt(r.paddingLeft)-parseInt(r.paddingRight)-parseInt(r.borderLeftWidth)-parseInt(r.borderRightWidth),o=Ha(t,0,n),l=Ha(t,1,n),i=o&&Ue(o),u=l&&Ue(l),c=i&&parseInt(i.marginLeft)+parseInt(i.marginRight)+Gt(o).width,d=u&&parseInt(u.marginLeft)+parseInt(u.marginRight)+Gt(l).width;if(r.display==="flex")return r.flexDirection==="column"||r.flexDirection==="column-reverse"?"vertical":"horizontal";if(r.display==="grid")return r.gridTemplateColumns.split(" ").length<=1?"vertical":"horizontal";if(o&&i.float&&i.float!=="none"){var s=i.float==="left"?"left":"right";return l&&(u.clear==="both"||u.clear===s)?"vertical":"horizontal"}return o&&(i.display==="block"||i.display==="flex"||i.display==="table"||i.display==="grid"||c>=a&&r[ah]==="none"||l&&r[ah]==="none"&&c+d>a)?"vertical":"horizontal"},OR=function(t,n,r){var a=r?t.left:t.top,o=r?t.right:t.bottom,l=r?t.width:t.height,i=r?n.left:n.top,u=r?n.right:n.bottom,c=r?n.width:n.height;return a===i||o===u||a+l/2===i+c/2},ER=function(t,n){var r;return li.some(function(a){var o=a[bn].options.emptyInsertThreshold;if(!(!o||vc(a))){var l=Gt(a),i=t>=l.left-o&&t<=l.right+o,u=n>=l.top-o&&n<=l.bottom+o;if(i&&u)return r=a}}),r},Tm=function(t){function n(o,l){return function(i,u,c,d){var s=i.options.group.name&&u.options.group.name&&i.options.group.name===u.options.group.name;if(o==null&&(l||s))return!0;if(o==null||o===!1)return!1;if(l&&o==="clone")return o;if(typeof o=="function")return n(o(i,u,c,d),l)(i,u,c,d);var v=(l?i:u).options.group.name;return o===!0||typeof o=="string"&&o===v||o.join&&o.indexOf(v)>-1}}var r={},a=t.group;(!a||ss(a)!="object")&&(a={name:a}),r.name=a.name,r.checkPull=n(a.pull,!0),r.checkPut=n(a.put),r.revertClone=a.revertClone,t.group=r},Im=function(){!Am&&Ze&&Ue(Ze,"display","none")},$m=function(){!Am&&Ze&&Ue(Ze,"display","")};Li&&!wm&&document.addEventListener("click",function(e){if(oi)return e.preventDefault(),e.stopPropagation&&e.stopPropagation(),e.stopImmediatePropagation&&e.stopImmediatePropagation(),oi=!1,!1},!0);var Zr=function(t){if(me){t=t.touches?t.touches[0]:t;var n=ER(t.clientX,t.clientY);if(n){var r={};for(var a in t)t.hasOwnProperty(a)&&(r[a]=t[a]);r.target=r.rootEl=n,r.preventDefault=void 0,r.stopPropagation=void 0,n[bn]._onDragOver(r)}}},PR=function(t){me&&me.parentNode[bn]._isOutsideThisEl(t.target)};function ze(e,t){if(!(e&&e.nodeType&&e.nodeType===1))throw"Sortable: `el` must be an HTMLElement, not ".concat({}.toString.call(e));this.el=e,this.options=t=Ar({},t),e[bn]=this;var n={group:null,sort:!0,disabled:!1,store:null,handle:null,draggable:/^[uo]l$/i.test(e.nodeName)?">li":">*",swapThreshold:1,invertSwap:!1,invertedSwapThreshold:null,removeCloneOnHide:!0,direction:function(){return Dm(e,this.options)},ghostClass:"sortable-ghost",chosenClass:"sortable-chosen",dragClass:"sortable-drag",ignore:"a, img",filter:null,preventOnFilter:!0,animation:0,easing:null,setData:function(l,i){l.setData("Text",i.textContent)},dropBubble:!1,dragoverBubble:!1,dataIdAttr:"data-id",delay:0,delayOnTouchOnly:!1,touchStartThreshold:(Number.parseInt?Number:window).parseInt(window.devicePixelRatio,10)||1,forceFallback:!1,fallbackClass:"sortable-fallback",fallbackOnBody:!1,fallbackTolerance:0,fallbackOffset:{x:0,y:0},supportPointer:ze.supportPointer!==!1&&"PointerEvent"in window&&(!wo||fc),emptyInsertThreshold:5};Jo.initializePlugins(this,e,n);for(var r in n)!(r in t)&&(t[r]=n[r]);Tm(t);for(var a in this)a.charAt(0)==="_"&&typeof this[a]=="function"&&(this[a]=this[a].bind(this));this.nativeDraggable=t.forceFallback?!1:SR,this.nativeDraggable&&(this.options.touchStartThreshold=1),t.supportPointer?ct(e,"pointerdown",this._onTapStart):(ct(e,"mousedown",this._onTapStart),ct(e,"touchstart",this._onTapStart)),this.nativeDraggable&&(ct(e,"dragover",this),ct(e,"dragenter",this)),li.push(this.el),t.store&&t.store.get&&this.sort(t.store.get(this)||[]),Ar(this,CR())}ze.prototype={constructor:ze,_isOutsideThisEl:function(t){!this.el.contains(t)&&t!==this.el&&(ba=null)},_getDirection:function(t,n){return typeof this.options.direction=="function"?this.options.direction.call(this,t,n,me):this.options.direction},_onTapStart:function(t){if(t.cancelable){var n=this,r=this.el,a=this.options,o=a.preventOnFilter,l=t.type,i=t.touches&&t.touches[0]||t.pointerType&&t.pointerType==="touch"&&t,u=(i||t).target,c=t.target.shadowRoot&&(t.path&&t.path[0]||t.composedPath&&t.composedPath()[0])||u,d=a.filter;if(FR(r),!me&&!(/mousedown|pointerdown/.test(l)&&t.button!==0||a.disabled)&&!c.isContentEditable&&!(!this.nativeDraggable&&wo&&u&&u.tagName.toUpperCase()==="SELECT")&&(u=er(u,a.draggable,r,!1),!(u&&u.animated)&&Fl!==u)){if(Sa=zn(u),xo=zn(u,a.draggable),typeof d=="function"){if(d.call(this,t,u,this)){fn({sortable:n,rootEl:c,name:"filter",targetEl:u,toEl:r,fromEl:r}),pn("filter",n,{evt:t}),o&&t.preventDefault();return}}else if(d&&(d=d.split(",").some(function(s){if(s=er(c,s.trim(),r,!1),s)return fn({sortable:n,rootEl:s,name:"filter",targetEl:u,fromEl:r,toEl:r}),pn("filter",n,{evt:t}),!0}),d)){o&&t.preventDefault();return}a.handle&&!er(c,a.handle,r,!1)||this._prepareDragStart(t,i,u)}}},_prepareDragStart:function(t,n,r){var a=this,o=a.el,l=a.options,i=o.ownerDocument,u;if(r&&!me&&r.parentNode===o){var c=Gt(r);if(jt=o,me=r,Kt=me.parentNode,Qr=me.nextSibling,Fl=r,kl=l.group,ze.dragged=me,Yr={target:me,clientX:(n||t).clientX,clientY:(n||t).clientY},nh=Yr.clientX-c.left,rh=Yr.clientY-c.top,this._lastX=(n||t).clientX,this._lastY=(n||t).clientY,me.style["will-change"]="all",u=function(){if(pn("delayEnded",a,{evt:t}),ze.eventCanceled){a._onDrop();return}a._disableDelayedDragEvents(),!Jv&&a.nativeDraggable&&(me.draggable=!0),a._triggerDragStart(t,n),fn({sortable:a,name:"choose",originalEvent:t}),Dn(me,l.chosenClass,!0)},l.ignore.split(",").forEach(function(d){km(me,d.trim(),su)}),ct(i,"dragover",Zr),ct(i,"mousemove",Zr),ct(i,"touchmove",Zr),l.supportPointer?(ct(i,"pointerup",a._onDrop),!this.nativeDraggable&&ct(i,"pointercancel",a._onDrop)):(ct(i,"mouseup",a._onDrop),ct(i,"touchend",a._onDrop),ct(i,"touchcancel",a._onDrop)),Jv&&this.nativeDraggable&&(this.options.touchStartThreshold=4,me.draggable=!0),pn("delayStart",this,{evt:t}),l.delay&&(!l.delayOnTouchOnly||n)&&(!this.nativeDraggable||!(Xo||$r))){if(ze.eventCanceled){this._onDrop();return}l.supportPointer?(ct(i,"pointerup",a._disableDelayedDrag),ct(i,"pointercancel",a._disableDelayedDrag)):(ct(i,"mouseup",a._disableDelayedDrag),ct(i,"touchend",a._disableDelayedDrag),ct(i,"touchcancel",a._disableDelayedDrag)),ct(i,"mousemove",a._delayedDragTouchMoveHandler),ct(i,"touchmove",a._delayedDragTouchMoveHandler),l.supportPointer&&ct(i,"pointermove",a._delayedDragTouchMoveHandler),a._dragStartTimer=setTimeout(u,l.delay)}else u()}},_delayedDragTouchMoveHandler:function(t){var n=t.touches?t.touches[0]:t;Math.max(Math.abs(n.clientX-this._lastX),Math.abs(n.clientY-this._lastY))>=Math.floor(this.options.touchStartThreshold/(this.nativeDraggable&&window.devicePixelRatio||1))&&this._disableDelayedDrag()},_disableDelayedDrag:function(){me&&su(me),clearTimeout(this._dragStartTimer),this._disableDelayedDragEvents()},_disableDelayedDragEvents:function(){var t=this.el.ownerDocument;it(t,"mouseup",this._disableDelayedDrag),it(t,"touchend",this._disableDelayedDrag),it(t,"touchcancel",this._disableDelayedDrag),it(t,"pointerup",this._disableDelayedDrag),it(t,"pointercancel",this._disableDelayedDrag),it(t,"mousemove",this._delayedDragTouchMoveHandler),it(t,"touchmove",this._delayedDragTouchMoveHandler),it(t,"pointermove",this._delayedDragTouchMoveHandler)},_triggerDragStart:function(t,n){n=n||t.pointerType=="touch"&&t,!this.nativeDraggable||n?this.options.supportPointer?ct(document,"pointermove",this._onTouchMove):n?ct(document,"touchmove",this._onTouchMove):ct(document,"mousemove",this._onTouchMove):(ct(me,"dragend",this),ct(jt,"dragstart",this._onDragStart));try{document.selection?Ll(function(){document.selection.empty()}):window.getSelection().removeAllRanges()}catch{}},_dragStarted:function(t,n){if(xa=!1,jt&&me){pn("dragStarted",this,{evt:n}),this.nativeDraggable&&ct(document,"dragover",PR);var r=this.options;!t&&Dn(me,r.dragClass,!1),Dn(me,r.ghostClass,!0),ze.active=this,t&&this._appendGhost(),fn({sortable:this,name:"start",originalEvent:n})}else this._nulling()},_emulateDragOver:function(){if(Jn){this._lastX=Jn.clientX,this._lastY=Jn.clientY,Im();for(var t=document.elementFromPoint(Jn.clientX,Jn.clientY),n=t;t&&t.shadowRoot&&(t=t.shadowRoot.elementFromPoint(Jn.clientX,Jn.clientY),t!==n);)n=t;if(me.parentNode[bn]._isOutsideThisEl(t),n)do{if(n[bn]){var r=void 0;if(r=n[bn]._onDragOver({clientX:Jn.clientX,clientY:Jn.clientY,target:t,rootEl:n}),r&&!this.options.dragoverBubble)break}t=n}while(n=xm(n));$m()}},_onTouchMove:function(t){if(Yr){var n=this.options,r=n.fallbackTolerance,a=n.fallbackOffset,o=t.touches?t.touches[0]:t,l=Ze&&Aa(Ze,!0),i=Ze&&l&&l.a,u=Ze&&l&&l.d,c=Ol&&un&&th(un),d=(o.clientX-Yr.clientX+a.x)/(i||1)+(c?c[0]-uu[0]:0)/(i||1),s=(o.clientY-Yr.clientY+a.y)/(u||1)+(c?c[1]-uu[1]:0)/(u||1);if(!ze.active&&!xa){if(r&&Math.max(Math.abs(o.clientX-this._lastX),Math.abs(o.clientY-this._lastY))<r)return;this._onDragStart(t,!0)}if(Ze){l?(l.e+=d-(lu||0),l.f+=s-(iu||0)):l={a:1,b:0,c:0,d:1,e:d,f:s};var v="matrix(".concat(l.a,",").concat(l.b,",").concat(l.c,",").concat(l.d,",").concat(l.e,",").concat(l.f,")");Ue(Ze,"webkitTransform",v),Ue(Ze,"mozTransform",v),Ue(Ze,"msTransform",v),Ue(Ze,"transform",v),lu=d,iu=s,Jn=o}t.cancelable&&t.preventDefault()}},_appendGhost:function(){if(!Ze){var t=this.options.fallbackOnBody?document.body:jt,n=Gt(me,!0,Ol,!0,t),r=this.options;if(Ol){for(un=t;Ue(un,"position")==="static"&&Ue(un,"transform")==="none"&&un!==document;)un=un.parentNode;un!==document.body&&un!==document.documentElement?(un===document&&(un=vr()),n.top+=un.scrollTop,n.left+=un.scrollLeft):un=vr(),uu=th(un)}Ze=me.cloneNode(!0),Dn(Ze,r.ghostClass,!1),Dn(Ze,r.fallbackClass,!0),Dn(Ze,r.dragClass,!0),Ue(Ze,"transition",""),Ue(Ze,"transform",""),Ue(Ze,"box-sizing","border-box"),Ue(Ze,"margin",0),Ue(Ze,"top",n.top),Ue(Ze,"left",n.left),Ue(Ze,"width",n.width),Ue(Ze,"height",n.height),Ue(Ze,"opacity","0.8"),Ue(Ze,"position",Ol?"absolute":"fixed"),Ue(Ze,"zIndex","100000"),Ue(Ze,"pointerEvents","none"),ze.ghost=Ze,t.appendChild(Ze),Ue(Ze,"transform-origin",nh/parseInt(Ze.style.width)*100+"% "+rh/parseInt(Ze.style.height)*100+"%")}},_onDragStart:function(t,n){var r=this,a=t.dataTransfer,o=r.options;if(pn("dragStart",this,{evt:t}),ze.eventCanceled){this._onDrop();return}pn("setupClone",this),ze.eventCanceled||(Vt=Em(me),Vt.removeAttribute("id"),Vt.draggable=!1,Vt.style["will-change"]="",this._hideClone(),Dn(Vt,this.options.chosenClass,!1),ze.clone=Vt),r.cloneId=Ll(function(){pn("clone",r),!ze.eventCanceled&&(r.options.removeCloneOnHide||jt.insertBefore(Vt,me),r._hideClone(),fn({sortable:r,name:"clone"}))}),!n&&Dn(me,o.dragClass,!0),n?(oi=!0,r._loopId=setInterval(r._emulateDragOver,50)):(it(document,"mouseup",r._onDrop),it(document,"touchend",r._onDrop),it(document,"touchcancel",r._onDrop),a&&(a.effectAllowed="move",o.setData&&o.setData.call(r,a,me)),ct(document,"drop",r),Ue(me,"transform","translateZ(0)")),xa=!0,r._dragStartId=Ll(r._dragStarted.bind(r,n,t)),ct(document,"selectstart",r),so=!0,window.getSelection().removeAllRanges(),wo&&Ue(document.body,"user-select","none")},_onDragOver:function(t){var n=this.el,r=t.target,a,o,l,i=this.options,u=i.group,c=ze.active,d=kl===u,s=i.sort,v=an||c,p,h=this,y=!1;if(cs)return;function g(I,$){pn(I,h,gr({evt:t,isOwner:d,axis:p?"vertical":"horizontal",revert:l,dragRect:a,targetRect:o,canSort:s,fromSortable:v,target:r,completed:C,onMove:function(B,U){return El(jt,n,me,a,B,Gt(B),t,U)},changed:f},$))}function b(){g("dragOverAnimationCapture"),h.captureAnimationState(),h!==v&&v.captureAnimationState()}function C(I){return g("dragOverCompleted",{insertion:I}),I&&(d?c._hideClone():c._showClone(h),h!==v&&(Dn(me,an?an.options.ghostClass:c.options.ghostClass,!1),Dn(me,i.ghostClass,!0)),an!==h&&h!==ze.active?an=h:h===ze.active&&an&&(an=null),v===h&&(h._ignoreWhileAnimating=r),h.animateAll(function(){g("dragOverAnimationComplete"),h._ignoreWhileAnimating=null}),h!==v&&(v.animateAll(),v._ignoreWhileAnimating=null)),(r===me&&!me.animated||r===n&&!r.animated)&&(ba=null),!i.dragoverBubble&&!t.rootEl&&r!==document&&(me.parentNode[bn]._isOutsideThisEl(t.target),!I&&Zr(t)),!i.dragoverBubble&&t.stopPropagation&&t.stopPropagation(),y=!0}function f(){Tn=zn(me),Lr=zn(me,i.draggable),fn({sortable:h,name:"change",toEl:n,newIndex:Tn,newDraggableIndex:Lr,originalEvent:t})}if(t.preventDefault!==void 0&&t.cancelable&&t.preventDefault(),r=er(r,i.draggable,n,!0),g("dragOver"),ze.eventCanceled)return y;if(me.contains(t.target)||r.animated&&r.animatingX&&r.animatingY||h._ignoreWhileAnimating===r)return C(!1);if(oi=!1,c&&!i.disabled&&(d?s||(l=Kt!==jt):an===this||(this.lastPutMode=kl.checkPull(this,c,me,t))&&u.checkPut(this,c,me,t))){if(p=this._getDirection(t,r)==="vertical",a=Gt(me),g("dragOverValid"),ze.eventCanceled)return y;if(l)return Kt=jt,b(),this._hideClone(),g("revert"),ze.eventCanceled||(Qr?jt.insertBefore(me,Qr):jt.appendChild(me)),C(!0);var m=vc(n,i.draggable);if(!m||IR(t,p,this)&&!m.animated){if(m===me)return C(!1);if(m&&n===t.target&&(r=m),r&&(o=Gt(r)),El(jt,n,me,a,r,o,t,!!r)!==!1)return b(),m&&m.nextSibling?n.insertBefore(me,m.nextSibling):n.appendChild(me),Kt=n,f(),C(!0)}else if(m&&TR(t,p,this)){var O=Ha(n,0,i,!0);if(O===me)return C(!1);if(r=O,o=Gt(r),El(jt,n,me,a,r,o,t,!1)!==!1)return b(),n.insertBefore(me,O),Kt=n,f(),C(!0)}else if(r.parentNode===n){o=Gt(r);var k=0,P,F=me.parentNode!==n,A=!OR(me.animated&&me.toRect||a,r.animated&&r.toRect||o,p),E=p?"top":"left",T=eh(r,"top","top")||eh(me,"top","top"),j=T?T.scrollTop:void 0;ba!==r&&(P=o[E],So=!1,Sl=!A&&i.invertSwap||F),k=$R(t,r,o,p,A?1:i.swapThreshold,i.invertedSwapThreshold==null?i.swapThreshold:i.invertedSwapThreshold,Sl,ba===r);var D;if(k!==0){var S=zn(me);do S-=k,D=Kt.children[S];while(D&&(Ue(D,"display")==="none"||D===Ze))}if(k===0||D===r)return C(!1);ba=r,ko=k;var x=r.nextElementSibling,_=!1;_=k===1;var R=El(jt,n,me,a,r,o,t,_);if(R!==!1)return(R===1||R===-1)&&(_=R===1),cs=!0,setTimeout(DR,30),b(),_&&!x?n.appendChild(me):r.parentNode.insertBefore(me,_?x:r),T&&Om(T,0,j-T.scrollTop),Kt=me.parentNode,P!==void 0&&!Sl&&(Ml=Math.abs(P-Gt(r)[E])),f(),C(!0)}if(n.contains(me))return C(!1)}return!1},_ignoreWhileAnimating:null,_offMoveEvents:function(){it(document,"mousemove",this._onTouchMove),it(document,"touchmove",this._onTouchMove),it(document,"pointermove",this._onTouchMove),it(document,"dragover",Zr),it(document,"mousemove",Zr),it(document,"touchmove",Zr)},_offUpEvents:function(){var t=this.el.ownerDocument;it(t,"mouseup",this._onDrop),it(t,"touchend",this._onDrop),it(t,"pointerup",this._onDrop),it(t,"pointercancel",this._onDrop),it(t,"touchcancel",this._onDrop),it(document,"selectstart",this)},_onDrop:function(t){var n=this.el,r=this.options;if(Tn=zn(me),Lr=zn(me,r.draggable),pn("drop",this,{evt:t}),Kt=me&&me.parentNode,Tn=zn(me),Lr=zn(me,r.draggable),ze.eventCanceled){this._nulling();return}xa=!1,Sl=!1,So=!1,clearInterval(this._loopId),clearTimeout(this._dragStartTimer),ds(this.cloneId),ds(this._dragStartId),this.nativeDraggable&&(it(document,"drop",this),it(n,"dragstart",this._onDragStart)),this._offMoveEvents(),this._offUpEvents(),wo&&Ue(document.body,"user-select",""),Ue(me,"transform",""),t&&(so&&(t.cancelable&&t.preventDefault(),!r.dropBubble&&t.stopPropagation()),Ze&&Ze.parentNode&&Ze.parentNode.removeChild(Ze),(jt===Kt||an&&an.lastPutMode!=="clone")&&Vt&&Vt.parentNode&&Vt.parentNode.removeChild(Vt),me&&(this.nativeDraggable&&it(me,"dragend",this),su(me),me.style["will-change"]="",so&&!xa&&Dn(me,an?an.options.ghostClass:this.options.ghostClass,!1),Dn(me,this.options.chosenClass,!1),fn({sortable:this,name:"unchoose",toEl:Kt,newIndex:null,newDraggableIndex:null,originalEvent:t}),jt!==Kt?(Tn>=0&&(fn({rootEl:Kt,name:"add",toEl:Kt,fromEl:jt,originalEvent:t}),fn({sortable:this,name:"remove",toEl:Kt,originalEvent:t}),fn({rootEl:Kt,name:"sort",toEl:Kt,fromEl:jt,originalEvent:t}),fn({sortable:this,name:"sort",toEl:Kt,originalEvent:t})),an&&an.save()):Tn!==Sa&&Tn>=0&&(fn({sortable:this,name:"update",toEl:Kt,originalEvent:t}),fn({sortable:this,name:"sort",toEl:Kt,originalEvent:t})),ze.active&&((Tn==null||Tn===-1)&&(Tn=Sa,Lr=xo),fn({sortable:this,name:"end",toEl:Kt,originalEvent:t}),this.save()))),this._nulling()},_nulling:function(){pn("nulling",this),jt=me=Kt=Ze=Qr=Vt=Fl=Nr=Yr=Jn=so=Tn=Lr=Sa=xo=ba=ko=an=kl=ze.dragged=ze.ghost=ze.clone=ze.active=null;var t=this.el;ii.forEach(function(n){t.contains(n)&&(n.checked=!0)}),ii.length=lu=iu=0},handleEvent:function(t){switch(t.type){case"drop":case"dragend":this._onDrop(t);break;case"dragenter":case"dragover":me&&(this._onDragOver(t),AR(t));break;case"selectstart":t.preventDefault();break}},toArray:function(){for(var t=[],n,r=this.el.children,a=0,o=r.length,l=this.options;a<o;a++)n=r[a],er(n,l.draggable,this.el,!1)&&t.push(n.getAttribute(l.dataIdAttr)||jR(n));return t},sort:function(t,n){var r={},a=this.el;this.toArray().forEach(function(o,l){var i=a.children[l];er(i,this.options.draggable,a,!1)&&(r[o]=i)},this),n&&this.captureAnimationState(),t.forEach(function(o){r[o]&&(a.removeChild(r[o]),a.appendChild(r[o]))}),n&&this.animateAll()},save:function(){var t=this.options.store;t&&t.set&&t.set(this)},closest:function(t,n){return er(t,n||this.options.draggable,this.el,!1)},option:function(t,n){var r=this.options;if(n===void 0)return r[t];var a=Jo.modifyOption(this,t,n);typeof a<"u"?r[t]=a:r[t]=n,t==="group"&&Tm(r)},destroy:function(){pn("destroy",this);var t=this.el;t[bn]=null,it(t,"mousedown",this._onTapStart),it(t,"touchstart",this._onTapStart),it(t,"pointerdown",this._onTapStart),this.nativeDraggable&&(it(t,"dragover",this),it(t,"dragenter",this)),Array.prototype.forEach.call(t.querySelectorAll("[draggable]"),function(n){n.removeAttribute("draggable")}),this._onDrop(),this._disableDelayedDragEvents(),li.splice(li.indexOf(this.el),1),this.el=t=null},_hideClone:function(){if(!Nr){if(pn("hideClone",this),ze.eventCanceled)return;Ue(Vt,"display","none"),this.options.removeCloneOnHide&&Vt.parentNode&&Vt.parentNode.removeChild(Vt),Nr=!0}},_showClone:function(t){if(t.lastPutMode!=="clone"){this._hideClone();return}if(Nr){if(pn("showClone",this),ze.eventCanceled)return;me.parentNode==jt&&!this.options.group.revertClone?jt.insertBefore(Vt,me):Qr?jt.insertBefore(Vt,Qr):jt.appendChild(Vt),this.options.group.revertClone&&this.animate(me,Vt),Ue(Vt,"display",""),Nr=!1}}};function AR(e){e.dataTransfer&&(e.dataTransfer.dropEffect="move"),e.cancelable&&e.preventDefault()}function El(e,t,n,r,a,o,l,i){var u,c=e[bn],d=c.options.onMove,s;return window.CustomEvent&&!$r&&!Xo?u=new CustomEvent("move",{bubbles:!0,cancelable:!0}):(u=document.createEvent("Event"),u.initEvent("move",!0,!0)),u.to=t,u.from=e,u.dragged=n,u.draggedRect=r,u.related=a||t,u.relatedRect=o||Gt(t),u.willInsertAfter=i,u.originalEvent=l,e.dispatchEvent(u),d&&(s=d.call(c,u,l)),s}function su(e){e.draggable=!1}function DR(){cs=!1}function TR(e,t,n){var r=Gt(Ha(n.el,0,n.options,!0)),a=Pm(n.el,n.options,Ze),o=10;return t?e.clientX<a.left-o||e.clientY<r.top&&e.clientX<r.right:e.clientY<a.top-o||e.clientY<r.bottom&&e.clientX<r.left}function IR(e,t,n){var r=Gt(vc(n.el,n.options.draggable)),a=Pm(n.el,n.options,Ze),o=10;return t?e.clientX>a.right+o||e.clientY>r.bottom&&e.clientX>r.left:e.clientY>a.bottom+o||e.clientX>r.right&&e.clientY>r.top}function $R(e,t,n,r,a,o,l,i){var u=r?e.clientY:e.clientX,c=r?n.height:n.width,d=r?n.top:n.left,s=r?n.bottom:n.right,v=!1;if(!l){if(i&&Ml<c*a){if(!So&&(ko===1?u>d+c*o/2:u<s-c*o/2)&&(So=!0),So)v=!0;else if(ko===1?u<d+Ml:u>s-Ml)return-ko}else if(u>d+c*(1-a)/2&&u<s-c*(1-a)/2)return RR(t)}return v=v||l,v&&(u<d+c*o/2||u>s-c*o/2)?u>d+c/2?1:-1:0}function RR(e){return zn(me)<zn(e)?1:-1}function jR(e){for(var t=e.tagName+e.className+e.src+e.href+e.textContent,n=t.length,r=0;n--;)r+=t.charCodeAt(n);return r.toString(36)}function FR(e){ii.length=0;for(var t=e.getElementsByTagName("input"),n=t.length;n--;){var r=t[n];r.checked&&ii.push(r)}}function Ll(e){return setTimeout(e,0)}function ds(e){return clearTimeout(e)}Li&&ct(document,"touchmove",function(e){(ze.active||xa)&&e.cancelable&&e.preventDefault()});ze.utils={on:ct,off:it,css:Ue,find:km,is:function(t,n){return!!er(t,n,t,!1)},extend:yR,throttle:Sm,closest:er,toggleClass:Dn,clone:Em,index:zn,nextTick:Ll,cancelNextTick:ds,detectDirection:Dm,getChild:Ha,expando:bn};ze.get=function(e){return e[bn]};ze.mount=function(){for(var e=arguments.length,t=new Array(e),n=0;n<e;n++)t[n]=arguments[n];t[0].constructor===Array&&(t=t[0]),t.forEach(function(r){if(!r.prototype||!r.prototype.constructor)throw"Sortable: Mounted plugin must be a constructor function, not ".concat({}.toString.call(r));r.utils&&(ze.utils=gr(gr({},ze.utils),r.utils)),Jo.mount(r)})};ze.create=function(e,t){return new ze(e,t)};ze.version=pR;var qt=[],co,fs,vs=!1,cu,du,ui,fo;function MR(){function e(){this.defaults={scroll:!0,forceAutoScrollFallback:!1,scrollSensitivity:30,scrollSpeed:10,bubbleScroll:!0};for(var t in this)t.charAt(0)==="_"&&typeof this[t]=="function"&&(this[t]=this[t].bind(this))}return e.prototype={dragStarted:function(n){var r=n.originalEvent;this.sortable.nativeDraggable?ct(document,"dragover",this._handleAutoScroll):this.options.supportPointer?ct(document,"pointermove",this._handleFallbackAutoScroll):r.touches?ct(document,"touchmove",this._handleFallbackAutoScroll):ct(document,"mousemove",this._handleFallbackAutoScroll)},dragOverCompleted:function(n){var r=n.originalEvent;!this.options.dragOverBubble&&!r.rootEl&&this._handleAutoScroll(r)},drop:function(){this.sortable.nativeDraggable?it(document,"dragover",this._handleAutoScroll):(it(document,"pointermove",this._handleFallbackAutoScroll),it(document,"touchmove",this._handleFallbackAutoScroll),it(document,"mousemove",this._handleFallbackAutoScroll)),oh(),Nl(),bR()},nulling:function(){ui=fs=co=vs=fo=cu=du=null,qt.length=0},_handleFallbackAutoScroll:function(n){this._handleAutoScroll(n,!0)},_handleAutoScroll:function(n,r){var a=this,o=(n.touches?n.touches[0]:n).clientX,l=(n.touches?n.touches[0]:n).clientY,i=document.elementFromPoint(o,l);if(ui=n,r||this.options.forceAutoScrollFallback||Xo||$r||wo){fu(n,this.options,i,r);var u=Br(i,!0);vs&&(!fo||o!==cu||l!==du)&&(fo&&oh(),fo=setInterval(function(){var c=Br(document.elementFromPoint(o,l),!0);c!==u&&(u=c,Nl()),fu(n,a.options,c,r)},10),cu=o,du=l)}else{if(!this.options.bubbleScroll||Br(i,!0)===vr()){Nl();return}fu(n,this.options,Br(i,!1),!1)}}},Ar(e,{pluginName:"scroll",initializeByDefault:!0})}function Nl(){qt.forEach(function(e){clearInterval(e.pid)}),qt=[]}function oh(){clearInterval(fo)}var fu=Sm(function(e,t,n,r){if(t.scroll){var a=(e.touches?e.touches[0]:e).clientX,o=(e.touches?e.touches[0]:e).clientY,l=t.scrollSensitivity,i=t.scrollSpeed,u=vr(),c=!1,d;fs!==n&&(fs=n,Nl(),co=t.scroll,d=t.scrollFn,co===!0&&(co=Br(n,!0)));var s=0,v=co;do{var p=v,h=Gt(p),y=h.top,g=h.bottom,b=h.left,C=h.right,f=h.width,m=h.height,O=void 0,k=void 0,P=p.scrollWidth,F=p.scrollHeight,A=Ue(p),E=p.scrollLeft,T=p.scrollTop;p===u?(O=f<P&&(A.overflowX==="auto"||A.overflowX==="scroll"||A.overflowX==="visible"),k=m<F&&(A.overflowY==="auto"||A.overflowY==="scroll"||A.overflowY==="visible")):(O=f<P&&(A.overflowX==="auto"||A.overflowX==="scroll"),k=m<F&&(A.overflowY==="auto"||A.overflowY==="scroll"));var j=O&&(Math.abs(C-a)<=l&&E+f<P)-(Math.abs(b-a)<=l&&!!E),D=k&&(Math.abs(g-o)<=l&&T+m<F)-(Math.abs(y-o)<=l&&!!T);if(!qt[s])for(var S=0;S<=s;S++)qt[S]||(qt[S]={});(qt[s].vx!=j||qt[s].vy!=D||qt[s].el!==p)&&(qt[s].el=p,qt[s].vx=j,qt[s].vy=D,clearInterval(qt[s].pid),(j!=0||D!=0)&&(c=!0,qt[s].pid=setInterval((function(){r&&this.layer===0&&ze.active._onTouchMove(ui);var x=qt[this.layer].vy?qt[this.layer].vy*i:0,_=qt[this.layer].vx?qt[this.layer].vx*i:0;typeof d=="function"&&d.call(ze.dragged.parentNode[bn],_,x,e,ui,qt[this.layer].el)!=="continue"||Om(qt[this.layer].el,_,x)}).bind({layer:s}),24))),s++}while(t.bubbleScroll&&v!==u&&(v=Br(v,!1)));vs=c}},30),Rm=function(t){var n=t.originalEvent,r=t.putSortable,a=t.dragEl,o=t.activeSortable,l=t.dispatchSortableEvent,i=t.hideGhostForTarget,u=t.unhideGhostForTarget;if(n){var c=r||o;i();var d=n.changedTouches&&n.changedTouches.length?n.changedTouches[0]:n,s=document.elementFromPoint(d.clientX,d.clientY);u(),c&&!c.el.contains(s)&&(l("spill"),this.onSpill({dragEl:a,putSortable:r}))}};function hc(){}hc.prototype={startIndex:null,dragStart:function(t){var n=t.oldDraggableIndex;this.startIndex=n},onSpill:function(t){var n=t.dragEl,r=t.putSortable;this.sortable.captureAnimationState(),r&&r.captureAnimationState();var a=Ha(this.sortable.el,this.startIndex,this.options);a?this.sortable.el.insertBefore(n,a):this.sortable.el.appendChild(n),this.sortable.animateAll(),r&&r.animateAll()},drop:Rm};Ar(hc,{pluginName:"revertOnSpill"});function gc(){}gc.prototype={onSpill:function(t){var n=t.dragEl,r=t.putSortable,a=r||this.sortable;a.captureAnimationState(),n.parentNode&&n.parentNode.removeChild(n),a.animateAll()},drop:Rm};Ar(gc,{pluginName:"removeOnSpill"});ze.mount(new MR);ze.mount(gc,hc);/**
 * tdesign v1.20.11
 * (c) 2026 tdesign
 * @license MIT
 */function hs(e,t,n){var r=_e(e);return n-t>0?(r.splice(n+1,0,r[t]),r.splice(t,1)):(r.splice(n,0,r[t]),r.splice(t+1,1)),r}function lh(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(e);t&&(r=r.filter(function(a){return Object.getOwnPropertyDescriptor(e,a).enumerable})),n.push.apply(n,r)}return n}function oo(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?lh(Object(n),!0).forEach(function(r){G(e,r,n[r])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):lh(Object(n)).forEach(function(r){Object.defineProperty(e,r,Object.getOwnPropertyDescriptor(n,r))})}return e}function ih(e){e.parentElement!==null&&e.parentElement.removeChild(e)}function uh(e,t,n){var r=n===0?e.children[0]:e.children[n-1].nextSibling;e.insertBefore(t,r)}function LR(e,t,n){var r=Ke(e),a=r.sortOnRowDraggable,o=r.dragSort,l=r.data,i=di(e.pagination),u=En(),c=u.tableDraggableClasses,d=u.tableBaseClass,s=u.tableFullRowClasses,v=u.tableExpandClasses,p=K(e.columns||[]),h=K(null),y=w(function(){return p.value.find(function(E){return E.colKey==="drag"})}),g=w(function(){return a.value||["row","row-handler-col"].includes(o.value)}),b=w(function(){return["row-handler","row-handler-col"].includes(o.value)&&!!y.value}),C=w(function(){return["col","row-handler-col"].includes(o.value)});e.sortOnRowDraggable&&Et.error("Table","`sortOnRowDraggable` is going to be deprecated, use dragSort='row' instead.");function f(E,T){var j,D,S=(j=T.current)!==null&&j!==void 0?j:T.defaultCurrent,x=(D=T.pageSize)!==null&&D!==void 0?D:T.defaultPageSize;return!e.disableDataPage&&T&&l.value.length>x?x*(S-1)+E:E}var m=function(T){var j;if(!((T==null||(j=T.children)===null||j===void 0?void 0:j.length)===0||!b.value&&!g.value)){var D=T==null?void 0:T.querySelector("tbody");if(!D)return console.error("tbody does not exist."),null;var S=oo({animation:150,ghostClass:c.ghost,chosenClass:c.chosen,dragClass:c.dragging,filter:".".concat(s.base,",.").concat(v.row),onMove:function(_){return!Ws(_.related,s.base)},onEnd:function(_){var R;if(_.newIndex!==_.oldIndex){ih(_.item),uh(_.from,_.item,_.oldIndex);var I=_.oldIndex,$=_.newIndex;($e(e.firstFullRow)&&e.firstFullRow(ot)||t.slots.firstFullRow||t.slots["first-full-row"])&&(I-=1,$-=1),i.value&&(I=f(I,i.value),$=f($,i.value));var L={data:l.value,currentIndex:I,current:l.value[I],targetIndex:$,target:l.value[$],newData:hs(_e(e.data),I,$),e:_,sort:"row"};L.currentData=L.newData,(R=e.onDragSort)===null||R===void 0||R.call(e,L)}}},e.dragSortOptions);D&&(g.value?new ze(D,oo({},S)):new ze(D,oo(oo({},S),{},{handle:".".concat(c.handle)})))}},O=function(T,j){var D=oo({animation:150,dataIdAttr:"data-colkey",direction:"vertical",ghostClass:c.ghost,chosenClass:c.chosen,dragClass:c.dragging,handle:".".concat(d.thCellInner),onEnd:function(x){var _;if(x.newIndex!==x.oldIndex){j&&(ih(x.item),uh(x.from,x.item,x.oldIndex));var R=x.oldIndex,I=x.newIndex,$=x.target,L=j?R:I,B=j?I:R,U=$.children[L],q=$.children[B],H=ri(p.value,U.dataset.colkey),N=ri(p.value,q.dataset.colkey);(!H||!H.colKey)&&Et.error("Table","colKey is missing in ".concat(JSON.stringify(H))),(!N||!N.colKey)&&Et.error("Table","colKey is missing in ".concat(JSON.stringify(N))),L=Uv(e.columns,H.colKey),B=Uv(e.columns,N.colKey);var W={data:p.value,currentIndex:L,current:H,targetIndex:B,target:N,newData:hs(_e(e.columns),L,B),e:x,sort:"col"};W.currentData=W.newData,(_=e.onDragSort)===null||_===void 0||_.call(e,W)}}},e.dragSortOptions);T&&new ze(T,D)},k=function(T){if(!(!C.value||!T)){var j=T.querySelectorAll("thead > tr");if(j.length<=1){var D=Oe(j,1),S=D[0];O(S,!0)}else j==null||j.forEach(function(x){O(x,!1)})}};function P(E){h.value=E}function F(E){p.value=E}fe([h,p,o,n],function(E){var T=Oe(E,4),j=T[0];T[1],T[2];var D=T[3];A(j,D)});function A(E,T){var j=E;if(!(!E||!j.$el||!T.showElement))var D=setTimeout(function(){m(j.$el),k(j.$el);var S=setTimeout(function(){j.$refs.affixHeaderRef&&k(j.$refs.affixHeaderRef),clearTimeout(S)});clearTimeout(D)},60)}return{innerPagination:i,isRowDraggable:g,isRowHandlerDraggable:b,isColDraggable:C,setDragSortPrimaryTableRef:P,setDragSortColumns:F}}/**
 * tdesign v1.20.11
 * (c) 2026 tdesign
 * @license MIT
 */function NR(e){var t=wt(),n=At("table",e.locale),r=n.globalConfig,a=En(),o=a.isLoadingClass,l=a.isLoadMoreClass,i=a.asyncLoadingClass,u=w(function(){return[i,G(G({},o,e.asyncLoading==="loading"),l,e.asyncLoading==="load-more")]});function c(){var s;xt(e.asyncLoading)&&((s=e.onAsyncLoadingClick)===null||s===void 0||s.call(e,{status:e.asyncLoading}))}function d(){var s=t("asyncLoading");if(xt(s)){var v=e.asyncLoading,p={"load-more":r.value.loadingMoreText,loading:r.value.loadingText}[String(v)];return M("div",{class:u.value,onClick:c},[M(Uo,{indicator:v==="loading",loading:!!v,size:"small",text:p},null)])}return[null,!1,void 0].includes(s)?null:M("div",{class:u.value,onClick:c},[s])}return{renderAsyncLoading:d}}/**
 * tdesign v1.20.11
 * (c) 2026 tdesign
 * @license MIT
 */function BR(e){return Wg(e)||$h(e)||Os(e)||Hg()}/**
 * tdesign v1.20.11
 * (c) 2026 tdesign
 * @license MIT
 */function sh(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(e);t&&(r=r.filter(function(a){return Object.getOwnPropertyDescriptor(e,a).enumerable})),n.push.apply(n,r)}return n}function mt(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?sh(Object(n),!0).forEach(function(r){G(e,r,n[r])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):sh(Object(n)).forEach(function(r){Object.defineProperty(e,r,Object.getOwnPropertyDescriptor(n,r))})}return e}var VR=ae({name:"TableEditableCell",props:{row:Object,rowKey:String,rowIndex:Number,col:Object,colIndex:Number,oldCell:[Function,String],tableBaseClass:Object,cellEmptyContent:[Function,String],editable:{type:Boolean,default:void 0},readonly:{type:Boolean},errors:{type:Array,default:void 0},onChange:Function,onValidate:Function,onRuleChange:Function,onEditableChange:Function,cellKey:String,onCellInstanceChange:Function},emits:["update-edited-cell"],setup:function(t,n){var r,a=Ke(t),o=a.row,l=a.col,i=w(function(){var I;return(I=l.value.edit)===null||I===void 0?void 0:I.keepEditMode}),u=K(!1),c=K(i.value||((r=t.col.edit)===null||r===void 0?void 0:r.defaultEditable)||!1),d=K(),s=K(t.errors),v=Se(),p=Sn({Edit1Icon:KP}),h=p.Edit1Icon,y=function($){if(_t($)==="object"&&("rowValue"in $||$.isUpdateCurrentRow)){var L=$.isUpdateCurrentRow?ue(o.value,t.rowKey):$.rowValue;delete $.rowValue,delete $.isUpdateCurrentRow,n.emit("update-edited-cell",L,o.value,$)}else d.value=$};fe([i],function(I){I&&(c.value=!0)});var g=w(function(){var I,$;return((I=l.value.edit)===null||I===void 0||($=I.on)===null||$===void 0?void 0:$.call(I,mt(mt({},b.value),{},{editedRow:C.value,updateEditedCellValue:y})))||{}}),b=w(function(){return{rowIndex:t.rowIndex,colIndex:t.colIndex,col:t.col,row:t.row}}),C=w(function(){var I=l.value.colKey,$=I.split(".")||[],L=BR($),B=L[0],U=L.slice(1),q=mt({},o.value);return U.length?(q[B]=Ya(o.value[B]),$a(q[B],U.join("."),d.value)):$a(q,I,d.value),q}),f=w(function(){var I=ni({row:C.value,col:mt(mt({},l.value),{},{cell:t.oldCell}),rowIndex:t.rowIndex,colIndex:t.colIndex},n.slots,{cellEmptyContent:t.cellEmptyContent});return I}),m=w(function(){var I=l.value.edit;return $e(I.props)?I.props(mt(mt({},b.value),{},{editedRow:C.value,updateEditedCellValue:y})):mt({},I.props)}),O=w(function(){var I,$=l.value.edit;if(!$)return{};var L=mt({},m.value);return delete L.onChange,delete L.value,(I=$.abortEditOnEvent)===null||I===void 0||I.forEach(function(B){delete L[B]}),L}),k=w(function(){var I,$=l.value.edit;return $?!!(!((I=$.abortEditOnEvent)===null||I===void 0)&&I.includes("onChange")):!1}),P=function($){return new Promise(function(L){var B={result:[mt(mt({},b.value),{},{errorList:[],value:d.value})],trigger:$},U=$e(l.value.edit.rules)?l.value.edit.rules(b.value):l.value.edit.rules;if(!l.value.edit||!U||!U.length){var q;(q=t.onValidate)===null||q===void 0||q.call(t,B),L(!0);return}rs(d.value,U).then(function(H){var N,W=H==null?void 0:H.filter(function(z){return!z.result});B.result[0].errorList=W,(N=t.onValidate)===null||N===void 0||N.call(t,B),!W||!W.length?(s.value=[],L(!0)):(s.value=W,L(W))})})},F=function($,L){return Je($)&&Je(L)?JSON.stringify($)===JSON.stringify(L):$===L},A=function($,L){for(var B=arguments.length,U=new Array(B>2?B-2:0),q=2;q<B;q++)U[q-2]=arguments[q];P("self").then(function(H){var N,W;if(H===!0){var z=ue(o.value,l.value.colKey);if(F(d.value,z)||(d.value=z,$==null||$.apply(void 0,U)),!i.value){(N=(W=g.value)[L])===null||N===void 0||N.call(W,U[2]);var V=setTimeout(function(){var Y;s.value=[],c.value=!1,(Y=t.onEditableChange)===null||Y===void 0||Y.call(t,mt(mt({},b.value),{},{value:d.value,editedRow:mt(mt({},t.row),{},G({},t.col.colKey,d.value)),validateEdit:P,isEdit:!1})),clearTimeout(V)},0)}}})},E=w(function(){var I,$=l.value.edit,L=t.editable===void 0;if(!(!c.value||!L)){if(!($!=null&&(I=$.abortEditOnEvent)!==null&&I!==void 0&&I.length))return{};var B={},U=$==null?void 0:$.onEdited;return $.abortEditOnEvent.forEach(function(q){q!=="onChange"&&(B[q]=function(){for(var H=arguments.length,N=new Array(H),W=0;W<H;W++)N[W]=arguments[W];A.apply(void 0,[U,q,mt(mt({},b.value),{},{trigger:q,newRowData:C.value})].concat(N))})}),B}}),T=function($){var L,B,U,q,H,N,W;d.value=$;for(var z=mt(mt({},b.value),{},{value:$,editedRow:mt(mt({},t.row),{},G({},t.col.colKey,$))}),V=arguments.length,Y=new Array(V>1?V-1:0),J=1;J<V;J++)Y[J-1]=arguments[J];(L=m.value)===null||L===void 0||(B=L.onChange)===null||B===void 0||B.call.apply(B,[L,$].concat(Y)),(U=t.onChange)===null||U===void 0||U.call(t,z),(q=t.onRuleChange)===null||q===void 0||q.call(t,z),(H=g.value)===null||H===void 0||(N=H.onChange)===null||N===void 0||N.call(H,z);var ee=t.editable===void 0;if(ee&&k.value){var X,oe=(X=l.value.edit)===null||X===void 0?void 0:X.onEdited;A.apply(void 0,[oe,"change",mt(mt({},b.value),{},{trigger:"onChange",newRowData:C.value})].concat(Y))}((W=l.value.edit)===null||W===void 0?void 0:W.validateTrigger)==="change"&&P("self")},j=function($){var L;if(u.value){u.value=!1;return}if(!(!l.value.edit||!l.value.edit.component)&&c.value){var B=((L=$.composedPath)===null||L===void 0?void 0:L.call($))||$.path||[],U=B.find(function(H){var N;return(N=H.classList)===null||N===void 0?void 0:N.contains("".concat(v.value,"-popup__content"))});if(!U){var q=l.value.edit.onEdited;A(q,"",mt(mt({},b.value),{},{trigger:"document",newRowData:C.value}))}}},D=function(){var $;($=t.onEditableChange)===null||$===void 0||$.call(t,mt(mt({},b.value),{},{value:d.value,editedRow:t.row,isEdit:!0,validateEdit:P}))},S=function($){c.value=!0,D(),$.stopPropagation()},x=function(){u.value=!0,s.value=[]},_={clearValidateCellData:x};tt(function(){var I,$;((I=t.col.edit)!==null&&I!==void 0&&I.defaultEditable||($=t.col.edit)!==null&&$!==void 0&&$.keepEditMode)&&D(),t.cellKey&&t.onCellInstanceChange&&t.onCellInstanceChange(t.cellKey,_)}),pr(function(){t.cellKey&&t.onCellInstanceChange&&t.onCellInstanceChange(t.cellKey,null)});var R=w(function(){return ue(o.value,l.value.colKey)});return fe(R,function(I){d.value=I},{immediate:!0}),fe(c,function(I){var $=t.editable===void 0;!l.value.edit||!l.value.edit.component||!$||(I?yt(document,"click",j):ut(document,"click",j))},{immediate:!0}),fe(function(){return[t.editable,t.row,t.col,t.rowIndex,t.colIndex]},function(I){var $=Oe(I,1),L=$[0];if(L===!1)d.value=R.value;else if(L===!0){var B;(B=t.onRuleChange)===null||B===void 0||B.call(t,mt(mt({},b.value),{},{value:R.value,editedRow:o.value}))}},{immediate:!0}),fe(function(){return t.errors},function(I){s.value=I}),n.expose(_),function(){var I,$,L,B;if(t.readonly)return f.value;if(t.editable===void 0&&!c.value||t.editable===!1){var U;return M("div",{class:t.tableBaseClass.cellEditable,onClick:S},[f.value,((U=l.value.edit)===null||U===void 0?void 0:U.showEditIcon)!==!1&&M(h,null,null)])}var q=(I=l.value.edit)===null||I===void 0?void 0:I.component;if(!q)return Et.error("Table","edit.component is required."),null;var H=($=s.value)===null||$===void 0||($=$[0])===null||$===void 0?void 0:$.message,N=mt({},g.value);return delete N.onChange,(L=l.value.edit)!==null&&L!==void 0&&(L=L.abortEditOnEvent)!==null&&L!==void 0&&L.length&&l.value.edit.abortEditOnEvent.forEach(function(W){N[W]&&delete N[W]}),M("div",{class:t.tableBaseClass.cellEditWrap,onClick:function(z){z.stopPropagation()}},[M(q,Te({status:H?((B=s.value)===null||B===void 0||(B=B[0])===null||B===void 0?void 0:B.type)||"error":void 0,tips:H},O.value,E.value,N,{value:d.value,onChange:T}),null)])}}});/**
 * tdesign v1.20.11
 * (c) 2026 tdesign
 * @license MIT
 */function ch(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(e);t&&(r=r.filter(function(a){return Object.getOwnPropertyDescriptor(e,a).enumerable})),n.push.apply(n,r)}return n}function lo(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?ch(Object(n),!0).forEach(function(r){G(e,r,n[r])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):ch(Object(n)).forEach(function(r){Object.defineProperty(e,r,Object.getOwnPropertyDescriptor(n,r))})}return e}function zR(e){var t=Ke(e),n=t.editableRowKeys,r=new Map,a=K({}),o=w(function(){return nR(e.editableRowKeys,e.data,e.rowKey||"id")}),l=K({}),i=K({}),u=K({}),c=function(P){var F={};return P.forEach(function(A){var E=A.row,T=A.col,j=A.errorList,D=ue(E,e.rowKey||"id"),S=[D,T.colKey].join("__");j!=null&&j.length?F[S]=j:delete F[S]}),F},d=function(P){var F=r.get(P);if(F){var A=F.map(function(E){return new Promise(function(T){var j=E.editedRow,D=E.col,S=$e(D.edit.rules)?D.edit.rules(E):D.edit.rules;if(!D.edit||!S||!S.length){T(lo(lo({},E),{},{errorList:[]}));return}rs(ue(j,D.colKey),S).then(function(x){T(lo(lo({},E),{},{errorList:x.filter(function(_){return!_.result})}))})})});return new Promise(function(E,T){Promise.all(A).then(function(j){E({errors:j.filter(function(D){var S;return(S=D.errorList)===null||S===void 0?void 0:S.length}),errorMap:c(j)})},T)})}},s=function(P){return new Promise(function(F,A){d(P).then(function(E){var T,j=E.errors,D=E.errorMap;a.value=D;var S="parent";(T=e.onRowValidate)===null||T===void 0||T.call(e,{trigger:S,result:j}),F({trigger:S,result:j})},A)})},v=function(){var P=arguments.length>0&&arguments[0]!==void 0?arguments[0]:[],F=[];return P.forEach(function(A){var E,T,j;(E=A.edit)!==null&&E!==void 0&&E.component&&(T=A.edit)!==null&&T!==void 0&&T.keepEditMode&&F.push(A),(j=A.children)!==null&&j!==void 0&&j.length&&F.push.apply(F,_e(v(A.children)))}),F},p=function(){var P=e.data.map(function(j){var D;return(D=j[e.rowKey])===null||D===void 0?void 0:D.toString()}),F=Object.keys(l.value).filter(function(j){return P.includes(H$(j))}),A=v(e.columns),E=new Set,T=[];return F.forEach(function(j){var D=l.value[j],S=ue(D.row,e.rowKey||"id"),x=[S,D.col.colKey].join("__");E.add(x),T.push(D.validateEdit("parent").then(function(_){return{cellKey:j,persistKey:x,errorList:_===!0?[]:_}}))}),A.forEach(function(j){e.data.forEach(function(D,S){var x=ue(D,e.rowKey||"id"),_=[x,j.colKey].join("__");if(!E.has(_)){var R=i.value[x],I=ue(R||D,j.colKey),$=Pr(D,e.rowKey||"id",j.colKey,0,S),L={row:D,col:j,rowIndex:S,colIndex:0},B=$e(j.edit.rules)?j.edit.rules(L):j.edit.rules;!B||!B.length||T.push(rs(I,B).then(function(U){return{cellKey:$,persistKey:_,errorList:U.filter(function(q){return!q.result})}}))}})}),new Promise(function(j,D){Promise.all(T).then(function(S){var x,_={},R={};S.forEach(function(I){var $=I.cellKey,L=I.persistKey,B=I.errorList;B!=null&&B.length&&(_[$]=B,R[L]=B)}),a.value=R,(x=e.onValidate)===null||x===void 0||x.call(e,{result:_}),j({result:_})},D)})},h=function(){if(Object.keys(l.value).length)return p();for(var P=[],F=e.data||[],A=0,E=F.length;A<E;A++){var T=ue(F[A],e.rowKey||"id");P.push(d(T))}return new Promise(function(j,D){Promise.all(P).then(function(S){var x,_={};S.forEach(function(){var R=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{errorMap:{}},I=R.errorMap;I&&Object.assign(_,I)}),a.value=_,(x=e.onValidate)===null||x===void 0||x.call(e,{result:_}),j({result:_})},D)})},y=function(P,F,A){i.value[P]||(i.value[P]=Ya(F)),Object.entries(A).forEach(function(E){var T=Oe(E,2),j=T[0],D=T[1];$a(i.value[P],j,D)})},g=function(P){if(e.editableRowKeys){var F=ue(P.row,e.rowKey||"id"),A=r.get(F);if(A){var E=A.findIndex(function(T){return T.col.colKey===P.col.colKey});E===-1?A.push(P):A[E]=P,r.set(F,A)}else r.set(F,[P])}},b=function(){a.value={}},C=function(P,F){F?u.value[P]=F:delete u.value[P]},f=function(){Object.keys(u.value).forEach(function(P){var F,A;(F=u.value[P])===null||F===void 0||(A=F.clearValidateCellData)===null||A===void 0||A.call(F)})},m=function(P){var F=Pr(P.row,e.rowKey,P.col.colKey,P.colIndex);P.isEdit?l.value[F]=P:delete l.value[F]},O=function(P){var F,A=P.row,E=P.col,T=ue(A,e.rowKey||"id"),j=i.value[T];if(j&&(F=e.editableRowKeys)!==null&&F!==void 0&&F.includes(T)){var D=lo({},j);return $a(D,E.colKey,ue(j,E.colKey)),D}return A};return fe(function(){var k;return(k=n.value)===null||k===void 0?void 0:k.join(",")},function(k){var P=k.split(","),F=Object.keys(i.value);F.forEach(function(A){P.includes(A)||delete i.value[A]})}),{editedFormData:i,errorListMap:a,editableKeysMap:o,validateTableData:h,validateTableCellData:p,validateRowData:s,onRuleChange:g,clearValidateRowData:b,clearAllEditableCellData:f,onCellInstanceChange:C,onUpdateEditedCell:y,getEditRowData:O,onPrimaryTableCellEditChange:m}}/**
 * tdesign v1.20.11
 * (c) 2026 tdesign
 * @license MIT
 */function dh(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(e);t&&(r=r.filter(function(a){return Object.getOwnPropertyDescriptor(e,a).enumerable})),n.push.apply(n,r)}return n}function Xr(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?dh(Object(n),!0).forEach(function(r){G(e,r,n[r])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):dh(Object(n)).forEach(function(r){Object.defineProperty(e,r,Object.getOwnPropertyDescriptor(n,r))})}return e}var KR=["hideSortTips","dragSort","defaultExpandedRowKeys","defaultSelectedRowKeys","columnController","filterRow","sortOnRowDraggable","expandOnRowClick","expand-on-row-click","expanded-row","editable-row-keys","editable-cell-state","filter-value","multipleSort","expandIcon","expand-icon","reserveSelectedRowOnPaginate","expandedRowKeys","expandedRow","reserve-selected-row-on-paginate","reserveSelectedRowOnPaginate","selected-row-keys","selectedRowKeys","selectOnRowClick","column-controller","columnController","dragSort","drag-sort","hideSortTips","showSortColumnBgColor","filter-row","filterRow","multiple-sort","multipleSort","async-loading","onChange","onAsyncLoadingClick","onColumnChange","onColumnControllerVisibleChange","onDataChange","onDisplayColumnsChange","onDragSort","onExpandChange","onFilterChange","onSelectChange","onSortChange"],pc=ae({name:"TPrimaryTable",props:Xr(Xr({},Zo),ym),setup:function(t,n){var r=wt(),a=Ke(t),o=a.columns,l=a.columnController,i=K(null),u=K(!1),c=En(),d=c.classPrefix,s=c.tableDraggableClasses,v=c.tableBaseClass,p=c.tableSelectedClasses,h=c.tableSortClasses,y=At("table",t.locale),g=y.globalConfig,b=pm(t),C=b.sizeClassNames,f=w(function(){var rt;return(rt=t.size)!==null&&rt!==void 0?rt:g.value.size}),m=eR(t,n),O=m.tDisplayColumns,k=m.renderColumnController,P=tR(t,n),F=P.showExpandedRow,A=P.showExpandIconColumn,E=P.getExpandColumn,T=P.renderExpandedRow,j=P.onInnerExpandRowClick,D=P.getExpandedRowClass,S=iR(t,n),x=S.renderSortIcon,_=rR(t,p),R=_.selectColumn,I=_.showRowSelect,$=_.selectedRowClassNames,L=_.currentPaginateData,B=_.formatToRowSelectColumn,U=_.setTSelectedRowKeys,q=_.onInnerSelectRowClick,H=_.handleRowSelectWithAreaSelection,N=cR(t,n),W=N.hasEmptyCondition,z=N.isTableOverflowHidden,V=N.renderFilterIcon,Y=N.renderFirstFilterRow,J=N.setFilterPrimaryTableRef,ee=w(function(){return{showElement:u.value}}),X=LR(t,n,ee),oe=X.isRowHandlerDraggable,te=X.isRowDraggable,ve=X.isColDraggable,he=X.innerPagination,ce=X.setDragSortPrimaryTableRef,ge=X.setDragSortColumns,Ie=dm(t),Fe=Ie.renderTitleWidthIcon,Ge=NR(t),Ye=Ge.renderAsyncLoading,gt=zR(t),Lt=gt.errorListMap,Wt=gt.editableKeysMap,Ee=gt.validateRowData,de=gt.validateTableData,pe=gt.validateTableCellData,we=gt.onRuleChange,Pe=gt.clearValidateRowData,Ne=gt.clearAllEditableCellData,qe=gt.onCellInstanceChange,Xe=gt.onUpdateEditedCell,We=gt.getEditRowData,nt=gt.onPrimaryTableCellEditChange,ht=w(function(){return!!(F.value||I.value)}),lt=w(function(){return!!(F.value||I.value)}),$t=w(function(){var rt;return G(G(G(G(G(G(G(G({},s.colDraggable,ve.value),s.rowHandlerDraggable,oe.value),s.rowDraggable,te.value),v.overflowVisible,z.value===!1),v.tableRowEdit,t.editableRowKeys),"".concat(d,"-table--select-").concat((rt=R.value)===null||rt===void 0?void 0:rt.type),R.value),"".concat(d,"-table--row-select"),I.value),"".concat(d,"-table--row-expandable"),F.value)}),Ae=w(function(){var rt=[t.rowClassName,$.value,D];return rt.filter(function(Ve){return Ve})}),Ce=w(function(){var rt=[t.rowAttributes];return(oe.value||te.value)&&rt.push(function(Ve){var St=Ve.row;return{"data-id":ue(St,t.rowKey||"id")}}),rt.filter(function(Ve){return Ve})});tt(function(){J(i.value),ce(i.value)});var se=function(){Pe(),Ne()};n.expose({validateRowData:Ee,validateTableData:de,validateTableCellData:pe,clearValidateData:se,refreshTable:function(){i.value.refreshTable()},scrollToElement:function(Ve){i.value.scrollToElement(Ve)},scrollColumnIntoView:function(Ve){i.value.scrollColumnIntoView(Ve)},baseTableRef:i});var ye=function(Ve){var St,zt=t.rowKey||"id",Xt=ue(Ve.row,zt),Bt=Ve.col.colKey,gn=Ya(ue(Ve.row,Bt));(St=t.onRowEdit)===null||St===void 0||St.call(t,Ve);var Ut=t.data.find(function(ir){return ue(ir,zt)===Xt}),Fn=ue(Ve.row,Bt);Ut&&Ut!==Ve.row&&!Vs(gn,Fn)&&$a(Ut,Bt,Fn);var br=ue(Ve.editedRow,zt);Xe(br,Ve.row,G({},Bt,Ve.value))},xe=function(Ve){for(var St=arguments.length>1&&arguments[1]!==void 0?arguments[1]:!1,zt=[],Xt=function(){var Fn,br,ir,Rr,Ja,pt=Xr({},Ve[Bt]),Ni=((Fn=pt.children)===null||Fn===void 0?void 0:Fn.length)||((br=O.value)===null||br===void 0?void 0:br.includes(pt.colKey));if(!Ni&&(t.columnController||t.displayColumns||t.defaultDisplayColumns)&&!St)return 1;pt=B(pt);var Qa=t.sort;if(pt.sorter&&t.showSortColumnBgColor){var Bi=Qa instanceof Array?Qa:[Qa],st=Bi.find(function(cn){return cn&&cn.sortBy===pt.colKey&&cn.descending!==void 0});st&&(pt.className=pt.className instanceof Array?pt.className.concat(h.sortColumn):[pt.className,h.sortColumn])}if(pt.sorter||pt.filter){var ft=Mi(n.slots,pt,Bt),Ot=pt,nn=Ot.ellipsisTitle;pt.title=function(cn,Yt){var dn,rn=pt.sorter?x(Yt):null,ur=pt.filter?V(Yt):null,sr=(dn=i.value)===null||dn===void 0?void 0:dn.tableContentRef;return Fe([ft,rn,ur],Yt.col,Yt.colIndex,nn,sr,{classPrefix:d,ellipsisOverlayClassName:f.value!=="medium"?C[f.value]:""})},pt.ellipsisTitle=!1}if((ir=pt.edit)!==null&&ir!==void 0&&ir.component){var Mn=pt.cell;pt.cell=function(cn,Yt){var dn,rn=Xr(Xr({},Yt),{},{row:We(Yt),oldCell:Mn,rowKey:t.rowKey||"id",tableBaseClass:v,cellEmptyContent:t.cellEmptyContent,onChange:ye,onValidate:t.onRowValidate,onRuleChange:we,onEditableChange:nt}),ur=ue(Yt.row,t.rowKey||"id");t.editableRowKeys&&(rn.editable=Wt.value[ur]||!1);var sr=[ur,Yt.col.colKey].join("__"),jr=(dn=Lt.value)===null||dn===void 0?void 0:dn[sr];jr&&(rn.errors=jr),t.editableCellState&&(rn.readonly=!t.editableCellState(Yt));var Hr=Pr(Yt.row,t.rowKey||"id",Yt.col.colKey,Yt.colIndex);return M(VR,Te(rn,{cellKey:Hr,onCellInstanceChange:qe,onUpdateEditedCell:Xe}),n.slots)}}if((Rr=pt.children)!==null&&Rr!==void 0&&Rr.length){var Jt;pt.children=xe(pt.children,St||((Jt=O.value)===null||Jt===void 0?void 0:Jt.includes(pt.colKey)))}(!pt.children||(Ja=pt.children)!==null&&Ja!==void 0&&Ja.length)&&zt.push(pt)},Bt=0,gn=Ve.length;Bt<gn;Bt++)Xt();return zt},be=w(function(){var rt=xe(o.value);return A.value&&rt.unshift(E()),rt}),De=function(Ve,St){var zt,Xt;he.value=Object.assign({},he.value,Ve),L.value=St,(zt=t.onPageChange)===null||zt===void 0||zt.call(t,Ve,St);var Bt=[{pagination:Ve},{trigger:"pagination",currentData:St}];(Xt=t.onChange)===null||Xt===void 0||Xt.call.apply(Xt,[t].concat(Bt)),t.reserveSelectedRowOnPaginate||U([],{selectedRowData:[],type:"uncheck",currentRowKey:"CLEAR_ON_PAGINATE"})},Be=function(Ve){var St;(St=t.onActiveRowAction)===null||St===void 0||St.call(t,Ve),H(Ve)},He=function(Ve){t.expandOnRowClick&&j(Ve),t.selectOnRowClick&&q(Ve)},et,Nt=250,Ht=function(Ve){if(!t.onRowDblclick){He(Ve);return}et?(clearTimeout(et),et=void 0):et=setTimeout(function(){He(Ve),et=void 0},Nt)},Zt=function(Ve){u.value=Ve},ln=function(Ve,St,zt,Xt){if(!zt)return t[Ve];var Bt=St(ot),gn=r(Ve);return Bt&&!gn?function(){return Bt}:gn&&!Bt?function(){return gn}:Bt&&gn?function(){return Xt!=null&&Xt.reverse?M("div",null,[Bt,gn]):M("div",null,[gn,Bt])}:null};return function(){var rt,Ve,St=!!(l.value&&Object.keys(l.value).length),zt=St?l.value.placement||"top-right":"",Xt=St&&(zt==null?void 0:zt.indexOf("bottom"))!==-1,Bt=ln("topContent",k,St&&!Xt),gn=ln("bottomContent",k,Xt,{reverse:!0}),Ut=ln("firstFullRow",Y,!W.value),Fn=ln("lastFullRow",Ye,!!t.asyncLoading),br=Qe(),ir=br.vnode,Rr=Xr(Xr({},fa(ir.props,KR)),{},{rowKey:t.rowKey,rowClassName:Ae.value,rowAttributes:Ce.value,columns:be.value,keyboardRowHover:(rt=t.keyboardRowHover)!==null&&rt!==void 0?rt:ht.value,disableSpaceInactiveRow:(Ve=t.disableSpaceInactiveRow)!==null&&Ve!==void 0?Ve:lt.value,topContent:Bt,bottomContent:gn,firstFullRow:Ut,lastFullRow:Fn,thDraggable:["col","row-handler-col"].includes(t.dragSort),onShowElementChange:Zt,onPageChange:De,renderExpandedRow:F.value?T:void 0,onActiveRowAction:Be});return(t.expandOnRowClick||t.selectOnRowClick)&&(Rr.onRowClick=Ht),M(mm,Te(Rr,{ref:i,class:$t.value,onLeafColumnsChange:ge}),n.slots)}}});/**
 * tdesign v1.20.11
 * (c) 2026 tdesign
 * @license MIT
 */var WR={beforeDragSort:{type:Function},expandedTreeNodes:{type:Array,default:void 0},defaultExpandedTreeNodes:{type:Array,default:function(){return[]}},tree:{type:Object},treeExpandAndFoldIcon:{type:Function},onAbnormalDragSort:Function,onExpandedTreeNodesChange:Function,onTreeExpandChange:Function};/**
 * tdesign v1.20.11
 * (c) 2026 tdesign
 * @license MIT
 */function fh(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(e);t&&(r=r.filter(function(a){return Object.getOwnPropertyDescriptor(e,a).enumerable})),n.push.apply(n,r)}return n}function Pl(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?fh(Object(n),!0).forEach(function(r){G(e,r,n[r])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):fh(Object(n)).forEach(function(r){Object.defineProperty(e,r,Object.getOwnPropertyDescriptor(n,r))})}return e}var vh={code:1001,reason:"The same level of rows can not be swapped."};function _r(e,t){var n=arguments.length>2&&arguments[2]!==void 0?arguments[2]:0,r=arguments.length>3&&arguments[3]!==void 0?arguments[3]:0,a=ue(e,t);return n||r?"".concat(a,"_").concat(n||0,"_").concat(r||0,"}"):a}var HR=function(){function e(){Zg(this,e),G(this,"treeDataMap",new Map),G(this,"expandAllRowIndex",void 0),this.treeDataMap=new Map}return Yg(e,[{key:"initialTreeStore",value:function(n,r,a){var o;(o=this.treeDataMap)===null||o===void 0||o.clear(),this.initialTreeDataMap(this.treeDataMap,n,r.find(function(l){return l.colKey==="row-select"}),a)}},{key:"getAllUniqueKeys",value:function(n,r){for(var a=arguments.length>2&&arguments[2]!==void 0?arguments[2]:[],o=0,l=n.length;o<l;o++){var i=n[o];a.push(_r(i,r.rowKey));var u=ue(i,r.childrenKey);u!=null&&u.length&&this.getAllUniqueKeys(u,r,a)}return a}},{key:"getExpandedChildrenKeys",value:function(n,r){for(var a=arguments.length>2&&arguments[2]!==void 0?arguments[2]:[],o=0,l=n.length;o<l;o++){var i=n[o],u=_r(i,r.rowKey),c=this.treeDataMap.get(u);c.expanded&&a.push(u);var d=ue(i,r.childrenKey);d!=null&&d.length&&this.getExpandedChildrenKeys(d,r,a)}return a}},{key:"expandTreeNode",value:function(n,r,a){var o=this;return n.length&&n.forEach(function(l){var i=o.treeDataMap.get(l);i&&o.toggleExpandData({row:i.row,rowIndex:i.rowIndex},r,a,"expand")}),r}},{key:"foldTreeNode",value:function(n,r,a){var o=this;return n.length&&n.forEach(function(l){var i=o.treeDataMap.get(l);i&&o.toggleExpandData({row:i.row,rowIndex:i.rowIndex},r,a,"fold")}),r}},{key:"toggleExpandData",value:function(n,r,a,o){var l;if(!n)return Et.error("EnhancedTable","the node toggleExpanded doest not exist in `data`"),r;var i=ue(n.row,a.rowKey);if(rr(i))return Et.error("EnhancedTable","`rowKey` could be wrong, can not get rowValue from `data` by `rowKey`."),[];var u=ue(n.row,a.childrenKey);if(u===!0)return r;var c=this.treeDataMap.get(i);return o==="expand"&&c.expanded||o==="fold"&&!c.expanded?r:(c.rowIndex=(l=c.rowIndex)!==null&&l!==void 0?l:n.rowIndex,c.expanded=!c.expanded,this.treeDataMap.set(i,c),this.updateExpandRow(c,r,a))}},{key:"updateExpandRow",value:function(n,r,a){var o=n.row,l=n.rowIndex,i=n.expanded,u=this.treeDataMap,c=ue(o,a.childrenKey);if(!o||!c)return r;if(i)gs(u,n,i,a),Ca(u,o,c.length,"expand",a),r.splice.apply(r,[l+1,0].concat(c));else{gs(u,n,i,a);var d=n.expandChildrenLength||c.length;Ca(u,o,-1*d,"fold",a),r.splice(l+1,d)}return Jr(u,r,{rowKey:a.rowKey,minRowIndex:l+1}),r}},{key:"getData",value:function(n){return this.treeDataMap.get(n)}},{key:"updateData",value:function(n,r,a,o){var l=_r(r,o.rowKey),i=this.treeDataMap.get(n);if(!i||i.rowIndex===-1)return Fm(a,n,r,{rowKey:o.rowKey,childrenKey:o.childrenKey}),-1;if(ue(r,o.childrenKey)===!0){var u=ue(i.row,o.childrenKey);if(u!=null&&u.length)for(var c=0,d=u.length;c<d;c++){var s=_r(u[c],o.rowKey),v=this.treeDataMap.get(s);v&&this.treeDataMap.delete(s)}}var p=i.rowIndex;if(i.row=r,i.id=l,i.parent){var h=ue(i.parent.row,o.childrenKey),y=h.findIndex(function(g){return _r(g,o.rowKey)===n});h[y]=r}return this.treeDataMap.set(l,i),n!==l&&this.treeDataMap.delete(n),p}},{key:"remove",value:function(n,r,a){var o=this.treeDataMap.get(n);if(o&&o.rowIndex>=0){var l=(o.expandChildrenLength||0)+1;if(r.splice(o.rowIndex,l),o.parent){var i=ue(o.parent.row,a.childrenKey),u=i.findIndex(function(c){return ue(c,a.rowKey)===n});i.splice(u,1),Ca(this.treeDataMap,o.parent.row,-1*l,"delete",a)}this.treeDataMap.delete(n),Jr(this.treeDataMap,r,{minRowIndex:o.rowIndex,rowKey:a.rowKey})}else Et.warn("EnhancedTable","Can not remove this node, which is not appeared.");return r}},{key:"removeChildren",value:function(n,r,a){var o=this.treeDataMap.get(n);if(o&&o.rowIndex>=0){var l=o.expandChildrenLength||0;l&&r.splice(o.rowIndex+1,l),o.parent&&Ca(this.treeDataMap,o.parent.row,-1*l,"delete",a),o.expandChildrenLength=0,o.expanded=!1,$a(o.row,a.childrenKey,void 0),this.treeDataMap.set(n,o),l&&Jr(this.treeDataMap,r,{minRowIndex:o.rowIndex+1,rowKey:a.rowKey})}else Et.warn("EnhancedTable","Can not remove this node's children, which is not appeared.");return r}},{key:"appendTo",value:function(n,r,a,o){var l=this.treeDataMap.get(n);if(!this.validateDataExist(l,n))return a;for(var i=ue(l.row,o.childrenKey),u=l.expanded||!(i!=null&&i.length),c=r instanceof Array?r:[r],d=[],s=-1,v=0,p=c.length;v<p;v++){var h=c[v],y=_r(h,o.rowKey),g=this.treeDataMap.get(y);if(!this.validateDataDoubleExist(g,y))Et.warn("Table","Duplicated Data `".concat(y,"` has been removed."));else{var b=u?l.rowIndex+(l.expandChildrenLength||0)+(v+1):-1;v===0&&(s=b);var C={id:y,row:h,rowIndex:b,level:l.level+1,expanded:!1,expandChildrenLength:0,disabled:!1,path:_e(l.path),parent:l};C.path=C.path.concat(C),d.push(h),this.treeDataMap.set(y,C)}}if(!d.length)return a;if(i!=null&&i.length?l.row[o.childrenKey]=l.row[o.childrenKey].concat(d):(l.row[o.childrenKey]=d,l.expanded=!0),u){a.splice.apply(a,[s,0].concat(d));var f=d.length||1;Ca(this.treeDataMap,l.row,f,"insert",{rowKey:o.rowKey,childrenKey:o.childrenKey}),Jr(this.treeDataMap,a,{minRowIndex:s+d.length-1,rowKey:o.rowKey,count:1})}return a}},{key:"appendToRoot",value:function(n,r,a){for(var o=r.concat(n),l=n instanceof Array?n:[n],i=r.length,u=0,c=l.length;u<c;u++){var d=ue(l[u],a.rowKey);if(!d){Et.error("Table","`rowKey` could be wrong, can not get rowValue from `data` by `rowKey`.");continue}var s={id:d,row:l[u],rowIndex:i+u,level:0,expanded:!1,expandChildrenLength:0,disabled:!1};s.path=[s],this.treeDataMap.set(d,s)}return o}},{key:"insertAfter",value:function(n,r,a,o){return this.insert(n,r,a,o,"after")}},{key:"insertBefore",value:function(n,r,a,o){return this.insert(n,r,a,o,"before")}},{key:"insert",value:function(n,r,a,o,l){var i=this.treeDataMap.get(n);if(!this.validateDataExist(i,n))return a;var u=ue(r,o.rowKey),c=this.treeDataMap.get(u);if(!this.validateDataDoubleExist(c,u))return a;var d=l==="after"?i.rowIndex+1:i.rowIndex,s={id:u,row:r,rowIndex:d,level:i.level,expanded:!1,expandChildrenLength:0,disabled:!1,path:i.path.slice(0,-1),parent:i.parent};s.path=s.path.concat(s);var v=l==="after"?i.rowIndex+(i.expandChildrenLength+1):i.rowIndex;a.splice(v,0,r);var p=l==="after"?1:0;if(i.parent){var h=i.parent.row[o.childrenKey].findIndex(function(y){return n===ue(y,o.rowKey)});i.parent.row[o.childrenKey].splice(h+p,0,r),Ca(this.treeDataMap,i.parent.row,1,"insert",o)}return this.treeDataMap.set(u,s),Jr(this.treeDataMap,a,{rowKey:o.rowKey,minRowIndex:i.rowIndex+1}),a}},{key:"swapData",value:function(n,r,a){var o=r.currentIndex,l=r.targetIndex;if(o===l)return{dataSource:n,result:!0};var i=ue(r.current,a.rowKey),u=ue(r.target,a.rowKey),c=this.treeDataMap.get(i),d=this.treeDataMap.get(u);if(c.level!==d.level)return{dataSource:n,result:!1,code:vh.code,reason:vh.reason};var s=o+c.expandChildrenLength+1,v=l+d.expandChildrenLength+1,p=n.slice(o,s),h=n.slice(l,v);if(o>l){var y=n.slice(v,o),g=p.concat(h,y);n.splice(l,g.length),n.splice.apply(n,[l,0].concat(_e(g))),Jr(this.treeDataMap,n,{rowKey:a.rowKey,minRowIndex:l,maxRowIndex:s})}else{var b=n.slice(s,l),C=b.concat(h,p);n.splice(o,C.length),n.splice.apply(n,[o,0].concat(_e(C))),Jr(this.treeDataMap,n,{rowKey:a.rowKey,minRowIndex:o,maxRowIndex:v})}if(c.parent){for(var f=c.parent.row[a.childrenKey],m=0,O=-1,k=-1,P=0,F=f.length;P<F&&(ue(f[P],a.rowKey)===i&&(k=P,m+=1),ue(f[P],a.rowKey)===u&&(O=P,m+=1),!(m>=2));P++);k<O?(f.splice(O+1,0,r.current),f.splice(k,1)):(f.splice(k,1),f.splice(O,0,r.current))}return{dataSource:n,result:!0}}},{key:"expandAll",value:function(n,r){var a=this;this.expandAllRowIndex=0;var o=[],l=function(u,c){for(var d=arguments.length>2&&arguments[2]!==void 0?arguments[2]:null,s=0,v=u.length;s<v;s++){var p=u[s],h=ue(p,c.rowKey),y=a.treeDataMap.get(h),g=ue(p,c.childrenKey);if(y.rowIndex=a.expandAllRowIndex,g!==!0&&g!==null&&g!==void 0&&g.length&&(y.expanded=!0),y.expandChildrenLength=(g==null?void 0:g.length)||0,a.expandAllRowIndex+=1,o.push(p),a.treeDataMap.set(h,y),g!=null&&g.length){for(var b=d;(C=b)!==null&&C!==void 0&&C.row;){var C;b.expandChildrenLength+=g.length,a.treeDataMap.set(b.id,b),b=b.parent}l(g,c,y)}}};return l(n,r),o}},{key:"foldAll",value:function(n,r){for(var a=[],o=0,l=0,i=n.length;l<i;l++){var u=n[l],c=ue(u,r.rowKey),d=this.treeDataMap.get(c);d.rowIndex=d.level===0?o:-1,d.expanded=!1,d.expandChildrenLength=0,d.level===0&&(a.push(u),o+=1);var s=ue(u,r.childrenKey);s!=null&&s.length&&this.foldAll(s,r)}return a}},{key:"getTreeNode",value:function(n,r){for(var a=[],o=0,l=n.length;o<l;o++){var i=n[o],u=ue(i,r.rowKey),c=this.treeDataMap.get(u);c.level===0&&a.push(i)}return a}},{key:"getTreeExpandedRow",value:function(n,r){var a=this,o=arguments.length>2&&arguments[2]!==void 0?arguments[2]:"data",l=[];return n.forEach(function(i){var u=ue(i,r.rowKey),c=a.treeDataMap.get(u);c.expanded&&(o==="unique"?l.push(u):o==="data"?l.push(i):l.push(c))}),l}},{key:"initialTreeDataMap",value:function(n,r,a,o){for(var l=arguments.length>4&&arguments[4]!==void 0?arguments[4]:0,i=arguments.length>5&&arguments[5]!==void 0?arguments[5]:null,u=0,c=r.length;u<c;u++){var d=r[u],s=_r(d,o.rowKey);if(rr(s)){Et.error("EnhancedTable","`rowKey` could be wrong, can not get rowValue from `data` by `rowKey`.");return}var v=ue(d,o.childrenKey),p={id:s,row:d,rowIndex:l===0?u:-1,level:l,expanded:!1,expandChildrenLength:0,disabled:us(a,d,u),parent:i};p.path=i?i.path.concat(p):[p],n.set(s,p),v!=null&&v.length&&this.initialTreeDataMap(n,v,a,o,l+1,p)}}},{key:"updateDisabledState",value:function(n,r,a){for(var o=0,l=n.length;o<l;o++){var i=n[o],u=ue(i,a.rowKey);if(rr(u)){Et.error("EnhancedTable","`rowKey` could be wrong, can not get rowValue from `data` by `rowKey`.");return}var c=this.treeDataMap.get(u);c.disabled=us(r,i,o),this.treeDataMap.set(u,c);var d=ue(i,a.childrenKey);d!=null&&d.length&&this.updateDisabledState(d,r,a)}}},{key:"validateDataExist",value:function(n,r){return n?!0:(Et.warn("EnhancedTable","".concat(r," does not exist.")),!1)}},{key:"validateDataDoubleExist",value:function(n,r){return n?(Et.warn("EnhancedTable","Duplicated Key. ".concat(r," already exists.")),!1):!0}}])}();function Ca(e,t,n,r,a){for(var o=t;o;){var l,i=e.get(ue(o,a.rowKey)),u=(i.expandChildrenLength||0)+n;i.expandChildrenLength=Math.max(0,u),o=i==null||(l=i.parent)===null||l===void 0?void 0:l.row}r==="fold"&&jm(e,t,a)}function jm(e,t,n){var r=ue(t,n.childrenKey);r!=null&&r.length&&r.forEach(function(a){var o=e.get(ue(a,n.rowKey));o&&(o.expandChildrenLength=0,jm(e,o.row,n))})}function gs(e,t,n,r){var a=t.row,o=t.rowIndex,l=ue(a,r.childrenKey);l.forEach(function(i,u){var c=ue(i,r.rowKey),d=n?o+1+u:-1,s=e.get(c),v=Pl(Pl({},s),{},{row:i,rowIndex:d,expanded:!1,parent:t});if(e.set(c,v),!n){var p=ue(i,r.childrenKey);p!=null&&p.length&&gs(e,Pl(Pl({},v),{},{rowIndex:-1,expanded:!1}),n,r)}})}function Fm(e,t,n,r){for(var a=0,o=e.length;a<o;a++){var l=e[a];if(ue(l,r.rowKey)===t){e[a]=n;return}var i=ue(l,r.childrenKey)||[];i!=null&&i.length&&Fm(i,t,n,r)}}function Jr(e,t,n){for(var r=n.minRowIndex||0,a=n.maxRowIndex||t.length,o=r;o<a;o++){var l=t[o],i=e.get(ue(l,n.rowKey));i||Et.warn("Table","tree map went wrong"),i.rowIndex=o+((n==null?void 0:n.count)||1)-1}}function UR(){for(var e=arguments.length>0&&arguments[0]!==void 0?arguments[0]:[],t=arguments.length>1&&arguments[1]!==void 0?arguments[1]:[],n=[],r=[],a=new Map,o=new Map,l=0,i=e.length;l<i;l++)a.set(e[l],!0);for(var u=0,c=t.length;u<c;u++)o.set(t[u],!0);for(var d=0,s=e.length;d<s;d++)o.get(e[d])||r.push(e[d]);for(var v=0,p=t.length;v<p;v++)a.get(t[v])||n.push(t[v]);return{removedList:n,addedList:r}}function hh(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(e);t&&(r=r.filter(function(a){return Object.getOwnPropertyDescriptor(e,a).enumerable})),n.push.apply(n,r)}return n}function vu(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?hh(Object(n),!0).forEach(function(r){G(e,r,n[r])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):hh(Object(n)).forEach(function(r){Object.defineProperty(e,r,Object.getOwnPropertyDescriptor(n,r))})}return e}function qR(e,t){var n=t.store,r=t.dataSource,a=t.rowDataKeys,o=Ke(e),l=o.data,i=o.expandedTreeNodes,u=o.tree,c=o.onExpandedTreeNodesChange,d=K(!1),s=K(!1),v=hn(i,e.defaultExpandedTreeNodes,c,"expandedTreeNodes"),p=Oe(v,2),h=p[0],y=p[1],g=K({type:"props-change"});function b(){var k=arguments.length>0&&arguments[0]!==void 0?arguments[0]:"expand-all",P=arguments.length>1?arguments[1]:void 0,F=P||l.value;r.value=n.value.expandAll(F,a.value);var A=r.value.map(function(E){return _r(E,a.value.rowKey)});y(A,{row:void 0,rowState:void 0,rowIndex:void 0,type:"expand",trigger:k}),g.value.type="expand-all"}function C(){r.value=_e(n.value.foldAll(r.value,a.value)),y([],{row:void 0,rowState:void 0,rowIndex:void 0,type:"fold",trigger:"fold-all"})}function f(k,P){var F,A=k.row,E=k.rowIndex;g.value=vu({type:"user-reaction-change"},k);var T=_r(A,a.value.rowKey),j=n.value.treeDataMap.get(T),D=_e(h.value);if(j.expanded){for(var S=n.value.getExpandedChildrenKeys([A],a.value),x=0,_=D.length;x<_;x++){var R=D[x];S.includes(R)&&(D[x]=void 0)}D=D.filter(Boolean)}else D.push(T);var I={row:A,rowIndex:E,rowState:j,trigger:P};y(D,vu(vu({},I),{},{type:j.expanded?"fold":"expand"})),(F=e.onTreeExpandChange)===null||F===void 0||F.call(e,I)}function m(k,P){var F=arguments.length>2&&arguments[2]!==void 0?arguments[2]:[],A=UR(P,F),E=A.addedList,T=A.removedList;return n.value.expandTreeNode(E,k,a.value),n.value.foldTreeNode(T,k,a.value),_e(k)}fe([h,l],function(k,P){var F=Oe(k,1),A=F[0],E=Oe(P,1),T=E[0];if(!(!n.value.treeDataMap.size||!l.value.length)){if(g.value.type==="user-reaction-change"){var j=g.value||{},D=j.row,S=j.rowIndex;r.value=_e(n.value.toggleExpandData({row:D,rowIndex:S},_e(r.value),a.value))}else g.value.type==="props-change"&&m(r.value,A,T);g.value.type="props-change"}});var O=function(P){var F,A;(F=u.value)!==null&&F!==void 0&&F.defaultExpandAll&&!d.value?(b("default-expand-all",_e(P)),d.value=!0):(A=h.value)!==null&&A!==void 0&&A.length&&Mt(function(){r.value=m(_e(P),h.value,[])})};return{tExpandedTreeNode:h,isDefaultExpandAllExecute:d,isDefaultExpandedTreeNodesExecute:s,expandAll:b,foldAll:C,onExpandFoldIconClick:f,updateExpandOnDataChange:O}}/**
 * tdesign v1.20.11
 * (c) 2026 tdesign
 * @license MIT
 */function gh(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(e);t&&(r=r.filter(function(a){return Object.getOwnPropertyDescriptor(e,a).enumerable})),n.push.apply(n,r)}return n}function Bn(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?gh(Object(n),!0).forEach(function(r){G(e,r,n[r])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):gh(Object(n)).forEach(function(r){Object.defineProperty(e,r,Object.getOwnPropertyDescriptor(n,r))})}return e}function GR(e,t){var n=Ke(e),r=n.data,a=n.columns,o=At("table",e.locale),l=o.t,i=o.globalConfig,u=Sn({AddRectangleIcon:mP,MinusRectangleIcon:QP}),c=u.AddRectangleIcon,d=u.MinusRectangleIcon,s=K(new HR),v=di(),p=K([]),h=En(),y=h.tableTreeClasses,g=Xa(),b=w(function(){var V;return{rowKey:e.rowKey||"id",childrenKey:((V=e.tree)===null||V===void 0?void 0:V.childrenKey)||"children"}}),C=qR(e,{store:s,dataSource:p,rowDataKeys:b}),f=C.tExpandedTreeNode,m=C.isDefaultExpandAllExecute,O=C.isDefaultExpandedTreeNodesExecute,k=C.expandAll,P=C.foldAll,F=C.updateExpandOnDataChange,A=C.onExpandFoldIconClick,E=w(function(){return a.value.find(function(V){return V.colKey==="row-select"})});fe(E,function(V){s.value&&s.value.updateDisabledState(p.value,V,b.value)});var T=function(Y){var J=Bn(Bn({},Y),{},{type:"fold"}),ee=l(i.value.treeExpandAndFoldIcon,ot,J)||M(d,null,null);return g("treeExpandAndFoldIcon",{defaultNode:ee,params:J})},j=function(Y){var J=Bn(Bn({},Y),{},{type:"expand"}),ee=l(i.value.treeExpandAndFoldIcon,ot,J)||M(c,null,null);return g("treeExpandAndFoldIcon",{defaultNode:ee,params:J})};fe([r],function(){e.tree?D(r.value):p.value=r.value},{immediate:!0}),pr(function(){var V;e.tree&&((V=s.value.treeDataMap)===null||V===void 0||V.clear(),s.value=null)}),fe(function(){var V;return[a.value,(V=e.tree)===null||V===void 0?void 0:V.treeNodeColumnIndex]},function(){v.value=_()},{immediate:!0});function D(V){var Y,J=e.columns,ee=e.expandedTreeNodes,X=e.defaultExpandedTreeNodes,oe=e.tree;s.value.initialTreeStore(V,J,b.value);var te=!!(!O.value&&(X!=null&&X.length)),ve=!!(oe!=null&&oe.defaultExpandAll&&!m.value);(Y=f.value)!==null&&Y!==void 0&&Y.length&&(ee||te)||ve?(F(V),O.value=!0):p.value=_e(V)}function S(V){var Y,J;if(V!==void 0){var ee=((Y=e.tree)===null||Y===void 0?void 0:Y.indent)===void 0?24:(J=e.tree)===null||J===void 0?void 0:J.indent;return ee?{paddingLeft:"".concat(V*ee||1,"px")}:{}}}function x(V,Y){var J,ee,X=Bn({},V);V.row.VIRTUAL_SCROLL_INDEX!==void 0&&(X.rowIndex=V.row.VIRTUAL_SCROLL_INDEX),p.value=_e(s.value.toggleExpandData(X,p.value,b.value));var oe=ue(V.row,b.value.rowKey),te=(J=s.value)===null||J===void 0||(J=J.treeDataMap)===null||J===void 0?void 0:J.get(oe);(ee=e.onTreeExpandChange)===null||ee===void 0||ee.call(e,{row:V.row,rowIndex:V.rowIndex,rowState:te,trigger:Y})}function _(){for(var V,Y=e.columns,J=((V=e.tree)===null||V===void 0?void 0:V.treeNodeColumnIndex)||0;(ee=Y[J])!==null&&ee!==void 0&&ee.type||((X=Y[J])===null||X===void 0?void 0:X.colKey)==="__EXPAND_ROW_ICON_COLUMN__";){var ee,X;J+=1}return Y[J]}function R(V){if(!e.tree||V.colKey!==v.value.colKey)return V;var Y=Bn({},v.value);return Y.cell=function(J,ee){var X=ni(Bn(Bn({},ee),{},{col:Bn({},v.value)}),t.slots,{cellEmptyContent:e.cellEmptyContent}),oe=s.value.treeDataMap.get(ue(ee.row,b.value.rowKey)),te=S(oe==null?void 0:oe.level),ve=G({},y.inlineCol,!!V.ellipsis),he=ue(ee.row,b.value.childrenKey);if(he&&he instanceof Array||he===!0){var ce,ge=(ce=s.value.treeDataMap.get(ue(ee.row,b.value.rowKey)))!==null&&ce!==void 0&&ce.expanded?T(ee):j(ee);return M("div",{class:[y.col,ve],style:te},[!!(he.length||he===!0)&&M("span",{class:y.icon,onClick:function(Fe){A(ee,"expand-fold-icon"),Fe.stopPropagation()}},[ge]),X])}return M("div",{style:te,class:[ve,y.leafNode]},[M("span",{class:y.icon},null),X])},Y.ellipsis===!0&&(Y.ellipsis=function(J,ee){return ni(Bn(Bn({},ee),{},{col:Bn({},v.value)}),t.slots)}),Y}function I(V,Y){var J=s.value.updateData(V,Y,p.value,b.value),ee=_e(p.value);ee[J]=Y,p.value=ee}function $(V){return s.value.getData(V)}function L(V){p.value=_e(s.value.remove(V,p.value,b.value))}function B(V){p.value=_e(s.value.removeChildren(V,p.value,b.value))}function U(){var V=arguments.length>0&&arguments[0]!==void 0?arguments[0]:"",Y=arguments.length>1?arguments[1]:void 0;if(!V){p.value=s.value.appendToRoot(Y,p.value,b.value);return}p.value=_e(s.value.appendTo(V,Y,p.value,b.value))}function q(V,Y){p.value=_e(s.value.insertAfter(V,Y,p.value,b.value))}function H(V,Y){p.value=_e(s.value.insertBefore(V,Y,p.value,b.value))}function N(V){var Y=s.value.swapData(p.value,V,b.value);if(Y.result)p.value=_e(Y.dataSource);else{var J,ee={code:Y.code,reason:Y.reason};(J=e.onAbnormalDragSort)===null||J===void 0||J.call(e,ee)}}function W(){return s.value.getTreeNode(p.value,b.value)}function z(){var V=arguments.length>0&&arguments[0]!==void 0?arguments[0]:"data";return s.value.getTreeExpandedRow(p.value,b.value,V)}return{store:s,rowDataKeys:b,dataSource:p,swapData:N,setData:I,getData:$,remove:L,removeChildren:B,appendTo:U,insertAfter:q,insertBefore:H,formatTreeColumn:R,toggleExpandData:x,expandAll:k,foldAll:P,getTreeNode:W,resetData:D,getTreeExpandedRow:z,onExpandFoldIconClick:A}}/**
 * tdesign v1.20.11
 * (c) 2026 tdesign
 * @license MIT
 */function ph(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(e);t&&(r=r.filter(function(a){return Object.getOwnPropertyDescriptor(e,a).enumerable})),n.push.apply(n,r)}return n}function Al(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?ph(Object(n),!0).forEach(function(r){G(e,r,n[r])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):ph(Object(n)).forEach(function(r){Object.defineProperty(e,r,Object.getOwnPropertyDescriptor(n,r))})}return e}var ps=new Map;function vo(e,t,n,r){if(ps.get(t))return ps.get(t);var a=r||{allChildren:[],allChildrenKeys:[],leafNodeKeys:[]},o=ue(t,n.childrenKey);if(!o||!o.length)return a;var l=o.filter(function(b){var C;return!((C=e.get(ue(b,n.rowKey)))!==null&&C!==void 0&&C.disabled)});a.allChildren=_e(new Set(a.allChildren.concat(l)));for(var i=0,u=o.length;i<u;i++){var c=o[i],d=ue(c,n.childrenKey);if(d!=null&&d.length){var s=vo(e,c,n,a);a.allChildren=_e(new Set(a.allChildren.concat(s.allChildren)))}}for(var v=0,p=a.allChildren.length;v<p;v++){var h=a.allChildren[v],y=ue(h,n.childrenKey),g=ue(h,n.rowKey);a.allChildrenKeys.push(g),(!y||!y.length)&&a.leafNodeKeys.push(g)}return a.allChildrenKeys=_e(new Set(a.allChildrenKeys)),a.leafNodeKeys=_e(new Set(a.leafNodeKeys)),a}function YR(e,t){for(var n=e.selectedRowKeys,r=e.removeKeys,a={data:[],keys:[]},o=0,l=n.length;o<l;o++){var i=n[o];r.includes(i)||a.keys.push(i)}return a}function ZR(e){for(var t=e.treeDataMap,n=e.selectedRowKeys,r=[],a=0,o=n.length;a<o;a++){var l=n[a];r.push(t.get(l))}return r}function XR(e,t){var n=Ke(e),r=n.selectedRowKeys,a=n.tree,o=n.data,l=n.indeterminateSelectedRowKeys,i=n.onSelectChange,u=K([]),c=hn(r,e.defaultSelectedRowKeys||[],i,"selectedRowKeys"),d=Oe(c,2),s=d[0],v=d[1],p=w(function(){var f;return{rowKey:e.rowKey||"id",childrenKey:((f=e.tree)===null||f===void 0?void 0:f.childrenKey)||"children"}});fe([a,t,o,s],function(f){var m=Oe(f,2),O=m[0],k=m[1];!O||!k.size||O.checkStrictly||h()});function h(){if(!(!a.value||a.value.checkStrictly)){if(!s.value.length){u.value=[];return}for(var f=[],m={},O=0,k=s.value.length;O<k;O++){var P=s.value[O],F=t.value.get(P);if(F){var A=ue(F.row,p.value.childrenKey);if(!A||!A.length)for(var E=F.parent;E;){m[E.id]||(m[E.id]=[]),m[E.id].push(F.row);var T=m[E.id].length,j=vo(t.value,E.row,p.value),D=j.allChildrenKeys,S=f.indexOf(E.id),x=s.value.indexOf(E.id);T>0&&T<D.length&&x===-1?S===-1&&f.push(E.id):S!==-1&&f.splice(S,1),E=E.parent}}}u.value=f}}function y(f,m,O){if(!(!a.value||a.value.checkStrictly)){for(var k=_e(f),P=t.value.get(m),F=P.parent;F;){var A=vo(t.value,F.row,p.value),E=A.leafNodeKeys,T=ia(E,f),j=k.indexOf(F.id);O==="uncheck"?j!==-1&&k.splice(j,1):T.length===E.length&&j===-1&&k.push(F.id),F=F.parent}return k}}function g(f,m){if(!a.value||a.value.checkStrictly){v(f,m);return}m.currentRowKey==="CHECK_ALL_BOX"?b(m):C(f,m)}function b(f){var m=[],O=[];if(f.type==="check")for(var k=_e(t.value.values()),P=0,F=k.length;P<F;P++){var A=k[P];A.disabled||(O.push(A.row),m.push(ue(A.row,p.value.rowKey)))}var E=Al(Al({},f),{},{selectedRowData:O||[]});v(m,E)}function C(f,m){var O,k=_e(f);if(((O=e.tree)===null||O===void 0?void 0:O.checkStrictly)===!1){if((m==null?void 0:m.type)==="check"){var P=vo(t.value,m.currentRowData,p.value),F=P.allChildrenKeys;ps.set(m.currentRowData,P),k=_e(new Set(k.concat(F)))}else if((m==null?void 0:m.type)==="uncheck"){var A=vo(t.value,m.currentRowData,p.value),E=YR({selectedRowKeys:f,removeKeys:A.allChildrenKeys});k=E.keys}}k=y(k,m.currentRowKey,m.type);var T=ZR({treeDataMap:t.value,selectedRowKeys:k}),j=Al(Al({},m),{},{selectedRowData:T});v(k,j)}return{tIndeterminateSelectedRowKeys:l.value?l:u,onInnerSelectChange:g}}/**
 * tdesign v1.20.11
 * (c) 2026 tdesign
 * @license MIT
 */var JR=["store","dataSource","formatTreeColumn","swapData","onExpandFoldIconClick"];function mh(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(e);t&&(r=r.filter(function(a){return Object.getOwnPropertyDescriptor(e,a).enumerable})),n.push.apply(n,r)}return n}function Vn(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?mh(Object(n),!0).forEach(function(r){G(e,r,n[r])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):mh(Object(n)).forEach(function(r){Object.defineProperty(e,r,Object.getOwnPropertyDescriptor(n,r))})}return e}var QR=ae({name:"TEnhancedTable",props:Vn(Vn(Vn({},Zo),ym),WR),setup:function(t,n){var r=K(null),a=GR(t,n),o=a.store,l=a.dataSource,i=a.formatTreeColumn,u=a.swapData,c=a.onExpandFoldIconClick,d=Kr(a,JR),s=Se(),v=K(o.value.treeDataMap),p=XR(t,v),h=p.tIndeterminateSelectedRowKeys,y=p.onInnerSelectChange,g=function(P){for(var F=[],A=0,E=P.length;A<E;A++){var T,j,D=Vn({},P[A]);D=i(D),(T=D.children)!==null&&T!==void 0&&T.length&&(D.children=g(D.children)),(!D.children||(j=D.children)!==null&&j!==void 0&&j.length)&&F.push(D)}return F},b=w(function(){var k=!t.tree||!Object.keys(t.tree).length;return k?t.columns:g(t.columns)}),C=function(P){var F,A=P;if(P.sort==="col"){var E=P.currentIndex,T=P.targetIndex,j=hs(_e(t.columns),E,T);A=Vn(Vn({},P),{},{data:t.columns,current:t.columns[E],target:t.columns[T],newData:j,currentData:j})}if(!(t.beforeDragSort&&!t.beforeDragSort(A))){if(A.sort==="col"){var D;(D=t.onDragSort)===null||D===void 0||D.call(t,A);return}u({current:A.current,target:A.target,currentIndex:A.currentIndex,targetIndex:A.targetIndex}),(F=t.onDragSort)===null||F===void 0||F.call(t,A)}},f=function(P){var F,A;(F=t.tree)!==null&&F!==void 0&&F.expandTreeNodeOnClick&&c({row:P.row,rowIndex:P.index},"row-click"),(A=t.onRowClick)===null||A===void 0||A.call(t,P)},m=function(P,F){if(!P)return-1;if(P.rowIndex>=0)return P.rowIndex;if(P.rowIndex<0)return m(P.parent)},O=function(P){var F=P.index;if(!F&&F!==0){if(P.key===void 0||P.key===null){Et.error("Table","scrollToElement: one of `index` or `key` must exist.");return}var A=v.value.get(P.key);if(F=m(A,P.key),F<0||F===void 0){Et.error("Table","".concat(P.key," does not exist in data, check `rowKey` or `data` please."));return}}r.value.scrollToElement(Vn(Vn({},P),{},{index:F}))};return n.expose(Vn(Vn({store:o.value,dataSource:l.value},d),{},{primaryTableRef:r,validateRowData:function(P){return r.value.validateRowData(P)},validateTableData:function(){return r.value.validateTableData()},clearValidateData:function(){r.value.clearValidateData()},refreshTable:function(){r.value.refreshTable()},scrollToElement:O})),function(){var k,P=Qe(),F=P.vnode,A=Vn(Vn({},F.props),{},{rowKey:t.rowKey||"id",data:l.value,columns:b.value,indeterminateSelectedRowKeys:h.value,disableDataPage:!!(t.tree&&Object.keys(t.tree).length)||t.disableDataPage,onSelectChange:y,onDragSort:C,rowClassName:function(T){var j=T.row,D=ue(j,t.rowKey||"id"),S=v.value.get(D);return S?["".concat(s.value,"-table-tr--level-").concat(S.level),t.rowClassName]:[t.rowClassName]}});return(k=t.tree)!==null&&k!==void 0&&k.expandTreeNodeOnClick&&(A.onRowClick=f),M(pc,Te(A,{ref:r}),n.slots)}}});/**
 * tdesign v1.20.11
 * (c) 2026 tdesign
 * @license MIT
 */Ct(mm);Ct(pc);Ct(QR);var ej=Ya(pc),tj=Ct(ej,"TTable");const nj={class:"ps-api-table ps-td-table-wrap"},rj={key:1,class:"ps-api-table__empty"},aj={key:0},oj={key:1,class:"ps-api-table__empty"},lj=ae({__name:"api-table",props:{defaults:{type:Boolean,default:!0},label:{default:"参数"},requiredLabels:{default:()=>({no:"否",yes:"是"})},rows:{},summary:{type:Boolean,default:!0}},setup(e){const t=e,n=w(()=>{const r=[{colKey:"name",title:t.label,width:150}];return t.summary&&r.push({colKey:"summary",title:"功能",width:150}),r.push({colKey:"type",title:"类型",width:190},{colKey:"required",title:"必填",width:76}),t.defaults&&r.push({colKey:"default",title:"默认值",width:120}),r.push({colKey:"description",minWidth:200,title:"说明"}),r});return(r,a)=>(Z(),re("div",nj,[M(Q(tj),{data:t.rows,columns:n.value,"row-key":"name",size:"small",bordered:"",hover:"","table-layout":"auto"},{name:ie(({row:o})=>[ne("code",null,Le(o.name),1)]),summary:ie(({row:o})=>[ne("span",null,Le(o.summary??"—"),1)]),type:ie(({row:o})=>[o.type?(Z(),Me(Q(Ro),{key:0,theme:"primary",variant:"light",size:"small",class:"ps-api-table__type-tag"},{default:ie(()=>[vn(Le(o.type),1)]),_:2},1024)):(Z(),re("span",rj,"—"))]),required:ie(({row:o})=>[M(Q(Ro),{theme:o.required?"danger":"default",variant:"light",size:"small"},{default:ie(()=>[vn(Le(o.required?t.requiredLabels.yes:t.requiredLabels.no),1)]),_:2},1032,["theme"])]),default:ie(({row:o})=>[o.default?(Z(),re("code",aj,Le(o.default),1)):(Z(),re("span",oj,"—"))]),description:ie(({row:o})=>[ne("span",null,Le(o.description??""),1)]),_:1},8,["data","columns"])]))}}),Mm=je(lj,[["__scopeId","data-v-d1a59f90"]]),ij={class:"ps-api-doc ps-api-params"},uj={class:"ps-api-doc__heading"},sj=ae({__name:"api-params",props:{label:{default:"参数"},rows:{}},setup(e){const t=e;return(n,r)=>(Z(),re("section",ij,[ne("div",uj,Le(t.label),1),M(Mm,{label:t.label,rows:t.rows,summary:!1,"required-labels":{yes:"必填",no:"可选"}},null,8,["label","rows"])]))}}),cj={class:"ps-api-doc ps-api-return"},dj=["innerHTML"],fj={class:"ps-api-return__desc ps-api-doc__desc"},vj=ae({__name:"api-return",props:{type:{}},setup(e){const t=e,n=w(()=>pi(t.type));return(r,a)=>(Z(),re("section",cj,[a[0]||(a[0]=ne("div",{class:"ps-api-doc__heading"},"返回值",-1)),ne("pre",{class:"ps-api-return__type ps-api-doc__code",innerHTML:n.value},null,8,dj),ne("div",fj,[le(r.$slots,"default",{},void 0,!0)])]))}}),hj=je(vj,[["__scopeId","data-v-7e6048ce"]]),gj={class:"ps-api-doc ps-api-signature"},pj=["innerHTML"],mj=ae({__name:"api-signature",props:{signature:{}},setup(e){const t=e,n=w(()=>pi(t.signature));return(r,a)=>(Z(),re("section",gj,[a[0]||(a[0]=ne("div",{class:"ps-api-doc__heading"},"签名",-1)),ne("pre",{class:"ps-api-doc__code",innerHTML:n.value},null,8,pj)]))}}),yj={class:"ps-api-doc ps-api-type"},bj={class:"ps-api-doc__heading"},Cj={class:"ps-api-type__name"},wj={key:0,class:"ps-api-type__from"},_j=["innerHTML"],xj={key:1,class:"ps-api-doc__table-wrap"},kj={class:"ps-api-doc__table"},Sj={key:0,class:"ps-api-doc__tag ps-api-doc__tag--type"},Oj={key:1,class:"ps-api-type__empty"},Ej={key:0,class:"ps-api-type__required"},Pj={key:1,class:"ps-api-type__empty"},Aj={class:"ps-api-type__desc ps-api-doc__desc"},Dj=ae({__name:"api-type",props:{code:{},from:{},members:{},name:{}},setup(e){const t=e,n=w(()=>t.code?pi(t.code):"");return(r,a)=>{var o;return Z(),re("section",yj,[ne("div",bj,[a[0]||(a[0]=vn(" 类型 ",-1)),ne("code",Cj,Le(t.name),1),t.from?(Z(),re("span",wj,Le(t.from),1)):ke("",!0)]),n.value?(Z(),re("pre",{key:0,class:"ps-api-doc__code",innerHTML:n.value},null,8,_j)):(o=t.members)!=null&&o.length?(Z(),re("div",xj,[ne("table",kj,[a[1]||(a[1]=ne("thead",null,[ne("tr",null,[ne("th",null,"属性"),ne("th",null,"类型"),ne("th",null,"必填"),ne("th",{class:"ps-api-type__desc"},"说明")])],-1)),ne("tbody",null,[(Z(!0),re(dt,null,tn(t.members,l=>(Z(),re("tr",{key:l.name},[ne("td",null,[ne("code",null,Le(l.name),1)]),ne("td",null,[l.type?(Z(),re("span",Sj,Le(l.type),1)):(Z(),re("span",Oj,"—"))]),ne("td",null,[l.required?(Z(),re("span",Ej," 必填 ")):(Z(),re("span",Pj,"可选"))]),ne("td",Aj,Le(l.description??""),1)]))),128))])])])):ke("",!0)])}}}),Tj=je(Dj,[["__scopeId","data-v-0f0715f6"]]),Ij={class:"ps-type-block"},$j={class:"ps-type-block__header"},Rj={class:"ps-type-block__title"},jj={class:"ps-type-block__code"},Fj=ae({__name:"type-block",props:{code:{},title:{}},setup(e){const t=e,n=K(!1),r=K(!1),a=w(()=>r.value?"复制失败":n.value?"已复制":"复制");async function o(){try{await navigator.clipboard.writeText(t.code),n.value=!0,r.value=!1,window.setTimeout(()=>{n.value=!1},1500)}catch{r.value=!0}}return(l,i)=>(Z(),re("section",Ij,[ne("header",$j,[ne("span",Rj,Le(t.title??"Type Definition"),1),ne("button",{class:bt(["ps-type-block__copy",{"ps-type-block__copy--error":r.value}]),type:"button",onClick:o},Le(a.value),3)]),ne("pre",jj,[ne("code",null,Le(t.code),1)])]))}}),Mj=je(Fj,[["__scopeId","data-v-dcd7b68a"]]),Lj={class:"ps-wf-steps"},Nj=["href"],Bj={key:1,class:"ps-wf-steps__text"},Vj=ae({__name:"workflow-steps",props:{current:{},steps:{}},setup(e){const t=e,n=w(()=>t.current&&t.current>0?t.current-1:-1);return(r,a)=>(Z(),re("div",Lj,[M(Q(GI),{current:n.value,theme:"default",readonly:""},{default:ie(()=>[(Z(!0),re(dt,null,tn(t.steps,o=>(Z(),Me(Q(YI),{key:o.title,title:o.title},{title:ie(()=>[o.link?(Z(),re("a",{key:0,class:"ps-wf-steps__link",href:o.link},Le(o.title),9,Nj)):(Z(),re("span",Bj,Le(o.title),1))]),_:2},1032,["title"]))),128))]),_:1},8,["current"])]))}}),zj=je(Vj,[["__scopeId","data-v-b9530c94"]]),Kj=`const departments = ['采购部', '运营部', '财务部', '研发中心'] as const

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
`,Wj=`import { input } from './data'
import { renderTemplate } from '../render'
import template from './template.json'

await renderTemplate(template, input)
`,Hj=`{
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
`,Uj=`const first = {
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
`,qj=`import { batch, input } from './data'
import { renderTemplate } from '../render'
import template from './template.json'

await renderTemplate(template, input, batch)
`,Gj=`{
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
`,Yj=`import { createDesigner } from '@printstack/print-studio'

export function openTemplate(template: unknown) {
  const studio = createDesigner({ storage: false })
  window.addEventListener('pagehide', () => studio.dispose(), { once: true })
  studio.document.loadJson(JSON.stringify(template))
  return studio
}
`,Zj=`const kinds = [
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
`,Xj=`import { input } from './data'
import { renderTemplate } from '../render'
import template from './template.json'

await renderTemplate(template, input)
`,Jj=`{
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
`,Qj=`const tasks = [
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
`,e5=`import { input } from './data'
import { renderTemplate } from '../render'
import template from './template.json'

await renderTemplate(template, input)
`,t5=`{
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
`,n5=`const products: [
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
`,r5=`import { input } from './data'
import { renderTemplate } from '../render'
import template from './template.json'

await renderTemplate(template, input)
`,a5=`{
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
`,o5=`import {
  createBuiltinElementRegistry,
  createElement,
  createPage,
  DOCUMENT_VERSION,
} from '@printstack/print-studio/core'

import { renderTemplate } from '../render'

function createQualityLabel() {
  const registry = createBuiltinElementRegistry()
  const page = createPage(60, 40, '质检标签')
  page.templateId = 'template-none'
  page.elements.push(
    createElement(
      'rect',
      {
        x: 0,
        y: 0,
        width: 60,
        height: 10,
        props: {
          fill: '#14453d',
          stroke: '#14453d',
          strokeWidth: 0.3,
          radius: 1,
        },
      },
      registry,
    ),
    createElement(
      'text',
      {
        x: 3,
        y: 0,
        width: 54,
        height: 10,
        props: {
          text: '质检标签 · {{ inspection.result }}',
          fontSize: 11,
          fontWeight: '700',
          color: '#ffffff',
          verticalAlign: 'middle',
        },
      },
      registry,
    ),
    createElement(
      'text',
      {
        x: 3,
        y: 14,
        width: 38,
        height: 22,
        props: {
          text: '工单 {{ inspection.order }}\\n批次 {{ inspection.lot }}\\n{{ inspection.inspector }}',
          fontSize: 9,
          lineHeight: 1.5,
        },
      },
      registry,
    ),
    createElement(
      'qrcode',
      {
        x: 44,
        y: 22,
        width: 12,
        height: 12,
        props: {
          value: 'QC:{{ inspection.order }}:{{ inspection.lot }}',
          level: 'M',
        },
      },
      registry,
    ),
    createElement(
      'rect',
      {
        x: 0,
        y: 38.6,
        width: 60,
        height: 1.4,
        props: { fill: '#c9a23f', stroke: '#c9a23f', strokeWidth: 0 },
      },
      registry,
    ),
  )
  return { name: '工厂质检标签', version: DOCUMENT_VERSION, pages: [page] }
}

await renderTemplate(createQualityLabel(), {
  inspection: {
    order: 'WO-0842',
    lot: 'L-1204-A',
    result: '合格',
    inspector: '质检员 韩工',
  },
})
`,l5=`import { createPrinter } from '@printstack/print-studio/printer'
import { deserializeDocument } from '@printstack/print-studio/core'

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
  const { document: printDocument, skippedTypes } = deserializeDocument(
    template,
    printer.elements,
  )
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
`,i5=`const rows = [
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
`,u5=`import { input } from './data'
import { renderTemplate } from '../render'
import template from './template.json'

await renderTemplate(template, input)
`,s5=`{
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
`,c5=`const catalog: [name: string, unit: number][] = [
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
`,d5=`import { input } from './data'
import { renderTemplate } from '../render'
import template from './template.json'

await renderTemplate(template, input)
`,f5=`{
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
`,v5=`export const input = {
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
`,h5=`import { input } from './data'
import { renderTemplate } from '../render'
import template from './template.json'

await renderTemplate(template, input)
`,g5=`{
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
`,p5=`export const input = {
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
`,m5=`import { input } from './data'
import { renderTemplate } from '../render'
import template from './template.json'

await renderTemplate(template, input)
`,y5=`{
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
`,b5=`import template from '../../batch-pdf/template.json'
import { batch, input } from '../../batch-pdf/data'
import { renderTemplate } from '../../render'

await renderTemplate(template, input, batch)
`,C5=`import { createDesigner } from '@printstack/print-studio'
import { defineElement } from '@printstack/print-studio/core'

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
`,w5=`{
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
`,_5=`import template from '../../shipping-label/template.json'
import { input } from '../../shipping-label/data'
import { renderTemplate } from '../../render'

await renderTemplate(template, input)
`,x5=`import template from '../../product-label/template.json'
import { input } from '../../product-label/data'
import { renderTemplate } from '../../render'

await renderTemplate(template, input)
`,k5=`import template from '../../shipping-label/template.json'
import { openTemplate } from '../../designer'

const studio = openTemplate(template)
try {
  studio.document.loadJson('{invalid json')
} catch (error) {
  document.body.textContent = \`已捕获：\${String(error)}\`
}
`,S5=`import template from '../../shipping-label/template.json'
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
`,O5=`import { definePlugin } from '@printstack/print-studio'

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
`,E5=`import template from '../../sales-order/template.json'
import { input } from '../../sales-order/data'
import { renderTemplate } from '../../render'

await renderTemplate(template, input)
`,P5=`import template from '../../shipping-label/template.json'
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
`,A5=`import template from '../../sales-order/template.json'
import { input } from '../../sales-order/data'
import { renderTemplate } from '../../render'

await renderTemplate(template, input)
`,D5=`import template from '../../multi-page-report/template.json'
import { input } from '../../multi-page-report/data'
import { renderTemplate } from '../../render'

await renderTemplate(template, input)
`,T5=`import template from '../../shipping-label/template.json'
import { openTemplate } from '../../designer'
import { input } from '../../shipping-label/data'

const studio = openTemplate(template)
const preview = await studio.preview(input, { container: document.body })
window.addEventListener('pagehide', () => preview.close(), { once: true })
`,I5=`import template from '../../shipping-label/template.json'
import { input } from '../../shipping-label/data'
import { renderTemplate } from '../../render'

await renderTemplate(template, input)
`,$5=`import template from '../../shipping-label/template.json'
import { openTemplate } from '../../designer'

const studio = openTemplate(template)
await studio.mount({ el: document.body })
`,R5=`import template from '../../shipping-label/template.json'
import { input } from '../../shipping-label/data'
import { renderTemplate } from '../../render'

await renderTemplate(template, input)
`,j5=`import template from '../../shipping-label/template.json'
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
`,F5=`import template from '../../warehouse-order/template.json'
import { input } from '../../warehouse-order/data'
import { renderTemplate } from '../../render'

await renderTemplate(template, input)
`,M5=`import template from '../../shipping-label/template.json'
import { openTemplate } from '../../designer'

const studio = openTemplate(template)
document.body.textContent = \`\${studio.document.data.name} · \${studio.document.data.dataSources?.length ?? 0} 个数据源\`
`,L5=`import template from '../../sales-order/template.json'
import { openTemplate } from '../../designer'

const studio = openTemplate(template)
const page = studio.page.active.data
if (!page) throw new Error('模板没有页面')
document.body.textContent = \`\${page.width} × \${page.height} mm · 页边距 \${JSON.stringify(page.margins)}\`
`,N5=`import template from '../../shipping-label/template.json'
import { openTemplate } from '../../designer'

const studio = openTemplate(template)
const saved = JSON.stringify(studio.document.data)
studio.document.rename('临时名称')
studio.document.loadJson(saved)
document.body.textContent = \`已恢复：\${studio.document.data.name}\`
`,B5=`import template from '../../product-label/template.json'
import { input } from '../../product-label/data'
import { renderTemplate } from '../../render'

await renderTemplate(template, input)
`,V5=`import { createDesigner } from '@printstack/print-studio'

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
`,z5=`export const input = {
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
`,K5=`import { input } from './data'
import { renderTemplate } from '../render'
import template from './template.json'

await renderTemplate(template, input)
`,W5=`{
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
`,H5=[{id:"shipping-label",label:"快递面单"},{id:"product-label",label:"商品价签"},{id:"shelf-label",label:"仓库货架标签"},{id:"batch-codes",label:"资产盘点标签"},{id:"sales-order",label:"销售订单"},{id:"warehouse-order",label:"出入库单"},{id:"pick-list",label:"仓库拣货单"},{id:"retail-receipt",label:"零售小票"},{id:"multi-page-report",label:"跨页对账单"},{id:"batch-pdf",label:"批量面单 PDF"}],U5=[{id:"workspace",label:"嵌入设计器与保存",template:"shipping-label",helpers:["data"]},{id:"quick-start",label:"设计器实例快速体验",template:"shipping-label",helpers:["designer"]},{id:"mount-designer",label:"命令式挂载与卸载",template:"shipping-label",helpers:["designer"]},{id:"order-full",label:"从模板到销售订单",template:"sales-order",helpers:["data","render"]},{id:"data-binding",label:"数据源与表达式绑定",template:"shipping-label",helpers:["data","render"]},{id:"tutorial-create-template",label:"加载模板与数据源",template:"shipping-label",helpers:["designer"]},{id:"tutorial-page-size",label:"纸张尺寸与页边距",template:"sales-order",helpers:["designer"]},{id:"tutorial-save-load",label:"模板序列化与恢复",template:"shipping-label",helpers:["designer"]},{id:"output",label:"HTML 与 PDF 导出",template:"multi-page-report",helpers:["data","render"]},{id:"batch-export",label:"批量导出独立 PDF",template:"batch-pdf",helpers:["data","render"]},{id:"renderer",label:"纯输出运行时",template:"shipping-label",helpers:["data","render"]},{id:"events",label:"监听文档事件",template:"shipping-label",helpers:["designer"]},{id:"state",label:"读取设计器状态",template:"shipping-label",helpers:["designer"]},{id:"elements",label:"内置打印元素",template:"product-label",helpers:["data","render"]},{id:"tutorial-style-layout",label:"元素样式与图层",template:"product-label",helpers:["data","render"]},{id:"layout",label:"页面母版与跟随区块",template:"sales-order",helpers:["data","render"]},{id:"table-fill",label:"固定行数自动补空行",template:"warehouse-order",helpers:["data","render"]},{id:"preview",label:"查看打印预览",template:"shipping-label",helpers:["designer","data"]},{id:"print",label:"浏览器打印",template:"shipping-label",helpers:["data","render"]},{id:"customization",label:"注册自定义元素插件",template:"tutorials/customization"},{id:"extension",label:"注册业务扩展",template:"shipping-label",helpers:["designer"]},{id:"errors",label:"捕获无效模板错误",template:"shipping-label",helpers:["designer"]}],q5=Object.assign({"../examples/batch-codes/data.ts":Kj,"../examples/batch-codes/main.ts":Wj,"../examples/batch-codes/template.json":Hj,"../examples/batch-pdf/data.ts":Uj,"../examples/batch-pdf/main.ts":qj,"../examples/batch-pdf/template.json":Gj,"../examples/designer.ts":Yj,"../examples/multi-page-report/data.ts":Zj,"../examples/multi-page-report/main.ts":Xj,"../examples/multi-page-report/template.json":Jj,"../examples/pick-list/data.ts":Qj,"../examples/pick-list/main.ts":e5,"../examples/pick-list/template.json":t5,"../examples/product-label/data.ts":n5,"../examples/product-label/main.ts":r5,"../examples/product-label/template.json":a5,"../examples/quality-label/main.ts":o5,"../examples/render.ts":l5,"../examples/retail-receipt/data.ts":i5,"../examples/retail-receipt/main.ts":u5,"../examples/retail-receipt/template.json":s5,"../examples/sales-order/data.ts":c5,"../examples/sales-order/main.ts":d5,"../examples/sales-order/template.json":f5,"../examples/shelf-label/data.ts":v5,"../examples/shelf-label/main.ts":h5,"../examples/shelf-label/template.json":g5,"../examples/shipping-label/data.ts":p5,"../examples/shipping-label/main.ts":m5,"../examples/shipping-label/template.json":y5,"../examples/tutorials/batch-export/main.ts":b5,"../examples/tutorials/customization/main.ts":C5,"../examples/tutorials/customization/template.json":w5,"../examples/tutorials/data-binding/main.ts":_5,"../examples/tutorials/elements/main.ts":x5,"../examples/tutorials/errors/main.ts":k5,"../examples/tutorials/events/main.ts":S5,"../examples/tutorials/extension/main.ts":O5,"../examples/tutorials/layout/main.ts":E5,"../examples/tutorials/mount-designer/main.ts":P5,"../examples/tutorials/order-full/main.ts":A5,"../examples/tutorials/output/main.ts":D5,"../examples/tutorials/preview/main.ts":T5,"../examples/tutorials/print/main.ts":I5,"../examples/tutorials/quick-start/main.ts":$5,"../examples/tutorials/renderer/main.ts":R5,"../examples/tutorials/state/main.ts":j5,"../examples/tutorials/table-fill/main.ts":F5,"../examples/tutorials/tutorial-create-template/main.ts":M5,"../examples/tutorials/tutorial-page-size/main.ts":L5,"../examples/tutorials/tutorial-save-load/main.ts":N5,"../examples/tutorials/tutorial-style-layout/main.ts":B5,"../examples/tutorials/workspace/main.ts":V5,"../examples/warehouse-order/data.ts":z5,"../examples/warehouse-order/main.ts":K5,"../examples/warehouse-order/template.json":W5});function na(e){const t=q5[`../examples/${e}`];if(t===void 0)throw new Error(`示例缺少文件：${e}`);return t}function mc(e,t){let n=na(`${e}/main.ts`).replaceAll("'../render'","'./render'");return t&&(n=n.replaceAll("'../../render'","'./render'").replaceAll("'../../designer'","'./designer'").replaceAll(`'../../${t}/`,"'./")),n}const G5=H5.map(({id:e,label:t})=>({id:e,label:t,scene:!0,files:{"main.ts":mc(e),"template.json":na(`${e}/template.json`),"data.ts":na(`${e}/data.ts`),"render.ts":na("render.ts")}}));function Y5({id:e,label:t,template:n,helpers:r=[]}){const a=`tutorials/${e}`,o={"main.ts":mc(a,n),"template.json":na(`${n}/template.json`)};for(const l of r)o[`${l}.ts`]=na(l==="data"?`${n}/data.ts`:`${l}.ts`);return{id:e,label:t,files:o}}const Z5=[...G5,...U5.map(Y5),{id:"quality-label",label:"代码构造模板 · 工厂质检标签",files:{"main.ts":mc("quality-label"),"render.ts":na("render.ts")}}];function X5(e){return Z5.find(t=>t.id===e)}const J5={class:"ps-code-demo"},Q5={class:"ps-code-demo__header"},eF={class:"ps-code-demo__title"},tF={key:0,class:"ps-code-demo__desc"},nF={key:0,class:"ps-code-demo__code","aria-label":"示例源码"},rF={class:"ps-code-demo__filebar"},aF={class:"ps-code-demo__files",role:"group","aria-label":"示例文件"},oF={class:"ps-code-demo__copy"},lF={class:"ps-code-demo__source"},iF=["innerHTML"],uF={key:1,class:"ps-code-demo__fallback"},sF={class:"ps-code-demo__preview"},cF=["src","title"],dF={class:"ps-code-demo__toolbar"},fF=["data-status"],vF={class:"ps-code-demo__actions"},hF=ae({__name:"code-demo",props:{description:{},height:{default:470},id:{},initiallyExpanded:{type:Boolean,default:!0},title:{}},setup(e){const t=e,{isDark:n}=yh(),r=w(()=>X5(t.id)),a=w(()=>{var m;return Object.keys(((m=r.value)==null?void 0:m.files)??{})}),o=K("main.ts"),l=K(t.initiallyExpanded),i=K(""),u=K(),c=K(0),d=K("");let s;const v={idle:"待运行",running:"运行中…",done:"运行完成",error:"运行出错"},p=K("idle"),h=w(()=>{var m;return t.title||((m=r.value)==null?void 0:m.label)||t.id}),y=w(()=>{var m;return((m=r.value)==null?void 0:m.files[o.value])??""});function g(m){return si(`/playground/index.html?${new URLSearchParams({example:t.id,mode:m})}`)}function b(m){var k;const O=m.data;m.origin!==window.location.origin||m.source!==((k=u.value)==null?void 0:k.contentWindow)||(O==null?void 0:O.source)!=="print-studio-demo"||typeof O.status=="string"&&Object.hasOwn(v,O.status)&&(p.value=O.status)}tt(()=>{window.addEventListener("message",b),fe([y,o,n,l],async([m,O,k,P],F,A)=>{let E=!1;if(A(()=>{E=!0}),d.value="",!(!P||!m))try{const{codeToHtml:T}=await _h(async()=>{const{codeToHtml:D}=await import("./dist.BywsfE-s.js");return{codeToHtml:D}},__vite__mapDeps([2,1])),j=await T(m,{lang:O.endsWith(".json")?"json":"ts",theme:k?"github-dark":"github-light"});E||(d.value=j)}catch{}},{immediate:!0})}),Oh(()=>{typeof window<"u"&&window.removeEventListener("message",b),clearTimeout(s)});function C(){p.value="idle",c.value+=1}async function f(){try{await navigator.clipboard.writeText(y.value),i.value="已复制"}catch{i.value="无法访问剪贴板，请手动复制。"}clearTimeout(s),s=window.setTimeout(()=>{i.value=""},2e3)}return(m,O)=>{const k=zr("ClientOnly");return Z(),re("div",J5,[ne("div",Q5,[ne("div",eF,Le(h.value),1),e.description?(Z(),re("p",tF,Le(e.description),1)):ke("",!0)]),ne("div",{class:bt(["ps-code-demo__body",{"ps-code-demo__body--split":l.value}]),style:ys({"--ps-demo-height":`${e.height}px`})},[l.value?(Z(),re("section",nF,[ne("div",rF,[ne("div",aF,[(Z(!0),re(dt,null,tn(a.value,P=>(Z(),Me(Q(on),{key:P,"aria-pressed":o.value===P,theme:o.value===P?"primary":"default",variant:"text",size:"small",onClick:F=>o.value=P},{default:ie(()=>[vn(Le(P),1)]),_:2},1032,["aria-pressed","theme","onClick"]))),128))]),ne("div",oF,[M(Q(Ti),{content:i.value||"复制代码",placement:"top"},{default:ie(()=>[M(Q(on),{"aria-label":"复制代码",shape:"square",size:"small",variant:"text",onClick:f},{icon:ie(()=>[M(Q(VP))]),_:1})]),_:1},8,["content"])])]),ne("div",lF,[d.value?(Z(),re("div",{key:0,class:"ps-code-demo__shiki",innerHTML:d.value},null,8,iF)):(Z(),re("pre",uF,[ne("code",null,Le(y.value),1)]))])])):ke("",!0),ne("div",sF,[M(k,null,{default:ie(()=>[(Z(),re("iframe",{key:c.value,ref_key:"frame",ref:u,class:"ps-code-demo__iframe",src:g("preview"),title:h.value,loading:"lazy"},null,8,cF))]),_:1})])],6),ne("div",dF,[ne("span",{class:"ps-code-demo__status",role:"status","data-status":p.value},Le(i.value||v[p.value]),9,fF),ne("div",vF,[M(Q(on),{variant:"text",size:"small",onClick:C},{default:ie(()=>[...O[1]||(O[1]=[vn(" 重置预览 ",-1)])]),_:1}),M(Q(on),{variant:"text",size:"small","aria-expanded":l.value,onClick:O[0]||(O[0]=P=>l.value=!l.value)},{default:ie(()=>[vn(Le(l.value?"折叠代码":"展开代码"),1)]),_:1},8,["aria-expanded"]),M(Q(on),{variant:"text",size:"small",tag:"a",href:g("editor"),target:"_blank",rel:"noopener"},{default:ie(()=>[...O[2]||(O[2]=[vn(" 在 Playground 运行 ↗ ",-1)])]),_:1},8,["href"])])])])}}}),gF=je(hF,[["__scopeId","data-v-0f962ce2"]]);function pF(){if(typeof document>"u")return;const e=()=>{const n=document.documentElement.classList.contains("dark");document.documentElement.setAttribute("theme-mode",n?"dark":"light")};e(),new MutationObserver(e).observe(document.documentElement,{attributeFilter:["class"],attributes:!0})}const yF={enhanceApp({app:e}){pF(),e.component("ApiTable",Mm),e.component("CodeDemo",gF),e.component("TypeBlock",Mj),e.component("WorkflowSteps",zj),e.component("ApiDoc",e1),e.component("ApiSignature",mj),e.component("ApiParams",sj),e.component("ApiReturn",hj),e.component("ApiType",Tj),e.component("ApiExample",s1)},extends:Uw};export{yF as R,PC as c,at as u};
