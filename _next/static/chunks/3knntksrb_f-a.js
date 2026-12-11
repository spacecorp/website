(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,(()=>{"use strict";return[8080,(a,b,c)=>{Object.defineProperty(c,"__esModule",{value:!0}),Object.defineProperty(c,"Image",{enumerable:!0,get:function(){return t}});let d=a.r(5597),e=a.r(4581),f=a.r(6196),g=e._(a.r(3907)),h=d._(a.r(2798)),i=d._(a.r(5067)),j=a.r(5325),k=a.r(7740),l=a.r(4954),m=d._(a.r(4703)),n=a.r(9367);function o(a,b,c,d,e,f,g){let h=a?.src;a&&a["data-loaded-src"]!==h&&(a["data-loaded-src"]=h,("decode"in a?a.decode():Promise.resolve()).catch(()=>{}).then(()=>{if(a.parentElement&&a.isConnected){if("empty"!==b&&e(!0),c?.current){let b=new Event("load");Object.defineProperty(b,"target",{writable:!1,value:a});let d=!1,e=!1;c.current({...b,nativeEvent:b,currentTarget:a,target:a,isDefaultPrevented:()=>d,isPropagationStopped:()=>e,persist:()=>{},preventDefault:()=>{d=!0,b.preventDefault()},stopPropagation:()=>{e=!0,b.stopPropagation()}})}d?.current&&d.current(a)}}))}function p(a){return g.use?{fetchPriority:a}:{fetchpriority:a}}"u"<typeof window&&(globalThis.__NEXT_IMAGE_IMPORTED=!0);let q="u"<typeof window?g.useEffect:g.useLayoutEffect,r=(0,g.forwardRef)(({src:a,srcSet:b,sizes:c,height:d,width:e,decoding:h,className:i,style:j,fetchPriority:k,placeholder:l,loading:m,unoptimized:r,fill:s,onLoadRef:t,onLoadingCompleteRef:u,setBlurComplete:v,setShowAltText:w,sizesInput:x,onLoad:y,onError:z,...A},B)=>{let C=(0,g.useRef)(!1),D=(0,g.useRef)(null);q(()=>{let{current:a}=C,{current:b}=D;a||null===b||(z&&(b.src=b.src),b.complete&&o(b,l,t,u,v,r,x),C.current=!0)},[a,l,t,u,z,r,x]);let E=(0,n.useMergedRef)(B,D);return(0,f.jsx)("img",{...A,...p(k),loading:m,width:e,height:d,decoding:h,"data-nimg":s?"fill":"1",className:i,style:j,sizes:c,srcSet:b,src:a,ref:E,onLoad:a=>{o(a.currentTarget,l,t,u,v,r,x)},onError:a=>{w(!0),"empty"!==l&&v(!0),z&&z(a)}})});function s({isAppRouter:a,imgAttributes:b}){let c={as:"image",imageSrcSet:b.srcSet,imageSizes:b.sizes,crossOrigin:b.crossOrigin,referrerPolicy:b.referrerPolicy,...p(b.fetchPriority)};return a&&h.default.preload?(h.default.preload(b.src,c),null):(0,f.jsx)(i.default,{children:(0,f.jsx)("link",{rel:"preload",href:b.srcSet?void 0:b.src,...c},"__nimg-"+b.src+b.srcSet+b.sizes)})}let t=(0,g.forwardRef)((a,b)=>{let c=(0,g.useContext)(k.RouterContext),d=(0,l.useImageConfig)(),{onLoad:e,onLoadingComplete:h}=a,i=(0,g.useRef)(e);(0,g.useEffect)(()=>{i.current=e},[e]);let n=(0,g.useRef)(h);(0,g.useEffect)(()=>{n.current=h},[h]);let[o,p]=(0,g.useState)(!1),[q,t]=(0,g.useState)(!1),{props:u,meta:v}=(0,j.getImgProps)(a,{defaultLoader:m.default,imgConf:d,blurComplete:o,showAltText:q});return(0,f.jsxs)(f.Fragment,{children:[(0,f.jsx)(r,{...u,unoptimized:v.unoptimized,placeholder:v.placeholder,fill:v.fill,onLoadRef:i,onLoadingCompleteRef:n,setBlurComplete:p,setShowAltText:t,sizesInput:a.sizes,ref:b}),v.preload?(0,f.jsx)(s,{isAppRouter:!c,imgAttributes:u}):null]})});("function"==typeof c.default||"object"==typeof c.default&&null!==c.default)&&void 0===c.default.__esModule&&(Object.defineProperty(c.default,"__esModule",{value:!0}),Object.assign(c.default,c),b.exports=c.default)},4954,(a,b,c)=>{Object.defineProperty(c,"__esModule",{value:!0}),Object.defineProperty(c,"useImageConfig",{enumerable:!0,get:function(){return h}});let d=a.r(3907),e=a.r(5573),f=a.r(2803),g={deviceSizes:[640,750,828,1080,1200,1920,2048,3840],imageSizes:[32,48,64,96,128,256,384],qualities:[75],path:"/_next/image",loader:"default",dangerouslyAllowSVG:!1,unoptimized:!0};function h(){let a=(0,d.useContext)(f.ImageConfigContext);return(0,e.prepareImageConfig)(g,a)}("function"==typeof c.default||"object"==typeof c.default&&null!==c.default)&&void 0===c.default.__esModule&&(Object.defineProperty(c.default,"__esModule",{value:!0}),Object.assign(c.default,c),b.exports=c.default)},7600,(a,b,c)=>{function d(a,b){let c=a||75;return b?.qualities?.length?b.qualities.reduce((a,b)=>Math.abs(b-c)<Math.abs(a-c)?b:a,b.qualities[0]):c}Object.defineProperty(c,"__esModule",{value:!0}),Object.defineProperty(c,"findClosestQuality",{enumerable:!0,get:function(){return d}})},5325,(a,b,c)=>{Object.defineProperty(c,"__esModule",{value:!0}),Object.defineProperty(c,"getImgProps",{enumerable:!0,get:function(){return i}});let d=a.r(2678),e=a.r(4073),f=["-moz-initial","fill","none","scale-down",void 0];function g(a){return void 0!==a.default}function h(a){return void 0===a?a:"number"==typeof a?Number.isFinite(a)?a:0/0:"string"==typeof a&&/^[0-9]+$/.test(a)?parseInt(a,10):0/0}function i({src:a,sizes:b,unoptimized:c=!1,priority:j=!1,preload:k=!1,loading:l,className:m,quality:n,width:o,height:p,fill:q=!1,style:r,overrideSrc:s,onLoad:t,onLoadingComplete:u,placeholder:v="empty",blurDataURL:w,fetchPriority:x,decoding:y="async",layout:z,objectFit:A,objectPosition:B,lazyBoundary:C,lazyRoot:D,...E},F){var G;let H,I,{imgConf:J,showAltText:K,blurComplete:L,defaultLoader:M}=F;if(void 0===M)throw Error("images.loaderFile detected but the file is missing default export.\nRead more: https://nextjs.org/docs/messages/invalid-images-config");let N=E.loader||M;delete E.loader,delete E.srcSet;let O="__next_img_default"in N;if(O){if("custom"===J.loader)throw Error(`Image with src "${a}" is missing "loader" prop.
Read more: https://nextjs.org/docs/messages/next-image-missing-loader`)}else{let a=N;N=b=>{let{config:c,...d}=b;return a(d)}}if(z){"fill"===z&&(q=!0);let a={intrinsic:{maxWidth:"100%",height:"auto"},responsive:{width:"100%",height:"auto"}}[z];a&&(r={...r,...a});let c={responsive:"100vw",fill:"100vw"}[z];c&&!b&&(b=c)}let P="",Q=h(o),R=h(p);if((G=a)&&"object"==typeof G&&(g(G)||void 0!==G.src)){let b=g(a)?a.default:a;if(!b.src)throw Error(`An object should only be passed to the image component src parameter if it comes from a static image import. It must include src. Received ${JSON.stringify(b)}`);if(!b.height||!b.width)throw Error(`An object should only be passed to the image component src parameter if it comes from a static image import. It must include height and width. Received ${JSON.stringify(b)}`);if(H=b.blurWidth,I=b.blurHeight,w=w||b.blurDataURL,P=b.src,!q)if(Q||R){if(Q&&!R){let a=Q/b.width;R=Math.round(b.height*a)}else if(!Q&&R){let a=R/b.height;Q=Math.round(b.width*a)}}else Q=b.width,R=b.height}let S=!j&&!k&&("lazy"===l||void 0===l);(!(a="string"==typeof a?a:P)||a.startsWith("data:")||a.startsWith("blob:"))&&(c=!0,S=!1),J.unoptimized&&(c=!0),O&&!J.dangerouslyAllowSVG&&a.split("?",1)[0].endsWith(".svg")&&(c=!0);let T=h(n),U=Object.assign(q?{position:"absolute",height:"100%",width:"100%",left:0,top:0,right:0,bottom:0,objectFit:A,objectPosition:B}:{},K?{}:{color:"transparent"},r),V=L||"empty"===v?null:"blur"===v?`url("data:image/svg+xml;charset=utf-8,${(0,e.getImageBlurSvg)({widthInt:Q,heightInt:R,blurWidth:H,blurHeight:I,blurDataURL:w||"",objectFit:U.objectFit})}")`:`url("${v}")`,W=f.includes(U.objectFit)?"fill"===U.objectFit?"100% 100%":"cover":U.objectFit,X=V?{backgroundSize:W,backgroundPosition:U.objectPosition||"50% 50%",backgroundRepeat:"no-repeat",backgroundImage:V}:{},Y=function({config:a,src:b,unoptimized:c,width:e,quality:f,sizes:g,loader:h}){if(c){if(b.startsWith("/")&&!b.startsWith("//")){let a=(0,d.getDeploymentId)();if(b.includes("/_next/static/immutable")&&!(0,d.getAssetToken)())a=void 0;else if(a){let c=b.indexOf("?");if(-1!==c){let d=new URLSearchParams(b.slice(c+1));d.get("dpl")||(d.append("dpl",a),b=b.slice(0,c)+"?"+d.toString())}else b+=`?dpl=${a}`}}return{src:b,srcSet:void 0,sizes:void 0}}let{widths:i,kind:j}=function({deviceSizes:a,allSizes:b},c,d){if(d){let c=/(^|\s)(1?\d?\d)vw/g,e=[];for(let a;a=c.exec(d);)e.push(parseInt(a[2]));if(e.length){let c=.01*Math.min(...e);return{widths:b.filter(b=>b>=a[0]*c),kind:"w"}}return{widths:b,kind:"w"}}return"number"!=typeof c?{widths:a,kind:"w"}:{widths:[...new Set([c,2*c].map(a=>b.find(b=>b>=a)||b[b.length-1]))],kind:"x"}}(a,e,g),k=i.length-1;return{sizes:g||"w"!==j?g:"100vw",srcSet:i.map((c,d)=>`${h({config:a,src:b,quality:f,width:c})} ${"w"===j?c:d+1}${j}`).join(", "),src:h({config:a,src:b,quality:f,width:i[k]})}}({config:J,src:a,unoptimized:c,width:Q,quality:T,sizes:b,loader:N}),Z=S?"lazy":l;return{props:{...E,loading:Z,fetchPriority:x,width:Q,height:R,decoding:y,className:m,style:{...U,...X},sizes:Y.sizes,srcSet:Y.srcSet,src:s||Y.src},meta:{unoptimized:c,preload:k||j,placeholder:v,fill:q}}}},4073,(a,b,c)=>{function d({widthInt:a,heightInt:b,blurWidth:c,blurHeight:e,blurDataURL:f,objectFit:g}){let h=c?40*c:a,i=e?40*e:b,j=h&&i?`viewBox='0 0 ${h} ${i}'`:"";return`%3Csvg xmlns='http://www.w3.org/2000/svg' ${j}%3E%3Cfilter id='b' color-interpolation-filters='sRGB'%3E%3CfeGaussianBlur stdDeviation='20'/%3E%3CfeColorMatrix values='1 0 0 0 0 0 1 0 0 0 0 0 1 0 0 0 0 0 100 -1' result='s'/%3E%3CfeFlood x='0' y='0' width='100%25' height='100%25'/%3E%3CfeComposite operator='out' in='s'/%3E%3CfeComposite in2='SourceGraphic'/%3E%3CfeGaussianBlur stdDeviation='20'/%3E%3C/filter%3E%3Cimage width='100%25' height='100%25' x='0' y='0' preserveAspectRatio='${j?"none":"contain"===g?"xMidYMid":"cover"===g?"xMidYMid slice":"none"}' style='filter: url(%23b);' href='${f}'/%3E%3C/svg%3E`}Object.defineProperty(c,"__esModule",{value:!0}),Object.defineProperty(c,"getImageBlurSvg",{enumerable:!0,get:function(){return d}})},4703,(a,b,c)=>{Object.defineProperty(c,"__esModule",{value:!0}),Object.defineProperty(c,"default",{enumerable:!0,get:function(){return g}});let d=a.r(7600),e=a.r(2678);function f({config:a,src:b,width:c,quality:g}){let h=(0,e.getDeploymentId)();if(b.startsWith("/")&&!b.startsWith("//"))if(b.includes("/_next/static/immutable")&&!(0,e.getAssetToken)())h=void 0;else{let a=b.indexOf("?");if(-1!==a){let c=new URLSearchParams(b.slice(a+1)),d=c.get("dpl");if(d){h=d,c.delete("dpl");let e=c.toString();b=b.slice(0,a)+(e?"?"+e:"")}}}if(b.startsWith("/")&&b.includes("?")&&a.localPatterns?.length===1&&"**"===a.localPatterns[0].pathname&&""===a.localPatterns[0].search)throw Error(`Image with src "${b}" is using a query string which is not configured in images.localPatterns.
Read more: https://nextjs.org/docs/messages/next-image-unconfigured-localpatterns`);let i=(0,d.findClosestQuality)(g,a);return`${a.path}?url=${encodeURIComponent(b)}&w=${c}&q=${i}${b.startsWith("/")&&h?`&dpl=${h}`:""}`}f.__next_img_default=!0;let g=f},3115,a=>{var b=a.i(6196),c=a.i(3934),d=a.i(9727),e=a.i(4338),f=a.i(8080),f=f;let g=a=>(0,b.jsxs)("svg",{width:"100%",height:"100%",viewBox:"0 0 780 94",xmlns:"http://www.w3.org/2000/svg",...a,children:[(0,b.jsx)("path",{d:"M422.319,45.235C420.39,45.235 418.844,43.702 418.844,41.827C418.844,39.939 420.39,38.41 422.319,38.41C424.223,38.41 425.786,39.939 425.786,41.827C425.786,43.702 424.223,45.235 422.319,45.235M422.319,30.918C416.19,30.918 411.194,35.818 411.194,41.827C411.194,47.839 416.19,52.727 422.319,52.727C428.448,52.727 433.444,47.839 433.444,41.827C433.444,35.818 428.448,30.918 422.319,30.918"}),(0,b.jsx)("path",{d:"M589.49,51.697C582.815,78.617 582.157,79.734 576.707,79.734L565.095,79.734C559.649,79.734 558.745,78.617 552.078,51.697C551.811,50.58 551.52,48.184 551.52,46.951C551.52,45.634 551.82,41.001 552.136,39.826C558.849,14.859 559.565,13.809 564.97,13.867L576.59,13.867C582.003,13.809 582.711,14.859 589.432,39.826C589.749,41.001 590.053,45.634 590.053,46.951C590.053,48.184 589.757,50.58 589.49,51.697M575.72,0.017L575.72,-0.003L565.84,-0.003L565.84,0.017C546.62,-0.003 543.307,1.047 536.253,39.826C536.253,39.826 535.674,45.042 535.674,46.934C535.674,48.651 535.932,51.697 535.932,51.697C541.67,83.813 546.457,93.718 565.84,93.718L571.228,93.73L575.72,93.718C595.124,93.718 599.899,83.813 605.636,51.697C605.636,51.697 605.903,48.651 605.903,46.934C605.903,45.042 605.32,39.826 605.32,39.826C598.257,1.047 594.953,-0.003 575.72,0.017"}),(0,b.jsx)("path",{d:"M289.27,0.163C270.041,0.138 266.737,1.188 259.67,39.971C259.67,39.971 259.095,45.188 259.095,47.08C259.095,48.792 259.358,51.838 259.358,51.838C265.1,83.959 269.883,93.584 289.27,93.584L315.208,93.596L315.208,79.717L288.4,79.717C286.641,79.717 285.391,79.68 284.275,78.721C283.583,78.125 282.937,77.171 282.258,75.655C280.654,72.05 276.541,51.838 276.541,51.838C276.541,51.838 275.983,48.334 275.983,47.1C275.983,45.775 276.608,39.971 276.608,39.971C276.608,39.971 280.212,22.78 281.654,19.18C282.491,17.088 283.241,15.838 284.045,15.088C285.212,14 286.512,13.988 288.4,14.013L315.208,14.013L315.208,0.138L289.27,0.138L289.27,0.163Z"}),(0,b.jsx)("path",{d:"M362.716,0.163C343.487,0.138 340.175,1.188 333.116,39.971C333.116,39.971 332.533,45.188 332.533,47.08C332.533,48.792 332.8,51.838 332.8,51.838C338.541,83.959 343.325,93.584 362.716,93.584L388.645,93.596L388.645,79.717L361.845,79.717C360.083,79.717 358.833,79.68 357.72,78.721C357.02,78.125 356.379,77.171 355.7,75.655C354.408,72.755 351.5,59.13 350.412,53.9L374.808,53.9L374.808,40.025L350.037,40.025C350.041,40.017 350.045,39.971 350.045,39.971C350.045,39.971 353.65,22.78 355.091,19.18C355.929,17.088 356.679,15.838 357.483,15.088C358.654,14 359.95,13.988 361.845,14.013L388.645,14.013L388.645,0.138L362.716,0.138L362.716,0.163Z"}),(0,b.jsx)("path",{d:"M492.355,0.163C473.134,0.138 469.822,1.188 462.755,39.971C462.755,39.971 462.18,45.188 462.18,47.08C462.18,48.792 462.447,51.838 462.447,51.838C468.184,83.959 472.972,93.584 492.355,93.584L518.293,93.596L518.293,79.717L491.484,79.717C489.726,79.717 488.48,79.68 487.368,78.721C486.668,78.125 486.022,77.171 485.347,75.655C483.738,72.05 479.626,51.838 479.626,51.838C479.626,51.838 479.068,48.334 479.068,47.1C479.068,45.775 479.693,39.971 479.693,39.971C479.693,39.971 483.297,22.78 484.738,19.18C485.576,17.088 486.326,15.838 487.13,15.088C488.301,14 489.597,13.988 491.484,14.013L518.293,14.013L518.293,0.138L492.355,0.138L492.355,0.163Z"}),(0,b.jsx)("path",{d:"M157.188,24.129C157.188,20.704 157.343,18.363 156.33,15.379C155.334,12.408 153.709,9.779 151.493,7.492C149.263,5.2 146.438,3.408 143.013,2.104C139.593,0.8 135.463,0.142 130.638,0.142L90.588,0.142L90.588,13.996L133.101,13.996C134.438,13.996 137.268,14.113 138.434,14.65C139.597,15.175 140.688,15.663 141.268,16.767C142.134,18.417 142.051,21.183 142.051,21.183L142.051,25.583C142.051,25.583 142.051,29.617 141.551,30.679C141.501,30.788 141.455,30.892 141.401,30.996C140.98,31.804 140.301,32.667 137.83,33.767C134.863,35.088 110.084,44.996 106.926,46.342C105.413,46.988 103.709,47.771 102.097,48.642C99.426,49.946 96.734,51.525 95.222,53.213C93.101,55.579 92.426,57.067 91.484,59.967C90.847,61.879 90.663,63.533 90.609,65.854C90.605,66.079 90.601,66.304 90.597,66.533C90.597,66.65 90.593,66.771 90.593,66.888C90.588,67.183 90.588,67.475 90.588,67.767L90.588,93.596L105.613,93.596L105.613,74.15L105.697,71.338L105.697,68.046C105.697,68.046 105.813,63.046 106.309,61.983C106.355,61.883 106.409,61.775 106.459,61.671C106.88,60.854 107.559,60 110.03,58.9C112.997,57.579 137.776,47.667 140.934,46.321C143.43,45.254 146.443,43.829 148.722,42.217C149.451,41.775 150.109,41.283 150.197,41.217C150.676,40.796 151.693,39.75 151.797,39.642C152.88,38.429 153.813,37.142 154.593,35.788C155.363,34.471 155.988,33.083 156.463,31.633L156.443,31.629C157.384,28.804 157.188,26.95 157.188,24.129"}),(0,b.jsx)("path",{d:"M779.31,24.129C779.31,20.704 779.464,18.363 778.447,15.379C777.455,12.408 775.826,9.779 773.614,7.492C771.385,5.2 768.56,3.408 765.135,2.104C761.705,0.8 757.58,0.142 752.755,0.142L712.701,0.142L712.701,13.996L755.222,13.996C756.555,13.996 759.389,14.113 760.551,14.65C761.714,15.175 762.805,15.663 763.385,16.767C764.255,18.417 764.172,21.183 764.172,21.183L764.172,25.583C764.172,25.583 764.172,29.617 763.668,30.679L763.522,30.996C763.097,31.804 762.414,32.667 759.951,33.767C756.98,35.088 732.197,44.996 729.043,46.342C727.526,46.988 725.826,47.771 724.214,48.642C721.547,49.946 718.86,51.525 717.339,53.213C715.222,55.579 714.547,57.067 713.601,59.967C712.968,61.879 712.78,63.533 712.726,65.854C712.726,66.079 712.718,66.304 712.718,66.533C712.71,66.65 712.71,66.771 712.71,66.888L712.71,67.767C712.701,68.242 712.71,68.708 712.71,69.138L712.71,93.596L727.73,93.596L727.73,74.15L727.814,71.338L727.814,68.046C727.814,68.046 727.935,63.046 728.43,61.983C728.472,61.883 728.526,61.775 728.576,61.671C729.001,60.854 729.676,60 732.151,58.9C735.114,57.579 759.893,47.667 763.051,46.321C765.547,45.254 768.56,43.829 770.839,42.217C771.572,41.775 772.23,41.283 772.31,41.217C772.793,40.796 773.81,39.75 773.914,39.642C774.997,38.429 775.93,37.142 776.714,35.788C777.48,34.471 778.105,33.083 778.585,31.633L778.56,31.629C779.505,28.804 779.31,26.95 779.31,24.129"}),(0,b.jsx)("path",{d:"M208.389,0.13L203.201,0.13C187.88,0.13 183.126,20.055 183.126,20.055L165.455,93.593L181.414,93.593L197.326,24.143C197.326,24.143 198.101,20.347 199.826,17.118C200.085,16.643 200.589,15.851 201.164,15.264C202.418,13.985 204.197,13.926 205.435,13.935C206.672,13.926 208.451,13.985 209.71,15.264C210.28,15.851 210.789,16.643 211.043,17.118C212.776,20.347 213.547,24.143 213.547,24.143L229.46,93.593L246.13,93.593L228.468,20.055C228.468,20.055 223.676,0.13 208.389,0.13"}),(0,b.jsx)("path",{d:"M653.187,56.462C653.128,56.028 653.17,55.524 653.17,54.691C661.433,51.345 671.849,47.162 673.824,46.316C676.316,45.257 679.324,43.824 681.603,42.22C682.337,41.778 682.995,41.278 683.087,41.212C683.566,40.791 684.583,39.745 684.683,39.641C685.77,38.428 686.699,37.137 687.478,35.791C688.253,34.474 688.878,33.087 689.353,31.637L689.337,31.632C690.27,28.803 690.078,26.953 690.078,24.132C690.078,20.707 690.233,18.357 689.22,15.382C688.22,12.407 686.595,9.774 684.378,7.495C682.149,5.199 679.324,3.407 675.899,2.107C672.483,0.799 668.349,0.137 663.52,0.137L623.474,0.137L623.474,13.999L665.987,13.999C667.324,13.999 670.153,14.112 671.32,14.645C672.483,15.174 673.574,15.662 674.158,16.77C675.02,18.42 674.941,21.187 674.941,21.187L674.941,25.582C674.941,25.582 674.941,29.62 674.437,30.682C674.395,30.787 674.345,30.887 674.287,30.995C673.866,31.807 673.191,32.666 670.716,33.766C668.858,34.595 658.395,38.812 650.087,42.166L649.699,42.324C645.645,43.962 642.174,45.362 640.528,46.045L638.17,46.999L638.17,58.045C638.449,59.241 638.17,62.299 640.149,64.337L673.158,92.949L693.708,92.949C693.708,92.949 653.828,58.07 653.82,58.053C653.766,57.945 653.333,57.528 653.187,56.462"}),(0,b.jsx)("path",{d:"M14.578,2.104C11.149,3.404 8.328,5.2 6.099,7.491C3.878,9.775 2.257,12.408 1.257,15.379C0.249,18.362 0.403,21.562 0.403,24.987C0.403,27.808 0.207,28.804 1.145,31.633L1.128,31.637C1.599,33.087 2.224,34.47 2.995,35.791C3.778,37.141 4.707,38.429 5.795,39.637C5.899,39.75 6.911,40.795 7.395,41.212C7.478,41.283 8.136,41.775 8.87,42.216C11.149,43.825 14.161,45.254 16.657,46.32C19.815,47.666 44.595,57.575 47.561,58.9C50.028,60.004 50.707,60.858 51.132,61.67C51.182,61.779 51.232,61.883 51.282,61.987C51.778,63.045 51.89,68.904 51.89,68.904L51.89,72.191C51.89,72.191 51.845,75.841 50.97,77.2C50.311,78.22 49.324,78.65 48.157,79.179C46.99,79.712 44.07,79.716 42.732,79.716L0.403,79.716L0.403,93.595L40.365,93.595C45.19,93.595 49.32,93.32 52.74,92.016C56.165,90.712 58.995,88.925 61.22,86.629C63.44,84.345 65.061,81.966 66.061,78.995C67.07,76.016 66.999,72.816 66.999,69.383C66.999,66.566 67.111,63.866 66.174,61.037L66.19,61.029C65.72,59.579 65.095,58.195 64.324,56.875C63.54,55.525 62.611,54.237 61.524,53.029C61.42,52.916 59.178,50.887 58.453,50.45C56.17,48.841 53.161,47.408 50.661,46.345C47.507,44.995 22.728,35.087 19.757,33.766C17.286,32.666 16.607,31.808 16.19,30.995C16.136,30.891 16.086,30.787 16.036,30.679C15.54,29.616 15.54,26.437 15.54,26.437L15.54,21.187C15.54,21.187 15.453,18.416 16.324,16.766C16.903,15.662 17.995,15.175 19.157,14.645C20.324,14.112 23.149,13.995 24.49,13.995L67.003,13.995L67.003,0.141L26.953,0.141C22.128,0.141 17.999,0.8 14.578,2.104"})]});var h=a.i(9177),i=a.i(3907);let j=c.U.div.withConfig({displayName:"SupportButton__Wrapper",componentId:"sc-77a43948-0"})`
  position: fixed;
  right: 20px;
  bottom: 20px;
  z-index: 50;
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 12px;
`,k=c.U.button.withConfig({displayName:"SupportButton__Toggle",componentId:"sc-77a43948-1"})`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 12px 18px;
  border-radius: 999px;
  border: 1px solid rgba(255, 255, 255, 0.18);
  background: rgba(10, 10, 10, 0.85);
  backdrop-filter: blur(12px);
  color: #fff;
  cursor: pointer;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.45);
  transition:
    transform 0.2s ease,
    border-color 0.2s ease;

  &:hover,
  &:focus-visible {
    transform: translateY(-1px);
    border-color: #00999a;
  }
`,l=c.U.div.withConfig({displayName:"SupportButton__Panel",componentId:"sc-77a43948-2"})`
  width: min(320px, calc(100vw - 40px));
  padding: 20px;
  border-radius: 16px;
  border: 1px solid rgba(255, 255, 255, 0.12);
  background: rgba(10, 10, 10, 0.95);
  backdrop-filter: blur(16px);
  box-shadow: 0 12px 32px rgba(0, 0, 0, 0.5);
  color: #d8d8d8;
  line-height: 1.6;

  h2 {
    margin: 0 0 8px;
    font-size: 1.1rem;
    color: #fff;
  }

  p {
    margin: 0 0 16px;
    font-size: 0.95rem;
  }
`,m=c.U.a.withConfig({displayName:"SupportButton__CoffeeLink",componentId:"sc-77a43948-3"})`
  display: block;
  padding: 12px 16px;
  border-radius: 10px;
  background: #00999a;
  color: #fff;
  text-align: center;
  font-weight: 500;
  transition: background 0.2s ease;

  &:hover {
    background: #00b3b4;
  }
`,n=c.U.span.withConfig({displayName:"SupportButton__Small",componentId:"sc-77a43948-4"})`
  display: block;
  margin-top: 10px;
  font-size: 0.8rem;
  color: #9a9a9a;
  text-align: center;
`;function o(){let[a,c]=(0,i.useState)(!1),d=(0,i.useRef)(null);return(0,i.useEffect)(()=>{if(!a)return;let b=a=>{"Escape"===a.key&&c(!1)},e=a=>{d.current&&!d.current.contains(a.target)&&c(!1)};return document.addEventListener("keydown",b),document.addEventListener("mousedown",e),()=>{document.removeEventListener("keydown",b),document.removeEventListener("mousedown",e)}},[a]),(0,b.jsxs)(j,{ref:d,children:[a&&(0,b.jsxs)(l,{id:"support-panel",role:"dialog","aria-labelledby":"support-title",children:[(0,b.jsx)("h2",{id:"support-title",children:"Support Space Corp"}),(0,b.jsx)("p",{children:"Space Corp makes free tools, addons and 3D work. If something we made saved you time or made you smile, you can buy us a coffee as a one-off thank-you."}),(0,b.jsx)(m,{href:"https://buymeacoffee.com/spacecorp",target:"_blank",rel:"noopener",children:"☕ Buy us a coffee"}),(0,b.jsx)(n,{children:"Opens Buy Me a Coffee in a new tab."})]}),(0,b.jsxs)(k,{type:"button","aria-expanded":a,"aria-controls":"support-panel",onClick:()=>c(a=>!a),children:[(0,b.jsx)("span",{"aria-hidden":"true",children:"☕"})," Support Space Corp"]})]})}let p=c.U.div.withConfig({displayName:"Layout__Shell",componentId:"sc-5ac7e0eb-0"})`
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  background:
    radial-gradient(circle at top, rgba(255, 255, 255, 0.04), transparent 28%),
    radial-gradient(circle at bottom right, rgba(255, 255, 255, 0.06), transparent 22%), #020202;
`,q=c.U.header.withConfig({displayName:"Layout__Header",componentId:"sc-5ac7e0eb-1"})`
  position: sticky;
  top: 0;
  z-index: 10;
  backdrop-filter: blur(16px);
  background: rgba(0, 0, 0, 0.75);
  border-bottom: 1px solid rgba(255, 255, 255, 0.06);
  padding: 24px 32px;
`,r=c.U.nav.withConfig({displayName:"Layout__Nav",componentId:"sc-5ac7e0eb-2"})`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  flex-direction: column;
  justify-content: space-between;
  gap: 16px;
`,s=c.U.div.withConfig({displayName:"Layout__LogoContainer",componentId:"sc-5ac7e0eb-3"})`
  font-weight: 700;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  font-size: 0.95rem;
  color: #fff;
  fill: #fff;
`,t=c.U.div.withConfig({displayName:"Layout__NavList",componentId:"sc-5ac7e0eb-4"})`
  display: flex;
  flex-wrap: wrap;
  gap: 18px;
`,u=c.U.span.withConfig({displayName:"Layout__NavLink",componentId:"sc-5ac7e0eb-5"})`
  color: ${a=>a.$active?"#fff":"#c8c8c8"};
  font-weight: 500;
  transition: color 0.2s ease;
  &:hover {
    color: #fff;
  }
`,v=c.U.main.withConfig({displayName:"Layout__Content",componentId:"sc-5ac7e0eb-6"})`
  flex: 1;
  width: min(1200px, calc(100% - 64px));
  margin: 0 auto;
  padding: 40px 0 60px;
`,w=c.U.footer.withConfig({displayName:"Layout__Footer",componentId:"sc-5ac7e0eb-7"})`
  border-top: 1px solid rgba(255, 255, 255, 0.08);
  padding: 28px 32px;
  display: flex;
  flex-wrap: wrap;
  gap: 24px;
  justify-content: space-between;
  color: rgba(255, 255, 255, 0.7);

  @media (min-width: 748px) {
    justify-content: center;
  }
`,x=c.U.div.withConfig({displayName:"Layout__FooterColumn",componentId:"sc-5ac7e0eb-8"})`
  min-width: 180px;
  display: flex;
  flex-direction: column;
  gap: 8px;
`,y=c.U.div.withConfig({displayName:"Layout__FooterLabel",componentId:"sc-5ac7e0eb-9"})`
  font-weight: 500;
  color: #fff;
  font-family: var(--font-typestar), sans-serif;
  font-size: 1.2rem;
  position: relative;
`,z=(0,c.U)(e.default).withConfig({displayName:"Layout__FooterLink",componentId:"sc-5ac7e0eb-10"})`
  color: inherit;
  opacity: 0.85;
  transition: opacity 0.3s ease-in-out;

  &:hover {
    opacity: 1;
    color: #00999A;
  }
`;function A({children:a,currentPath:c}){return(0,b.jsxs)(p,{children:[(0,b.jsx)(q,{children:(0,b.jsxs)(r,{children:[(0,b.jsx)(e.default,{href:"/",children:(0,b.jsx)(s,{children:(0,b.jsx)(g,{height:"30",alt:"Space Corp, an independant software & design studio"})})}),(0,b.jsxs)(t,{children:[(0,b.jsx)(e.default,{href:"/",passHref:!0,children:(0,b.jsx)(u,{$active:"/"===c,children:"Home"})}),(0,b.jsx)(e.default,{href:"/projects",passHref:!0,children:(0,b.jsx)(u,{$active:"/projects"===c,children:"Projects"})}),(0,b.jsx)(e.default,{href:"/about",passHref:!0,children:(0,b.jsx)(u,{$active:"/about"===c,children:"About"})}),(0,b.jsx)(e.default,{href:"/contact",passHref:!0,children:(0,b.jsx)(u,{$active:"/contact"===c,children:"Contact"})})]})]})}),(0,b.jsx)(v,{children:a}),(0,b.jsxs)(w,{children:[(0,b.jsx)("div",{style:{whiteSpace:"nowrap",minWidth:0,flexShrink:1,marginRight:"2rem"},children:(0,b.jsx)(f.Image,{style:{filter:"invert(100%)"},src:"/favicon.svg",height:"45",width:"45",alt:"Space Corp icon, representing a moon textured circle with a hole in the center."})}),(0,b.jsxs)(x,{children:[(0,b.jsx)(y,{children:"Legal"}),(0,b.jsxs)(h.f,{children:[(0,b.jsx)(z,{href:"/privacy-statement",children:"Privacy statement"}),(0,b.jsx)("br",{}),(0,b.jsx)(z,{href:"/terms-and-conditions",children:"Terms & conditions"}),(0,b.jsx)("br",{}),(0,b.jsx)(z,{href:"/addons/license",children:"Addon license"}),(0,b.jsx)("br",{})]})]}),(0,b.jsxs)(x,{children:[(0,b.jsx)(y,{children:"Social"}),(0,b.jsxs)(h.f,{children:[(0,b.jsx)(z,{href:"https://github.com/spacecorp",target:"_blank",children:"GitHub"}),(0,b.jsx)("br",{}),(0,b.jsx)(z,{href:"https://makerworld.com/en/@spacecorp",target:"_blank",children:"Makerworld"}),(0,b.jsx)("br",{}),(0,b.jsx)(z,{href:"https://www.curseforge.com/members/spacecorp/projects",target:"_blank",children:"CurseForge"})]})]}),(0,b.jsxs)(x,{children:[(0,b.jsx)(y,{children:"Company"}),(0,b.jsxs)(h.f,{children:[(0,b.jsx)("strong",{children:"Space Corp"}),(0,b.jsx)("br",{}),"Aletta Jacobslaan 12 ",(0,b.jsx)("br",{}),"2314EM Leiden",(0,b.jsx)("br",{}),"The Netherlands"]})]}),(0,b.jsxs)("div",{style:{marginTop:"1rem",flex:"100%",fontSize:"0.8rem",color:"#efefef",textAlign:"center"},children:[(0,b.jsx)("span",{style:{fontSize:"1.1rem"},children:"©"})," 2025 — 2026"," ",(0,b.jsx)("span",{style:{display:"inline-block",padding:"0 3px"},children:"-"})," Space Corp"]})]}),(0,b.jsx)(o,{})]})}var B=a.i(6546);let C={className:B.default.className,style:{fontFamily:"'spacecorpsans', 'spacecorpsans Fallback'"}};null!=B.default.variable&&(C.variable=B.default.variable);var D=a.i(5012);let E={className:D.default.className,style:{fontFamily:"'typestar', 'typestar Fallback'"}};null!=D.default.variable&&(E.variable=D.default.variable);let F=c.Q`
  * {
    box-sizing: border-box;
  }

  :root {
    --font-spacecorp: ${C.style.fontFamily};
    --font-typestar: ${E.style.fontFamily};
  }

  html {
    scroll-behavior: smooth;
    background: #010101;
    color: #f7f7f7;
    overflow-y: scroll;
  scrollbar-gutter: stable;
  }



  body {
    margin: 0;
    min-height: 100vh;
    font-family: var(--font-spacecorp), sans-serif !important;
    font-weight: 400;
    background: linear-gradient(180deg, #050505 0%, #090909 100%);
    color: #f5f5f5;
  }

  h1 {
  font-family: var(--font-typestar), sans-serif;
  font-weight: 400;
  }

  h2 {
  margin-top: 2rem;
  margin-bottom: 0;
}

  a {
    color: inherit;
    text-decoration: none;
  }

  button,
  input,
  textarea {
    font: inherit;
  }

  img {
    max-width: 100%;
    display: block;
  }
`;a.s(["default",0,function({Component:a,pageProps:c}){let e=(0,d.useRouter)();return(0,b.jsxs)("div",{className:`${C.variable} ${E.variable}`,children:[(0,b.jsx)(F,{}),(0,b.jsx)(A,{currentPath:e.pathname,children:(0,b.jsx)(a,{...c})})]})}],3115)}]})(),8146,(a,b,c)=>{let d="/_app";(window.__NEXT_P=window.__NEXT_P||[]).push([d,()=>a.r(3115)]),b.hot&&b.hot.dispose(function(){window.__NEXT_P.push([d])})},9727,(a,b,c)=>{b.exports=a.r(9931)},6546,a=>{a.v({className:"_1kh9-a_className",variable:"_1kh9-a_variable"})},5012,a=>{a.v({className:"CUYbLa_className",variable:"CUYbLa_variable"})}]);