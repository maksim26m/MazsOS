// Vencord ce9355e
// Standalone: true
// Platform: Universal
// Updater Disabled: true
"use strict";var ks=Object.create;var sn=Object.defineProperty;var ws=Object.getOwnPropertyDescriptor;var vs=Object.getOwnPropertyNames;var ys=Object.getPrototypeOf,zs=Object.prototype.hasOwnProperty;var be=(t,e,n)=>()=>{if(n)throw n[0];try{return t&&(e=t(t=0)),e}catch(r){throw n=[r],r}};var Oe=(t,e)=>{for(var n in e)sn(t,n,{get:e[n],enumerable:!0})},Ti=(t,e,n,r)=>{if(e&&typeof e=="object"||typeof e=="function")for(let i of vs(e))!zs.call(t,i)&&i!==n&&sn(t,i,{get:()=>e[i],enumerable:!(r=ws(e,i))||r.enumerable});return t};var ln=(t,e,n)=>(n=t!=null?ks(ys(t)):{},Ti(e||!t||!t.__esModule?sn(n,"default",{value:t,enumerable:!0}):n,t)),Fi=t=>Ti(sn({},"__esModule",{value:!0}),t);var d=be(()=>{"use strict"});var Gt=be(()=>{"use strict";d()});var cr,Ui,Rt,Wi=be(()=>{"use strict";d();cr=Symbol("SettingsStore.isProxy"),Ui=Symbol("SettingsStore.getRawTarget"),Rt=class{pathListeners=new Map;prefixListeners=new Map;globalListeners=new Set;proxyContexts=new WeakMap;proxyHandler=(()=>{let e=this;return{get(n,r,i){if(r===cr)return!0;if(r===Ui)return n;let a=Reflect.get(n,r,i),o=e.proxyContexts.get(n);if(o==null)return a;let{root:s,path:l}=o;if(!(r in n)&&e.getDefaultValue!=null&&(a=e.getDefaultValue({target:n,key:r,root:s,path:l})),typeof a=="object"&&a!==null&&!a[cr]){let A=`${l}${l&&"."}${r}`;return e.makeProxy(a,s,A)}return a},set(n,r,i){if(i?.[cr]&&(i=i[Ui]),n[r]===i)return!0;if(!Reflect.set(n,r,i))return!1;let a=e.proxyContexts.get(n);if(a==null)return!0;let{root:o,path:s}=a,l=`${s}${s&&"."}${r}`;return e.notifyListeners(l,i,o),!0},deleteProperty(n,r){if(!Reflect.deleteProperty(n,r))return!1;let i=e.proxyContexts.get(n);if(i==null)return!0;let{root:a,path:o}=i,s=`${o}${o&&"."}${r}`;return e.notifyListeners(s,void 0,a),!0}}})();constructor(e,n={}){this.plain=e,this.store=this.makeProxy(e),Object.assign(this,n)}makeProxy(e,n=e,r=""){return this.proxyContexts.set(e,{root:n,path:r}),new Proxy(e,this.proxyHandler)}notifyPrefixListeners(e,n,r){for(let i=1;i<=n.length;i++){let a=n.slice(0,i).join(".");this.prefixListeners.get(a)?.forEach(o=>o(r,e))}}notifyListeners(e,n,r){let i=e.split(".");if(i.length>3&&i[0]==="plugins"){let a=i.slice(0,3),o=a.join("."),s=a.reduce((l,A)=>l[A],r);this.globalListeners.forEach(l=>l(r,o)),this.pathListeners.get(o)?.forEach(l=>l(s))}else this.globalListeners.forEach(a=>a(r,e));this.pathListeners.get(e)?.forEach(a=>a(n)),this.notifyPrefixListeners(e,i,n)}setData(e,n){if(this.readOnly)throw new Error("SettingsStore is read-only");if(this.plain=e,this.store=this.makeProxy(e),n){let r=e,i=n.split(".");for(let a of i){if(!r){console.warn(`Settings#setData: Path ${n} does not exist in new data. Not dispatching update`);return}r=r[a]}this.pathListeners.get(n)?.forEach(a=>a(r)),this.notifyPrefixListeners(n,i,r)}this.markAsChanged()}addGlobalChangeListener(e){this.globalListeners.add(e)}addChangeListener(e,n){let r=this.pathListeners.get(e)??new Set;r.add(n),this.pathListeners.set(e,r)}addPrefixChangeListener(e,n){let r=this.prefixListeners.get(e)??new Set;r.add(n),this.prefixListeners.set(e,r)}removeGlobalChangeListener(e){this.globalListeners.delete(e)}removeChangeListener(e,n){let r=this.pathListeners.get(e);r&&(r.delete(n),r.size||this.pathListeners.delete(e))}removePrefixChangeListener(e,n){let r=this.prefixListeners.get(e);r&&(r.delete(n),r.size||this.prefixListeners.delete(e))}markAsChanged(){this.globalListeners.forEach(e=>e(this.plain,""))}}});function pr(t,e){for(let n in e){let r=e[n];typeof r=="object"&&!Array.isArray(r)?(t[n]??={},pr(t[n],r)):t[n]??=r}return t}var Ni=be(()=>{"use strict";d()});var Oi,Ce,An,Le,Be,ot,dr,gr,Li,cn,st=be(()=>{"use strict";d();Oi=require("electron"),Ce=require("path"),An=process.env.VENCORD_USER_DATA_DIR??(process.env.DISCORD_USER_DATA_DIR?(0,Ce.join)(process.env.DISCORD_USER_DATA_DIR,"..","VencordData"):(0,Ce.join)(Oi.app.getPath("userData"),"..","Vencord")),Le=(0,Ce.join)(An,"settings"),Be=(0,Ce.join)(An,"themes"),ot=(0,Ce.join)(Le,"quickCss.css"),dr=(0,Ce.join)(Le,"settings.json"),gr=(0,Ce.join)(Le,"native-settings.json"),Li=["https:","http:","steam:","spotify:","com.epicgames.launcher:","tidal:","itunes:"],cn=process.argv.includes("--vanilla")});function Vi(t,e){try{return JSON.parse((0,Ve.readFileSync)(e,"utf-8"))}catch(n){return n?.code!=="ENOENT"&&console.error(`Failed to read ${t} settings`,n),{}}}var mr,Ve,H,Es,Yi,pe,Se=be(()=>{"use strict";d();Gt();Wi();Ni();mr=require("electron"),Ve=require("fs");st();(0,Ve.mkdirSync)(Le,{recursive:!0});H=new Rt(Vi("renderer",dr));H.addGlobalChangeListener(()=>{try{(0,Ve.writeFileSync)(dr,JSON.stringify(H.plain,null,4))}catch(t){console.error("Failed to write renderer settings",t)}});mr.ipcMain.on("VencordGetSettings",t=>t.returnValue=H.plain);mr.ipcMain.handle("VencordSetSettings",(t,e,n)=>{H.setData(e,n)});Es={plugins:{},customCspRules:{}},Yi=Vi("native",gr);pr(Yi,Es);pe=new Rt(Yi);pe.addGlobalChangeListener(()=>{try{(0,Ve.writeFileSync)(gr,JSON.stringify(pe.plain,null,4))}catch(t){console.error("Failed to write native settings",t)}})});function ls(t,e,n){let r=e;if(e in t)return void n(t[r]);Object.defineProperty(t,e,{set(i){delete t[r],t[r]=i,n(i)},configurable:!0,enumerable:!1})}var As=be(()=>{"use strict";d()});var jc={};function _c(t,e){let n=t.slice(4).split(".").map(Number),r=e.slice(4).split(".").map(Number);for(let i=0;i<r.length;i++){if(n[i]>r[i])return!0;if(n[i]<r[i])return!1}return!1}function cs(){if(!process.env.DISABLE_UPDATER_AUTO_PATCHING)try{let t=(0,Ae.dirname)(process.execPath),e=(0,Ae.basename)(t),n=(0,Ae.join)(t,".."),r=(0,he.readdirSync)(n).reduce((A,c)=>c.startsWith("app-")&&_c(c,A)?c:A,e);if(r===e)return;let i=(0,Ae.join)(n,e,"resources"),a=(0,Ae.join)(i,"app.asar"),o=(0,Ae.join)(n,r,"resources"),s=(0,Ae.join)(o,"app.asar"),l=(0,Ae.join)(o,"_app.asar");if(!(0,he.existsSync)(a)||!(0,he.existsSync)(s)||(0,he.existsSync)(l))return;console.info(`[Vencord] Detected Host Update (${e} -> ${r}). Repatching...`),(0,he.renameSync)(s,l),(0,he.copyFileSync)(a,s)}catch(t){console.error("[Vencord] Failed to repatch latest host update",t)}}var ps,Ei,he,Ae,ds=be(()=>{"use strict";d();ps=require("electron"),Ei=ln(require("events")),he=require("original-fs"),Ae=require("path");(process.platform==="win32"||process.platform==="linux")&&(Ei.default.prototype.emit=new Proxy(Ei.default.prototype.emit,{apply(t,e,n){return n[0]==="host-updated"&&cs(),Reflect.apply(t,e,n)}}),ps.app.on("before-quit",cs))});var Kc={};var ce,We,Zc,Jc,Ii,Xc,gs=be(()=>{"use strict";d();As();ce=ln(require("electron")),We=require("path");Se();st();console.log("[Vencord] Starting up...");Zc=require.main.filename,Jc=require.main.path.endsWith("app.asar")?"_app.asar":"app.asar",Ii=(0,We.join)((0,We.dirname)(Zc),"..",Jc),Xc=require((0,We.join)(Ii,"package.json"));require.main.filename=(0,We.join)(Ii,Xc.main);ce.app.setAppPath(Ii);if(cn)console.log("[Vencord] Running in vanilla mode. Not loading Vencord");else{let t=H.store;if((process.platform==="win32"||process.platform==="linux")&&(ds(),Fi(jc)),process.platform==="win32"&&t.winCtrlQ){let r=ce.Menu.buildFromTemplate;ce.Menu.buildFromTemplate=function(i){if(i[0]?.label==="&File"){let{submenu:a}=i[0];Array.isArray(a)&&a.push({label:"Quit (Hidden)",visible:!1,acceleratorWorksWhenHidden:!0,accelerator:"Control+Q",click:()=>ce.app.quit()})}return r.call(this,i)}}class e extends ce.default.BrowserWindow{constructor(i){if(!i?.webPreferences?.preload||!i.title){super(i);return}let{nativeTitleBar:a,disableMinSize:o,transparent:s,macosVibrancyStyle:l,windowsMaterial:A}=t,c=i.webPreferences.preload;i.webPreferences.preload=(0,We.join)(__dirname,"preload.js"),i.webPreferences.sandbox=!1,a&&delete i.frame,o&&(i.minWidth=0,i.minHeight=0),s&&(i.transparent=!0,i.backgroundColor="#00000000"),process.platform==="darwin"&&l&&(i.vibrancy=l,i.backgroundColor="#00000000"),process.platform==="win32"&&A&&A!=="none"&&(i.backgroundMaterial=A,i.backgroundColor="#00000000"),process.env.DISCORD_PRELOAD=c,super(i),o&&(this.setMinimumSize=(p,g)=>{})}}Object.assign(e,ce.default.BrowserWindow),Object.defineProperty(e,"name",{value:"BrowserWindow",configurable:!0});let n=require.resolve("electron");delete require.cache[n].exports,require.cache[n].exports={...ce.default,BrowserWindow:e},ls(global,"appSettings",r=>{r.set("DANGEROUS_ENABLE_DEVTOOLS_ONLY_ENABLE_IF_YOU_KNOW_WHAT_YOURE_DOING",!0)}),process.env.DATA_DIR=(0,We.join)(ce.app.getPath("userData"),"..","Vencord")}console.log("[Vencord] Loading original Discord app.asar");require(require.main.filename)});d();d();d();d();Gt();var gi=require("electron");d();var Ki={};d();d();Se();var hr=require("electron"),re=["connect-src"],X=[...re,"img-src"],_i=["style-src","font-src"],ur=[...X,"media-src"],T=[...X,..._i],Hi=[...T,"script-src","worker-src"],Pt={"http://localhost:*":T,"http://127.0.0.1:*":T,"localhost:*":T,"127.0.0.1:*":T,"*.github.io":T,"github.com":T,"raw.githubusercontent.com":T,"*.gitlab.io":T,"gitlab.com":T,"*.codeberg.page":T,"codeberg.org":T,"*.githack.com":T,"jsdelivr.net":T,"fonts.googleapis.com":_i,"i.imgur.com":X,"i.ibb.co":X,"i.pinimg.com":X,"files.catbox.moe":T,"cdn.discordapp.com":T,"media.discordapp.net":X,"cdnjs.cloudflare.com":Hi,"cdn.jsdelivr.net":Hi,"api.github.com":re,"ws.audioscrobbler.com":re,"musicbrainz.org":re,"*.listenbrainz.org":re,"coverartarchive.org":re,"archive.org":re,"*.archive.org":re,"translate-pa.googleapis.com":re,"*.vencord.dev":X,"manti.vendicated.dev":X,"decor.fieryflames.dev":re,"ugc.decor.fieryflames.dev":X,"sponsor.ajay.app":re,"dearrow-thumb.ajay.app":X,"usrbg.is-hardly.online":X,"icons.duckduckgo.com":X,"*.tenor.com":ur,"*.tenor.co":ur,"*.giphy.com":ur},pn=(t,e)=>Object.keys(t).find(n=>n.toLowerCase()===e),Is=t=>{let e={};return t.split(";").forEach(n=>{let[r,...i]=n.trim().split(/\s+/g);r&&!Object.prototype.hasOwnProperty.call(e,r)&&(e[r]=i)}),e},Cs=t=>Object.entries(t).filter(([,e])=>e?.length).map(e=>e.flat().join(" ")).join("; "),Bs=t=>{let e=pn(t,"content-security-policy-report-only");e&&delete t[e];let n=pn(t,"content-security-policy");if(n){let r=Is(t[n][0]),i=(a,...o)=>{r[a]??=[...r["default-src"]??[]],r[a].push(...o)};i("style-src","'unsafe-inline'"),i("script-src","'unsafe-inline'","'unsafe-eval'");for(let a of["style-src","connect-src","img-src","font-src","media-src","worker-src"])i(a,"blob:","data:","vencord:","vesktop:");for(let[a,o]of Object.entries(pe.store.customCspRules))for(let s of o)i(s,a);for(let[a,o]of Object.entries(Pt))for(let s of o)i(s,a);t[n]=[Cs(r)]}};function ji(){hr.session.defaultSession.webRequest.onHeadersReceived(({responseHeaders:t,resourceType:e,url:n},r)=>{if(t){if(n==="https://cdn.jsdelivr.net/npm/@vencord/monaco-editor@0.57.0-beta.4/dist/index.html"){let i=pn(t,"content-type")??"content-type";t[i]=["text/html"]}if(e==="mainFrame"&&Bs(t),e==="stylesheet"){let i=pn(t,"content-type");i&&(t[i]=["text/css"])}}r({cancel:!1,responseHeaders:t})}),hr.session.defaultSession.webRequest.onHeadersReceived=()=>{}}Se();var dn=require("electron");d();var xr='"use strict";(()=>{const o=Symbol.for("Vencord.YoutubeAdblock");if(window[o])return;window[o]=!0;const n=`${location.origin}/youtubei/v1/player`,c=["adPlacements","playerAds","adSlots"],a=Response.prototype.text,l=Response.prototype.json;function s(t){return t===n||t.startsWith(`${n}?`)}function r(t){if(!t||typeof t!="object")return!1;let e=!1;for(const i of c)Object.hasOwn(t,i)&&(delete t[i],e=!0);return e}Response.prototype.text=async function(){const t=await a.call(this);if(!s(this.url))return t;try{const e=JSON.parse(t);if(r(e))return JSON.stringify(e)}catch{}return t},Response.prototype.json=async function(){const t=await l.call(this);return s(this.url)&&r(t),t}})();\n';d();var Zi=`"use strict";(()=>{const t=window.ytcfg?.get("PLAYER_VARS")?.embedded_player_response;if(typeof t!="string")return;let e;try{e=JSON.parse(t).previewPlayabilityStatus}catch{return}const o=e?.errorCode==="PLAYABILITY_ERROR_CODE_EMBEDDER_IDENTITY_DENIED";if(location.hostname==="www.youtube-nocookie.com"){o&&document.referrer.startsWith("https://www.youtube.com/")&&location.reload();return}const n=e?.errorScreen?.playerInterstitialRenderer?.content?.interstitialViewModel,i=e?.status==="UNPLAYABLE"&&n?.description?.content?.includes("feature=emb_err_woyt");if(o||i){const r=new URL(location.href);r.hostname="www.youtube-nocookie.com",location.replace(r)}})();
`;var kr=/^https:\/\/www\.youtube(?:-nocookie)?\.com\/embed\//,Ss=new RegExp(`${kr.source}[\\w-]{11}(?:[?#]|$)`);function Ji(t){let{BetterYouTubeEmbeds:e,FixYoutubeEmbeds:n,YoutubeAdblock:r}=H.plain.plugins??{};return e?e.enabled&&e[t]!==!1:!!(n?.enabled||r?.enabled)}function br(t,e){t.executeJavaScript(e).catch(n=>{t.detached||console.error("BetterYouTubeEmbeds: Failed to run embed script",n)})}var Xi=Ji("fixBlockedEmbeds");Xi&&(Pt["https://www.youtube-nocookie.com/embed/"]=["frame-src"]);dn.app.on("browser-window-created",(t,e)=>{Xi&&e.webContents.on("did-frame-finish-load",(n,r,i,a)=>{if(r)return;let o=dn.webFrameMain.fromId(i,a);o&&Ss.test(o.url)&&br(o,Zi)}),e.webContents.on("frame-created",(n,{frame:r})=>{r?.once("dom-ready",()=>{Ji("blockAds")&&(kr.test(r.url)?br(r,xr):r.parent&&kr.test(r.parent.url)&&br(r.parent,xr))})})});var wr={};Oe(wr,{initDevtoolsOpenEagerLoad:()=>Ms});d();function Ms(t){let e=()=>t.sender.executeJavaScript("Vencord.Plugins.plugins.ConsoleShortcuts.eagerLoad(true)");t.sender.isDevToolsOpened()?e():t.sender.once("devtools-opened",()=>e())}var vr={};Oe(vr,{saveAttachment:()=>Qs});d();var Ds=new Set(["cdn.discordapp.com","media.discordapp.net"]);async function Qs(t,e){let n=new URL(e),{hostname:r,protocol:i}=n;if(!Ds.has(r))throw new Error(`Disallowed host: ${r}`);if(i!=="https:")throw new Error(`Disallowed protocol: ${i}`);t.sender.downloadURL(e)}var qi={};d();Se();var fn=require("electron"),gn=[];function $i(){let t=[];for(let e=gn.length-1;e>=0;e--){let{processId:n,routingId:r}=gn[e],i=fn.webFrameMain.fromId(n,r);if(!i){gn.splice(e,1);continue}t.push(i)}return t}fn.app.on("browser-window-created",(t,e)=>{e.webContents.on("frame-created",(n,{frame:r})=>{r?.once("dom-ready",()=>{if(r.url.startsWith("https://open.spotify.com/embed/")){$i();let{routingId:i,processId:a}=r;gn.push({routingId:i,processId:a});let o=H.store.plugins?.FixSpotifyEmbeds;if(!o?.enabled)return;r.executeJavaScript(`
                    globalThis._vcVolume = ${o.volume/100};
                    const original = Audio.prototype.play;
                    Audio.prototype.play = function() {
                        this.volume = _vcVolume;
                        return original.apply(this, arguments);
                    }
                `)}})})});H.addChangeListener("plugins.FixSpotifyEmbeds.volume",t=>{try{$i().forEach(e=>e.executeJavaScript(`globalThis._vcVolume = ${t/100}`))}catch(e){console.error("FixSpotifyEmbeds: Failed to update volume",e)}});var yr={};Oe(yr,{resolveRedirect:()=>Rs});d();var ea=require("https"),Gs=/^https:\/\/(spotify\.link|s\.team)\/.+$/;function ta(t){return new Promise((e,n)=>{let r=(0,ea.request)(new URL(t),{method:"HEAD"},i=>{e(i.headers.location?ta(i.headers.location):t)});r.on("error",n),r.end()})}async function Rs(t,e){return Gs.test(e)?ta(e):e}var zr={};Oe(zr,{makeDeeplTranslateRequest:()=>Ps,makeKagiTranslateRequest:()=>Ts});d();async function Ps(t,e,n,r){let i=e?"https://api.deepl.com/v2/translate":"https://api-free.deepl.com/v2/translate";try{let a=await fetch(i,{method:"POST",headers:{"Content-Type":"application/json",Authorization:`DeepL-Auth-Key ${n}`},body:r}),o=await a.text();return{status:a.status,data:o}}catch(a){return{status:-1,data:String(a)}}}async function Ts(t,e,n,r,i){let a="https://translate.kagi.com/api/translate";try{let o=await fetch(a,{method:"POST",headers:{"Content-Type":"application/json",Cookie:`kagi_session=${e}`},body:JSON.stringify({text:n,from:r,to:i,model:"standard"})}),s=await o.json();return{status:o.status,data:s}}catch(o){return{status:-1,data:String(o)}}}var Er={};Oe(Er,{readRecording:()=>Fs});d();var na=require("electron"),mn=require("fs/promises"),Tt=require("path");async function Fs(t,e){e=(0,Tt.normalize)(e);let n=(0,Tt.basename)(e),r=(0,Tt.normalize)(na.app.getPath("userData")+"/");if(!/^\d*recording\.ogg$/.test(n)||!e.startsWith(r))return null;try{let i=await(0,mn.readFile)(e);return(0,mn.rm)(e).catch(()=>{}),new Uint8Array(i.buffer)}catch{return null}}var Ir={};Oe(Ir,{closeSocket:()=>Ws,sendToOverlay:()=>Us});d();var ra=require("dgram"),un=null;function Us(t,e){e.messageType=e.type;let n=JSON.stringify(e);un??=(0,ra.createSocket)("udp4"),un.send(n,42069,"127.0.0.1")}function Ws(){un?.close(),un=null}var di={};Oe(di,{applyUpdate:()=>WA,captureWindow:()=>_s,capturesDir:()=>Hs,capturesReady:()=>Ys,checkUpdate:()=>FA,copyCapture:()=>Xs,deleteCapture:()=>Js,deleteWallpaper:()=>gl,getInstallProgress:()=>hl,httpGet:()=>bl,importAppend:()=>cl,importBegin:()=>Al,importEnd:()=>pl,importWallpaper:()=>ll,importWallpaperFromUrl:()=>dl,init:()=>al,installDefaultWallpapers:()=>ul,listCaptures:()=>js,listWallpapers:()=>ol,openCapturesFolder:()=>$s,openExternal:()=>wl,openWallpaperFolder:()=>ml,overlaySet:()=>mA,overlaySpot:()=>hA,overlayUpdate:()=>uA,processMetrics:()=>QA,readCapture:()=>Zs,readWallpaperChunk:()=>sl,renameWallpaper:()=>fl,restartDiscord:()=>NA,saveCapture:()=>qs,saveDiagnostics:()=>kl,showCapture:()=>Ks,spicetifyDetect:()=>ii,spicetifyInstall:()=>SA,spicetifyPick:()=>MA,spotifyCommand:()=>Vl,spotifyPoll:()=>Ll,spotifyRequest:()=>Wr,spotifyStart:()=>Nl,spotifyStatus:()=>Fa,spotifyStop:()=>Ol,systemStats:()=>DA,uninstallMazsOS:()=>RA,updateProgress:()=>UA,weAudioInfo:()=>ic,weHas:()=>_A,weImport:()=>HA,weList:()=>en,weLivePlace:()=>lc,weLiveProps:()=>mc,weLiveStart:()=>sc,weLiveStop:()=>Ac,weLiveVolume:()=>cc,weOpenEngine:()=>dc,weOpenFolder:()=>pc,weOpenStore:()=>jA,weOpenWorkshop:()=>ZA,wePreview:()=>YA,weProps:()=>fc});d();d();var ae=require("electron"),ie=require("fs"),Q=require("path"),ia=new Set([".png",".jpg",".jpeg"]),aa=96*1024*1024,Ns=[137,80,78,71,13,10,26,10],Cr="";function Br(){if(!Cr){let t;try{t=ae.app.getPath("pictures")}catch{t=(0,Q.join)(process.env.USERPROFILE||process.env.HOME||".","Pictures")}Cr=(0,Q.join)(t,"MazsOS")}return Cr}async function hn(){let t=Br();return await ie.promises.mkdir(t,{recursive:!0}),t}function Os(t){let e=typeof t=="string"?t:"";if(!e||e.length>200||(0,Q.basename)(e)!==e||e.startsWith(".")||e.includes(".."))throw new Error("Invalid capture name");if(/[\\/:*?"<>|\u0000-\u001f]/.test(e)||/[. ]$/.test(e))throw new Error("Invalid capture name");if(/^(con|prn|aux|nul|com\d|lpt\d)(\.|$)/i.test(e))throw new Error("Invalid capture name");if(!ia.has((0,Q.extname)(e).toLowerCase()))throw new Error("Not a capture");let n=(0,Q.resolve)(Br()),r=(0,Q.resolve)(n,e);if((0,Q.dirname)(r)!==n)throw new Error("Invalid capture name");return r}async function xn(t){let e=Os(t),n=await ie.promises.lstat(e);if(!n.isFile())throw new Error("Not a capture");return{path:e,size:n.size}}function Ft(t){return String(t).padStart(2,"0")}function oa(t=new Date){return`${t.getFullYear()}-${Ft(t.getMonth()+1)}-${Ft(t.getDate())}_${Ft(t.getHours())}-${Ft(t.getMinutes())}-${Ft(t.getSeconds())}`}function sa(t,e){let n=(0,Q.extname)(e),r=(0,Q.basename)(e,n),i=e;for(let a=2;(0,ie.existsSync)((0,Q.join)(t,i));a++)i=`${r}-${a}${n}`;return i}function Ls(t){let e=(0,Q.basename)(String(t??""),(0,Q.extname)(String(t??""))).normalize("NFKC").replace(/[^\p{L}\p{N}\-_ .()]+/gu,"").replace(/\.{2,}/g,".").trim().replace(/\s+/g,"-").replace(/^[.-]+|[.-]+$/g,"").slice(0,100);return e&&!/^(con|prn|aux|nul|com\d|lpt\d)$/i.test(e)?e:`MazsOS-${oa()}`}function la(t){if(t.byteLength<24||!Ns.every((n,r)=>t[r]===n))return null;let e=new DataView(t.buffer,t.byteOffset,t.byteLength);return{width:e.getUint32(16),height:e.getUint32(20)}}function Vs(t,e){if(!t||typeof t!="object")return;let n=s=>Number.isFinite(+s)?+s*e:NaN,r=Math.max(0,Math.round(n(t.x))),i=Math.max(0,Math.round(n(t.y))),a=Math.round(n(t.width)),o=Math.round(n(t.height));if(!(![r,i,a,o].every(Number.isFinite)||a<2||o<2))return{x:r,y:i,width:a,height:o}}function Ys(t){return!0}function Hs(t){return Br()}async function _s(t,e){let n=1;try{n=t.sender.getZoomFactor()||1}catch{}let r=Vs(e?.rect,n),i=r?await t.sender.capturePage(r):await t.sender.capturePage();if(i.isEmpty())throw new Error("Empty capture (window hidden?)");let a=i.toPNG(),o=await hn(),s=sa(o,`MazsOS-${oa()}.png`);if(await ie.promises.writeFile((0,Q.join)(o,s),a),e?.copy)try{ae.clipboard.writeImage(i)}catch{}let l=la(a)??i.getSize();return{file:s,size:a.length,width:l.width,height:l.height}}async function js(t){let e=await hn(),n=await ie.promises.readdir(e,{withFileTypes:!0}),r=[];for(let i of n)if(!(!i.isFile()||i.name.startsWith(".")||!ia.has((0,Q.extname)(i.name).toLowerCase())))try{let a=await ie.promises.stat((0,Q.join)(e,i.name));a.size>0&&r.push({file:i.name,size:a.size,mtime:a.mtimeMs})}catch{}return r.sort((i,a)=>a.mtime-i.mtime||a.file.localeCompare(i.file,void 0,{numeric:!0}))}async function Zs(t,e){let{path:n,size:r}=await xn(e);if(r>aa)throw new Error("Capture too large");let i=await ie.promises.readFile(n);return new Uint8Array(i.buffer,i.byteOffset,i.byteLength)}async function Js(t,e){let{path:n}=await xn(e);try{await ae.shell.trashItem(n)}catch{await ie.promises.rm(n,{force:!0})}return!0}async function Xs(t,e){let{path:n}=await xn(e),r=ae.nativeImage.createFromPath(n);if(r.isEmpty())throw new Error("Unreadable image");return ae.clipboard.writeImage(r),!0}async function Ks(t,e){let{path:n}=await xn(e);ae.shell.showItemInFolder(n)}async function $s(t){let e=await hn();await ae.shell.openPath(e)}async function qs(t,e,n){if(!(n instanceof Uint8Array)||!n.byteLength)throw new Error("Empty image");if(n.byteLength>aa)throw new Error("Image too large");let r=la(n);if(!r)throw new Error("Not a PNG image");let i=await hn(),a=sa(i,Ls(e)+".png");return await ie.promises.writeFile((0,Q.join)(i,a),Buffer.from(n.buffer,n.byteOffset,n.byteLength)),{file:a,size:n.byteLength,width:r.width,height:r.height}}d();var oe=require("electron"),S=require("fs"),y=require("path"),Mr=require("stream"),ca=require("stream/promises");d();var lt="2.3.88",bn="https://raw.githubusercontent.com/maksim26m/mazsos/main/updates/";function Sr(t,e){let n=t.split(".").map(i=>parseInt(i,10)||0),r=e.split(".").map(i=>parseInt(i,10)||0);for(let i=0;i<Math.max(n.length,r.length);i++)if((n[i]??0)!==(r[i]??0))return(n[i]??0)>(r[i]??0);return!1}var el=new Set([".jpg",".jpeg",".png",".webp",".avif",".bmp"]),tl=new Set([".gif"]),nl=new Set([".mp4",".webm",".mov",".m4v",".mkv"]),Dr=400*1024*1024,rl=6e4,il=3e4,Ut="";function At(){if(!Ut){let t;try{t=oe.app.getPath("appData")}catch{t=process.env.APPDATA||process.env.HOME||"."}Ut=(0,y.join)(t,"MazsOS")}return{dataDir:Ut,wallpaperDir:(0,y.join)(Ut,"wallpapers"),fontDir:(0,y.join)(Ut,"fonts")}}async function Ye(){let t=At();return await S.promises.mkdir(t.wallpaperDir,{recursive:!0}),await S.promises.mkdir(t.fontDir,{recursive:!0}),t}function vn(t){let e=(0,y.extname)(t).toLowerCase();return el.has(e)?"image":tl.has(e)?"gif":nl.has(e)?"video":null}function yn(t){if(typeof t!="string"||!t||t==="."||t===".."||/[\\/]/.test(t)||(0,y.basename)(t)!==t)throw new Error("Invalid file name");return t}function zn(t,e=".jpg"){let n=(0,y.extname)(t).toLowerCase(),r=(0,y.basename)(t,(0,y.extname)(t));return vn("x"+n)||(n=e),r=r.normalize("NFKD").replace(/[̀-ͯ]/g,"").replace(/[^\w\- .()]+/g,"").replace(/\.{2,}/g,".").trim().replace(/\s+/g,"-").slice(0,80).replace(/^\.+|[.\s]+$/g,"")||"wallpaper",r+n}async function Wt(t,e){let n=(0,y.extname)(e),r=(0,y.basename)(e,n),i=e;for(let a=2;(0,S.existsSync)((0,y.join)(t,i));a++)i=`${r}-${a}${n}`;return i}async function al(t){return{...await Ye(),version:lt,platform:process.platform}}async function ol(t){let{wallpaperDir:e}=await Ye(),n=await S.promises.readdir(e,{withFileTypes:!0}),r=[];for(let i of n){if(!i.isFile()||i.name.startsWith("."))continue;let a=vn(i.name);if(a)try{let o=await S.promises.stat((0,y.join)(e,i.name));if(o.size===0)continue;r.push({file:i.name,size:o.size,mtime:o.mtimeMs,kind:a})}catch{}}return r.sort((i,a)=>i.file.localeCompare(a.file,void 0,{numeric:!0}))}async function sl(t,e,n,r){let{wallpaperDir:i}=At(),a=await S.promises.open((0,y.join)(i,yn(e)),"r");try{let o=Math.max(0,Math.min(r|0,16777216)),s=Buffer.alloc(o),{bytesRead:l}=await a.read(s,0,o,n);return new Uint8Array(s.buffer,s.byteOffset,l)}finally{await a.close()}}async function ll(t,e,n){let{wallpaperDir:r}=await Ye();if(!n?.byteLength)throw new Error("Empty file");let i=await Wt(r,zn(e));return await S.promises.writeFile((0,y.join)(r,i),Buffer.from(n.buffer,n.byteOffset,n.byteLength)),{file:i}}var wn=new Map;async function Al(t,e){let{wallpaperDir:n}=await Ye(),r=Math.random().toString(36).slice(2),i=(0,y.join)(n,`.import-${r}.part`);return await S.promises.writeFile(i,Buffer.alloc(0)),wn.set(r,{path:i,name:e,size:0}),{id:r}}async function cl(t,e,n){let r=wn.get(e);if(!r)throw new Error("Unknown import");if(r.size+=n.byteLength,r.size>Dr)throw new Error("File too large");return await S.promises.appendFile(r.path,Buffer.from(n.buffer,n.byteOffset,n.byteLength)),r.size}async function pl(t,e,n=!1){let r=wn.get(e);if(!r)throw new Error("Unknown import");if(wn.delete(e),n||r.size===0)return await S.promises.rm(r.path,{force:!0}),null;let{wallpaperDir:i}=At(),a=await Wt(i,zn(r.name));return await S.promises.rename(r.path,(0,y.join)(i,a)),{file:a}}var Aa={"image/jpeg":".jpg","image/png":".png","image/webp":".webp","image/avif":".avif","image/gif":".gif","video/mp4":".mp4","video/webm":".webm","video/quicktime":".mov"};function pa(t){let e;return{kick(n=il){clearTimeout(e),e=setTimeout(()=>t.abort(new Error("Tiempo de espera agotado")),n)},clear:()=>clearTimeout(e)}}async function da(t,e,n,r){let i=oe.net?.fetch?oe.net.fetch.bind(oe.net):fetch;n.kick(rl);let a=await i(t,{...r,signal:e.signal,headers:{"User-Agent":"Mozilla/5.0 MazsOS",...r?.headers??{}}});return n.kick(),a}function ga(t,e){return t.body?Mr.Readable.fromWeb(t.body,{signal:e.signal}):Mr.Readable.from([])}async function fa(t,e,n={}){let r=new AbortController,i=pa(r),a=e+".part";try{let o=await da(t,r,i);if(!o.ok||!o.body)throw new Error(`HTTP ${o.status}`);let s=(o.headers.get("content-type")??"").split(";")[0].trim().toLowerCase();if(n.mediaOnly&&!/^(image|video)\//.test(s))throw new Error("La URL no es una imagen ni un v\xEDdeo");let l=Number(o.headers.get("content-length")??0);if(l>Dr)throw new Error("File too large");let A=0;return await(0,ca.pipeline)(ga(o,r),async function*(c){for await(let p of c){if(i.kick(),A+=p.byteLength,A>Dr)throw new Error("File too large");n.onProgress?.(A,l),yield p}},(0,S.createWriteStream)(a)),await S.promises.rename(a,e),s}catch(o){let s=r.signal.aborted?r.signal.reason:o;throw r.abort(),await S.promises.rm(a,{force:!0}).catch(()=>{}),s}finally{i.clear()}}async function dl(t,e){let n=new URL(e);if(n.protocol!=="https:"&&n.protocol!=="http:")throw new Error("Only http(s) URLs");let{wallpaperDir:r}=await Ye(),i=(0,y.basename)(n.pathname);try{i=decodeURIComponent(i)}catch{}i||(i="wallpaper");let a=(0,y.join)(r,await Wt(r,`.download-${Date.now()}`));try{let o=await fa(e,a,{mediaOnly:!0});vn(i)||(i=(i.replace(/\.[^.]*$/,"")||"wallpaper")+(Aa[o]??".jpg"));let s=await Wt(r,zn(i,Aa[o]??".jpg"));return await S.promises.rename(a,(0,y.join)(r,s)),{file:s}}catch(o){throw await S.promises.rm(a,{force:!0}).catch(()=>{}),o}}async function gl(t,e){let{wallpaperDir:n}=At(),r=(0,y.join)(n,yn(e));try{await oe.shell.trashItem(r)}catch{await S.promises.rm(r,{force:!0})}return!0}async function fl(t,e,n){let{wallpaperDir:r}=At(),i=yn(e),a=await Wt(r,zn(n+(0,y.extname)(i),(0,y.extname)(i)));return await S.promises.rename((0,y.join)(r,i),(0,y.join)(r,a)),{file:a}}async function ml(t){let{wallpaperDir:e}=await Ye();await oe.shell.openPath(e)}var N={running:!1,done:0,total:0,current:"",errors:[],bytes:0};async function ul(t,e){if(N.running)return N;let n=(e??[]).filter(r=>r?.file&&r?.url&&vn(r.file));return Object.assign(N,{running:!0,done:0,total:n.length,current:"",errors:[],bytes:0}),(async()=>{try{let{wallpaperDir:r}=await Ye();for(let i of n){let a=(()=>{try{return yn(i.file)}catch{return null}})();if(!a){N.done++;continue}N.current=a;let o=(0,y.join)(r,a);if((0,S.existsSync)(o)){N.done++;continue}let s=!1;for(let l=0;l<3&&!s;l++)try{await fa(i.url,o,{onProgress:A=>{N.bytes=A}}),s=!0}catch(A){l===2?N.errors.push(`${a}: ${A?.message??A}`):await new Promise(c=>setTimeout(c,800*(l+1)))}N.done++}}catch(r){N.errors.push(String(r?.message??r))}finally{N.running=!1,N.current=""}})(),N}function hl(t){return{...N,errors:[...N.errors]}}var xl=[/^https:\/\/api\.open-meteo\.com\//,/^https:\/\/geocoding-api\.open-meteo\.com\//,/^https:\/\/fonts\.googleapis\.com\//,/^https:\/\/fonts\.gstatic\.com\//,/^https:\/\/images\.unsplash\.com\//,/^https:\/\/i\.scdn\.co\//,/^https:\/\/lrclib\.net\/api\//,/^https:\/\/www\.aemet\.es\/xml\/municipios(_h)?\/localidad(_h)?_\d{5}\.xml$/,/^https:\/\/www\.cartociudad\.es\/geocoder\/api\/geocoder\/reverseGeocode\?/,/^https:\/\/steamcommunity\.com\/workshop\/browse\/\?appid=431960&/,/^https:\/\/images\.steamusercontent\.com\/ugc\//],kn=new Map;async function bl(t,e,n="text"){if(!xl.some(l=>l.test(e)))throw new Error("URL not allowed");let r=n+e,i=kn.get(r);if(i&&Date.now()-i.t<5*6e4)return i.v;let a={};e.startsWith("https://fonts.googleapis.com/")&&(a["User-Agent"]="Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0 Safari/537.36"),e.startsWith("https://lrclib.net/")&&(a["User-Agent"]="MazsOS 2.1 (Vencord plugin)"),e.startsWith("https://steamcommunity.com/")&&(a["User-Agent"]="Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0 Safari/537.36"),e.startsWith("https://www.aemet.es/")&&(a["User-Agent"]="Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0 Safari/537.36");let o=new AbortController,s=pa(o);try{let l=await da(e,o,s,{headers:a});if(!l.ok)throw new Error(`HTTP ${l.status}`);let A=[];for await(let g of ga(l,o))s.kick(),A.push(g);let c=Buffer.concat(A),p=n==="bytes"?new Uint8Array(c):new TextDecoder().decode(c);return kn.size>64&&kn.clear(),kn.set(r,{t:Date.now(),v:p}),p}catch(l){let A=o.signal.aborted?o.signal.reason:l;throw o.abort(),A}finally{s.clear()}}async function kl(t,e,n){if(typeof n!="string"||n.length>40*1024*1024)throw new Error("Invalid report");let r=(0,y.join)(At().dataDir,"diagnostics");await S.promises.mkdir(r,{recursive:!0});let i=(String(e||"report").replace(/[^\w.-]+/g,"_").replace(/^\.+/,"")||"report").slice(0,80),a=(0,y.join)(r,i);return await S.promises.writeFile(a,n,"utf8"),oe.shell.showItemInFolder(a),a}async function wl(t,e){!/^https?:\/\//.test(e)&&!/^spotify:/.test(e)||await oe.shell.openExternal(e)}d();var L=require("electron"),xt=require("fs"),Un=require("path");d();var ma=`/*
 * MazsOS \u2014 styles for the OS layer (wallpaper, status bar, overlays, apps).
 * Everything lives under #mazs-desktop, #mazs-bar, #mazs-root or .k-* classes.
 */

:where(:root) {
    --mazs-accent: #3a72dc;
    --mazs-accent-rgb: 58 114 220;
    --mazs-on-accent: #fff;
    --mazs-glass-rgb: 12 13 16;
    --mazs-glass-a: .58;
    --mazs-glass-a-strong: .82;
    --mazs-blur: 22px;
    --mazs-saturate: 1.35;
    --mazs-radius: 14px;
    --mazs-radius-sm: 9px;
    --mazs-gap: 10px;
    --mazs-bar-h: 34px;
    --mazs-border: rgb(255 255 255 / .07);
    --mazs-border-strong: rgb(255 255 255 / .12);
    --mazs-text: #eceef2;
    --mazs-text-2: #b8bcc5;
    --mazs-text-3: #8f949e;
    --mazs-font: "Geist", "Inter", "gg sans", system-ui, sans-serif;
    --mazs-font-mono: "Geist Mono", "JetBrains Mono", ui-monospace, monospace;
    --mazs-ease: cubic-bezier(.22, 1, .36, 1);
    --mazs-ease-spring: cubic-bezier(.34, 1.4, .64, 1);
    --mazs-ease-in: cubic-bezier(.55, 0, .75, .2);
    --mazs-dur-fast: 140ms;
    --mazs-dur: 240ms;
    --mazs-dur-slow: 480ms;
    --mazs-shadow: 0 18px 50px rgb(0 0 0 / .45), 0 2px 10px rgb(0 0 0 / .25);

    /* derived */
    --k-glass: rgb(var(--mazs-glass-rgb) / var(--mazs-glass-a));
    --k-glass-strong: rgb(var(--mazs-glass-rgb) / var(--mazs-glass-a-strong));
    --k-glass-solid: rgb(var(--mazs-glass-rgb) / .94);
    --k-backdrop: blur(var(--mazs-blur)) saturate(var(--mazs-saturate));
    --k-hover: rgb(255 255 255 / .06);
    --k-press: rgb(255 255 255 / .1);
    --k-accent-soft: rgb(var(--mazs-accent-rgb) / .16);
    --k-accent-line: rgb(var(--mazs-accent-rgb) / .55);
    --k-ring: 0 0 0 2px rgb(var(--mazs-accent-rgb) / .55);
    --k-highlight: inset 0 1px 0 rgb(255 255 255 / .06);
}

html.mazs body { background: #050506; }
html.mazs #app-mount { z-index: 1; }

#mazs-desktop, #mazs-bar, #mazs-root {
    font-family: var(--mazs-font);
    color: var(--mazs-text);
    -webkit-font-smoothing: antialiased;
    font-feature-settings: "ss01", "cv11";
    letter-spacing: -.003em;
}

#mazs-desktop *, #mazs-bar *, #mazs-root * { box-sizing: border-box; }
:where(#mazs-root, #mazs-bar) :where(button, input, select, textarea) { font: inherit; color: inherit; }

/* \u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550 wallpaper \u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550 */

#mazs-desktop {
    position: fixed;
    inset: 0;
    z-index: 0;
    pointer-events: none;
    overflow: hidden;
    /* under the wallpaper: its small pre-blurred copy. If the browser ever has to repaint the big picture
       (leaving full screen, waking up\u2026), you see the soft version for a moment, never black */
    background: #08090b var(--mazs-glass-img, none) center / cover no-repeat;
}

.k-wall, .k-wall-parallax, .k-wall-blurbox, .k-wall-slide, .k-wall-drift { position: absolute; inset: 0; }

/* The window's frosted glass: the pre-blurred wallpaper on its own static GPU layer, cut to the
   window's rectangle, right under Discord. Discord's panels are only a tint on top of it, so a hover,
   a scroll step or an opening settings page never repaints a screen-sized image. */
#mazs-glass-under {
    position: fixed;
    inset: 0;
    z-index: 0;
    display: none;
    pointer-events: none;
}

html.mazs.mazs-glass:not(.mazs-livefx) #mazs-glass-under {
    display: block;
    background-image: var(--mazs-glass-img, none);
    background-size: var(--mazs-glass-fit, cover);
    background-position: center;
    background-repeat: no-repeat;
    clip-path: inset(var(--k-win-top) var(--k-win-right) var(--k-win-bottom) var(--k-win-left) round var(--k-win-r, 0px));
    will-change: transform;
    transition: opacity var(--mazs-dur-slow) var(--mazs-ease);
}

html.mazs.mazs-floating #mazs-glass-under { --k-win-r: var(--mazs-radius); }
/* a moving wallpaper's frames, small and blurred (useMotionGlass): stretched over the glass, softly in */
.k-gu-motion { position: absolute; inset: 0; width: 100%; height: 100%; opacity: 0; transition: opacity 400ms var(--mazs-ease); }
.k-gu-motion.k-on { opacity: 1; }
/* the sheen and the grain stay on top of everything in the glass (they were the host's own backgrounds) */
html.mazs.mazs-glass:not(.mazs-livefx) #mazs-glass-under::after { content: ""; position: absolute; inset: 0; background-image: var(--mazs-sheen, none), var(--mazs-noise, none); background-size: 100% 100%, 160px 160px; background-repeat: no-repeat, repeat; pointer-events: none; }
html.mazs:is(.mazs-desktop-open, .mazs-space-open) #mazs-glass-under { opacity: 0; }
/* a wallpaper change: the new glass fades in on top (see crossfadeGlass in Desktop.tsx) */
.k-gu-layer { position: absolute; inset: 0; background-size: var(--mazs-glass-fit, cover); background-position: center; background-repeat: no-repeat; opacity: 0; will-change: opacity; }
/* a new wallpaper arriving on the glass (Discord open): a soft circle opening from the middle, or a soft-edged wipe */
.k-gu-reveal { -webkit-mask: radial-gradient(closest-side, #000 72%, transparent) center / 0% 0% no-repeat; mask: radial-gradient(closest-side, #000 72%, transparent) center / 0% 0% no-repeat; }
.k-gu-wipe { -webkit-mask: linear-gradient(90deg, #000 40%, transparent 60%) 100% 0 / 250% 100% no-repeat; mask: linear-gradient(90deg, #000 40%, transparent 60%) 100% 0 / 250% 100% no-repeat; }

.k-wall-fallback {
    position: absolute;
    inset: 0;
    background:
        radial-gradient(120% 70% at 50% 110%, #050506 20%, transparent 60%),
        radial-gradient(80% 60% at 20% 30%, rgb(140 146 158 / .22), transparent 60%),
        radial-gradient(70% 50% at 80% 40%, rgb(110 120 140 / .18), transparent 65%),
        linear-gradient(180deg, #2a2d33 0%, #15171b 55%, #08090b 100%);
}

.k-parallax .k-wall-parallax { will-change: transform; transform: scale(1.035); }

.k-wall-blurbox {
    transition: filter var(--mazs-dur-slow) var(--mazs-ease);
}
.k-wall-album .k-wall-blurbox { transform: scale(1.25); }

.k-wall-media {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    object-fit: var(--k-wall-fit, cover);
    user-select: none;
}

.k-wall-slide {
    opacity: 0;
    will-change: opacity, transform;
    transition:
        opacity var(--k-trans-ms) var(--mazs-ease),
        transform calc(var(--k-trans-ms) * 1.4) var(--mazs-ease),
        filter var(--k-trans-ms) var(--mazs-ease),
        clip-path var(--k-trans-ms) var(--mazs-ease);
}
.k-wall-slide.k-ready { opacity: 1; }
/* after the transition nothing expensive stays on the full-screen layer */
.k-wall-slide.k-settled:not(.k-leaving) { transition: none !important; filter: none !important; transform: none !important; clip-path: none !important; will-change: auto; }
/* GPU effect playing: the new slide waits invisible under the canvas, then appears at once */
.k-wall-slide.k-gl-wait { opacity: 0 !important; transition: none !important; filter: none !important; transform: none !important; clip-path: none !important; }
.k-wall-glhost { position: absolute; inset: 0; pointer-events: none; }
.k-wall-gl { position: absolute; inset: 0; width: 100%; height: 100%; display: block; }

/* classic transitions (Ajustes \u2192 Efectos, when the GPU effects are off) */
/* mist: arrives out of focus and slightly large, settles sharp */
.k-fx-mist { filter: blur(26px) brightness(1.08); transform: scale(1.07); }
.k-fx-mist.k-ready { filter: blur(0) brightness(1); transform: none; }
/* Ajustes \u2192 Efectos \u2192 "Zoom al cambiar de fondo" (off by default): only the focus pull, no scale */
html:not(.mazs-wallzoom) .k-fx-mist { transform: none; }
.k-wall[data-fx="mist"] .k-wall-slide.k-leaving { filter: blur(10px); }

.k-fx-zoom { transform: scale(1.18); }
.k-fx-zoom.k-ready { transform: none; }

/* wipe: a skewed edge sweeps across \u2014 same slant as the carousel cards */
.k-fx-wipe { opacity: 1; clip-path: polygon(0 0, 0 0, -27% 100%, -27% 100%); }
.k-fx-wipe.k-ready { clip-path: polygon(0 0, 127% 0, 100% 100%, -27% 100%); }

.k-kenburns .k-wall-slide:not(.k-leaving) .k-wall-drift {
    animation: k-drift 70s var(--mazs-ease) infinite alternate;
}
.k-wall-album .k-wall-drift { animation-duration: 40s !important; }

@keyframes k-drift {
    from { transform: scale(1) translate3d(0, 0, 0); }
    50% { transform: scale(1.06) translate3d(-1.2%, -.6%, 0); }
    to { transform: scale(1.09) translate3d(.8%, -1.4%, 0); }
}

.k-wall-dim {
    position: absolute;
    inset: 0;
    background: #000;
    opacity: var(--k-wall-dim, .1);
    transition: opacity var(--mazs-dur-slow) var(--mazs-ease);
}
.k-wall-album .k-wall-dim { opacity: calc(var(--k-wall-dim, .1) + .35); }

.k-wall-vignette {
    position: absolute;
    inset: 0;
    background: radial-gradient(130% 90% at 50% 45%, transparent 45%, rgb(0 0 0 / .75) 100%);
}

.k-wall-grain {
    position: absolute;
    inset: 0;
    mix-blend-mode: overlay;
}
@keyframes k-grain {
    0% { transform: translate(0, 0); }
    20% { transform: translate(-3%, 2%); }
    40% { transform: translate(2%, -3%); }
    60% { transform: translate(-1%, 3%); }
    80% { transform: translate(3%, 1%); }
    100% { transform: translate(0, 0); }
}

/* \u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550 status bar \u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550 */

#mazs-bar {
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    z-index: 3;
    pointer-events: none;
}
/* on the desktop the bar (island, chips, buttons) stays above the clock/widgets layer, so hovering
   and clicking it works there too; its empty parts still let clicks through to the desktop */
html.mazs-desktop-open:not(.mazs-carousel-open, .mazs-overlay-open) #mazs-bar { z-index: 11; }

.k-bar {
    height: 34px;
    display: grid;
    grid-template-columns: 1fr auto 1fr;
    align-items: center;
    padding: 0 calc(var(--mazs-gap) + 2px);
    gap: 12px;
    -webkit-app-region: drag;
    pointer-events: auto;
    font-size: 12.5px;
    transition: transform var(--mazs-dur-slow) var(--mazs-ease), opacity var(--mazs-dur-slow) var(--mazs-ease);
    text-shadow: 0 1px 8px rgb(0 0 0 / .35);
}
.k-bar button, .k-bar .k-chip, .k-bar .k-isl { -webkit-app-region: no-drag; }
/* MazsOS windows and overlays are never part of the OS drag area (a window moved over the status bar
   would otherwise have its title bar captured by Windows instead of dragging the window) */
#mazs-root > * { -webkit-app-region: no-drag; }
.k-bar::before { content: ""; position: absolute; inset: 0 0 -26px; z-index: -1; background: linear-gradient(rgb(0 0 0 / .34), rgb(0 0 0 / .12) 55%, transparent); pointer-events: none; transition: opacity var(--mazs-dur-slow) var(--mazs-ease); -webkit-app-region: initial; }
/* on the desktop the wallpaper stays clean to the very top (no dark band); the bar's own text and icons
   carry a soft shadow instead so they stay readable on light wallpapers */
html.mazs-desktop-open .k-bar::before { opacity: 0; }
html.mazs-desktop-open .k-bar > :is(.k-bar-left, .k-bar-right) { filter: drop-shadow(0 1px 1.5px rgb(0 0 0 / .45)); }
.k-bar { position: relative; isolation: isolate; }
.k-bar-auto { transform: translateY(-110%); background: linear-gradient(rgb(0 0 0 / .45), transparent); }
.k-bar-auto.k-bar-peek { transform: none; }
.k-bar-hidden { opacity: 0; transform: translateY(-40%); pointer-events: none; }

.k-bar-left, .k-bar-right { display: flex; align-items: center; gap: 6px; min-width: 0; }
.k-bar-right { justify-content: flex-end; }
.k-bar-center { position: relative; height: 34px; min-width: 160px; }
.k-bar-center > .k-isl { position: absolute; top: 4px; left: 50%; translate: -50% 0; }
/* Windows: only the bar's empty parts move the window. The island's big transparent box is no "drag"
   zone (clicks below the bar must reach Discord); only the island itself is marked, as "no-drag" */
.k-bar-center > .k-isl-wrap { position: absolute; top: calc(4px + var(--mazs-isl-edge, 0px)); left: 50%; translate: -50% 0; -webkit-app-region: initial; transition: opacity 280ms cubic-bezier(.2, .8, .2, 1); }
/* the island outside Discord sits right on top of this one while Discord isn't in front: this one steps aside */
html.mazs-isl-outside .k-bar-center > .k-isl-wrap { opacity: 0; }
html.mazs-isl-outside .k-bar-center .k-isl { pointer-events: none; }
.k-isl-hit { position: absolute; top: 0; left: 50%; pointer-events: none; -webkit-app-region: no-drag; }
/* the island comes last in the page (so it's on top for Windows too) but sits in the middle */
.k-bar-left { grid-column: 1; grid-row: 1; }
.k-bar-center { grid-column: 2; grid-row: 1; }
.k-bar-right { grid-column: 3; grid-row: 1; }
/* under the bar, over all of Discord: cancels every other "drag the window" zone, so Windows never
   eats a click meant for Discord (as before 2.3.74); the bar, above it, still moves the window */
.k-drag-guard { position: fixed; inset: 0; z-index: -1; pointer-events: none; -webkit-app-region: no-drag; }

.k-bar-logo {
    display: flex;
    align-items: center;
    gap: 7px;
    height: 24px;
    padding: 0 10px 0 8px;
    border-radius: 999px;
    border: 0;
    background: transparent;
    font-weight: 600;
    letter-spacing: .16em;
    text-transform: uppercase;
    font-size: 10.5px;
    cursor: pointer;
    transition: background var(--mazs-dur-fast) var(--mazs-ease);
}
.k-bar-logo:hover { background: rgb(255 255 255 / .1); }
.k-bar-logo:active { transform: scale(.97); }

.k-bar-crumb {
    display: flex;
    align-items: center;
    gap: 4px;
    color: rgb(255 255 255 / .7);
    min-width: 0;
    white-space: nowrap;
    overflow: hidden;
    font-size: 12px;
}
.k-bar-crumb .k-icon { opacity: .5; flex: none; }
.k-crumb-guild { overflow: hidden; text-overflow: ellipsis; max-width: 200px; }
.k-crumb-chan { color: var(--mazs-text); overflow: hidden; text-overflow: ellipsis; max-width: 220px; }

.k-chip {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    height: 24px;
    padding: 0 9px;
    border-radius: 999px;
    border: 0;
    background: transparent;
    color: var(--mazs-text);
    cursor: default;
    white-space: nowrap;
    transition: background var(--mazs-dur-fast) var(--mazs-ease), color var(--mazs-dur-fast) var(--mazs-ease);
}
button.k-chip { cursor: pointer; }
button.k-chip:hover { background: rgb(255 255 255 / .1); }
.k-chip.k-on { background: rgb(255 255 255 / .14); }
.k-chip-icon { padding: 0 7px; }
.k-chip-plain { color: rgb(255 255 255 / .82); }
.k-chip-stats { gap: 10px; }
/* narrow / portrait screens: the right-hand chips must never slide under the island */
@media (max-width: 1340px) { .k-chip-stats { display: none !important; } }
@media (max-width: 1180px) { .k-chip-weather, .k-chip-music { display: none !important; } }
.k-stat { display: inline-flex; align-items: center; gap: 4px; }
.k-num { font-family: var(--mazs-font-mono); font-variant-numeric: tabular-nums; font-size: .94em; letter-spacing: 0; }

.k-chip-music { max-width: 240px; padding-left: 4px; }
.k-chip-music img { width: 18px; height: 18px; border-radius: 50%; object-fit: cover; flex: none; box-shadow: 0 0 0 1px rgb(255 255 255 / .15); }
.k-chip-music img.k-spin { animation: k-spin 9s linear infinite; }
@keyframes k-spin { to { transform: rotate(360deg); } }
.k-chip-text { max-width: 150px; }
.k-chip-ctrl { display: grid; place-items: center; width: 18px; height: 18px; border-radius: 50%; background: rgb(255 255 255 / .12); flex: none; transition: background var(--mazs-dur-fast); }
.k-chip-ctrl:hover { background: var(--mazs-accent); color: var(--mazs-on-accent); }

.k-chip-group { padding: 0 3px; gap: 2px; }
.k-chip-btn { display: grid; place-items: center; width: 24px; height: 22px; border-radius: 999px; border: 0; background: transparent; cursor: pointer; transition: background var(--mazs-dur-fast), color var(--mazs-dur-fast); }
.k-chip-btn:hover { background: rgb(255 255 255 / .1); }
.k-chip-btn.k-warn { color: #ff6b6b; }
.k-chip-badge { display: inline-flex; align-items: center; gap: 3px; height: 18px; padding: 0 7px 0 5px; margin-right: 3px; border-radius: 999px; background: var(--mazs-accent); color: var(--mazs-on-accent); font-size: 11px; font-weight: 600; }

/* \u2500\u2500 dynamic island v2 \u2500\u2500 */
.k-isl {
    --isl-spring: cubic-bezier(.32, 1.32, .5, 1);
    position: relative;
    overflow: hidden;
    background: rgb(5 5 7 / .86);
    box-shadow: 0 0 0 1px rgb(255 255 255 / .07), 0 8px 30px rgb(0 0 0 / .38), inset 0 1px 0 rgb(255 255 255 / .05);
    color: #fff;
    cursor: pointer;
    text-shadow: none;
    contain: layout paint;
    transition:
        width calc(var(--mazs-dur-slow) * 1.05) var(--isl-spring),
        height calc(var(--mazs-dur-slow) * 1.05) var(--isl-spring),
        border-radius var(--mazs-dur-slow) var(--mazs-ease),
        box-shadow var(--mazs-dur) var(--mazs-ease),
        background var(--mazs-dur) var(--mazs-ease);
}
.k-isl:hover { box-shadow: 0 0 0 1px rgb(255 255 255 / .13), 0 10px 34px rgb(0 0 0 / .45), inset 0 1px 0 rgb(255 255 255 / .07); }
.k-isl:active { scale: .985; transition: scale 120ms var(--mazs-ease), width calc(var(--mazs-dur-slow) * 1.05) var(--isl-spring), height calc(var(--mazs-dur-slow) * 1.05) var(--isl-spring); }
.k-isl-m-reply, .k-isl-m-event, .k-isl-m-dash { cursor: default; background: rgb(5 5 7 / .92); }
/* how it changes size (Ajustes \u2192 Barra \u2192 Animaci\xF3n de la isla): the timing of the GPU clip morph;
   ui/islandMotion.ts adds the touches. Default: the island's original curve and duration. Following the
   lyric (k-isl-lyric) it moves faster, so lines don't wait for it. */
.k-isl { --isl-we: cubic-bezier(.32, 1.32, .5, 1); --isl-wd: calc(var(--mazs-dur-slow) * 1.05); }
.k-isl[data-ifx="smooth"] { --isl-we: cubic-bezier(.32, .72, 0, 1); --isl-wd: 480ms; }
.k-isl[data-ifx="silk"] { --isl-we: cubic-bezier(.45, 0, .2, 1); --isl-wd: 780ms; }
.k-isl[data-ifx="focus"] { --isl-we: cubic-bezier(.32, .72, 0, 1); --isl-wd: 520ms; }
.k-isl[data-ifx="magnetic"] { --isl-we: cubic-bezier(.55, -.22, .25, 1); --isl-wd: 600ms; }
.k-isl[data-ifx="halo"] { --isl-we: cubic-bezier(.32, .72, 0, 1); --isl-wd: 500ms; }
.k-isl[data-ifx="water"] { --isl-we: cubic-bezier(.33, .85, .3, 1); --isl-wd: 820ms; }
.k-isl[data-ifx="mercury"] { --isl-we: cubic-bezier(.4, .7, .25, 1); --isl-wd: 980ms; }
.k-isl[data-ifx="none"] { --isl-wd: 0ms; }
.k-isl.k-isl-lyric { --isl-k: .62; }
/* Seda: the content arrives slowly, out of a soft blur */
.k-isl[data-ifx="silk"] .k-isl-content { animation-duration: 760ms; }
/* \u2500\u2500 the morphing island \u2500\u2500
   The island is a fixed box (--fw \xD7 --fh) painted once; what you see is a rounded clip of it, sized to the
   content (--iw \xD7 --ih, radius --ir). Changing size = a clip-path transition, which the GPU runs on its own:
   no layout, no repaint, no re-blur of the picture fill on any frame, smooth even while Discord is busy.
   The thin rim is the box itself showing 1 px around the body (a second clip, 1 px inside); the shadow is
   a drop-shadow on the wrapper, computed by the GPU from whatever is visible. */
.k-isl-wrap { pointer-events: none; filter: drop-shadow(0 7px 12px rgb(0 0 0 / .42)); }
.k-isl.k-isl-morph {
    --fw: 560px; --fh: 260px;
    --clip-x: max(0px, calc((var(--fw) - var(--iw, 150px)) / 2));
    width: var(--fw); height: var(--fh); border-radius: 0;
    pointer-events: auto;
    background: rgb(255 255 255 / .085);
    box-shadow: none !important;
    clip-path: inset(0 var(--clip-x) calc(var(--fh) - var(--ih, 26px)) var(--clip-x) round var(--ir, 13px));
    transform-origin: 50% calc(var(--ih, 26px) / 2);
    -webkit-app-region: initial;
}
.k-isl.k-isl-morph[data-ifx] { transition: clip-path calc(var(--isl-wd) * var(--isl-k, 1)) var(--isl-we), background var(--mazs-dur) var(--mazs-ease); }
.k-isl.k-isl-morph[data-ifx]:active { transition: scale 120ms var(--mazs-ease), clip-path calc(var(--isl-wd) * var(--isl-k, 1)) var(--isl-we), background var(--mazs-dur) var(--mazs-ease); }
.k-isl-morph > .k-isl-body {
    position: absolute; inset: 0; pointer-events: none;
    background: rgb(6 6 8 / .9);
    clip-path: inset(1px calc(var(--clip-x) + 1px) calc(var(--fh) - var(--ih, 26px) + 1px) calc(var(--clip-x) + 1px) round max(0px, calc(var(--ir, 13px) - 1px)));
    transition: inherit;
}
.k-isl-morph.k-isl-m-reply > .k-isl-body, .k-isl-morph.k-isl-m-event > .k-isl-body, .k-isl-morph.k-isl-m-dash > .k-isl-body { background: rgb(6 6 8 / .95); }
.k-isl.k-isl-morph:hover { background: rgb(255 255 255 / .15); }
.k-isl.k-isl-morph.k-isl-filled { background: rgb(255 255 255 / .12); }
.k-isl-morph .k-isl-inner { -webkit-app-region: no-drag; }
html.mazs-ambilight .k-isl.k-isl-morph { background: rgb(var(--amb-rgb) / .75); box-shadow: none !important; }
html.mazs-ambilight .k-isl-wrap { filter: drop-shadow(0 0 12px rgb(var(--amb-rgb) / .5)); }
/* Agua / Mercurio: while the canvas draws the liquid shell, the CSS shell steps aside (same shape, same
   colours: the swap back is invisible); colours switch without a fade so nothing flickers */
.k-isl-liquid { position: absolute; left: 0; top: 0; width: 100%; height: 100%; pointer-events: none; display: none; }
.k-isl-liquid.k-on { display: block; }
.k-isl.k-isl-morph:is([data-ifx="water"], [data-ifx="mercury"]) { transition: clip-path calc(var(--isl-wd) * var(--isl-k, 1)) var(--isl-we); }
.k-isl.k-isl-morph.k-liquid-on, .k-isl.k-isl-morph.k-liquid-on > .k-isl-body { background: transparent !important; }
/* the picture / colour fill keeps the pill's own size and framing (as before the morph): it is resized
   once per change and zooms along with the shape on the GPU (ui/islandMotion.ts) */
.k-isl-morph .k-isl-fill { inset: auto; left: calc(50% - var(--iw, 150px) / 2); top: 0; width: var(--iw, 150px); height: var(--ih, 26px); border-radius: var(--ir, 13px); transform-origin: 50% 0; }
/* a picture fill as a real image (ui/islandMotion.ts places it at its cover size for the pill and glides it
   between framings): the layer spans the island's box, the body's clip gives the shape */
.k-isl-morph .k-isl-fill-pic[data-geo] { left: 0; top: 0; width: 100%; height: 100%; border-radius: 0; }
.k-isl-morph .k-isl-fill-pic[data-geo] .k-isl-fill-paint { inset: auto; background-size: 100% 100%; will-change: transform; }
.k-isl-morph .k-isl-fill-pic[data-geo]::after { border-radius: 0; box-shadow: none; background: rgb(0 0 0 / calc(var(--if-dim, .4) * .95)); }
/* the settings preview: one island below the list, changing size with the chosen style */
/* Ajustes \u2192 Apariencia: a tiny picker showing the outline's colour */
.k-carline-demo { --skew: -15deg; display: flex; justify-content: center; align-items: center; height: 104px; margin: 2px 0 8px; border-radius: 14px; overflow: hidden; background: rgb(0 0 0 / .2); box-shadow: inset 0 0 0 1px rgb(255 255 255 / .05); }
.k-cld-card { position: relative; flex: none; width: 74px; height: 64px; margin-right: -1px; filter: brightness(.88) saturate(.95); }
.k-cld-card.k-sel { width: 104px; height: 72px; z-index: 2; filter: none; }
.k-cld-skew { position: absolute; inset: 0; transform: skewX(var(--skew)); overflow: hidden; background: #2a2d33; transition: box-shadow 300ms var(--mazs-ease); }
.k-cld-skew > i { position: absolute; top: 0; bottom: 0; left: -20px; right: -20px; transform: skewX(calc(var(--skew) * -1)); background: center / cover no-repeat; }
.k-cld-card.k-sel .k-cld-skew { box-shadow: 0 14px 20px -12px rgb(0 0 0 / .55), 0 0 18px rgb(var(--k-car-line) / .3); }
.k-cld-card.k-sel .k-cld-skew::after { content: ""; position: absolute; inset: 0; box-shadow: inset 0 0 0 2px rgb(var(--k-car-line)); transition: box-shadow 300ms var(--mazs-ease); }
.k-ifx-preview { position: relative; display: grid; place-items: start center; height: 92px; margin: 6px 0 4px; padding-top: 14px; box-sizing: border-box; border-radius: 14px; overflow: hidden;
    background: radial-gradient(120% 120% at 50% 0%, rgb(255 255 255 / .06), transparent 60%), linear-gradient(160deg, #191c25, #0b0c10); box-shadow: inset 0 0 0 1px rgb(255 255 255 / .06); }
.k-isl.k-ifx-demo { cursor: default; --fw: 440px; --fh: 76px; }
.k-ifx-demo .k-isl-inner { display: flex; align-items: center; justify-content: center; gap: 8px; box-sizing: border-box; padding: 0 14px; white-space: nowrap; font-size: 12.5px; font-weight: 600; color: #fff; overflow: hidden; }
.k-ifx-demo .k-isl-inner i { flex: none; width: 8px; height: 8px; border-radius: 50%; background: var(--mazs-accent); box-shadow: 0 0 10px var(--mazs-accent); }
.k-isl-plain { cursor: default; }
.k-isl-inner { position: absolute; top: 0; left: 50%; translate: -50% 0; width: max-content; }
.k-isl-content { animation: k-isl-in calc(var(--mazs-dur) * 1.5) var(--mazs-ease) both; }
@keyframes k-isl-in { from { opacity: 0; filter: blur(6px); transform: scale(.94); } }
.k-isl-swap { display: inline-flex; animation: k-isl-swap calc(var(--mazs-dur) * 1.6) var(--mazs-ease) both; }
@keyframes k-isl-swap { from { opacity: 0; transform: translateY(7px); filter: blur(5px); } }

.k-isl-row { display: flex; align-items: center; gap: 10px; height: 26px; padding: 0 13px; white-space: nowrap; }
.k-isl-clock { display: inline-flex; align-items: baseline; gap: 6px; color: rgb(255 255 255 / .55); font-size: 11.5px; letter-spacing: .03em; }
.k-isl-clock b { color: var(--k-hl, #fff); transition: color var(--mazs-dur-fast); font-family: var(--mazs-font-mono); font-weight: 500; font-variant-numeric: tabular-nums; letter-spacing: .02em; font-size: 12px; }
.k-isl-loc { display: inline-flex; align-items: center; gap: 7px; max-width: 300px; color: rgb(255 255 255 / .92); font-size: 12.5px; font-weight: 550; }
.k-isl-loc .k-icon { color: rgb(255 255 255 / .55); }
.k-isl-loc-img { width: 16px; height: 16px; border-radius: 5px; object-fit: cover; }
.k-isl-loc-text { overflow: hidden; text-overflow: ellipsis; }
.k-isl-loc.k-flash .k-isl-loc-text { color: #fff; }
.k-isl-loc + .k-isl-clock, .k-isl-swap + .k-isl-clock, .k-isl-fullcall + .k-isl-clock { padding-left: 10px; border-left: 1px solid rgb(255 255 255 / .1); }
/* in a call: small "full screen" button right before the clock's divider */
.k-isl-fullcall { margin-left: auto; margin-right: -8px; width: 18px; height: 18px; display: grid; place-items: center; border: 0; border-radius: 6px; background: none; color: #fff; cursor: pointer; transition: background-color var(--mazs-dur-fast), transform var(--mazs-dur) var(--mazs-ease-spring); }
.k-isl-fullcall:hover { background: rgb(255 255 255 / .12); transform: scale(1.1); }
.k-isl-fullcall:active { transform: scale(.9); }
/* the live lyric itself (.k-ily) has its own section: "island lyrics" below */
.k-isl-music img { width: 16px; height: 16px; border-radius: 4px; object-fit: cover; flex: none; }
.k-isl-music { display: inline-flex; align-items: center; gap: 8px; max-width: 460px; min-width: 0; font-size: 12px; color: rgb(255 255 255 / .85); }
/* song \xB7 artist (no lyrics): a long title just fades out at the edge, it doesn't glide */
.k-isl-music .k-ily-long .k-ily-track { animation: none; }
.k-isl-music .k-ily-stage { max-width: 264px; } /* 240 + the stage's 24px glow padding (StatusBar: maxW 240) */
.k-isl-music .k-ily-sub { max-width: 130px; }
.k-isl-music-t { overflow: hidden; text-overflow: ellipsis; }
.k-isl-call { display: inline-flex; align-items: center; gap: 6px; color: #5be49b; font-size: 11.5px; }
.k-isl-call b { color: #fff; font-weight: 500; }
.k-isl-call-dot { width: 7px; height: 7px; border-radius: 50%; background: #3ddc84; box-shadow: 0 0 0 3px rgb(61 220 132 / .22); animation: k-pulse 2s ease-in-out infinite; flex: none; }

.k-isl-game { display: inline-flex; align-items: center; gap: 6px; padding-right: 10px; border-right: 1px solid rgb(255 255 255 / .1); color: #b9a6ff; font-size: 11.5px; }
.k-isl-game-name { max-width: 120px; overflow: hidden; text-overflow: ellipsis; color: #fff; font-weight: 600; }
.k-isl-game b { color: rgb(255 255 255 / .7); font-weight: 500; }

.k-isl-clock, .k-isl-music, .k-isl-timer { cursor: pointer; }
/* hover tint via a variable on the hovered element (no "hover \u2192 tag" rule: see discord.css, list rows) */
.k-isl-clock:hover { --k-hl: var(--mazs-accent); }
.k-isl-music:hover .k-isl-music-t { color: var(--mazs-accent); transition: color var(--mazs-dur-fast); }
.k-isl-timer { display: inline-flex; align-items: center; gap: 6px; padding-right: 10px; border-right: 1px solid rgb(255 255 255 / .1); font-size: 12px; }
.k-isl-timer b { color: #fff; font-weight: 500; }
.k-isl-timer.k-paused b { color: rgb(255 255 255 / .5); }
.k-isl-ring circle { transition: stroke-dashoffset 1s linear; }
.k-isl-dash-timer { display: flex; align-items: center; gap: 10px; padding: 6px 8px 6px 8px; border-radius: 14px; background: rgb(var(--mazs-accent-rgb) / .12); box-shadow: inset 0 0 0 1px rgb(var(--mazs-accent-rgb) / .22); }
.k-isl-dash-timer-text { flex: 1; display: flex; align-items: baseline; gap: 8px; min-width: 0; }
.k-isl-dash-timer-text b { font-size: 15px; font-weight: 500; color: #fff; }
.k-isl-dash-timer-text span { font-size: 12px; color: rgb(255 255 255 / .6); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.k-isl-dash-timer button { display: grid; place-items: center; width: 30px; height: 30px; border: 0; border-radius: 50%; background: rgb(255 255 255 / .1); color: #fff; cursor: pointer; transition: background var(--mazs-dur-fast), transform 160ms var(--mazs-ease-spring); }
.k-isl-dash-timer button:hover { background: rgb(255 255 255 / .18); }
.k-isl-dash-timer button:active { transform: scale(.9); }

.k-isl-ev-typing { height: 52px; width: 300px; }
.k-typing-dots { display: inline-flex; gap: 3px; margin-left: 5px; vertical-align: middle; }
.k-typing-dots i { width: 4px; height: 4px; border-radius: 50%; background: currentColor; animation: k-typing 1.2s ease-in-out infinite; }
.k-typing-dots i:nth-child(2) { animation-delay: .15s; }
.k-typing-dots i:nth-child(3) { animation-delay: .3s; }
@keyframes k-typing { 0%, 60%, 100% { opacity: .3; transform: translateY(0); } 30% { opacity: 1; transform: translateY(-2px); } }
.k-isl-dms { display: flex; align-items: center; gap: 6px; }
.k-isl-dms-label { margin-right: 4px; font-size: 10.5px; font-weight: 600; letter-spacing: .12em; text-transform: uppercase; color: rgb(255 255 255 / .45); }
.k-isl-dm { position: relative; display: grid; place-items: center; width: 30px; height: 30px; padding: 0; border: 0; border-radius: 50%; background: rgb(255 255 255 / .08); color: #fff; cursor: pointer; transition: transform 200ms var(--mazs-ease-spring); }
.k-isl-dm:hover { transform: translateY(-2px) scale(1.08); }
.k-isl-dm img { width: 100%; height: 100%; border-radius: 50%; object-fit: cover; }
.k-isl-dm i { position: absolute; right: -3px; bottom: -3px; min-width: 15px; height: 15px; padding: 0 3px; border-radius: 99px; background: #e5484d; box-shadow: 0 0 0 2px rgb(5 5 7); font-size: 9px; font-weight: 700; font-style: normal; line-height: 15px; text-align: center; }
.k-cc-grid > :last-child:nth-child(odd) { grid-column: span 2; }

/* event card */
.k-isl-ev { display: flex; align-items: center; gap: 11px; width: 400px; height: 58px; padding: 0 12px 0 10px; }
.k-isl-img { width: 38px; height: 38px; border-radius: 10px; object-fit: cover; flex: none; box-shadow: 0 2px 10px rgb(0 0 0 / .45); }
.k-isl-img.k-round { border-radius: 50%; }
.k-isl-ico { display: grid; place-items: center; width: 36px; height: 36px; border-radius: 50%; background: var(--k-accent-soft); color: var(--mazs-accent); flex: none; }
.k-isl-text { display: flex; flex-direction: column; min-width: 0; flex: 1; gap: 1px; text-align: left; }
.k-isl-title { font-weight: 650; font-size: 13px; color: #fff; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.k-isl-sub { font-size: 12px; color: rgb(255 255 255 / .62); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.k-isl-actions { display: flex; gap: 4px; flex: none; }
.k-isl-actions button, .k-isl-dash-ctrls button, .k-isl-dash-call button, .k-isl-reply-box button {
    display: inline-flex; align-items: center; justify-content: center; gap: 5px; height: 30px; min-width: 30px; padding: 0 9px;
    border: 0; border-radius: 999px; background: rgb(255 255 255 / .1); color: #fff; font-size: 12px; font-weight: 600; cursor: pointer;
    transition: background var(--mazs-dur-fast) var(--mazs-ease), transform 160ms var(--mazs-ease-spring);
}
.k-isl-actions button:hover, .k-isl-dash-ctrls button:hover, .k-isl-dash-call button:hover { background: rgb(255 255 255 / .18); }
.k-isl-actions button:active, .k-isl-dash-ctrls button:active, .k-isl-dash-call button:active, .k-isl-reply-box button:active { transform: scale(.9); }
.k-isl-actions button:first-child:not(:only-child) { background: var(--mazs-accent); color: var(--mazs-on-accent); }

/* hover dashboard */
.k-isl-dash { display: flex; flex-direction: column; gap: 10px; width: 380px; padding: 9px 12px 12px; }
.k-isl-dash-row { display: flex; align-items: center; justify-content: space-between; gap: 12px; height: 22px; }
.k-isl-dash-music { display: flex; align-items: center; gap: 11px; }
.k-isl-dash-music img { width: 44px; height: 44px; border-radius: 10px; object-fit: cover; cursor: pointer; box-shadow: 0 4px 14px rgb(0 0 0 / .45); transition: transform var(--mazs-dur) var(--mazs-ease-spring); }
.k-isl-dash-music img:hover { transform: scale(1.06); }
.k-isl-dash-meta { display: flex; flex-direction: column; min-width: 0; flex: 1; }
.k-isl-dash-ctrls { display: flex; gap: 4px; }
.k-isl-dash-ctrls .k-isl-play { background: #fff; color: #0b0c0e; }
.k-isl-dash-ctrls .k-isl-play:hover { background: #fff; transform: scale(1.06); }
.k-isl-dash-call { display: flex; align-items: center; gap: 6px; padding: 7px 8px 7px 10px; border-radius: 14px; background: rgb(61 220 132 / .1); box-shadow: inset 0 0 0 1px rgb(61 220 132 / .18); }
.k-isl-dash-call-name { flex: 1; min-width: 0; font-size: 12px; color: #c9f5da; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.k-isl-dash-call button.k-warn { color: #ff6b6b; }
.k-isl-dash-call button.k-danger { background: #e5484d; }
.k-isl-dash-call button.k-danger svg { transform: rotate(135deg); }

/* compact island in a call: whoever is talking, in a fixed slot (the island never resizes for it) */
.k-isl-call { cursor: pointer; }
.k-isl-call-who { position: relative; width: 16px; height: 16px; display: grid; place-items: center; flex: none; }
.k-isl-call-who img { width: 16px; height: 16px; border-radius: 50%; object-fit: cover; box-shadow: 0 0 0 1.5px #3ddc84, 0 0 9px rgb(61 220 132 / .65); animation: k-isl-who-in 220ms var(--mazs-ease) both; }
@keyframes k-isl-who-in { from { opacity: 0; scale: .6; } }

/* the call panel (idea 4): who is in, who talks (green glow), live streams, and the call's buttons */
.k-isl-callp { display: flex; flex-direction: column; gap: 14px; width: 486px; padding: 13px 16px 16px; box-sizing: border-box; color: #fff; }
.k-isl-callp-head { display: flex; align-items: center; gap: 8px; height: 22px; min-width: 0; }
.k-isl-callp-name { font-size: 14px; font-weight: 650; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; max-width: 170px; }
.k-isl-callp-sub { font-size: 12px; color: rgb(255 255 255 / .55); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; min-width: 0; }
.k-isl-callp-count { margin-left: auto; font-size: 12px; color: rgb(255 255 255 / .6); white-space: nowrap; }
.k-isl-callp-icon { width: 24px; height: 24px; display: grid; place-items: center; flex: none; border: 0; border-radius: 8px; background: none; color: rgb(255 255 255 / .7); cursor: pointer; transition: background-color var(--mazs-dur-fast), color var(--mazs-dur-fast); }
.k-isl-callp-icon:hover { background: rgb(255 255 255 / .1); color: #fff; }
.k-isl-callp-count + .k-isl-callp-icon { margin-left: 2px; }

.k-isl-callp-people { display: flex; justify-content: center; gap: 14px; min-height: 76px; }
.k-isl-callp-p { display: flex; flex-direction: column; align-items: center; gap: 6px; width: 56px; min-width: 0; }
.k-isl-callp-av { position: relative; width: 50px; height: 50px; border-radius: 50%; display: grid; place-items: center; background: rgb(255 255 255 / .08); color: rgb(255 255 255 / .7); font-size: 14px; font-weight: 600; box-shadow: 0 0 0 0 rgb(61 220 132 / 0); transition: box-shadow 180ms var(--mazs-ease), transform 220ms var(--mazs-ease); }
.k-isl-callp-av img { width: 100%; height: 100%; border-radius: 50%; object-fit: cover; }
.k-isl-callp-p.k-talk .k-isl-callp-av { box-shadow: 0 0 0 2.5px #3ddc84, 0 0 20px rgb(61 220 132 / .55); transform: scale(1.04); }
.k-isl-callp-badge { position: absolute; bottom: -5px; left: 50%; translate: -50% 0; padding: 1px 5px; border-radius: 999px; background: #e5484d; color: #fff; font-size: 8.5px; font-style: normal; font-weight: 700; letter-spacing: .04em; white-space: nowrap; box-shadow: 0 0 0 2px rgb(6 6 8); }
.k-isl-callp-pname { display: inline-flex; align-items: center; justify-content: center; gap: 3px; max-width: 100%; font-size: 11.5px; color: rgb(255 255 255 / .72); }
.k-isl-callp-pname > span { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.k-isl-callp-pname svg { flex: none; color: #ff7b80; }
.k-isl-callp-p.k-talk .k-isl-callp-pname { color: #fff; }
.k-isl-callp-watch { display: inline-flex; align-items: center; gap: 3px; height: 19px; padding: 0 7px; margin-top: -2px; border: 0; border-radius: 999px; background: rgb(255 255 255 / .12); color: #fff; font-size: 10.5px; font-weight: 600; cursor: pointer; transition: background-color var(--mazs-dur-fast); }
.k-isl-callp-watch:hover { background: rgb(255 255 255 / .2); }
.k-isl-callp-watch.k-on { background: rgb(var(--mazs-accent-rgb) / .35); }
.k-isl-callp-p.k-more .k-isl-callp-av { background: rgb(255 255 255 / .1); }

.k-isl-callp-actions { display: flex; justify-content: center; gap: 8px; }
.k-isl-callp-btn { display: inline-flex; align-items: center; gap: 7px; height: 34px; padding: 0 14px; border: 0; border-radius: 11px; background: rgb(255 255 255 / .09); color: #fff; font-size: 12.5px; font-weight: 600; white-space: nowrap; cursor: pointer; transition: background-color var(--mazs-dur-fast), color var(--mazs-dur-fast); }
.k-isl-callp-btn:hover { background: rgb(255 255 255 / .16); }
.k-isl-callp-btn.k-warn { background: rgb(229 72 77 / .18); color: #ff8a8e; }
.k-isl-callp-btn.k-on { background: rgb(var(--mazs-accent-rgb) / .3); }
.k-isl-callp-btn.k-danger { background: #e5484d; }
.k-isl-callp-btn.k-danger:hover { background: #f05257; }
.k-isl-callp-btn.k-danger svg { transform: rotate(135deg); }

/* quick reply */
.k-isl-reply { display: flex; flex-direction: column; gap: 10px; width: 440px; padding: 10px 10px 10px 10px; cursor: default; }
.k-isl-reply-head { display: flex; align-items: center; gap: 10px; }
.k-isl-reply-head .k-isl-img { width: 30px; height: 30px; }
.k-isl-reply-box { display: flex; align-items: center; gap: 6px; height: 40px; padding: 0 5px 0 14px; border-radius: 999px; background: rgb(255 255 255 / .08); box-shadow: inset 0 0 0 1px rgb(255 255 255 / .08); transition: box-shadow var(--mazs-dur) var(--mazs-ease), background var(--mazs-dur); }
.k-isl-reply-box:focus-within { box-shadow: inset 0 0 0 1px rgb(var(--mazs-accent-rgb) / .8), 0 0 0 3px rgb(var(--mazs-accent-rgb) / .2); }
.k-isl-reply-box.k-ok { box-shadow: inset 0 0 0 1px rgb(61 220 132 / .7); }
.k-isl-reply-box.k-bad { box-shadow: inset 0 0 0 1px rgb(229 72 77 / .7); }
.k-isl-reply-box input { flex: 1; min-width: 0; height: 100%; border: 0; outline: none; background: none; color: #fff; font: inherit; font-size: 13px; }
.k-isl-reply-box input::placeholder { color: rgb(255 255 255 / .4); }
.k-isl-reply-box button { background: var(--mazs-accent); color: var(--mazs-on-accent); width: 30px; padding: 0; }
.k-isl-reply-box button:disabled { opacity: .4; cursor: default; }
.k-isl-reply-box.k-ok button { background: #3ddc84; }

.k-eq { display: inline-flex; align-items: flex-end; gap: 2px; height: 11px; }
.k-eq i { width: 2px; height: 100%; border-radius: 1px; background: var(--mazs-accent); transform: scaleY(.3); transform-origin: 50% 100%; transition: transform var(--mazs-dur); }
.k-eq-on i { animation: k-eq 1s var(--mazs-ease) infinite alternate; }
.k-eq-on i:nth-child(2) { animation-delay: -.4s; animation-duration: .8s; }
.k-eq-on i:nth-child(3) { animation-delay: -.7s; animation-duration: 1.15s; }
/* transform only: the bars dance on the compositor (animating height re-laid-out the bar 60\xD7/s) */
@keyframes k-eq { 0% { transform: scaleY(.2); } 50% { transform: scaleY(1); } 100% { transform: scaleY(.45); } }

/* \u2500\u2500 bar buttons, groups, window controls \u2500\u2500 */
.k-bar-nav, .k-bar-group { display: inline-flex; align-items: center; gap: 1px; }
.k-bar-group { padding: 0 2px; }
.k-bbtn {
    position: relative;
    display: grid;
    place-items: center;
    width: 28px;
    height: 24px;
    border: 0;
    border-radius: 8px;
    background: transparent;
    color: rgb(255 255 255 / .82);
    cursor: pointer;
    transition: background var(--mazs-dur-fast) var(--mazs-ease), color var(--mazs-dur-fast) var(--mazs-ease), transform 180ms var(--mazs-ease-spring);
}
.k-bbtn:hover { background: rgb(255 255 255 / .12); color: #fff; }
.k-bbtn:active { transform: scale(.88); transition-duration: 80ms; }
.k-bbtn.k-on { background: rgb(255 255 255 / .16); color: #fff; }
.k-bbtn.k-warn { color: #ff6b6b; }
.k-bbtn .k-icon { transition: transform 220ms var(--mazs-ease-spring); }
.k-bbtn:hover .k-icon { transform: translateY(-.5px) scale(1.06); }
.k-bbtn-badge { position: absolute; top: 0; right: 0; min-width: 14px; height: 14px; padding: 0 3px; border-radius: 999px; background: var(--mazs-accent); color: var(--mazs-on-accent); font-size: 9px; font-weight: 700; line-height: 14px; animation: k-badge-pop 360ms var(--mazs-ease-spring); }
@keyframes k-badge-pop { from { transform: scale(0); } }
.k-winctl { display: inline-flex; align-items: center; margin-left: 4px; margin-right: calc(var(--mazs-gap) * -1 - 2px); height: 34px; }
.k-winctl button { display: grid; place-items: center; width: 44px; height: 34px; border: 0; background: transparent; color: rgb(255 255 255 / .8); cursor: pointer; transition: background var(--mazs-dur-fast) var(--mazs-ease), color var(--mazs-dur-fast); }
.k-winctl button:hover { background: rgb(255 255 255 / .1); color: #fff; }
.k-winctl button.k-winctl-close:hover { background: #e81123; color: #fff; }
.k-winctl button:active { background: rgb(255 255 255 / .06); }

/* \u2500\u2500 notification centre \u2500\u2500 */
.k-nc {
    position: fixed;
    top: calc(var(--mazs-bar-h, 34px) + 6px);
    right: calc(var(--mazs-gap) + 2px);
    z-index: 40;
    width: 380px;
    max-height: min(560px, calc(100vh - 80px));
    display: flex;
    flex-direction: column;
    border-radius: calc(var(--mazs-radius) + 6px);
    background: var(--k-glass-strong);
    backdrop-filter: var(--k-backdrop);
    box-shadow: var(--mazs-shadow), 0 0 0 1px var(--mazs-border-strong), var(--k-highlight);
    transform-origin: top right;
    opacity: 0;
    transform: translateY(-8px) scale(.97);
    transition: opacity var(--mazs-dur) var(--mazs-ease), transform var(--mazs-dur) var(--mazs-ease-spring);
    overflow: hidden;
}
.k-nc.k-in { opacity: 1; transform: none; }
.k-nc { will-change: transform, opacity; } /* own layer while shown: no text snap when the entrance ends */
.k-nc-head { display: flex; align-items: center; gap: 8px; padding: 14px 14px 10px 16px; }
.k-nc-title { flex: 1; font-size: 14px; font-weight: 650; }
.k-nc-dnd, .k-nc-clear { display: inline-flex; align-items: center; gap: 5px; height: 26px; padding: 0 10px; border: 0; border-radius: 999px; background: rgb(255 255 255 / .07); color: var(--mazs-text-2) !important; font-size: 11.5px; cursor: pointer; transition: background var(--mazs-dur-fast), color var(--mazs-dur-fast); }
.k-nc-dnd:hover, .k-nc-clear:hover { background: rgb(255 255 255 / .12); color: var(--mazs-text) !important; }
.k-nc-dnd.k-on { background: rgb(229 72 77 / .2); color: #ff8a8d !important; }
.k-nc-list { flex: 1; overflow-y: auto; padding: 0 8px 8px; }
.k-nc-list .k-empty { min-height: 200px; }
.k-nc-item { border-radius: 12px; animation: k-fade-up var(--mazs-dur-slow) var(--mazs-ease) both; transition: background var(--mazs-dur-fast); }
.k-nc-item:hover { background: rgb(255 255 255 / .05); }
.k-nc-main { display: flex; align-items: center; gap: 11px; padding: 9px 8px; cursor: pointer; }
.k-nc-main img { width: 36px; height: 36px; border-radius: 9px; object-fit: cover; flex: none; }
.k-nc-main img.k-round { border-radius: 50%; }
.k-nc-ico { display: grid; place-items: center; width: 36px; height: 36px; border-radius: 50%; background: var(--k-accent-soft); color: var(--mazs-accent); flex: none; }
.k-nc-text { flex: 1; min-width: 0; }
.k-nc-top { display: flex; justify-content: space-between; gap: 8px; font-size: 12.5px; }
.k-nc-top b { font-weight: 650; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.k-nc-top span { color: var(--mazs-text-3); font-size: 11px; flex: none; }
.k-nc-sub { margin-top: 1px; font-size: 12px; color: var(--mazs-text-2); line-height: 1.35; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; }
.k-nc-reply-btn { display: grid; place-items: center; width: 28px; height: 28px; border: 0; border-radius: 50%; background: rgb(255 255 255 / .08); color: var(--mazs-text-2) !important; opacity: 0; cursor: pointer; transition: opacity var(--mazs-dur-fast), background var(--mazs-dur-fast), transform 160ms var(--mazs-ease-spring); }
.k-nc-item:hover .k-nc-reply-btn { opacity: 1; }
.k-nc-reply-btn:hover { background: var(--mazs-accent); color: var(--mazs-on-accent) !important; }
.k-nc-reply-btn:active { transform: scale(.88); }
.k-nc-reply { display: flex; align-items: center; gap: 8px; margin: 0 8px 8px 55px; padding: 0 12px; height: 34px; border-radius: 999px; background: rgb(0 0 0 / .25); box-shadow: inset 0 0 0 1px rgb(var(--mazs-accent-rgb) / .5); color: var(--mazs-text-3); animation: k-fade-up var(--mazs-dur) var(--mazs-ease); }
.k-nc-reply.k-ok { box-shadow: inset 0 0 0 1px rgb(61 220 132 / .7); color: #3ddc84; }
.k-nc-reply input { flex: 1; min-width: 0; border: 0; outline: none; background: none; color: var(--mazs-text); font: inherit; font-size: 12.5px; }
.k-nc-foot { display: flex; align-items: center; justify-content: center; gap: 6px; height: 40px; border: 0; border-top: 1px solid var(--mazs-border); background: transparent; color: var(--mazs-text-2) !important; font-size: 12px; cursor: pointer; transition: background var(--mazs-dur-fast); }
.k-nc-foot:hover { background: rgb(255 255 255 / .05); }

/* reveal highlight: a soft light that follows the cursor over controls (Windows 11 style) */
:is(.k-btn, .k-cc-tile, .k-mat-preview, .k-lr-item, .k-set-tab, .k-bbtn, .k-wp-thumb, .k-mu-tile-art, .k-nc-item, .k-lw) { position: relative; }
:is(.k-btn, .k-cc-tile, .k-lr-item, .k-set-tab, .k-bbtn, .k-nc-item, .k-lw)::after {
    content: "";
    position: absolute;
    inset: 0;
    border-radius: inherit;
    background: radial-gradient(140px circle at var(--mx, 50%) var(--my, 50%), rgb(255 255 255 / .1), transparent 65%);
    opacity: 0;
    transition: opacity var(--mazs-dur) var(--mazs-ease);
    pointer-events: none;
}
:is(.k-btn, .k-cc-tile, .k-lr-item, .k-set-tab, .k-bbtn, .k-nc-item, .k-lw):hover::after { opacity: 1; }
.k-btn-primary::after { background: radial-gradient(120px circle at var(--mx, 50%) var(--my, 50%), rgb(255 255 255 / .22), transparent 65%) !important; }

/* volume OSD in the island */
.k-isl-vol { display: flex; align-items: center; gap: 12px; width: 300px; height: 42px; padding: 0 16px; }
.k-isl-vol-bar { flex: 1; height: 6px; border-radius: 99px; background: rgb(255 255 255 / .15); overflow: hidden; }
.k-isl-vol-bar > i { display: block; height: 100%; border-radius: inherit; background: #fff; transition: width 140ms var(--mazs-ease); }
.k-isl-vol b { min-width: 34px; text-align: right; font-family: var(--mazs-font-mono); font-size: 12px; font-weight: 500; }

/* lock-screen notifications */
/* placed under the clock (above it when the clock sits low), or wherever the user dragged them
   in Ajustes \u2192 Reloj y bloqueo; they rise in (or drop in when they're up top) */
.k-lock-notes { position: absolute; margin-left: calc(min(400px, calc(100vw - 32px)) / -2); display: flex; flex-direction: column; gap: 8px; width: min(400px, calc(100vw - 32px)); z-index: 2; }
.k-lock-note { animation: k-note-in 620ms var(--mazs-ease-spring) backwards; }
.k-from-top .k-lock-note { animation-name: k-note-drop; }
.k-lock-note:nth-child(1) { animation-delay: 420ms; }
.k-lock-note:nth-child(2) { animation-delay: 500ms; }
.k-lock-note:nth-child(3) { animation-delay: 580ms; }
@keyframes k-note-in { from { opacity: 0; transform: translateY(16px) scale(.96); } }
@keyframes k-note-drop { from { opacity: 0; transform: translateY(-22px) scale(.96); } }
/* settings: drag the notification stack on a mini lock screen */
.k-npos { position: relative; aspect-ratio: 16 / 9; margin: 12px 14px; border-radius: 12px; overflow: hidden; background: #15171b center / cover; box-shadow: inset 0 0 0 1px rgb(255 255 255 / .08); touch-action: none; user-select: none; }
.k-npos::after { content: ""; position: absolute; inset: 0; background: rgb(0 0 0 / .18); pointer-events: none; }
.k-npos-clock { position: absolute; left: 50%; transform: translate(-50%, -50%); z-index: 1; font-size: clamp(14px, 3.2vw, 26px); font-weight: 200; letter-spacing: .3em; color: rgb(255 255 255 / .9); pointer-events: none; white-space: nowrap; }
.k-npos-clock.k-left { left: 8%; transform: translate(0, -50%); }
.k-npos-stack { position: absolute; z-index: 2; width: 34%; transform: translateX(-50%); display: flex; flex-direction: column; gap: 4px; padding: 6px; border-radius: 10px; cursor: grab; outline: 1.5px dashed rgb(var(--mazs-accent-rgb) / .9); outline-offset: 2px; transition: outline-color var(--mazs-dur-fast); }
.k-npos-stack.k-drag { cursor: grabbing; outline-style: solid; }
.k-npos-stack i { display: block; height: 12px; border-radius: 5px; background: rgb(10 11 13 / .55); box-shadow: 0 0 0 1px rgb(255 255 255 / .1); }
.k-npos-row { display: flex; align-items: center; justify-content: space-between; gap: 10px; padding: 0 16px 12px; font-size: 12px; color: var(--mazs-text-3); }
/* a notification card: on hover it stays flat and still \u2014 only its glass gets a touch lighter */
.k-lock-note { position: relative; display: flex; flex-direction: column; padding: 10px 12px; border-radius: 16px; background: rgb(10 11 13 / .5); backdrop-filter: blur(18px) saturate(1.4); box-shadow: 0 0 0 1px rgb(255 255 255 / .08), 0 10px 30px rgb(0 0 0 / .25); cursor: pointer; transition: background-color 320ms var(--mazs-ease), box-shadow 320ms var(--mazs-ease); }
.k-lock-note:hover, .k-lock-note.k-replying { background: rgb(28 30 36 / .55); box-shadow: 0 0 0 1px rgb(255 255 255 / .12), 0 10px 30px rgb(0 0 0 / .25); }
.k-lock-note.k-replying { cursor: default; }
.k-lock-note-row { display: flex; align-items: center; gap: 11px; min-width: 0; }
.k-lock-note-row img, .k-lock-note-ico { width: 34px; height: 34px; border-radius: 50%; object-fit: cover; flex: none; }
.k-lock-note-ico { display: grid; place-items: center; background: rgb(255 255 255 / .08); }
.k-lock-note-text { flex: 1; min-width: 0; }
.k-lock-note-text b { display: block; font-size: 12.5px; }
.k-lock-note-text span { display: block; font-size: 12px; color: rgb(255 255 255 / .78); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
/* answering right on the desktop */
.k-lock-reply { display: flex; align-items: center; gap: 8px; margin-top: 10px; padding-top: 10px; border-top: 1px solid rgb(255 255 255 / .08); animation: k-lock-reply-in 380ms var(--mazs-ease) backwards; }
@keyframes k-lock-reply-in { from { opacity: 0; translate: 0 -4px; } }
.k-lock-reply input { flex: 1; min-width: 0; height: 34px; padding: 0 14px; border: 0; border-radius: 999px; outline: none; background: rgb(255 255 255 / .08); box-shadow: inset 0 0 0 1px rgb(255 255 255 / .08); color: #fff; font: 400 13px var(--mazs-font); transition: box-shadow var(--mazs-dur-fast); }
.k-lock-reply input:focus { box-shadow: inset 0 0 0 1px rgb(var(--mazs-accent-rgb) / .7), 0 0 0 3px rgb(var(--mazs-accent-rgb) / .18); }
.k-lock-reply input::placeholder { color: rgb(255 255 255 / .45); }
.k-lock-reply-send { display: grid; place-items: center; flex: none; width: 34px; height: 34px; border: 0; border-radius: 50%; background: var(--mazs-accent); color: var(--mazs-on-accent, #fff); cursor: pointer; transition: opacity var(--mazs-dur-fast), scale 300ms var(--mazs-ease-spring), background-color var(--mazs-dur-fast); }
.k-lock-reply-send:disabled { opacity: .45; cursor: default; }
.k-lock-reply-send:not(:disabled):active { scale: .9; }
.k-lock-reply.k-ok .k-lock-reply-send { background: #3ddc84; opacity: 1; }
.k-lock-reply.k-bad input { box-shadow: inset 0 0 0 1px #e5484d; }

/* window snap preview */
.k-snap { position: fixed; z-index: 19; border-radius: calc(var(--mazs-radius) + 4px); background: rgb(var(--mazs-accent-rgb) / .12); box-shadow: inset 0 0 0 1px rgb(var(--mazs-accent-rgb) / .5), 0 0 40px rgb(var(--mazs-accent-rgb) / .15); backdrop-filter: blur(6px); pointer-events: none; animation: k-snap-in 220ms var(--mazs-ease-spring); }
@keyframes k-snap-in { from { opacity: 0; transform: scale(.96); } }

/* notes app */
.k-notes { display: grid; grid-template-columns: 250px 1fr; }
.k-notes-side { display: flex; flex-direction: column; min-height: 0; border-right: 1px solid var(--mazs-border); }
.k-notes-search { display: flex; align-items: center; gap: 8px; margin: 2px 12px 10px; height: 32px; padding: 0 10px; border-radius: 9px; background: rgb(0 0 0 / .22); box-shadow: inset 0 0 0 1px rgb(255 255 255 / .06); color: var(--mazs-text-3); }
.k-notes-search input { flex: 1; min-width: 0; border: 0; outline: none; background: none; color: var(--mazs-text); font: inherit; font-size: 12.5px; }
.k-notes-list { flex: 1; overflow-y: auto; padding: 0 8px 10px; }
.k-notes-item { display: flex; flex-direction: column; gap: 3px; width: 100%; padding: 9px 10px; border: 0; border-radius: 10px; background: none; text-align: left; cursor: pointer; transition: background var(--mazs-dur-fast); }
.k-notes-item:hover { background: var(--k-hover); }
.k-notes-item.k-on { background: var(--k-accent-soft); box-shadow: inset 0 0 0 1px rgb(var(--mazs-accent-rgb) / .2); }
.k-notes-item-title { display: flex; align-items: center; gap: 5px; font-size: 13px; font-weight: 600; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.k-notes-item-title .k-icon { color: var(--mazs-accent); }
.k-notes-item-sub { font-size: 11.5px; color: var(--mazs-text-3); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.k-notes-item-sub b { color: var(--mazs-text-2); font-weight: 500; }
.k-notes-main { display: flex; flex-direction: column; min-width: 0; min-height: 0; }
.k-notes-head { display: flex; align-items: center; gap: 2px; padding: 0 12px 0 22px; height: 40px; color: var(--mazs-text-3); font-size: 11.5px; }
.k-notes-head span { flex: 1; }
.k-notes-editor { flex: 1; width: 100%; padding: 6px 26px 24px; border: 0; outline: none; resize: none; background: none; color: var(--mazs-text); font: 400 14.5px/1.65 var(--mazs-font); }
.k-notes-editor::first-line { font-size: 20px; font-weight: 650; }
.k-notes-editor::placeholder { color: var(--mazs-text-3); }

/* styles (presets) */
.k-style-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(128px, 1fr)); gap: 12px; padding: 14px; }
.k-style { display: flex; flex-direction: column; gap: 7px; padding: 0; border: 0; background: none; text-align: left; cursor: pointer; }
.k-style-preview { position: relative; display: block; height: 84px; border-radius: 12px; overflow: hidden; background: linear-gradient(135deg, #34404f, #12161c) center / cover; box-shadow: 0 0 0 1px rgb(255 255 255 / .08); transition: transform var(--mazs-dur) var(--mazs-ease-spring), box-shadow var(--mazs-dur-fast); }
.k-style:hover .k-style-preview { transform: translateY(-3px); }
.k-style:active .k-style-preview { transform: scale(.97); }
.k-style.k-on .k-style-preview { box-shadow: 0 0 0 2px var(--mazs-accent), 0 10px 26px rgb(var(--mazs-accent-rgb) / .25); }
.k-style-glass { position: absolute; left: 12px; right: 12px; bottom: 10px; height: 34px; display: flex; align-items: center; gap: 6px; padding: 0 9px; border-radius: 9px; box-shadow: inset 0 1px 0 rgb(255 255 255 / .1), inset 0 0 0 1px rgb(255 255 255 / .06); }
.k-style-glass i { width: 12px; height: 12px; border-radius: 50%; flex: none; box-shadow: 0 0 10px currentColor; }
.k-style-glass b { height: 5px; flex: 1; border-radius: 99px; background: rgb(255 255 255 / .22); }
.k-style-glass b:nth-child(3) { flex: .6; opacity: .7; }
.k-style-glass b:nth-child(4) { flex: .4; opacity: .5; }
.k-style-name { font-size: 12.5px; font-weight: 600; color: var(--mazs-text-2); padding-left: 2px; }
.k-style.k-on .k-style-name { color: var(--mazs-text); }
.k-style-del { position: absolute; top: 6px; right: 6px; display: grid; place-items: center; width: 22px; height: 22px; border-radius: 50%; background: rgb(0 0 0 / .5); color: #fff; opacity: 0; transition: opacity var(--mazs-dur-fast); }
.k-style:hover .k-style-del { opacity: 1; }
.k-style-del.k-danger { background: #e5484d; opacity: 1; }
.k-style-new { justify-content: flex-start; cursor: default; }
.k-style-add { display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 6px; height: 84px; border: 1px dashed rgb(255 255 255 / .18); border-radius: 12px; background: rgb(255 255 255 / .02); color: var(--mazs-text-2); font-size: 11.5px; cursor: pointer; transition: background var(--mazs-dur-fast), color var(--mazs-dur-fast), border-color var(--mazs-dur-fast); }
.k-style-add:hover { background: var(--k-accent-soft); color: var(--mazs-text); border-color: rgb(var(--mazs-accent-rgb) / .5); }
.k-style-form { display: flex; flex-direction: column; gap: 6px; justify-content: center; height: 84px; }

/* wallpapers: per-server pin */
.k-wp-pin { display: inline-flex; align-items: center; gap: 6px; height: 32px; max-width: 240px; padding: 0 12px; border: 0; border-radius: 99px; background: rgb(255 255 255 / .06); box-shadow: inset 0 0 0 1px var(--mazs-border); color: var(--mazs-text-2); font-size: 12.5px; font-weight: 550; cursor: pointer; transition: background var(--mazs-dur-fast), color var(--mazs-dur-fast), box-shadow var(--mazs-dur-fast), transform 160ms var(--mazs-ease-spring); }
.k-wp-pin span { overflow: hidden; white-space: nowrap; text-overflow: ellipsis; }
.k-wp-pin:hover { background: rgb(255 255 255 / .1); color: var(--mazs-text); }
.k-wp-pin:active { transform: scale(.96); }
.k-wp-pin.k-on { background: rgb(var(--mazs-accent-rgb) / .18); box-shadow: inset 0 0 0 1px rgb(var(--mazs-accent-rgb) / .45); color: var(--mazs-text); }
.k-wp-pin.k-on svg { color: var(--mazs-accent); }
.k-perserver { display: flex; flex-direction: column; }
.k-perserver-row { display: flex; align-items: center; gap: 12px; padding: 10px 16px; border-top: 1px solid var(--mazs-border); }
.k-perserver-row:first-child { border-top: 0; }
.k-perserver-ico { width: 28px; height: 28px; border-radius: 9px; background: rgb(255 255 255 / .08) center / cover; display: grid; place-items: center; font-size: 12px; font-weight: 650; color: var(--mazs-text-2); flex: none; }
.k-perserver-name { flex: 1; min-width: 0; font-size: 13px; overflow: hidden; white-space: nowrap; text-overflow: ellipsis; }
.k-perserver-thumb { width: 64px; height: 36px; border-radius: 8px; background: rgb(255 255 255 / .06) center / cover; flex: none; box-shadow: inset 0 0 0 1px var(--mazs-border); }
.k-perserver-empty { padding: 14px 16px; font-size: 12.5px; color: var(--mazs-text-3); }

/* settings \u2192 effects: wallpaper effect tiles */
.k-fx-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(150px, 1fr)); gap: 8px; padding: 12px 14px; }
.k-fx-tile { position: relative; display: flex; flex-direction: column; align-items: flex-start; gap: 3px; min-width: 0; padding: 12px; border: 0; border-radius: 14px; background: rgb(255 255 255 / .04); box-shadow: inset 0 0 0 1px var(--mazs-border); color: var(--mazs-text); text-align: left; cursor: pointer; overflow: hidden; transition: background var(--mazs-dur-fast), box-shadow var(--mazs-dur-fast), transform var(--mazs-dur) var(--mazs-ease-spring); }
.k-fx-tile:hover { background: rgb(255 255 255 / .07); transform: translateY(-2px); }
.k-fx-tile:active { transform: scale(.97); }
.k-fx-tile.k-on { background: rgb(var(--mazs-accent-rgb) / .14); box-shadow: inset 0 0 0 1.5px rgb(var(--mazs-accent-rgb) / .7), 0 8px 24px rgb(var(--mazs-accent-rgb) / .16); }
.k-fx-ico { display: grid; place-items: center; width: 32px; height: 32px; margin-bottom: 4px; border-radius: 10px; background: rgb(255 255 255 / .06); color: var(--mazs-text-2); transition: color var(--mazs-dur-fast), background var(--mazs-dur-fast), transform var(--mazs-dur) var(--mazs-ease-spring); }
.k-fx-tile:hover .k-fx-ico { transform: rotate(-6deg) scale(1.08); }
.k-fx-tile.k-on .k-fx-ico { background: var(--mazs-accent); color: var(--mazs-on-accent, #fff); }
.k-fx-name { max-width: 100%; font-size: 13px; font-weight: 600; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.k-fx-desc { max-width: 100%; font-size: 11.5px; line-height: 1.35; color: var(--mazs-text-3); display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; }

/* settings \u2192 effects: live preview screen (plays the effect right here, settings stay open) */
.k-fxprev { padding: 14px 14px 12px; border-bottom: 1px solid rgb(255 255 255 / .045); }
.k-fxprev-screen { position: relative; width: 100%; aspect-ratio: var(--ar, 1.78); max-height: 250px; border-radius: 12px; overflow: hidden; isolation: isolate; background: #0b0c10; box-shadow: 0 10px 30px rgb(0 0 0 / .35), inset 0 0 0 1px rgb(255 255 255 / .06); }
.k-fxprev-screen::after { content: ""; position: absolute; inset: 0; border-radius: inherit; box-shadow: inset 0 0 0 1px rgb(255 255 255 / .07); pointer-events: none; z-index: 2; }
.k-fxprev-canvas { position: absolute; inset: 0; width: 100%; height: 100%; display: block; opacity: 0; transition: opacity var(--mazs-dur) var(--mazs-ease); }
.k-fxprev-canvas.k-in { opacity: 1; }
.k-fxprev-css { position: absolute; inset: 0; overflow: hidden; }
.k-fxprev-css .k-wall-slide { background: #0b0c10 center / cover no-repeat; }
.k-fxprev-css[data-fx="mist"] .k-wall-slide.k-leaving { filter: blur(10px); }
.k-fxprev-wait { position: absolute; inset: 0; display: grid; place-items: center; color: var(--mazs-text-3); }
.k-fxprev-bar { display: flex; align-items: center; gap: 10px; margin-top: 10px; min-width: 0; }
.k-fxprev-name { display: inline-flex; align-items: center; gap: 6px; min-width: 0; font-size: 13px; font-weight: 600; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.k-fxprev-name svg { flex: none; color: var(--mazs-accent); }
.k-fxprev-ms { flex: 1; font-size: 12px; color: var(--mazs-text-3); font-variant-numeric: tabular-nums; }
.k-fxprev-note { margin: 8px 0 0; font-size: 12px; line-height: 1.4; color: var(--mazs-text-3); }

/* settings \u2192 "Ver ejemplo": what an option really changes (Desactivado vs Activado, looping) */
.k-set-name { display: flex; align-items: center; flex-wrap: wrap; gap: 4px 8px; }
.k-demo-btn { display: inline-flex; align-items: center; gap: 4px; height: 20px; padding: 0 8px 0 6px; border: 0; border-radius: 10px; background: rgb(255 255 255 / .07); color: var(--mazs-text-2); font: inherit; font-size: 11px; font-weight: 600; cursor: pointer; transition: background var(--mazs-dur-fast), color var(--mazs-dur-fast); }
.k-demo-btn:hover { background: rgb(255 255 255 / .12); color: var(--mazs-text); }
.k-demo-btn.k-on { background: rgb(var(--mazs-accent-rgb) / .2); color: var(--mazs-text); }
.k-demo { padding: 2px 16px 14px; animation: k-demo-in var(--mazs-dur) var(--mazs-ease) both; }
.k-demo + .k-set-row { border-top: 1px solid rgb(255 255 255 / .045); }
@keyframes k-demo-in { from { opacity: 0; translate: 0 -4px; } }
.k-demo-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); gap: 10px; }
.k-demo-scr { position: relative; height: 132px; border-radius: 10px; overflow: hidden; isolation: isolate; contain: layout paint style; background: #1b1c21; box-shadow: inset 0 0 0 1px rgb(255 255 255 / .06); color: #fff; }
.k-demo-var.k-cur .k-demo-scr { box-shadow: inset 0 0 0 1px rgb(255 255 255 / .06), 0 0 0 1.5px rgb(var(--mazs-accent-rgb) / .8); }
.k-demo-lbl { display: flex; align-items: center; gap: 6px; min-width: 0; margin-top: 6px; font-size: 12px; font-weight: 600; color: var(--mazs-text-2); }
.k-demo-lbl > span { min-width: 0; overflow: hidden; white-space: nowrap; text-overflow: ellipsis; }
.k-demo-lbl em { flex: none; font-style: normal; font-size: 10.5px; padding: 1px 6px; border-radius: 6px; background: rgb(var(--mazs-accent-rgb) / .2); color: var(--mazs-text); }
.k-demo-cap { margin: 10px 0 0; font-size: 12px; line-height: 1.45; color: var(--mazs-text-3); }

/* mock pieces */
.k-dm-abs { position: absolute; inset: 0; }
.k-dm-center { display: flex; align-items: center; justify-content: center; gap: 14px; }
.k-dm-center.k-col { flex-direction: column; gap: 12px; }
.k-dm-av { display: block; flex: none; width: 20px; height: 20px; border-radius: 50%; }
.k-dm-ln { display: block; flex: none; height: 6px; border-radius: 3px; background: rgb(255 255 255 / .24); }
.k-dm-ln.k-dim { height: 5px; background: rgb(255 255 255 / .11); }
.k-dm-txt { flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 5px; }
.k-dm-cur { position: absolute; z-index: 5; width: 15px; height: 15px; margin: -2px 0 0 -2px; color: rgb(0 0 0 / .75); pointer-events: none; filter: drop-shadow(0 1px 2px rgb(0 0 0 / .55)); transition: left 420ms var(--mazs-ease), top 420ms var(--mazs-ease), opacity 200ms, scale 120ms var(--mazs-ease); }
.k-dm-cur svg { display: block; fill: #fff; }
.k-dm-cur.k-press { scale: .82; }
.k-dm-cur.k-hide { opacity: 0; }

/* new messages / channel switch (same keyframes as the real ones, strength = --s) */
.k-dm-chat { position: absolute; inset: 0; display: flex; flex-direction: column; justify-content: flex-end; gap: 8px; padding: 10px 12px; }
.k-dm-msg { display: flex; align-items: center; gap: 8px; }
.k-dm-msg.k-new { animation: k-dm-msg-in calc(var(--mazs-dur) * 1.5) var(--mazs-ease-spring) backwards; }
@keyframes k-dm-msg-in { from { opacity: 0; translate: 0 calc(14px * var(--s, 1)); scale: calc(1 - .015 * var(--s, 1)); } }
.k-dm-input { flex: none; height: 18px; margin-top: 2px; border-radius: 7px; background: rgb(255 255 255 / .06); }
.k-dm-split { position: absolute; inset: 0; display: flex; }
.k-dm-side { position: relative; width: 38%; background: rgb(0 0 0 / .2); }
.k-dm-chan { position: absolute; left: 8%; right: 8%; height: 18%; display: flex; align-items: center; gap: 6px; padding: 0 7px; border-radius: 6px; color: rgb(255 255 255 / .4); font-size: 12px; }
.k-dm-chan .k-dm-ln { background: currentColor; opacity: .6; }
.k-dm-chan.k-on { background: rgb(255 255 255 / .1); color: #fff; }
.k-dm-main { position: relative; flex: 1; min-width: 0; padding: 14px 12px; overflow: hidden; }
.k-dm-list { display: flex; flex-direction: column; gap: 11px; }
.k-dm-list.k-rise { animation: k-dm-rise var(--mazs-dur) var(--mazs-ease) backwards; }
@keyframes k-dm-rise { from { opacity: 0; translate: 0 calc(10px * var(--s, 1)); } }

/* lists + emoji */
.k-dm-row { position: absolute; left: 6%; right: 6%; height: 16%; display: flex; align-items: center; gap: 8px; padding: 0 8px; border-radius: 6px; transition: background-color 150ms; }
.k-dm-row > * { transition: transform var(--mazs-dur) var(--mazs-ease); }
.k-dm-row.k-hov { background: rgb(255 255 255 / .07); }
.k-dm-row.k-hov > * { transform: translateX(calc(2px * var(--s, 1))); }
.k-dm-emo { position: absolute; top: 70%; width: 16%; height: 22%; display: grid; place-items: center; border-radius: 7px; font-size: 17px; transition: background-color 150ms; }
.k-dm-emo > span { display: block; line-height: 1; transition: scale var(--mazs-dur) var(--mazs-ease-spring); }
.k-dm-emo.k-hov { background: rgb(255 255 255 / .08); }
.k-dm-emo.k-hov > span { scale: calc(1 + .14 * var(--s, 1)); }

/* server icons */
.k-dm-rail { position: absolute; left: 0; top: 0; bottom: 0; width: 22%; background: rgb(0 0 0 / .22); }
.k-dm-srv { position: absolute; left: calc(11% - 12px); width: 24px; height: 24px; border-radius: 50%; transition: scale var(--mazs-dur) var(--mazs-ease-spring), filter 150ms, border-radius var(--mazs-dur) var(--mazs-ease); }
.k-dm-srv.k-hov { border-radius: 30%; scale: calc(1 + .07 * var(--s, 1)); filter: brightness(calc(1 + .06 * var(--s, 1))); }
.k-dm-srv.k-press { scale: calc(1 - .07 * var(--s, 1)); transition: scale calc(var(--mazs-dur-fast) * .6) var(--mazs-ease), filter 150ms, border-radius var(--mazs-dur) var(--mazs-ease); }
.k-dm-srvbody { position: absolute; left: 30%; right: 8%; top: 16%; display: flex; flex-direction: column; gap: 11px; }

/* menus */
.k-dm-head { position: absolute; left: 0; right: 0; top: 0; height: 26%; display: flex; align-items: center; justify-content: space-between; padding: 0 8px 0 12px; border-bottom: 1px solid rgb(255 255 255 / .06); }
.k-dm-dots { font-size: 9px; letter-spacing: 1px; padding: 3px 6px; border-radius: 6px; color: rgb(255 255 255 / .6); transition: background-color 150ms, color 150ms; }
.k-dm-dots.k-on { background: rgb(255 255 255 / .12); color: #fff; }
.k-dm-under { position: absolute; left: 12px; right: 30%; top: 40%; display: flex; flex-direction: column; gap: 11px; }
.k-dm-under.k-low { top: 54%; right: 12px; }
.k-dm-menu { position: absolute; z-index: 3; right: 8px; top: 25%; width: 46%; padding: 5px; border-radius: 8px; background: #111214; box-shadow: 0 8px 24px rgb(0 0 0 / .5), 0 0 0 1px rgb(255 255 255 / .07); transform-origin: top right; animation: k-dm-pop var(--mazs-dur) var(--mazs-ease) backwards; }
@keyframes k-dm-pop { from { opacity: 0; scale: calc(1 - .04 * var(--s, 1)); translate: 0 calc(-3px * var(--s, 1)); } }
.k-dm-mi { height: 15px; display: flex; align-items: center; padding: 0 6px; border-radius: 4px; }
.k-dm-mi .k-dm-ln { height: 5px; }
.k-dm-mi.k-hov { background: rgb(var(--mazs-accent-rgb) / .85); }

/* buttons */
.k-dm-btn { position: absolute; left: 20%; width: 38%; top: calc(50% - 15px); height: 30px; display: grid; place-items: center; border-radius: 8px; background: var(--mazs-accent); color: var(--mazs-on-accent, #fff); font-size: 12px; font-weight: 600; transition: transform var(--mazs-dur) var(--mazs-ease-spring), filter 150ms; }
.k-dm-btn.k-hov { filter: brightness(1.1); }
.k-dm-btn.k-press { transform: scale(calc(1 - .04 * var(--s, 1))); transition: transform calc(var(--mazs-dur-fast) * .6) var(--mazs-ease), filter 150ms; }
.k-dm-ibtn { position: absolute; left: 66%; width: 14%; min-width: 30px; top: calc(50% - 16px); height: 32px; display: grid; place-items: center; border-radius: 8px; color: rgb(255 255 255 / .75); transition: transform var(--mazs-dur) var(--mazs-ease-spring), background-color 150ms, color 150ms; }
.k-dm-ibtn svg { transition: transform var(--mazs-dur) var(--mazs-ease-spring); }
.k-dm-ibtn.k-hov { background: rgb(255 255 255 / .08); color: #fff; }
.k-dm-ibtn.k-hov svg { transform: translateY(calc(-1px * var(--s, 1))) scale(calc(1 + .1 * var(--s, 1))); }
.k-dm-ibtn.k-press { transform: scale(calc(1 - .1 * var(--s, 1))); transition: transform calc(var(--mazs-dur-fast) * .6) var(--mazs-ease), background-color 150ms; }

/* live blur */
.k-dm-blurbg { background: linear-gradient(135deg, #22304d, #3b2340 60%, #16181f); }
.k-dm-blob { position: absolute; top: 20%; left: -15%; width: 56px; height: 56px; border-radius: 50%; background: #ffb347; animation: k-dm-blob 4.5s ease-in-out infinite alternate; }
.k-dm-blob.k-b2 { top: 55%; width: 40px; height: 40px; background: #3ddc97; animation-duration: 3.6s; animation-direction: alternate-reverse; }
@keyframes k-dm-blob { to { left: 92%; } }
.k-dm-glass { position: absolute; z-index: 2; left: 18%; right: 18%; top: 20%; bottom: 20%; display: flex; flex-direction: column; justify-content: center; gap: 9px; padding: 0 14px; border-radius: 10px; background: linear-gradient(135deg, rgb(42 52 78), rgb(54 39 60)); box-shadow: 0 0 0 1px rgb(255 255 255 / .12), 0 8px 24px rgb(0 0 0 / .35); }
.k-dm-glass.k-live { background: rgb(24 26 34 / .3); backdrop-filter: blur(10px) saturate(1.5); }

/* wallpaper scenes */
.k-dm-wall { position: absolute; inset: 0; background: #23252b center / cover no-repeat; }
.k-dm-wall.k-drift { animation: k-drift 8s var(--mazs-ease) infinite alternate; }
.k-dm-wall.k-para { inset: -8px; transition: transform 1s var(--mazs-ease); }
.k-dm-wall.k-dim::after { content: ""; position: absolute; inset: 0; background: rgb(0 0 0 / .45); }
.k-dm-tag { position: absolute; right: 8px; top: 8px; padding: 1px 6px; border-radius: 6px; background: rgb(0 0 0 / .5); color: #fff; font-size: 10.5px; font-weight: 700; }
.k-dm-wall.k-mist { animation: k-dm-mist 1100ms var(--mazs-ease) both, k-dm-zoom 1540ms var(--mazs-ease) both; }
@keyframes k-dm-mist { from { opacity: 0; filter: blur(8px) brightness(1.08); } }
@keyframes k-dm-zoom { from { scale: calc(1 + .07 * var(--s, 1)); } }
.k-dm-clock { position: relative; z-index: 1; color: #fff; }
.k-dm-clock.k-fadein { animation: k-dm-fade 900ms var(--mazs-ease) both; }
@keyframes k-dm-fade { from { opacity: 0; } }

/* island */
.k-dm-isl { position: absolute; z-index: 2; left: 50%; top: 9px; translate: -50% 0; width: 34%; height: 22px; display: flex; flex-direction: column; justify-content: center; gap: 6px; padding: 0 8px; border-radius: 12px; overflow: hidden; background: #000; box-shadow: 0 0 0 1px rgb(255 255 255 / .08), 0 6px 18px rgb(0 0 0 / .4); transition: width var(--mazs-dur-slow) var(--mazs-ease-spring), height var(--mazs-dur-slow) var(--mazs-ease-spring), border-radius var(--mazs-dur-slow) var(--mazs-ease); }
.k-dm-isl.k-wide { width: 84%; height: 40px; border-radius: 16px; }
.k-dm-isl.k-tall { height: 70px; }
.k-dm-islmsg { display: flex; align-items: center; gap: 8px; min-width: 0; animation: k-dm-fade 300ms var(--mazs-ease) both; }
.k-dm-islmsg .k-dm-txt { gap: 1px; }
.k-dm-islmsg b { font-size: 10.5px; color: #fff; }
.k-dm-islmsg span { font-size: 10.5px; color: rgb(255 255 255 / .72); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.k-dm-reply { flex: none; display: flex; align-items: center; gap: 5px; height: 22px; padding: 0 8px; border-radius: 8px; background: rgb(255 255 255 / .1); font-size: 10.5px; color: #fff; animation: k-dm-fade 250ms var(--mazs-ease) both; }
.k-dm-reply.k-sent { background: rgb(59 165 93 / .35); }
.k-dm-typed { display: inline-block; max-width: 9em; overflow: hidden; white-space: nowrap; border-right: 1.5px solid #fff; animation: k-dm-type 800ms steps(8) both; }
@keyframes k-dm-type { from { max-width: 0; } }
.k-dm-typing { display: inline-flex; align-items: center; gap: 2px; white-space: nowrap; font-size: 10.5px; color: rgb(255 255 255 / .82); }
.k-dm-typing i { width: 3px; height: 3px; border-radius: 50%; background: currentColor; animation: k-dm-dot 1s ease-in-out infinite; }
.k-dm-typing i:first-of-type { margin-left: 3px; }
.k-dm-typing i:nth-of-type(2) { animation-delay: .15s; }
.k-dm-typing i:nth-of-type(3) { animation-delay: .3s; }
@keyframes k-dm-dot { 0%, 60%, 100% { opacity: .3; translate: 0 0; } 30% { opacity: 1; translate: 0 -2px; } }

/* accent from album art */
.k-dm-player { display: flex; align-items: center; gap: 9px; width: 80%; padding: 8px; border-radius: 10px; background: rgb(255 255 255 / .06); }
.k-dm-art { flex: none; width: 34px; height: 34px; border-radius: 7px; }
.k-dm-pmeta { flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 5px; }
.k-dm-prog { height: 3px; border-radius: 2px; background: rgb(255 255 255 / .12); overflow: hidden; }
.k-dm-prog i { display: block; width: 55%; height: 100%; background: var(--dm-acc); transition: background-color 600ms var(--mazs-ease); }
.k-dm-play { flex: none; width: 24px; height: 24px; display: grid; place-items: center; border-radius: 50%; background: var(--dm-acc); color: #fff; transition: background-color 600ms var(--mazs-ease); }
.k-dm-play svg { fill: currentColor; }
.k-dm-accrow { display: flex; align-items: center; gap: 10px; }
.k-dm-sw { position: relative; width: 26px; height: 15px; border-radius: 8px; background: var(--dm-acc); transition: background-color 600ms var(--mazs-ease); }
.k-dm-sw i { position: absolute; right: 2px; top: 2px; width: 11px; height: 11px; border-radius: 50%; background: #fff; }
.k-dm-chip { font-size: 10.5px; font-weight: 700; padding: 1px 7px; border-radius: 6px; color: var(--dm-acc); box-shadow: inset 0 0 0 1px var(--dm-acc); transition: color 600ms, box-shadow 600ms; }

/* \u2550\u2550\u2550 ventana dividida: a second conversation docked on the right of Discord \u2550\u2550\u2550 */
html.mazs.mazs-split { --k-win-right: calc(var(--mazs-split-w) + var(--mazs-gap) * 2 + 2px); }
html.mazs-split-resizing, html.mazs-split-resizing * { cursor: ew-resize !important; user-select: none !important; }
.k-split {
    position: fixed; z-index: 1; top: calc(var(--mazs-bar-h) + var(--mazs-gap)); right: var(--mazs-gap); bottom: var(--mazs-gap); width: var(--mazs-split-w);
    display: flex; flex-direction: column; min-width: 0; overflow: hidden; isolation: isolate;
    border-radius: var(--mazs-radius); color: var(--mazs-text); font-family: var(--mazs-discord-font, var(--mazs-font));
    background-color: rgb(var(--mazs-glass-rgb) / .9);
    background-image: linear-gradient(var(--k-window, rgb(var(--mazs-glass-rgb) / .6)), var(--k-window, rgb(var(--mazs-glass-rgb) / .6))), var(--mazs-glass-img, none);
    background-size: 100% 100%, cover; background-position: 0 0, center; background-repeat: no-repeat; background-attachment: scroll, fixed; background-origin: border-box, padding-box;
    box-shadow: var(--mazs-shadow, 0 20px 50px rgb(0 0 0 / .4)), inset 0 0 0 1px var(--mazs-border-strong);
    animation: k-split-in var(--mazs-dur-slow) var(--mazs-ease) both;
    transition: opacity var(--mazs-dur) var(--mazs-ease);
}
@keyframes k-split-in { from { opacity: 0; transform: translateX(24px); } }
.k-split.k-split-hidden { opacity: 0; pointer-events: none; }
.k-split-handle { position: absolute; z-index: 3; left: 0; top: 0; bottom: 0; width: 7px; cursor: ew-resize; }
.k-split-handle:hover { background: linear-gradient(90deg, rgb(var(--mazs-accent-rgb) / .5), transparent); }
.k-split-head { display: flex; align-items: center; gap: 4px; min-width: 0; padding: 8px 8px 8px 10px; border-bottom: 1px solid var(--mazs-border); }
.k-split-title { flex: 1; min-width: 0; display: flex; align-items: center; gap: 10px; padding: 5px 8px; border: 0; border-radius: 10px; background: none; color: inherit; font: inherit; text-align: left; cursor: pointer; transition: background-color var(--mazs-dur-fast); }
.k-split-title:hover { background: rgb(255 255 255 / .06); }
.k-split-title > img, .k-split-opt > img { width: 28px; height: 28px; border-radius: 50%; flex: none; object-fit: cover; }
.k-split-hash { width: 28px; height: 28px; flex: none; display: grid; place-items: center; border-radius: 9px; background: rgb(255 255 255 / .07); color: var(--mazs-text-2); font-weight: 700; }
.k-split-names { flex: 1; min-width: 0; display: flex; flex-direction: column; }
.k-split-names b { font-size: 14px; font-weight: 650; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.k-split-names small { font-size: 11.5px; color: var(--mazs-text-3); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.k-split-title > svg { flex: none; color: var(--mazs-text-3); }
.k-split-btn { width: 30px; height: 30px; flex: none; display: grid; place-items: center; border: 0; border-radius: 9px; background: none; color: var(--mazs-text-2); cursor: pointer; transition: background-color var(--mazs-dur-fast), color var(--mazs-dur-fast); }
.k-split-btn:hover { background: rgb(255 255 255 / .08); color: var(--mazs-text); }
.k-split-list { flex: 1; min-height: 0; overflow-y: auto; display: flex; flex-direction: column-reverse; padding: 10px 14px 6px; }
.k-split-msg { display: flex; gap: 11px; padding: 8px 0 1px; min-width: 0; }
.k-split-msg.k-grouped { padding-top: 1px; }
.k-split-av { width: 34px; height: 34px; border-radius: 50%; flex: none; object-fit: cover; }
.k-split-gutter { width: 34px; flex: none; }
.k-split-body { flex: 1; min-width: 0; }
.k-split-meta { display: flex; align-items: baseline; gap: 8px; min-width: 0; }
.k-split-meta b { font-size: 14.5px; font-weight: 600; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.k-split-meta span { flex: none; font-size: 11px; color: var(--mazs-text-3); }
.k-split-text { font-size: var(--mazs-chat-size, 15px); line-height: 1.4; white-space: pre-wrap; overflow-wrap: anywhere; color: var(--mazs-text); }
.k-split-text img[class*="emoji"] { width: 1.375em; height: 1.375em; vertical-align: bottom; object-fit: contain; }
.k-split-text a { color: var(--k-accent-text, var(--mazs-accent)); }
.k-split-img { display: block; max-width: 100%; max-height: 280px; width: auto; height: auto; margin-top: 6px; border-radius: 10px; background: rgb(255 255 255 / .05); }
.k-split-file { display: inline-flex; align-items: center; gap: 6px; max-width: 100%; margin-top: 6px; padding: 6px 10px; border-radius: 8px; background: rgb(255 255 255 / .06); color: var(--mazs-text); font-size: 13px; text-decoration: none; overflow: hidden; white-space: nowrap; text-overflow: ellipsis; }
.k-split-input { display: flex; align-items: flex-end; gap: 8px; margin: 6px 12px 12px; padding: 6px 6px 6px 14px; border-radius: 20px; background: rgb(255 255 255 / .06); box-shadow: inset 0 0 0 1px var(--mazs-border); transition: box-shadow var(--mazs-dur-fast); }
.k-split-input:focus-within { box-shadow: inset 0 0 0 1px rgb(var(--mazs-accent-rgb) / .6), 0 0 0 3px rgb(var(--mazs-accent-rgb) / .15); }
.k-split-input textarea { flex: 1; min-width: 0; max-height: 140px; padding: 6px 0; border: 0; outline: 0; resize: none; background: none; color: inherit; font: inherit; font-size: 14.5px; line-height: 1.4; }
.k-split-input textarea::placeholder { color: var(--mazs-text-3); }
.k-split-input button { width: 32px; height: 32px; flex: none; display: grid; place-items: center; border: 0; border-radius: 50%; background: var(--mazs-accent); color: var(--mazs-on-accent, #fff); cursor: pointer; transition: opacity var(--mazs-dur-fast), transform var(--mazs-dur) var(--mazs-ease-spring); }
.k-split-input button:disabled { opacity: .35; cursor: default; }
.k-split-input button:not(:disabled):active { transform: scale(.9); }
.k-split-center { flex: 1; display: grid; place-items: center; padding: 20px; text-align: center; }
.k-split-empty { color: var(--mazs-text-3); font-size: 13px; }
.k-split-picker { flex: 1; min-height: 0; display: flex; flex-direction: column; gap: 6px; padding: 10px; }
.k-split-search { display: flex; align-items: center; gap: 8px; padding: 9px 12px; border-radius: 12px; background: rgb(255 255 255 / .06); color: var(--mazs-text-3); }
.k-split-search input { flex: 1; min-width: 0; border: 0; outline: 0; background: none; color: var(--mazs-text); font: inherit; font-size: 14px; }
.k-split-opts { flex: 1; min-height: 0; overflow-y: auto; display: flex; flex-direction: column; gap: 2px; }
.k-split-opt { display: flex; align-items: center; gap: 10px; min-width: 0; padding: 7px 10px; border: 0; border-radius: 10px; background: none; color: inherit; font: inherit; text-align: left; cursor: pointer; }
.k-split-opt:hover { background: rgb(255 255 255 / .07); }
.k-split-opt.k-split-cur { color: var(--mazs-text-2); font-size: 13px; }
.k-split-opt-t { flex: 1; min-width: 0; font-size: 14px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.k-split-opt-s { flex: none; max-width: 45%; font-size: 11.5px; color: var(--mazs-text-3); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }

/* desktop music visualizer (Ajustes \u2192 M\xFAsica) */
.k-viz { position: absolute; inset: 0; z-index: 0; pointer-events: none; opacity: 0; transition: opacity 900ms var(--mazs-ease); }
.k-viz.k-on { opacity: 1; }
.k-viz-glow { position: absolute; left: 50%; bottom: -34vh; width: 110vw; height: 70vh; transform: translateX(-50%); transform-origin: 50% 100%; border-radius: 50%; background: radial-gradient(closest-side, rgb(var(--mazs-accent-rgb) / .55), rgb(var(--mazs-accent-rgb) / .12) 60%, transparent); opacity: .2; will-change: opacity, transform; }
.k-viz-bars { position: absolute; left: 4%; right: 4%; bottom: 0; width: 92%; height: 15vh; opacity: .45; -webkit-mask-image: linear-gradient(to top, #000 35%, transparent); mask-image: linear-gradient(to top, #000 35%, transparent); }
/* (first child of .k-lock, z-index 0: everything else paints on top of it) */

/* "Mientras no estabas" (desktop summary) */
.k-away { position: absolute; z-index: 2; translate: -50% 0; width: min(420px, calc(100vw - 32px)); padding: 12px 14px; border-radius: 20px; background: rgb(10 11 13 / .5); backdrop-filter: blur(22px) saturate(1.4); box-shadow: 0 0 0 1px rgb(255 255 255 / .1), 0 20px 50px rgb(0 0 0 / .4); animation: k-fade-up 700ms var(--mazs-ease) both 400ms; }
html:not(.mazs-livefx) .k-away { backdrop-filter: none; background-image: linear-gradient(rgb(10 11 13 / .55), rgb(10 11 13 / .55)), var(--mazs-glass-img, none); background-attachment: scroll, fixed; background-size: 100% 100%, cover; background-position: 0 0, center; }
.k-away-head { display: flex; align-items: baseline; gap: 6px; }
.k-away-head b { font-size: 15px; font-weight: 700; }
.k-away-head span { font-size: 12px; color: var(--mazs-text-3); }
.k-away-x { margin-left: auto; width: 24px; height: 24px; display: grid; place-items: center; border: 0; border-radius: 8px; background: none; color: var(--mazs-text-3); cursor: pointer; }
.k-away-x:hover { background: rgb(255 255 255 / .08); color: var(--mazs-text); }
.k-away-stats { display: flex; flex-wrap: wrap; gap: 6px; margin-top: 10px; }
.k-away-stat { padding: 4px 10px; border-radius: 999px; background: rgb(255 255 255 / .07); font-size: 12px; color: var(--mazs-text-2); }
.k-away-stat b { font-weight: 800; color: var(--mazs-text); }
.k-away-stat.k-acc b { color: var(--k-accent-text, var(--mazs-accent)); }
.k-away-list { display: flex; flex-direction: column; gap: 2px; margin-top: 10px; }
.k-away-item { display: flex; align-items: center; gap: 10px; min-width: 0; padding: 7px 8px; border: 0; border-radius: 10px; background: none; color: inherit; font: inherit; text-align: left; cursor: pointer; transition: background-color var(--mazs-dur-fast); }
.k-away-item:hover { background: rgb(255 255 255 / .07); }
.k-away-item img, .k-away-item > svg { width: 30px; height: 30px; border-radius: 50%; flex: none; object-fit: cover; }
.k-away-ico { width: 30px; height: 30px; flex: none; display: grid; place-items: center; border-radius: 50%; background: rgb(255 255 255 / .08); box-shadow: inset 0 0 0 1px rgb(255 255 255 / .1); color: var(--mazs-text); }
.k-away-item > span { min-width: 0; display: flex; flex-wrap: wrap; align-items: baseline; column-gap: 6px; font-size: 13px; }
.k-away-item small { font-size: 11px; color: var(--mazs-text-3); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; max-width: 60%; }
.k-away-item em { flex-basis: 100%; font-style: normal; color: var(--mazs-text-2); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.k-away.k-from-top { animation-name: k-note-drop; }

/* \u2550\u2550\u2550 entering a server (ui/ServerFx.tsx) \u2550\u2550\u2550 */
.k-sfx-host { position: fixed; inset: 0; z-index: 2; pointer-events: none; overflow: hidden; }
.k-sfx { position: absolute; inset: 0; pointer-events: none; }
.k-sfx-card { position: absolute; overflow: hidden; border-radius: 16px; transform-origin: 0 0; background: #0b0c10; box-shadow: 0 30px 80px rgb(0 0 0 / .45); will-change: transform; }
.k-sfx-flat { transform-origin: 50% 50%; box-shadow: none; }
.k-sfx-clear { background: transparent; }
.k-sfx-art { position: absolute; inset: -48px; }
.k-sfx-tint { position: absolute; inset: 0; background: linear-gradient(rgb(0 0 0 / .1), rgb(0 0 0 / .45)); }
.k-sfx-label { position: absolute; inset: 0; display: grid; place-items: center; font-size: 72px; font-weight: 800; color: #fff; opacity: .35; }
.k-sfx-icon { position: absolute; inset: 0; display: grid; place-items: center; background: center / cover no-repeat; color: #fff; font-weight: 800; font-size: 40px; }
.k-sfx-ring { position: absolute; border-radius: 50%; box-shadow: 0 0 0 2px rgb(var(--mazs-accent-rgb) / .95), 0 0 30px 6px rgb(var(--mazs-accent-rgb) / .55), inset 0 0 24px rgb(var(--mazs-accent-rgb) / .45); }
.k-sfx-streaks { position: absolute; inset: 0; transform-origin: var(--cx) var(--cy);
    background: repeating-conic-gradient(from 0deg at var(--cx) var(--cy), transparent 0deg 3deg, rgb(255 255 255 / .55) 3.4deg, transparent 4deg 7.5deg, rgb(var(--mazs-accent-rgb) / .5) 7.8deg, transparent 8.3deg 12deg);
    -webkit-mask-image: radial-gradient(circle at var(--cx) var(--cy), transparent 4%, #000 26%, #000 60%, transparent 85%); mask-image: radial-gradient(circle at var(--cx) var(--cy), transparent 4%, #000 26%, #000 60%, transparent 85%); }
.k-sfx-flash { position: absolute; inset: 0; background: radial-gradient(circle at 50% 50%, #fff, rgb(var(--mazs-accent-rgb) / .6) 35%, transparent 75%); opacity: 0; }
.k-sfx-persp { position: absolute; perspective: 1600px; }
.k-sfx-3d { position: absolute; inset: 0; transform-style: preserve-3d; transform-origin: 50% 50%; will-change: transform; }
.k-sfx-face { position: absolute; inset: 0; overflow: hidden; border-radius: 16px; backface-visibility: hidden; -webkit-backface-visibility: hidden; background: #0b0c10; box-shadow: 0 30px 80px rgb(0 0 0 / .45); }
.k-sfx-back { transform: rotateY(180deg); }
.k-sfx-blob { position: absolute; background: radial-gradient(circle at 40% 35%, rgb(var(--mazs-accent-rgb) / .95), rgb(var(--mazs-accent-rgb) / .7)); }
.k-sfx-slat { position: absolute; left: 0; right: 0; overflow: hidden; transform-origin: left center; transform: scaleX(0); }
.k-sfx-slat .k-sfx-art { inset: auto; left: -24px; right: -24px; }
.k-sfx-r, .k-sfx-b { mix-blend-mode: screen; }
.k-sfx-slice { position: absolute; left: 0; right: 0; background: rgb(255 255 255 / .14); mix-blend-mode: overlay; }

/* server-entry preview: a tiny Discord */
.k-sfxp { display: flex; gap: 8px; padding: 8px; background: radial-gradient(120% 120% at 20% 0%, #1b1f2b, #0b0c10); }
.k-sfxp-rail { display: flex; flex-direction: column; align-items: center; gap: 8px; padding: 8px 6px; border-radius: 10px; background: rgb(0 0 0 / .25); }
.k-sfxp-icon { width: 34px; height: 34px; flex: none; display: grid; place-items: center; border: 0; border-radius: 30%; color: #fff; font: inherit; font-size: 11px; font-weight: 800; background: center / cover no-repeat; cursor: pointer; transition: border-radius var(--mazs-dur) var(--mazs-ease-spring), transform var(--mazs-dur) var(--mazs-ease-spring); }
.k-sfxp-icon:hover, .k-sfxp-icon.k-on { border-radius: 45%; transform: scale(1.05); }
.k-sfxp-icon.k-on { box-shadow: 0 0 0 2px #fff; }
.k-sfxp-main { flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 12px; padding: 12px 14px; border-radius: 10px; background: rgb(255 255 255 / .04); box-shadow: inset 0 0 0 1px rgb(255 255 255 / .05); }
.k-sfxp-head { display: flex; align-items: center; gap: 8px; font-size: 13px; }
.k-sfxp-head i { width: 10px; height: 10px; border-radius: 50%; }
.k-sfxp-head span { color: var(--mazs-text-3); font-size: 12px; }
.k-sfxp-msg { display: flex; gap: 10px; align-items: flex-start; }
.k-sfxp-msg > i { width: 26px; height: 26px; border-radius: 50%; flex: none; }
.k-sfxp-msg > div { flex: 1; display: flex; flex-direction: column; gap: 6px; padding-top: 3px; }
.k-sfxp-msg span { display: block; height: 6px; border-radius: 3px; background: rgb(255 255 255 / .16); }
.k-sfxp .k-sfx { z-index: 5; }

/* Ambilight (Ajustes \u2192 Discord): the open image / video lights up everything around it */
.k-amb { position: fixed; inset: 0; z-index: 0; pointer-events: none; overflow: hidden; opacity: 0; transition: opacity 700ms var(--mazs-ease); }
.k-amb.k-in { opacity: 1; }
.k-amb.k-amb-fs { position: absolute; z-index: -1; }
.k-amb-layer { position: absolute; left: -12%; top: -12%; width: 124%; height: 124%; background: center / cover no-repeat; filter: blur(64px) saturate(1.7) brightness(.92); transition: background-image 500ms; }
html.mazs-ambilight .k-bar::before { background: linear-gradient(rgb(var(--amb-rgb) / .5), rgb(var(--amb-rgb) / .14) 60%, transparent) !important; transition: background 600ms; }
html.mazs-ambilight .k-isl { box-shadow: 0 0 0 1px rgb(var(--amb-rgb) / .75), 0 0 28px rgb(var(--amb-rgb) / .55) !important; }

/* \u2550\u2550\u2550 launcher 2.0: big search, categories, spaces, live preview \u2550\u2550\u2550 */
.k-lr-backdrop.k-in:has(.k-lp) { background: rgb(0 0 0 / .4); }
.k-lr.k-lp { width: min(900px, 94vw); height: min(610px, calc(100vh - clamp(28px, 12vh, 130px) - 28px)); max-height: none; border-radius: 26px; background-image: linear-gradient(180deg, rgb(255 255 255 / .05), transparent 28%); }
/* search: a raised glass field \u2014 top highlight, soft depth, the icon in its own little capsule; a soft
   light travels along the 1 px edge (a rotating gradient masked to the ring: composited, no repaint) */
.k-lp-search { position: relative; isolation: isolate; display: flex; align-items: center; gap: 12px; flex: none; height: 64px; margin: 12px 12px 0; padding: 0 14px 0 12px; border-radius: 20px; color: var(--mazs-text-3);
    background: linear-gradient(180deg, rgb(34 37 46 / .97), rgb(18 20 26 / .98));
    box-shadow: inset 0 1px 0 rgb(255 255 255 / .075), inset 0 -1px 0 rgb(0 0 0 / .35), 0 0 0 1px rgb(255 255 255 / .07), 0 16px 34px -14px rgb(0 0 0 / .7);
    transition: box-shadow .45s var(--mazs-ease), color .3s var(--mazs-ease); }
.k-lp-search:focus-within { color: var(--k-accent-text, var(--mazs-accent));
    box-shadow: inset 0 1px 0 rgb(255 255 255 / .085), inset 0 -1px 0 rgb(0 0 0 / .35), 0 0 0 1px rgb(var(--mazs-accent-rgb) / .3), 0 0 0 5px rgb(var(--mazs-accent-rgb) / .07), 0 18px 44px -16px rgb(var(--mazs-accent-rgb) / .45); }
.k-lp-ring { position: absolute; inset: 0; z-index: 1; overflow: hidden; border-radius: inherit; padding: 1px; pointer-events: none; opacity: 0; transition: opacity .6s var(--mazs-ease);
    -webkit-mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0); -webkit-mask-composite: xor; mask-composite: exclude; }
.k-lp-search:focus-within .k-lp-ring { opacity: 1; }
.k-lp-glow { position: absolute; left: 50%; top: 50%; width: 1100px; height: 1100px; margin: -550px 0 0 -550px;
    background: conic-gradient(from 0deg, transparent 0 56%, rgb(var(--mazs-accent-rgb) / .35) 66%, rgb(var(--mazs-accent-rgb) / .95) 73%, rgb(255 255 255 / .95) 75%, rgb(var(--mazs-accent-rgb) / .95) 77%, rgb(var(--mazs-accent-rgb) / .3) 84%, transparent 92%);
    animation: k-lp-spin 7.5s linear infinite; }
.k-lp-sicon { display: grid; place-items: center; flex: none; width: 40px; height: 40px; border-radius: 13px; color: var(--mazs-text-2);
    background: linear-gradient(180deg, rgb(255 255 255 / .08), rgb(255 255 255 / .03)); box-shadow: inset 0 1px 0 rgb(255 255 255 / .08), 0 0 0 1px rgb(255 255 255 / .05);
    transition: color .35s var(--mazs-ease), background .35s var(--mazs-ease), box-shadow .35s var(--mazs-ease), scale .45s var(--mazs-ease-spring); }
.k-lp-search:focus-within .k-lp-sicon { color: #fff; scale: 1.02;
    background: linear-gradient(180deg, rgb(var(--mazs-accent-rgb) / .55), rgb(var(--mazs-accent-rgb) / .28));
    box-shadow: inset 0 1px 0 rgb(255 255 255 / .2), 0 0 0 1px rgb(var(--mazs-accent-rgb) / .35), 0 6px 18px -4px rgb(var(--mazs-accent-rgb) / .55); }
.k-lp-search.k-typing .k-lp-sicon svg { animation: k-lp-seek 1.4s var(--mazs-ease) infinite; }
@keyframes k-lp-seek { 0%, 100% { transform: none; } 50% { transform: translate(1px, -1px) rotate(-8deg); } }
.k-lp-field { position: relative; flex: 1; min-width: 0; height: 100%; display: flex; align-items: center; }
.k-lp-field input { width: 100%; height: 100%; padding: 0; border: 0; outline: none; background: none; color: var(--mazs-text); font: 400 20px var(--mazs-font); letter-spacing: -.012em; caret-color: var(--mazs-accent); }
.k-lp-ph { position: absolute; left: 0; right: 0; top: 50%; margin-top: -.68em; pointer-events: none; color: var(--mazs-text-3); font: 400 20px/1.36 var(--mazs-font); letter-spacing: -.012em; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.k-lp-ph.k-in { animation: k-lp-ph-in 600ms var(--mazs-ease) backwards; }
.k-lp-ph.k-out { animation: k-lp-ph-out 380ms var(--mazs-ease) forwards; }
@keyframes k-lp-ph-in { from { opacity: 0; transform: translateY(55%); filter: blur(4px); } }
@keyframes k-lp-ph-out { to { opacity: 0; transform: translateY(-55%); filter: blur(4px); } }
.k-lp-search .k-kbd { position: relative; z-index: 2; }
@keyframes k-lp-spin { to { transform: rotate(1turn); } }
.k-lp-chips { display: flex; gap: 6px; flex: none; padding: 12px 14px 2px; overflow-x: auto; scrollbar-width: none; }
.k-lp-chip { display: inline-flex; align-items: center; gap: 6px; flex: none; height: 30px; padding: 0 12px; border: 0; border-radius: 999px; background: rgb(255 255 255 / .05); color: var(--mazs-text-2); font: 500 12.5px var(--mazs-font); cursor: pointer; white-space: nowrap; transition: background-color var(--mazs-dur-fast), color var(--mazs-dur-fast), transform var(--mazs-dur) var(--mazs-ease-spring); }
.k-lp-chip:hover { background: rgb(255 255 255 / .09); color: var(--mazs-text); }
.k-lp-chip:active { transform: scale(.95); }
.k-lp-chip.k-on { background: var(--mazs-accent); color: var(--mazs-on-accent, #fff); }
.k-lp-home { flex: 1; min-height: 0; overflow-y: auto; padding: 4px 14px 14px; }
.k-lp-label { padding: 12px 4px 8px; font-size: 10.5px; font-weight: 600; letter-spacing: .14em; text-transform: uppercase; color: var(--mazs-text-3); }
.k-lp-tiles { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 10px; }
/* spaces: a card that leans toward the pointer (3D, springy), a light that follows it, an edge that
   lights up near it; the icon lifts with a glow in its own colour and a sheen crosses it */
.k-lp-tile { position: relative; isolation: isolate; overflow: hidden; display: flex; flex-direction: column; align-items: flex-start; gap: 3px; min-width: 0; min-height: 120px; padding: 14px; border: 0; border-radius: 18px; text-align: left; color: var(--mazs-text); font: inherit; cursor: pointer;
    background: var(--tile-bg, linear-gradient(150deg, rgb(255 255 255 / .08), rgb(255 255 255 / .02))); box-shadow: inset 0 0 0 1px rgb(255 255 255 / .08), 0 0 0 rgb(0 0 0 / 0);
    transform: perspective(800px) translateY(0) scale(1);
    transition: transform .7s cubic-bezier(.2, 1.25, .35, 1), box-shadow .45s var(--mazs-ease);
    animation: k-lp-in 460ms var(--mazs-ease) backwards; animation-delay: calc(var(--i, 0) * 32ms); }
.k-lp-tile.k-sel {
    transform: perspective(800px) rotateX(calc(var(--py, 0) * -6deg)) rotateY(calc(var(--px, 0) * 8deg)) translateY(-4px) scale(1.025);
    transition: transform .22s cubic-bezier(.2, .8, .25, 1), box-shadow .45s var(--mazs-ease);
    box-shadow: inset 0 0 0 1px rgb(255 255 255 / .1), 0 24px 44px -18px rgb(0 0 0 / .75), 0 14px 34px -16px color-mix(in srgb, var(--tile-glow, #9aa3b2) 70%, transparent); }
.k-lp-tile:active { transform: perspective(800px) rotateX(calc(var(--py, 0) * -6deg)) rotateY(calc(var(--px, 0) * 8deg)) translateY(-1px) scale(.975); transition-duration: .12s; }
.k-lp-tile::before { content: ""; position: absolute; inset: 0; z-index: 0; pointer-events: none; border-radius: inherit; opacity: 0; transition: opacity .4s var(--mazs-ease);
    background: radial-gradient(240px circle at var(--mx, 50%) var(--my, 0%), color-mix(in srgb, var(--tile-glow, #fff) 34%, transparent), transparent 72%),
                radial-gradient(130px circle at var(--mx, 50%) var(--my, 0%), rgb(255 255 255 / .11), transparent 70%); }
.k-lp-tile::after { content: ""; position: absolute; inset: 0; z-index: 3; pointer-events: none; border-radius: inherit; padding: 1px; opacity: 0; transition: opacity .4s var(--mazs-ease);
    background: radial-gradient(170px circle at var(--mx, 50%) var(--my, 0%), rgb(255 255 255 / .75), color-mix(in srgb, var(--tile-glow, #fff) 35%, rgb(255 255 255 / .1)) 50%, rgb(255 255 255 / .08));
    -webkit-mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0); -webkit-mask-composite: xor; mask-composite: exclude; }
.k-lp-tile.k-sel::before, .k-lp-tile.k-sel::after { opacity: 1; }
.k-lp-tile-ico, .k-lp-tile-t, .k-lp-tile-d { position: relative; z-index: 1; }
.k-lp-tile-ico { display: grid; place-items: center; width: 42px; height: 42px; margin-bottom: auto; overflow: hidden; border-radius: 13px; background: var(--ico-bg, rgb(255 255 255 / .1)); color: #fff; box-shadow: inset 0 1px 0 rgb(255 255 255 / .22), 0 6px 16px rgb(0 0 0 / .25);
    transition: translate .5s var(--mazs-ease), scale .55s var(--mazs-ease-spring), box-shadow .45s var(--mazs-ease); }
.k-lp-tile.k-sel .k-lp-tile-ico { translate: calc(var(--px, 0) * 7px) calc(var(--py, 0) * 6px); scale: 1.09;
    box-shadow: inset 0 1px 0 rgb(255 255 255 / .28), 0 10px 22px rgb(0 0 0 / .35), 0 0 26px -2px color-mix(in srgb, var(--tile-glow, #fff) 70%, transparent); }
.k-lp-tile-ico::after { content: ""; position: absolute; inset: -2px; background: linear-gradient(115deg, transparent 32%, rgb(255 255 255 / .6) 50%, transparent 68%); translate: -130% 0; pointer-events: none; }
.k-lp-tile.k-sel .k-lp-tile-ico::after { animation: k-lp-sheen 950ms var(--mazs-ease) 60ms; }
@keyframes k-lp-sheen { from { translate: -130% 0; } to { translate: 130% 0; } }
.k-lp-tile-t, .k-lp-tile-d { transition: translate .5s var(--mazs-ease); }
.k-lp-tile.k-sel :is(.k-lp-tile-t, .k-lp-tile-d) { translate: calc(var(--px, 0) * 3px) calc(var(--py, 0) * 2px); }
.k-lp-tile.k-sel .k-lp-tile-d { color: var(--mazs-text-2); }
.k-lp-tile-t { max-width: 100%; margin-top: 12px; font-size: 14.5px; font-weight: 650; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.k-lp-tile-d { max-width: 100%; font-size: 11.5px; line-height: 1.3; color: var(--mazs-text-3); display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; }
.k-t-appgalaxy { --tile-glow: #8b6cff; --tile-bg: radial-gradient(90% 90% at 85% 10%, #5b3fd1 0%, #24164f 38%, #0a0b1c 75%); --ico-bg: linear-gradient(135deg, #8b6cff, #4a2fc2); }
.k-t-appspace { --tile-glow: #2fd1c5; --tile-bg: radial-gradient(90% 90% at 85% 10%, #0f8f8a, #0b3a46 45%, #081018 80%); --ico-bg: linear-gradient(135deg, #2fd1c5, #127a8a); }
.k-t-actdesktop { --tile-glow: #5a8dff; --tile-bg: radial-gradient(90% 90% at 85% 10%, #2f5fbf, #142443 50%, #0a0e18); --ico-bg: linear-gradient(135deg, #5a8dff, #2a4fb0); }
.k-t-appmusic { --tile-glow: #ff5f8f; --tile-bg: radial-gradient(90% 90% at 85% 10%, #c23a6a, #431428 50%, #12090e); --ico-bg: linear-gradient(135deg, #ff5f8f, #b8285a); }
.k-t-actcarousel { --tile-glow: #ffb24a; --tile-bg: radial-gradient(90% 90% at 85% 10%, #b9772a, #3e270f 50%, #120c06); --ico-bg: linear-gradient(135deg, #ffb24a, #c26e14); }
.k-t-appsettings { --tile-glow: #aab3c7; --ico-bg: linear-gradient(135deg, #8b93a7, #4b5163); }
.k-t-appcaptures { --tile-glow: #43d17d; --ico-bg: linear-gradient(135deg, #43d17d, #1e8a4c); }
.k-t-appnotes { --tile-glow: #ffd34d; --ico-bg: linear-gradient(135deg, #ffd34d, #c99a12); }
.k-lp-stars { position: absolute; inset: 0; z-index: -1; pointer-events: none;
    background-image: radial-gradient(1px 1px at 18% 28%, #fff, transparent), radial-gradient(1px 1px at 72% 18%, #fff, transparent), radial-gradient(1.6px 1.6px at 42% 68%, #fff, transparent), radial-gradient(1px 1px at 86% 58%, #dfe4ff, transparent), radial-gradient(1px 1px at 58% 40%, #fff, transparent), radial-gradient(1.4px 1.4px at 12% 82%, #fff, transparent), radial-gradient(1px 1px at 93% 86%, #fff, transparent), radial-gradient(1px 1px at 30% 12%, #c9d4ff, transparent), radial-gradient(60% 40% at 75% 25%, rgb(160 120 255 / .35), transparent);
    animation: k-lp-twinkle 3.2s ease-in-out infinite alternate; transition: translate .6s var(--mazs-ease), scale .8s var(--mazs-ease); }
.k-lp-tile.k-sel .k-lp-stars { translate: calc(var(--px, 0) * -16px) calc(var(--py, 0) * -12px); scale: 1.1; }
@keyframes k-lp-twinkle { to { opacity: .55; transform: scale(1.05); } }
.k-lp-pills { display: flex; flex-wrap: wrap; gap: 8px; }
.k-lp-pill { display: inline-flex; align-items: center; gap: 8px; max-width: 260px; height: 34px; padding: 0 14px 0 10px; border: 0; border-radius: 12px; background: rgb(255 255 255 / .05); color: var(--mazs-text); font: 500 13px var(--mazs-font); cursor: pointer; transition: background-color var(--mazs-dur-fast), transform var(--mazs-dur) var(--mazs-ease-spring); }
.k-lp-pill:hover { background: rgb(255 255 255 / .1); transform: translateY(-1px); }
.k-lp-pill > span { min-width: 0; overflow: hidden; white-space: nowrap; text-overflow: ellipsis; }
.k-lp-pill > svg { flex: none; color: var(--mazs-text-2); }
.k-lp-pill img { width: 20px; height: 20px; flex: none; border-radius: 6px; object-fit: cover; }
.k-lp-pill img.k-round { border-radius: 50%; }
.k-lp-body { flex: 1; min-height: 0; display: grid; grid-template-columns: minmax(0, 1fr) 290px; }
.k-lp .k-lr-item { animation: k-lp-in 300ms var(--mazs-ease) both; animation-delay: calc(var(--i, 0) * 16ms); }
@keyframes k-lp-in { from { opacity: 0; transform: translateY(6px); } }
.k-lp-preview { min-width: 0; margin: 10px 12px 10px 4px; padding: 18px; display: flex; flex-direction: column; align-items: center; gap: 6px; overflow: hidden; border-radius: 18px; text-align: center; background: rgb(255 255 255 / .04); box-shadow: inset 0 0 0 1px rgb(255 255 255 / .06); animation: k-lp-in 240ms var(--mazs-ease) both; }
.k-lp-preview.k-empty { background: none; box-shadow: none; }
.k-lp-pv-visual { width: 112px; height: 112px; flex: none; display: grid; place-items: center; margin: 14px 0 10px; border-radius: 28px; color: var(--mazs-text); background: linear-gradient(150deg, rgb(var(--mazs-accent-rgb) / .4), rgb(var(--mazs-accent-rgb) / .08)) center / cover no-repeat; box-shadow: 0 18px 40px rgb(0 0 0 / .35), inset 0 0 0 1px rgb(255 255 255 / .1); }
.k-lp-pv-visual.k-wide { width: 100%; height: 150px; border-radius: 16px; }
.k-lp-pv-visual.k-round { border-radius: 50%; }
.k-lp-pv-kind { font-size: 10.5px; font-weight: 600; letter-spacing: .14em; text-transform: uppercase; color: var(--k-accent-text, var(--mazs-accent)); }
.k-lp-pv-title { max-width: 100%; font-size: 16px; font-weight: 700; line-height: 1.3; overflow-wrap: anywhere; display: -webkit-box; -webkit-line-clamp: 5; -webkit-box-orient: vertical; overflow: hidden; }
.k-lp-pv-sub { max-width: 100%; font-size: 12.5px; color: var(--mazs-text-3); overflow-wrap: anywhere; }
.k-lp-pv-badge { margin-top: 4px; padding: 3px 10px; border-radius: 999px; background: #e0484f; color: #fff; font-size: 11.5px; font-weight: 700; }
.k-lp-pv-hint { display: flex; align-items: center; gap: 6px; margin-top: auto; font-size: 12px; color: var(--mazs-text-3); }
@media (max-width: 760px) { .k-lp-body { grid-template-columns: 1fr; } .k-lp-preview { display: none; } .k-lp-tiles { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
html.mazs-unfocused .k-lp-glow, html.mazs-unfocused .k-lp-stars { animation-play-state: paused; }

/* floating mini player */
.k-mini { position: fixed; z-index: 18; width: 320px; height: 96px; display: flex; align-items: center; gap: 12px; padding: 12px 14px 14px 12px; border-radius: 20px; overflow: hidden; isolation: isolate; background: rgb(8 9 11 / .62); backdrop-filter: blur(24px) saturate(1.6); box-shadow: 0 18px 50px rgb(0 0 0 / .5), 0 0 0 1px rgb(255 255 255 / .1), inset 0 1px 0 rgb(255 255 255 / .08); cursor: grab; user-select: none; opacity: 0; transform: translateY(16px) scale(.94); transition: opacity var(--mazs-dur) var(--mazs-ease), transform var(--mazs-dur-slow) var(--mazs-ease-spring), box-shadow var(--mazs-dur); }
.k-mini.k-in { opacity: 1; transform: none; }
.k-mini.k-drag { cursor: grabbing; transform: scale(1.02); box-shadow: 0 26px 70px rgb(0 0 0 / .55), 0 0 0 1px rgb(255 255 255 / .14); transition: transform var(--mazs-dur-fast) var(--mazs-ease); }
.k-mini-bg { position: absolute; inset: -30%; z-index: -1; background-size: cover; background-position: center; filter: blur(30px) saturate(1.5) brightness(.6); opacity: .85; }
.k-mini-art { width: 68px; height: 68px; border-radius: 12px; object-fit: cover; flex: none; box-shadow: 0 8px 22px rgb(0 0 0 / .45); transform: scale(.94); transition: transform 600ms var(--mazs-ease-spring); }
.k-mini-art.k-playing { transform: none; }
.k-mini-meta { flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 1px; }
.k-mini-title { font-size: 13.5px; font-weight: 650; color: #fff; }
.k-mini-sub { font-size: 12px; color: rgb(255 255 255 / .7); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; animation: k-isl-swap var(--mazs-dur-slow) var(--mazs-ease) both; }
.k-mini-ctrls { display: flex; align-items: center; gap: 4px; margin-top: 5px; }
.k-mini-ctrls button { display: grid; place-items: center; width: 30px; height: 30px; border: 0; border-radius: 50%; background: rgb(255 255 255 / .1); color: #fff; cursor: pointer; transition: background var(--mazs-dur-fast), transform 160ms var(--mazs-ease-spring); }
.k-mini-ctrls button:hover { background: rgb(255 255 255 / .2); }
.k-mini-ctrls button:active { transform: scale(.88); }
.k-mini-ctrls .k-mini-play { background: #fff; color: #0b0c0e; }
.k-mini-like.k-on { color: #ff5c7a; }
.k-mini-like.k-on svg { fill: currentColor; }
.k-mini-close { position: absolute; top: 8px; right: 8px; display: grid; place-items: center; width: 22px; height: 22px; padding: 0; line-height: 0; border: 0; border-radius: 50%; background: rgb(0 0 0 / .35); color: #fff; opacity: 0; cursor: pointer; transition: opacity var(--mazs-dur-fast); }
.k-mini:hover .k-mini-close { opacity: 1; }
.k-mini-close svg { display: block; }
.k-mini-bar { position: absolute; left: 14px; right: 14px; bottom: 6px; height: 3px; border-radius: 99px; background: rgb(255 255 255 / .15); overflow: hidden; }
.k-mini-bar > div { width: 100%; height: 100%; background: #fff; border-radius: inherit; transform-origin: left; transform: scaleX(0); transition: transform 250ms linear; }

/* everything that loops stops while Discord is in the background */
html.mazs-idle #mazs-root *, html.mazs-idle #mazs-bar *, html.mazs-idle #mazs-desktop * { animation-play-state: paused !important; }
/* and behind a stream / call / video in full screen: none of it shows there (core/fullscreen.ts) */
html.mazs-fs #mazs-root *, html.mazs-fs #mazs-bar *, html.mazs-fs #mazs-desktop * { animation-play-state: paused !important; }
/* on screen but not focused, with "Congelar animaciones en segundo plano" on (off by default): only the
   purely decorative endless loops rest. Anything that tells you something keeps going: counters, the
   song title scrolling, lyrics, "typing\u2026", call and live dots. */
html.mazs-unfocused :is(.k-eq-on i, .k-chip-music img.k-spin, .k-wall-drift, .k-mu-bg-pic, .k-mu-bg-aurora i, .k-dm-blob, .k-dm-wall, .k-gx-logo .k-icon, .k-lg-mention, .mazs-fxbtn-mini) {
    animation-play-state: paused !important;
}

/* \u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550 overlay root \u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550 */

#mazs-root {
    position: fixed;
    inset: 0;
    z-index: 10;
    pointer-events: none;
}
#mazs-root > * { pointer-events: auto; }
#mazs-root > style { display: none; }

/* \u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550 primitives \u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550 */

.k-icon { flex: none; display: block; }

.k-btn {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 7px;
    border: 0;
    border-radius: var(--mazs-radius-sm);
    font-weight: 550;
    cursor: pointer;
    white-space: nowrap;
    transition: background var(--mazs-dur-fast) var(--mazs-ease), color var(--mazs-dur-fast) var(--mazs-ease), box-shadow var(--mazs-dur-fast) var(--mazs-ease), transform var(--mazs-dur-fast) var(--mazs-ease), opacity var(--mazs-dur-fast);
}
.k-btn { max-width: 100%; min-width: 0; box-sizing: border-box; }
.k-btn > span { min-width: 0; overflow: hidden; text-overflow: ellipsis; }
.k-btn:active:not(:disabled) { transform: scale(.97); }
.k-btn:disabled { opacity: .45; cursor: default; }
.k-btn:focus-visible { outline: none; box-shadow: var(--k-ring); }
.k-btn-sm { height: 28px; padding: 0 10px; font-size: 12px; }
.k-btn-md { height: 34px; padding: 0 14px; font-size: 13px; }
.k-btn-lg { height: 42px; padding: 0 20px; font-size: 14px; border-radius: calc(var(--mazs-radius-sm) + 3px); }
.k-btn:has(> .k-icon:only-child) { padding: 0; aspect-ratio: 1; }
.k-btn-primary { background: var(--mazs-accent); color: var(--mazs-on-accent) !important; box-shadow: 0 4px 16px rgb(var(--mazs-accent-rgb) / .35), inset 0 1px 0 rgb(255 255 255 / .18); }
.k-btn-primary:hover:not(:disabled) { filter: brightness(1.08); box-shadow: 0 6px 22px rgb(var(--mazs-accent-rgb) / .45), inset 0 1px 0 rgb(255 255 255 / .2); }
.k-btn-soft { background: rgb(255 255 255 / .08); box-shadow: var(--k-highlight); }
.k-btn-soft:hover:not(:disabled) { background: rgb(255 255 255 / .13); }
.k-btn-ghost { background: transparent; color: var(--mazs-text-2) !important; }
.k-btn-ghost:hover:not(:disabled) { background: var(--k-hover); color: var(--mazs-text) !important; }
.k-btn-danger { background: #d9454c; color: #fff !important; }

.k-iconbtn {
    display: grid;
    place-items: center;
    width: 32px;
    height: 32px;
    border-radius: 50%;
    border: 0;
    background: transparent;
    color: var(--mazs-text-2);
    cursor: pointer;
    transition: background var(--mazs-dur-fast) var(--mazs-ease), color var(--mazs-dur-fast) var(--mazs-ease), transform var(--mazs-dur-fast) var(--mazs-ease);
}
.k-iconbtn:hover { background: var(--k-hover); color: var(--mazs-text); }
.k-iconbtn:active { transform: scale(.9); }
.k-iconbtn.k-active { color: var(--mazs-accent); }
.k-iconbtn.k-heart.k-active { color: #ff5c7a; }
.k-iconbtn.k-heart.k-active svg { fill: currentColor; }
.k-iconbtn.k-star.k-active { color: #f5c451; }
.k-iconbtn.k-star.k-active svg { fill: currentColor; }
.k-iconbtn.k-danger { color: #fff; background: #d9454c; }

.k-switch {
    position: relative;
    width: 40px;
    height: 24px;
    flex: none;
    border-radius: 999px;
    border: 0;
    padding: 0;
    background: rgb(255 255 255 / .14);
    box-shadow: inset 0 0 0 1px rgb(255 255 255 / .06);
    cursor: pointer;
    transition: background var(--mazs-dur) var(--mazs-ease);
}
.k-switch.k-on { background: var(--mazs-accent); }
.k-switch-thumb {
    position: absolute;
    top: 3px;
    left: 3px;
    width: 18px;
    height: 18px;
    border-radius: 50%;
    background: #fff;
    box-shadow: 0 2px 6px rgb(0 0 0 / .35);
    transition: transform var(--mazs-dur) var(--mazs-ease-spring), width var(--mazs-dur-fast) var(--mazs-ease);
}
.k-switch:active .k-switch-thumb { width: 22px; }
.k-switch.k-on .k-switch-thumb { transform: translateX(16px); }
.k-switch.k-on:active .k-switch-thumb { transform: translateX(12px); }
.k-switch:disabled { opacity: .4; cursor: default; }
.k-switch-sm { width: 32px; height: 19px; }
.k-switch-sm .k-switch-thumb { width: 13px; height: 13px; }
.k-switch-sm.k-on .k-switch-thumb { transform: translateX(13px); }

.k-slider-wrap { display: flex; align-items: center; gap: 12px; flex: 1; min-width: 120px; }
.k-slider { position: relative; flex: 1; height: 20px; cursor: pointer; touch-action: none; outline: none; }
.k-slider-track { position: absolute; left: 0; right: 0; top: 50%; height: 4px; margin-top: -2px; border-radius: 999px; background: rgb(255 255 255 / .12); overflow: hidden; transition: height var(--mazs-dur-fast) var(--mazs-ease), margin var(--mazs-dur-fast) var(--mazs-ease); }
.k-slider:hover .k-slider-track, .k-slider.k-dragging .k-slider-track { height: 6px; margin-top: -3px; }
.k-slider-fill { height: 100%; background: var(--mazs-accent); border-radius: inherit; }
.k-slider-thumb { position: absolute; top: 50%; width: 14px; height: 14px; margin: -7px 0 0 -7px; border-radius: 50%; background: #fff; box-shadow: 0 1px 6px rgb(0 0 0 / .4), 0 0 0 0 rgb(var(--mazs-accent-rgb) / .3); transform: scale(.85); transition: transform var(--mazs-dur-fast) var(--mazs-ease), box-shadow var(--mazs-dur-fast) var(--mazs-ease); }
.k-slider:hover .k-slider-thumb, .k-slider:focus-visible .k-slider-thumb { transform: scale(1); }
.k-slider.k-dragging .k-slider-thumb { transform: scale(1.1); box-shadow: 0 1px 6px rgb(0 0 0 / .4), 0 0 0 6px rgb(var(--mazs-accent-rgb) / .22); }
.k-slider-value { min-width: 52px; text-align: right; font-family: var(--mazs-font-mono); font-size: 12px; color: var(--mazs-text-2); font-variant-numeric: tabular-nums; }

.k-seg {
    --pad: 3px;
    position: relative;
    display: inline-grid;
    grid-auto-flow: column;
    grid-auto-columns: minmax(0, 1fr);
    max-width: 100%;
    padding: var(--pad);
    border-radius: calc(var(--mazs-radius-sm) + 2px);
    background: rgb(255 255 255 / .06);
    box-shadow: inset 0 0 0 1px rgb(255 255 255 / .05);
    isolation: isolate;
}
.k-seg-pill {
    position: absolute;
    z-index: -1;
    top: var(--pad);
    bottom: var(--pad);
    left: var(--pad);
    width: calc((100% - var(--pad) * 2) / var(--n));
    transform: translateX(calc(100% * var(--i)));
    border-radius: var(--mazs-radius-sm);
    background: rgb(255 255 255 / .13);
    box-shadow: 0 2px 8px rgb(0 0 0 / .25), var(--k-highlight);
    transition: transform var(--mazs-dur) var(--mazs-ease);
}
.k-seg-opt {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 6px;
    height: 28px;
    padding: 0 12px;
    border: 0;
    background: none;
    border-radius: var(--mazs-radius-sm);
    color: var(--mazs-text-2);
    font-size: 12.5px;
    font-weight: 500;
    white-space: nowrap;
    min-width: 0;
    cursor: pointer;
    transition: color var(--mazs-dur-fast) var(--mazs-ease);
}
.k-seg-opt > span { min-width: 0; overflow: hidden; text-overflow: ellipsis; }
.k-seg-opt > svg { flex: none; }
.k-seg-opt:hover { color: var(--mazs-text); }
.k-seg-opt.k-on { color: var(--mazs-text); }
.k-seg-sm .k-seg-opt { height: 24px; padding: 0 10px; font-size: 12px; }

.k-select {
    display: inline-flex;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
    height: 34px;
    padding: 0 10px 0 12px;
    border-radius: var(--mazs-radius-sm);
    border: 0;
    background: rgb(255 255 255 / .07);
    box-shadow: inset 0 0 0 1px rgb(255 255 255 / .06);
    cursor: pointer;
    font-size: 13px;
    transition: background var(--mazs-dur-fast);
}
.k-select:hover, .k-select.k-open { background: rgb(255 255 255 / .11); }
.k-select .k-icon { color: var(--mazs-text-3); transition: transform var(--mazs-dur) var(--mazs-ease); }
.k-select.k-open .k-icon { transform: rotate(180deg); }
.k-select-label { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }

.k-popover {
    position: fixed;
    z-index: 1000;
    margin: 0;
    animation: k-pop var(--mazs-dur) var(--mazs-ease);
    transform-origin: top left;
}
.k-popover.k-up { animation-name: k-pop-up; }
@keyframes k-pop { from { opacity: 0; translate: 0 -6px; scale: .98; } }
@keyframes k-pop-up { from { opacity: 0; translate: 0 6px; scale: .98; } }

.k-menu {
    max-height: 320px;
    overflow: auto;
    padding: 5px;
    border-radius: calc(var(--mazs-radius-sm) + 3px);
    background: var(--k-glass-strong);
    backdrop-filter: var(--k-backdrop);
    box-shadow: var(--mazs-shadow), 0 0 0 1px var(--mazs-border-strong), var(--k-highlight);
    scrollbar-width: thin;
}
.k-menu-item {
    display: flex;
    align-items: center;
    gap: 10px;
    width: 100%;
    min-height: 32px;
    padding: 0 10px;
    border: 0;
    border-radius: 7px;
    background: none;
    text-align: left;
    font-size: 13px;
    cursor: pointer;
}
.k-menu-item > span:first-child { flex: 1; }
.k-menu-item:hover { background: var(--k-accent-soft); }
.k-menu-item.k-on { color: var(--mazs-accent); }
.k-menu-hint { color: var(--mazs-text-3); font-size: 12px; }

.k-input, .k-code {
    height: 34px;
    padding: 0 12px;
    border-radius: var(--mazs-radius-sm);
    border: 0;
    outline: none;
    background: rgb(0 0 0 / .25);
    box-shadow: inset 0 0 0 1px rgb(255 255 255 / .08);
    color: var(--mazs-text);
    font: inherit;
    font-size: 13px;
    transition: box-shadow var(--mazs-dur-fast) var(--mazs-ease), background var(--mazs-dur-fast);
}
.k-input:focus, .k-code:focus { box-shadow: inset 0 0 0 1px rgb(var(--mazs-accent-rgb) / .8), 0 0 0 3px rgb(var(--mazs-accent-rgb) / .18); background: rgb(0 0 0 / .32); }
.k-input-sm { height: 26px; padding: 0 8px; font-size: 12px; width: 100%; }
.k-input-hex { width: 92px; font-family: var(--mazs-font-mono); text-transform: lowercase; }
.k-input-bare { flex: 1; min-width: 0; height: 100%; border: 0; outline: none; background: none; color: var(--mazs-text); font: inherit; font-size: 13px; }
.k-input-bare::placeholder, .k-input::placeholder, .k-code::placeholder { color: var(--mazs-text-3); }
.k-input-wrap { display: flex; align-items: center; gap: 8px; height: 36px; padding: 0 12px; border-radius: var(--mazs-radius-sm); background: rgb(0 0 0 / .25); box-shadow: inset 0 0 0 1px rgb(255 255 255 / .08); color: var(--mazs-text-3); }
.k-input-wrap:focus-within { box-shadow: inset 0 0 0 1px rgb(var(--mazs-accent-rgb) / .8), 0 0 0 3px rgb(var(--mazs-accent-rgb) / .18); }
.k-code { display: block; width: 100%; height: 180px; padding: 12px 14px; resize: vertical; font-family: var(--mazs-font-mono); font-size: 12.5px; line-height: 1.6; tab-size: 4; }
.k-code-sm { height: 110px; }

.k-color { display: flex; flex-wrap: wrap; align-items: center; gap: 14px; }
.k-swatches { display: flex; flex-wrap: wrap; gap: 8px; }
.k-swatch {
    width: 24px;
    height: 24px;
    border-radius: 50%;
    border: 0;
    cursor: pointer;
    box-shadow: inset 0 0 0 1px rgb(255 255 255 / .15);
    transition: transform var(--mazs-dur-fast) var(--mazs-ease-spring), box-shadow var(--mazs-dur-fast);
}
.k-swatch:hover { transform: scale(1.12); }
.k-swatch.k-on { box-shadow: 0 0 0 2px #0b0c0e, 0 0 0 4px currentColor, inset 0 0 0 1px rgb(255 255 255 / .2); color: #fff; }
.k-swatch-lg { width: 34px; height: 34px; }
.k-color-custom { position: relative; display: flex; align-items: center; gap: 8px; }
.k-color-custom input[type=color] { position: absolute; left: 0; top: 0; width: 26px; height: 26px; opacity: 0; cursor: pointer; }
.k-color-dot { width: 26px; height: 26px; border-radius: 8px; box-shadow: inset 0 0 0 1px rgb(255 255 255 / .2); background-image: conic-gradient(from 0deg, #f66, #fd6, #6f6, #6ff, #66f, #f6f, #f66) !important; position: relative; }
.k-color-dot::after { content: ""; position: absolute; inset: 5px; border-radius: 4px; background: inherit; }

.k-kbd-group { display: inline-flex; gap: 4px; }
.k-kbd, #mazs-root kbd {
    display: inline-grid;
    place-items: center;
    min-width: 22px;
    height: 22px;
    padding: 0 6px;
    border-radius: 6px;
    background: rgb(255 255 255 / .08);
    box-shadow: inset 0 -1px 0 rgb(0 0 0 / .4), inset 0 0 0 1px rgb(255 255 255 / .08);
    font-family: var(--mazs-font-mono);
    font-size: 11px;
    color: var(--mazs-text-2);
    font-style: normal;
}
.k-kbd-empty { color: var(--mazs-text-3); }
.k-kbd-rec { font-size: 12px; color: var(--mazs-accent); animation: k-pulse 1.2s ease-in-out infinite; }
@keyframes k-pulse { 50% { opacity: .45; } }

.k-spinner {
    display: inline-block;
    flex: none;
    border-radius: 50%;
    border: 2px solid rgb(255 255 255 / .15);
    border-top-color: var(--mazs-accent);
    animation: k-spin .7s linear infinite;
}

.k-marquee { display: block; overflow: hidden; white-space: nowrap; min-width: 0; }
.k-marquee-inner { display: inline-block; }
.k-marquee-on { mask-image: linear-gradient(90deg, transparent, #000 6%, #000 90%, transparent); }
.k-marquee-on .k-marquee-inner { padding-left: 6%; animation: k-marquee var(--mdur, 8s) linear infinite; }
@keyframes k-marquee { 0%, 15% { transform: translateX(0); } 85%, 100% { transform: translateX(var(--shift)); } }

.k-empty { display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 8px; height: 100%; min-height: 220px; padding: 32px; text-align: center; animation: k-fade-up var(--mazs-dur-slow) var(--mazs-ease); }
.k-empty-icon { display: grid; place-items: center; width: 56px; height: 56px; margin-bottom: 6px; border-radius: 18px; background: rgb(255 255 255 / .05); box-shadow: inset 0 0 0 1px rgb(255 255 255 / .06); color: var(--mazs-text-2); }
.k-empty-title { font-size: 15px; font-weight: 600; }
.k-empty-hint { max-width: 340px; color: var(--mazs-text-2); font-size: 13px; line-height: 1.5; }
.k-empty .k-btn { margin-top: 10px; }
@keyframes k-fade-up { from { opacity: 0; transform: translateY(8px); } }

.k-hstack { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; }
.k-end-row { justify-content: flex-end; }
.k-end { justify-content: flex-end; margin-top: 8px; }
.k-err-text { color: #ff7b7b; font-size: 12px; }
.k-dot { display: inline-block; width: 8px; height: 8px; border-radius: 50%; }
.k-dot.k-ok, .k-pill-status.k-ok i { background: #43c483; box-shadow: 0 0 0 3px rgb(67 196 131 / .2); }
.k-dot.k-bad, .k-pill-status.k-bad i { background: #ef5f5f; box-shadow: 0 0 0 3px rgb(239 95 95 / .18); }
.k-pill-status { display: inline-flex; align-items: center; gap: 8px; height: 28px; padding: 0 12px; border-radius: 999px; background: rgb(255 255 255 / .06); font-size: 12.5px; }
.k-pill-status i { width: 7px; height: 7px; border-radius: 50%; }

.k-tip {
    position: fixed;
    z-index: 2000;
    padding: 5px 9px;
    border-radius: 7px;
    background: rgb(10 10 12 / .92);
    box-shadow: 0 4px 16px rgb(0 0 0 / .4), 0 0 0 1px rgb(255 255 255 / .08);
    color: var(--mazs-text);
    font: 500 12px var(--mazs-font);
    white-space: nowrap;
    pointer-events: none;
    transform: translate(-50%, -100%);
    animation: k-tip var(--mazs-dur) var(--mazs-ease);
}
.k-tip.k-below { transform: translate(-50%, 0); }
@keyframes k-tip { from { opacity: 0; margin-top: 4px; } }

/* scrollbars inside MazsOS */
#mazs-root ::-webkit-scrollbar { width: 10px; height: 10px; }
#mazs-root ::-webkit-scrollbar-thumb { border: 3px solid transparent; background-clip: padding-box; border-radius: 999px; background-color: rgb(255 255 255 / .14); }
#mazs-root ::-webkit-scrollbar-thumb:hover { background-color: rgb(255 255 255 / .24); }
#mazs-root ::-webkit-scrollbar-track, #mazs-root ::-webkit-scrollbar-corner { background: transparent; }

/* \u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550 lock screen \u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550 */

.k-lock {
    position: fixed;
    inset: 0;
    z-index: 5;
    cursor: default;
    opacity: 0;
    transition: opacity var(--mazs-dur-slow) var(--mazs-ease);
}
.k-lock.k-in { opacity: 1; }
.k-lock-dimmed .k-hero, .k-lock-dimmed .k-lock-widgets, .k-lock-dimmed .k-lock-actions, .k-lock-dimmed .k-lock-hint { opacity: 0 !important; transform: scale(.98); pointer-events: none; }
/* leaving the wallpaper picker: the clock and widgets come back with a fade, just after the cards go */
.k-lock :is(.k-lock-widgets, .k-lock-actions, .k-lock-hint) { transition: opacity 520ms var(--mazs-ease) 160ms, transform 620ms var(--mazs-ease) 160ms; }
.k-lock:not(.k-lock-dimmed) .k-hero { transition-delay: 120ms; }
.k-lock.k-lock-dimmed :is(.k-hero, .k-lock-widgets, .k-lock-actions, .k-lock-hint) { transition-duration: 260ms; transition-delay: 0ms; }

.k-hero {
    position: absolute;
    left: 50%;
    top: 46%;
    transform: translate(-50%, -50%);
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 1.5vh;
    color: rgb(255 255 255 / .94);
    transition: opacity var(--mazs-dur-slow) var(--mazs-ease), transform var(--mazs-dur-slow) var(--mazs-ease), color var(--mazs-dur-slow);
    pointer-events: none;
    filter: drop-shadow(0 2px 18px rgb(0 0 0 / .25));
}
.k-hero.k-tone-dark { color: rgb(24 26 30 / .86); filter: drop-shadow(0 1px 14px rgb(255 255 255 / .2)); }
.k-hero.k-tone-accent { color: var(--mazs-accent); }
.k-hero-left { left: 7vw; align-items: flex-start; transform: translate(0, -50%); }
.k-hero-low { top: 74%; }
.k-hero-day { display: block; overflow: visible; }
.k-hero-day-font { font-weight: 300; line-height: 1; white-space: nowrap; text-transform: uppercase; }
.k-hero-date, .k-hero-time {
    font-family: var(--mazs-font);
    font-size: clamp(9px, 1.05vh, 14px);
    font-weight: 500;
    letter-spacing: .42em;
    padding-left: .42em;
    text-transform: uppercase;
    white-space: nowrap;
    opacity: .82;
}
.k-hero-date { margin-top: .6vh; }
.k-hero-time { display: flex; align-items: center; gap: .8em; font-variant-numeric: tabular-nums; opacity: .7; }
.k-hero-dash { display: inline-block; width: .9em; height: 1px; background: currentColor; opacity: .8; }

.k-lock.k-in .k-hero-date, .k-lock.k-in .k-hero-time { animation: k-fade-up 900ms var(--mazs-ease) both; animation-delay: 380ms; }
.k-lock.k-in .k-hero-time { animation-delay: 520ms; }

/* stroke draw-in */
.k-mazstext.k-draw path {
    stroke-dasharray: 1;
    stroke-dashoffset: 1;
    animation: k-draw 1.25s var(--mazs-ease) forwards;
    animation-delay: calc(var(--i) * 70ms + 120ms);
}
@keyframes k-draw { to { stroke-dashoffset: 0; } }

.k-lock-widgets {
    /* centred by layout, not by a transform: the "Imagen" widgets line their picture up with the screen
       from their layout position (core/glassAlign.ts) */
    position: absolute;
    left: 0;
    right: 0;
    width: fit-content;
    margin-inline: auto;
    bottom: 9vh;
    display: flex;
    align-items: center;
    gap: 10px;
    animation: k-fade-up 800ms var(--mazs-ease) backwards 600ms;
}
.k-lw {
    display: flex;
    align-items: center;
    gap: 10px;
    border-radius: 18px;
    background: rgb(10 11 13 / .38);
    backdrop-filter: blur(22px) saturate(1.5);
    box-shadow: 0 0 0 1px rgb(255 255 255 / .08), 0 12px 40px rgb(0 0 0 / .25), var(--k-highlight);
    color: var(--mazs-text);
}
.k-lw-pill { height: 38px; padding: 0 14px; font-size: 13px; }
.k-lw-dim { color: var(--mazs-text-2); }
.k-lw-accent .k-icon { color: var(--mazs-accent); }
.k-lw-music { width: 340px; padding: 9px 10px 9px 9px; }
.k-lw-art { width: 52px; height: 52px; border-radius: 12px; object-fit: cover; flex: none; box-shadow: 0 4px 14px rgb(0 0 0 / .35); }
.k-lw-meta { flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 2px; }
.k-lw-title { font-weight: 600; font-size: 13.5px; }
.k-lw-sub { font-size: 12px; color: var(--mazs-text-2); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.k-lw-progress { height: 3px; margin-top: 6px; border-radius: 99px; background: rgb(255 255 255 / .14); overflow: hidden; }
.k-lw-progress > div { width: 100%; height: 100%; background: #fff; border-radius: inherit; transform-origin: left center; transition: transform .5s linear; }
.k-lw-ctrls { display: flex; align-items: center; }
.k-lw-ctrls .k-iconbtn { width: 30px; height: 30px; color: var(--mazs-text); }
.k-lw-play { background: rgb(255 255 255 / .12) !important; }

.k-lock-actions {
    position: absolute;
    right: 22px;
    bottom: 20px;
    display: flex;
    gap: 4px;
    padding: 4px;
    border-radius: 999px;
    background: rgb(10 11 13 / .3);
    backdrop-filter: blur(16px);
    box-shadow: 0 0 0 1px rgb(255 255 255 / .07);
    animation: k-fade-up 700ms var(--mazs-ease) backwards 750ms;
    transition: opacity var(--mazs-dur);
}
.k-lock-actions .k-iconbtn { color: var(--mazs-text); }
.k-lock-hint {
    position: absolute;
    left: 50%;
    bottom: 3.2vh;
    transform: translateX(-50%);
    font-size: 10.5px;
    letter-spacing: .3em;
    text-transform: uppercase;
    color: rgb(255 255 255 / .45);
    animation: k-hint 3.6s ease-in-out infinite 1.4s;
    opacity: 0;
    white-space: nowrap;
}
@keyframes k-hint { 0%, 100% { opacity: 0; } 30%, 70% { opacity: 1; } }

/* \u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550 carousel \u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550 */

.k-car {
    position: fixed;
    inset: 0;
    z-index: 30;
    overflow: hidden;
    opacity: 0;
    transition: opacity 380ms var(--mazs-ease);
    background: radial-gradient(120% 80% at 50% 50%, transparent 40%, rgb(0 0 0 / .25));
}
.k-car.k-in { opacity: 1; }
/* closing: the whole picker comes a touch towards you and fades away (from the screen's centre \u2014 no
   sideways drift), the cards stay where they are */
.k-car.k-out { scale: 1.035; transform-origin: 50% 50%; transition: opacity 460ms cubic-bezier(.3, .6, .3, 1), scale 560ms cubic-bezier(.22, 1, .36, 1); }
.k-car.k-out .k-car-card { transform: none; }

.k-car-strip {
    position: absolute;
    left: 0;
    top: 50%;
    height: var(--H);
    display: flex;
    align-items: center;
    will-change: transform;
    transition: transform 620ms var(--mazs-ease);
}

.k-car-card {
    position: relative;
    flex: none;
    margin-right: -1px; /* 1 px overlap: no hairline gaps between slanted cards while they resize */
    width: var(--wN);
    height: var(--H);
    cursor: pointer;
    z-index: 1;
    transition: width 620ms var(--mazs-ease), height 620ms var(--mazs-ease), filter 400ms var(--mazs-ease), opacity 400ms;
    opacity: 0;
    transform: translateX(80px);
    filter: brightness(.88) saturate(.95);
}
.k-car.k-in .k-car-card {
    opacity: 1;
    transform: none;
    transition: width 620ms var(--mazs-ease), height 620ms var(--mazs-ease), filter 400ms var(--mazs-ease), opacity 560ms var(--mazs-ease) calc(min(var(--i), 12) * 35ms), transform 760ms var(--mazs-ease) calc(min(var(--i), 12) * 35ms);
}
.k-car-card:hover { filter: brightness(1) saturate(1); }
.k-car-card.k-sel {
    width: var(--wS);
    height: calc(var(--H) * 1.1);
    z-index: 3;
    filter: none;
}

.k-car-skew {
    position: absolute;
    inset: 0;
    transform: skewX(var(--skew));
    overflow: hidden;
    background: #1a1c20;
    transition: box-shadow 400ms var(--mazs-ease);
}
/* the line around the chosen card: blue, or the accent colour (Ajustes \u2192 Apariencia) */
.k-car, .k-carline-demo { --k-car-line: 86 128 222; }
html.mazs-car-accent :is(.k-car, .k-carline-demo) { --k-car-line: var(--mazs-accent-rgb); }
/* the line is drawn OVER the card, outside its slanted clip, straddling the edge (1px out, 1px in): a
   drawn edge is always smoothed, while a slanted clip isn't on many graphics cards (the "saw teeth" of
   the line and of the picture's edge); the line covers that edge too */
.k-car-card::after {
    content: "";
    position: absolute;
    inset: 0;
    z-index: 4;
    transform: skewX(var(--skew));
    box-shadow: 0 0 0 1px rgb(var(--k-car-line)), inset 0 0 0 1px rgb(var(--k-car-line));
    opacity: 0;
    transition: opacity 300ms var(--mazs-ease);
    pointer-events: none;
}
.k-car-card.k-sel::after { opacity: 1; }
/* lifted by a shadow that stays under the card (none of it darkens the pictures beside it) + a soft glow */
.k-car-card.k-sel .k-car-skew {
    box-shadow: 0 30px 46px -22px rgb(0 0 0 / .55), 0 0 40px rgb(var(--k-car-line) / .25);
}
.k-car-img {
    position: absolute;
    top: 0;
    bottom: 0;
    left: calc(var(--H) * -0.3);
    right: calc(var(--H) * -0.3);
    transform: skewX(calc(var(--skew) * -1));
    background-size: cover;
    background-position: center;
    opacity: 0;
    /* no transform animation here: an animated picture gets its own GPU layer, whose slanted clip
       isn't antialiased (jagged edges + a dark line from the card's background while it plays) */
    transition: opacity 500ms var(--mazs-ease);
}
.k-car-card.k-loaded .k-car-img { opacity: 1; }
/* the sharp version fades in on top of the small one once it is decoded */
.k-car-img.k-car-sharp { opacity: 1; animation: k-car-sharp-in 260ms var(--mazs-ease) both; }
@keyframes k-car-sharp-in { from { opacity: 0; } }
/* once the picture is in, nothing dark is left behind its slanted edges */
.k-car-card.k-loaded .k-car-skew { background: transparent; }
.k-car-card:not(.k-loaded) .k-car-skew::after {
    content: "";
    position: absolute;
    inset: 0;
    background: linear-gradient(100deg, transparent 30%, rgb(255 255 255 / .06) 50%, transparent 70%);
    background-size: 220% 100%;
    animation: k-shimmer 1.4s linear infinite;
}
@keyframes k-shimmer { from { background-position: 120% 0; } to { background-position: -120% 0; } }
.k-car-badge, .k-car-fav {
    position: absolute;
    bottom: 12px;
    left: 50%;
    transform: translateX(-50%) skewX(calc(var(--skew) * -1));
    display: flex;
    align-items: center;
    gap: 5px;
    padding: 3px 8px;
    border-radius: 999px;
    background: rgb(0 0 0 / .45);
    backdrop-filter: blur(8px);
    font-size: 9.5px;
    font-weight: 600;
    letter-spacing: .14em;
    color: #fff;
}
.k-car-fav { bottom: auto; top: 12px; left: auto; right: 22px; transform: skewX(calc(var(--skew) * -1)); padding: 4px; color: #f5c451; }
.k-car-fav svg { fill: currentColor; }

.k-car-add .k-car-skew { background: rgb(255 255 255 / .04); box-shadow: inset 0 0 0 1px rgb(255 255 255 / .1); backdrop-filter: blur(12px); }
.k-car-addinner { position: absolute; inset: 0; transform: skewX(calc(var(--skew) * -1)); display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 10px; color: var(--mazs-text-2); font-size: 11px; letter-spacing: .2em; text-transform: uppercase; }
.k-car-add:hover .k-car-addinner, .k-car-add.k-sel .k-car-addinner { color: #fff; }

.k-car-head, .k-car-foot {
    position: absolute;
    left: 0;
    right: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 18px;
    color: rgb(255 255 255 / .85);
    text-shadow: 0 1px 10px rgb(0 0 0 / .5);
    opacity: 0;
    transform: translateY(8px);
    transition: opacity 500ms var(--mazs-ease) 180ms, transform 600ms var(--mazs-ease) 180ms;
}
.k-car.k-in .k-car-head, .k-car.k-in .k-car-foot { opacity: 1; transform: none; }
.k-car-head { justify-content: space-between; padding: 0 6vw; }
.k-car-count { display: flex; align-items: baseline; gap: 6px; font-family: var(--mazs-font-mono); }
.k-car-idx { font-size: 22px; font-weight: 300; letter-spacing: .04em; color: #fff; }
.k-car-tot { font-size: 12px; color: rgb(255 255 255 / .55); }
.k-car-name { position: absolute; left: 50%; transform: translateX(-50%); font-size: 11px; font-weight: 600; letter-spacing: .38em; text-transform: uppercase; white-space: nowrap; }
.k-car-filters .k-seg { background: rgb(0 0 0 / .3); backdrop-filter: blur(12px); }
.k-car-foot { font-size: 11px; letter-spacing: .08em; color: rgb(255 255 255 / .6); flex-wrap: wrap; }
.k-car-foot > span { display: inline-flex; align-items: center; gap: 5px; }
.k-car-foot kbd { min-width: 20px; height: 20px; font-size: 10px; background: rgb(0 0 0 / .3) !important; }
.k-car-link { display: inline-flex; align-items: center; gap: 6px; height: 24px; padding: 0 10px; border: 0; border-radius: 999px; background: rgb(0 0 0 / .3); color: rgb(255 255 255 / .8) !important; font-size: 11px; cursor: pointer; letter-spacing: .06em; }
.k-car-link:hover { background: rgb(255 255 255 / .14); }
.k-car-busy { font-family: var(--mazs-font-mono); color: #fff; }

/* \u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550 control centre \u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550 */

.k-cc {
    position: fixed;
    top: calc(var(--mazs-bar-h, 34px) + 6px);
    right: calc(var(--mazs-gap) + 2px);
    z-index: 40;
    width: 360px;
    padding: 12px;
    display: flex;
    flex-direction: column;
    gap: 10px;
    border-radius: calc(var(--mazs-radius) + 6px);
    background: var(--k-glass-strong);
    backdrop-filter: var(--k-backdrop);
    box-shadow: var(--mazs-shadow), 0 0 0 1px var(--mazs-border-strong), var(--k-highlight);
    transform-origin: top right;
    opacity: 0;
    transform: translateY(-8px) scale(.97);
    transition: opacity var(--mazs-dur) var(--mazs-ease), transform var(--mazs-dur) var(--mazs-ease);
}
html.mazs:not(.mazs-statusbar) .k-cc { top: 12px; }
.k-cc.k-in { opacity: 1; transform: none; }
.k-cc { will-change: transform, opacity; } /* own layer while shown: no text snap when the entrance ends */
.k-cc-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; }
.k-cc-tile {
    display: flex;
    align-items: center;
    gap: 10px;
    height: 54px;
    padding: 0 10px;
    border: 0;
    border-radius: 14px;
    background: rgb(255 255 255 / .06);
    box-shadow: var(--k-highlight);
    text-align: left;
    cursor: pointer;
    transition: background var(--mazs-dur-fast) var(--mazs-ease), transform var(--mazs-dur-fast) var(--mazs-ease);
}
.k-cc-tile:hover { background: rgb(255 255 255 / .1); }
.k-cc-tile:active { transform: scale(.97); }
.k-cc-tile-ico { display: grid; place-items: center; width: 34px; height: 34px; border-radius: 50%; background: rgb(255 255 255 / .1); flex: none; transition: background var(--mazs-dur), color var(--mazs-dur); }
.k-cc-tile.k-on .k-cc-tile-ico { background: var(--mazs-accent); color: var(--mazs-on-accent); }
.k-cc-tile.k-warn .k-cc-tile-ico { background: #e0484f; color: #fff; }
.k-cc-tile-text { display: flex; flex-direction: column; min-width: 0; }
.k-cc-tile-label { font-size: 12.5px; font-weight: 600; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.k-cc-tile-sub { font-size: 11px; color: var(--mazs-text-2); }
.k-cc-status { display: grid; grid-template-columns: repeat(4, 1fr); gap: 4px; padding: 4px; border-radius: 12px; background: rgb(255 255 255 / .04); }
.k-cc-st { display: flex; align-items: center; justify-content: center; gap: 6px; height: 28px; border: 0; border-radius: 8px; background: none; font-size: 11.5px; color: var(--mazs-text-2) !important; cursor: pointer; white-space: nowrap; transition: background var(--mazs-dur-fast), color var(--mazs-dur-fast); }
.k-cc-st i { width: 7px; height: 7px; border-radius: 50%; flex: none; }
.k-cc-st:hover { background: var(--k-hover); }
.k-cc-st.k-on { background: rgb(255 255 255 / .1); color: var(--mazs-text) !important; }

.k-cc-music { display: flex; gap: 12px; padding: 10px; border-radius: 14px; background: rgb(255 255 255 / .05); box-shadow: var(--k-highlight); }
.k-cc-music-empty { align-items: center; color: var(--mazs-text-2); font-size: 12.5px; cursor: pointer; }
.k-cc-art { width: 64px; height: 64px; border-radius: 10px; object-fit: cover; flex: none; cursor: pointer; box-shadow: 0 4px 14px rgb(0 0 0 / .35); transition: transform var(--mazs-dur) var(--mazs-ease); }
.k-cc-art:hover { transform: scale(1.04); }
.k-cc-mmeta { flex: 1; min-width: 0; display: flex; flex-direction: column; }
.k-cc-mtitle { font-size: 13px; font-weight: 600; }
.k-cc-msub { font-size: 12px; color: var(--mazs-text-2); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.k-cc-mbar { display: flex; align-items: center; gap: 6px; margin-top: 4px; font-size: 10.5px; color: var(--mazs-text-3); }
.k-cc-mbar .k-slider-wrap { min-width: 0; }
.k-cc-mctrl { display: flex; align-items: center; justify-content: space-between; margin-top: 2px; }
.k-cc-mctrl .k-iconbtn { width: 30px; height: 30px; }
.k-cc-play { background: #fff !important; color: #0b0c0e !important; width: 34px !important; height: 34px !important; }
.k-cc-sliders { display: flex; flex-direction: column; gap: 4px; padding: 6px 10px; border-radius: 14px; background: rgb(255 255 255 / .04); }
.k-cc-sliders label { display: grid; grid-template-columns: 16px 74px 1fr; align-items: center; gap: 8px; font-size: 12px; color: var(--mazs-text-2); }
.k-cc-actions { display: flex; justify-content: space-between; padding: 0 4px; }

/* \u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550 launcher \u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550 */

.k-lr-backdrop {
    position: fixed;
    inset: 0;
    z-index: 50;
    display: flex;
    justify-content: center;
    align-items: flex-start;
    padding-top: clamp(28px, 12vh, 130px);
    background: rgb(0 0 0 / 0);
    transition: background var(--mazs-dur) var(--mazs-ease);
}
.k-lr-backdrop.k-in { background: rgb(0 0 0 / .28); }
.k-lr {
    width: min(660px, 92vw);
    max-height: 62vh;
    display: flex;
    flex-direction: column;
    border-radius: calc(var(--mazs-radius) + 8px);
    background: var(--k-glass-strong);
    backdrop-filter: blur(calc(var(--mazs-blur) + 10px)) saturate(var(--mazs-saturate));
    box-shadow: 0 30px 90px rgb(0 0 0 / .55), 0 0 0 1px var(--mazs-border-strong), var(--k-highlight);
    overflow: hidden;
    opacity: 0;
    transform: translateY(-10px) scale(.975);
    transition: opacity var(--mazs-dur) var(--mazs-ease), transform var(--mazs-dur-slow) var(--mazs-ease);
}
.k-lr-backdrop.k-in .k-lr { opacity: 1; transform: none; }
/* the panel keeps its own GPU layer while open: when its entrance (and the tiles', chips' and placeholder's)
   ends, nothing is re-rasterised \u2014 the text no longer snaps to a different smoothing (the small "cut") */
.k-lr-backdrop .k-lr { will-change: transform, opacity; }
.k-lr-input { display: flex; align-items: center; gap: 12px; height: 60px; padding: 0 18px; border-bottom: 1px solid var(--mazs-border); color: var(--mazs-text-3); }
.k-lr-input input { flex: 1; min-width: 0; height: 100%; border: 0; outline: none; background: none; color: var(--mazs-text); font: 400 19px var(--mazs-font); letter-spacing: -.01em; }
.k-lr-input input::placeholder { color: var(--mazs-text-3); }
.k-lr-list { flex: 1; overflow-y: auto; padding: 6px; scroll-padding: 34px 0 6px; }
.k-lr-group { padding: 12px 12px 6px; font-size: 10.5px; font-weight: 600; letter-spacing: .14em; text-transform: uppercase; color: var(--mazs-text-3); }
.k-lr-item { display: flex; align-items: center; gap: 12px; height: 46px; padding: 0 12px; border-radius: 11px; cursor: pointer; transition: background 80ms; }
.k-lr-item.k-sel { background: var(--k-accent-soft); box-shadow: inset 0 0 0 1px rgb(var(--mazs-accent-rgb) / .22); }
.k-lr-ico { display: grid; place-items: center; width: 30px; height: 30px; border-radius: 9px; background: rgb(255 255 255 / .07); color: var(--mazs-text-2); flex: none; overflow: hidden; }
.k-lr-ico.k-round { border-radius: 50%; }
.k-lr-ico img { width: 100%; height: 100%; object-fit: cover; }
.k-lr-item.k-sel .k-lr-ico { color: var(--mazs-accent); }
.k-lr-text { flex: 1; min-width: 0; display: flex; align-items: baseline; gap: 10px; }
.k-lr-title { font-size: 14px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.k-lr-sub { font-size: 12px; color: var(--mazs-text-3); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.k-lr-badge { min-width: 20px; height: 18px; padding: 0 6px; border-radius: 999px; background: #e0484f; color: #fff; font-size: 11px; font-weight: 700; display: grid; place-items: center; }
.k-lr-enter { color: var(--mazs-accent); }
.k-lr-empty { padding: 36px; text-align: center; color: var(--mazs-text-3); font-size: 13px; }
.k-lr-foot { display: flex; align-items: center; gap: 16px; height: 36px; padding: 0 16px; border-top: 1px solid var(--mazs-border); font-size: 11.5px; color: var(--mazs-text-3); }
.k-lr-foot > span { display: inline-flex; align-items: center; gap: 5px; }
.k-lr-foot kbd { height: 18px; min-width: 18px; font-size: 10px; }
.k-lr-foot-hint { margin-left: auto; }

/* \u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550 windows \u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550 */

.k-win {
    position: fixed;
    display: flex;
    flex-direction: column;
    border-radius: calc(var(--mazs-radius) + 4px);
    background: var(--k-glass-strong);
    backdrop-filter: var(--k-backdrop);
    box-shadow: 0 30px 80px rgb(0 0 0 / .5), 0 4px 16px rgb(0 0 0 / .3), 0 0 0 1px var(--mazs-border-strong), var(--k-highlight);
    overflow: hidden;
    isolation: isolate;
    opacity: 0;
    transform: translateY(14px) scale(.965);
    filter: blur(3px);
    transition:
        opacity var(--mazs-dur) var(--mazs-ease),
        transform var(--mazs-dur-slow) var(--mazs-ease),
        filter var(--mazs-dur) var(--mazs-ease);
    /* no box-shadow transition: a big blurred shadow changing on focus repainted the whole window on
       every frame */
}
.k-win.k-in { opacity: 1; transform: none; filter: none; }
.k-win.k-interacting { transition: opacity var(--mazs-dur), transform var(--mazs-dur-slow) var(--mazs-ease), filter var(--mazs-dur); user-select: none; }
.k-win:not(.k-focused) { box-shadow: 0 16px 50px rgb(0 0 0 / .35), 0 0 0 1px var(--mazs-border); }
.k-win:not(.k-focused) .k-win-head { opacity: .75; }
.k-win-backdrop { position: absolute; inset: 0; z-index: -1; }
.k-win-head {
    display: flex;
    align-items: center;
    gap: 12px;
    height: 46px;
    padding: 0 8px 0 16px;
    flex: none;
    cursor: default;
    transition: opacity var(--mazs-dur);
    user-select: none;
}
.k-win-title { display: flex; align-items: center; gap: 9px; font-size: 13px; font-weight: 600; color: var(--mazs-text); min-width: 0; }
.k-win-title .k-icon { color: var(--mazs-text-2); }
.k-win-toolbar { flex: 1; display: flex; justify-content: center; min-width: 0; }
.k-win-ctrls { display: flex; gap: 2px; }
.k-win-btn { display: grid; place-items: center; width: 30px; height: 30px; border: 0; border-radius: 9px; background: none; color: var(--mazs-text-2); cursor: pointer; transition: background var(--mazs-dur-fast), color var(--mazs-dur-fast); }
.k-win-btn:hover { background: var(--k-hover); color: var(--mazs-text); }
.k-win-close:hover { background: #e0484f; color: #fff; }
.k-win-body { flex: 1; min-height: 0; position: relative; }
.k-win-rs { position: absolute; z-index: 5; }
.k-win-rs-n, .k-win-rs-s { left: 10px; right: 10px; height: 6px; cursor: ns-resize; }
.k-win-rs-n { top: 0; } .k-win-rs-s { bottom: 0; }
.k-win-rs-e, .k-win-rs-w { top: 10px; bottom: 10px; width: 6px; cursor: ew-resize; }
.k-win-rs-e { right: 0; } .k-win-rs-w { left: 0; }
.k-win-rs-ne, .k-win-rs-nw, .k-win-rs-se, .k-win-rs-sw { width: 14px; height: 14px; }
.k-win-rs-ne { top: 0; right: 0; cursor: nesw-resize; } .k-win-rs-sw { bottom: 0; left: 0; cursor: nesw-resize; }
.k-win-rs-nw { top: 0; left: 0; cursor: nwse-resize; } .k-win-rs-se { bottom: 0; right: 0; cursor: nwse-resize; }

/* \u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550 music app \u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550 */

.k-music { background: rgb(8 9 11 / .9); }
.k-mu-bg { position: absolute; inset: 0; overflow: hidden; background: #0a0b0e; }
/* blurred album art: blur a small copy and scale it up (looks the same as blur(70px) at full size,
   ~15\xD7 fewer pixels to filter), static \u2014 no per-frame re-filtering */
.k-mu-bg-pic { position: absolute; inset: 0; }
.k-mu-bg-art { position: absolute; left: -12%; top: -12%; width: 31%; height: 31%; transform-origin: 0 0; transform: scale(4); background-size: cover; background-position: center; filter: blur(calc(var(--bgb, 64) * .25px)) saturate(1.6) brightness(.75); animation: k-fade-in 900ms var(--mazs-ease); }
/* your picture / wallpaper: truer colours than the album art's saturated glow */
:is(.k-mubg-image, .k-mubg-wallpaper) .k-mu-bg-art { filter: blur(calc(var(--bgb, 64) * .25px)) saturate(1.12) brightness(.86); }
/* no blur: the picture at full size (no small-copy trick) */
.k-mubg-sharp .k-mu-bg-art { left: 0; top: 0; width: 100%; height: 100%; transform: none; filter: saturate(1.05) brightness(.9); }
/* "Movimiento": the picture drifts very slowly while a song plays (one composited layer, paused otherwise) */
.k-mubg-motion .k-mu-bg-pic { animation: k-mubg-drift 48s ease-in-out infinite alternate; }
@keyframes k-mubg-drift { from { transform: scale(1.04); } to { transform: scale(1.16) translate(-2.5%, 1.8%) rotate(1.2deg); } }
.k-mubg-still .k-mu-bg-pic, .k-mubg-still .k-mu-bg-aurora i { animation-play-state: paused; }
@keyframes k-fade-in { from { opacity: 0; } }
@keyframes k-breathe { to { transform: scale(1.25) rotate(4deg); } }
/* aurora: soft radial gradients instead of blur(80px) blobs (same glow, no filter, no blend layer) */
.k-mu-bg-aurora { position: absolute; inset: 0; opacity: .5; }
.k-mu-bg-aurora i { position: absolute; width: 80%; height: 90%; border-radius: 50%; opacity: .55; animation: k-aurora 26s ease-in-out infinite alternate; will-change: transform; }
.k-mu-bg-aurora i:nth-child(1) { background: radial-gradient(closest-side, var(--p1), transparent); left: -20%; top: -30%; }
.k-mu-bg-aurora i:nth-child(2) { background: radial-gradient(closest-side, var(--p2), transparent); right: -25%; top: 0; animation-duration: 32s; animation-delay: -8s; }
.k-mu-bg-aurora i:nth-child(3) { background: radial-gradient(closest-side, var(--p3), transparent); left: 10%; bottom: -45%; animation-duration: 38s; animation-delay: -14s; opacity: .35; }
@keyframes k-aurora { 50% { transform: translate(8%, 6%) scale(1.15); } to { transform: translate(-6%, 10%) scale(.9); } }
/* Fondo \u2192 Aurora: only the album's colours, brighter and alive */
.k-mubg-aurora { background: radial-gradient(120% 90% at 50% 110%, color-mix(in oklab, var(--p1), #000 55%), transparent 70%), color-mix(in oklab, var(--p2), #000 38%); }
.k-mubg-aurora .k-mu-bg-aurora { opacity: 1; }
.k-mubg-aurora .k-mu-bg-aurora i { opacity: .95; width: 100%; height: 115%; }
.k-mubg-aurora .k-mu-bg-aurora i:nth-child(2) { background: radial-gradient(closest-side, var(--p3), transparent); opacity: .62; }
.k-mubg-aurora .k-mu-bg-aurora i:nth-child(3) { background: radial-gradient(closest-side, color-mix(in oklab, var(--p1), var(--p3) 35%), transparent); opacity: .7; }
.k-mubg-solid { background: var(--bg1); }
.k-mubg-dark { background: radial-gradient(90% 70% at 50% -12%, rgb(255 255 255 / .06), transparent 62%), #050506; }
.k-mu-bg-grad { position: absolute; inset: 0; background: radial-gradient(110% 85% at 12% 8%, color-mix(in oklab, var(--bg2), transparent 25%), transparent 62%), radial-gradient(90% 80% at 95% 100%, color-mix(in oklab, var(--bg1), #fff 8%), transparent 70%), linear-gradient(135deg, var(--bg1), var(--bg2)); }
.k-mu-bg-empty { position: absolute; inset: 0; background: linear-gradient(135deg, #15171d, #0b0c10); }
.k-mu-bg-shade { position: absolute; inset: 0; background: linear-gradient(180deg, rgb(0 0 0 / calc(var(--bgd, .35) * .7)), rgb(0 0 0 / calc(var(--bgd, .35) * 1.55))); }
.k-mubg-mini .k-mu-bg-art { animation: none; }

.k-mu { display: grid; grid-template-columns: minmax(300px, 38%) 1fr; height: 100%; }
.k-mu-left { display: flex; flex-direction: column; align-items: stretch; justify-content: safe center; gap: 16px; padding: 4px 34px 26px; min-width: 0; min-height: 0; height: 100%; box-sizing: border-box; overflow: hidden auto; scrollbar-width: none; }
.k-mu-art { position: relative; height: min(300px, 42%); width: auto; aspect-ratio: 1; flex: none; align-self: center; border-radius: 14px; overflow: hidden; box-shadow: 0 24px 60px rgb(0 0 0 / .55), 0 0 0 1px rgb(255 255 255 / .08); transform: scale(.94); transition: transform 700ms var(--mazs-ease-spring), box-shadow 700ms var(--mazs-ease); }
.k-mu-art.k-playing { transform: none; box-shadow: 0 30px 80px rgb(0 0 0 / .6), 0 0 0 1px rgb(255 255 255 / .1); }
.k-mu-art img { width: 100%; height: 100%; object-fit: cover; animation: k-fade-in 600ms var(--mazs-ease); }
.k-mu-meta { text-align: left; min-width: 0; }
.k-mu-title { display: flex; align-items: center; gap: 8px; font-size: 20px; font-weight: 650; letter-spacing: -.015em; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; color: #fff; }
.k-mu-e { display: inline-grid; place-items: center; width: 16px; height: 16px; border-radius: 3px; background: rgb(255 255 255 / .25); color: #000; font-size: 10px; font-weight: 700; flex: none; }
.k-mu-artist { margin-top: 3px; font-size: 14.5px; color: rgb(255 255 255 / .75); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.k-mu-album { margin-top: 2px; font-size: 12px; color: rgb(255 255 255 / .45); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.k-mu-progress { display: flex; flex-direction: column; gap: 6px; }
.k-mu-bar { position: relative; height: 16px; cursor: pointer; touch-action: none; }
.k-mu-bar-track { position: absolute; left: 0; right: 0; top: 50%; height: 4px; margin-top: -2px; border-radius: 99px; background: rgb(255 255 255 / .18); overflow: hidden; transition: height var(--mazs-dur-fast), margin var(--mazs-dur-fast); }
.k-mu-bar:hover .k-mu-bar-track, .k-mu-bar.k-dragging .k-mu-bar-track { height: 7px; margin-top: -3.5px; }
.k-mu-bar-fill { width: 100%; height: 100%; background: #fff; border-radius: inherit; transform-origin: left center; transform: scaleX(0); }
.k-mu-bar-thumb { position: absolute; top: 50%; width: 13px; height: 13px; margin: -6.5px 0 0 -6.5px; border-radius: 50%; background: #fff; box-shadow: 0 2px 8px rgb(0 0 0 / .4); transform: scale(0); transition: transform var(--mazs-dur-fast) var(--mazs-ease); }
.k-mu-bar:hover .k-mu-bar-thumb, .k-mu-bar.k-dragging .k-mu-bar-thumb { transform: scale(1); }
.k-mu-times { display: flex; justify-content: space-between; font-size: 11px; color: rgb(255 255 255 / .5); }
.k-mu-ctrls { display: flex; align-items: center; justify-content: space-between; padding: 0 4px; }
.k-mu-ctrls .k-iconbtn { color: rgb(255 255 255 / .85); width: 40px; height: 40px; }
.k-mu-ctrls .k-iconbtn.k-active { color: var(--mazs-accent); }
.k-mu-play { display: grid; place-items: center; width: 58px; height: 58px; border: 0; border-radius: 50%; background: #fff; color: #0b0c0e !important; cursor: pointer; box-shadow: 0 10px 30px rgb(0 0 0 / .4); transition: transform var(--mazs-dur) var(--mazs-ease-spring), box-shadow var(--mazs-dur); }
.k-mu-play:hover { transform: scale(1.06); }
.k-mu-play:active { transform: scale(.94); }
.k-mu-play svg { fill: currentColor; }
.k-mu-extra { display: flex; align-items: center; gap: 4px; }
.k-mu-extra .k-iconbtn { color: rgb(255 255 255 / .7); }
.k-mu-vol { flex: 1; display: flex; align-items: center; gap: 8px; padding: 0 8px; color: rgb(255 255 255 / .6); }
.k-mu-vol .k-slider-fill { background: #fff; }
.k-mu-note { display: flex; align-items: center; gap: 6px; font-size: 11.5px; color: rgb(255 255 255 / .5); }
.k-mu-right { position: relative; min-width: 0; min-height: 0; border-left: 1px solid rgb(255 255 255 / .06); }
.k-mu-center { display: grid; place-items: center; height: 100%; }

.k-mu-lyrics { --ly-c: #fff; --ly-fs: calc(26px * var(--ly-scale, 1)); height: 100%; overflow-y: auto; padding: 0 44px 0 40px; mask-image: linear-gradient(180deg, transparent, #000 14%, #000 80%, transparent); scrollbar-width: none; }
.k-mu-lyrics::-webkit-scrollbar { display: none; }
.k-mu-lyrics-pad { height: 40%; }
.k-mu-line {
    padding: .3em 0;
    font-size: var(--ly-fs);
    font-weight: 700;
    line-height: 1.25;
    letter-spacing: -.02em;
    color: rgb(255 255 255 / .9);
    transform-origin: left center;
    /* no filter transition: re-blurring every line on each change is the expensive part */
    transition: color 500ms var(--mazs-ease), opacity 500ms var(--mazs-ease), transform 600ms var(--mazs-ease);
}
.k-ly-center .k-mu-line { text-align: center; transform-origin: center; text-wrap: balance; }
.k-mu-lyrics.k-synced .k-mu-line { color: rgb(255 255 255 / .32); cursor: pointer; filter: blur(calc(var(--d, 0) * .45px)); transform: scale(.97); }
.k-mu-lyrics.k-synced .k-mu-line:hover { color: rgb(255 255 255 / .6); filter: none; }
.k-mu-lyrics.k-synced .k-mu-line.k-past { color: rgb(255 255 255 / .45); }
.k-mu-lyrics.k-synced .k-mu-line.k-cur { color: var(--ly-c); filter: none; transform: none; text-shadow: 0 0 30px rgb(255 255 255 / .25); }
.k-mu-line.k-gap { font-size: calc(var(--ly-fs) * .78); }

/*
 * Karaoke inside the line being sung (Ajustes \u2192 M\xFAsica \u2192 "Resaltar la letra": word / letter).
 * The line carries its singing time (--ld) and how much already passed (--le); every word / letter its
 * start (--a) and share (--w). One CSS animation per word with a (negative) delay: no JavaScript per
 * frame. k-e0 / k-e1 swap the animation name to restart it after a seek / pause.
 */
.k-mu-line.k-cur .k-ly-u {
    background: linear-gradient(90deg, var(--ly-c) 45%, var(--ly-un, rgb(255 255 255 / .36)) 55%) 100% 0 / 225% 100% no-repeat;
    -webkit-background-clip: text;
    background-clip: text;
    color: transparent;
    text-shadow: none;
    animation: k-lyf-sweep calc(var(--w) * var(--ly-k, 1) * var(--ld, 1000) * 1ms) linear calc((var(--a) * var(--ld, 1000) - var(--le, 0)) * 1ms) both;
}
.k-mu-line.k-cur.k-e1 .k-ly-u { animation-name: k-lyf-sweep2; }
.k-lm-char { --ly-k: 2.4; }
@keyframes k-lyf-sweep { from { background-position: 100% 0; } to { background-position: 0 0; } }
@keyframes k-lyf-sweep2 { from { background-position: 100% 0; } to { background-position: 0 0; } }
.k-ly-paused .k-ly-u, .k-ly-paused .k-ly-u::after { animation-play-state: paused !important; }

/* \u2500\u2500 lyric styles (Ajustes \u2192 M\xFAsica \u2192 Estilo de la letra) \u2500\u2500 */
/* Karaoke: the sung part lights up in colour with a soft glow */
.k-ls-karaoke { --ly-fs: calc(28px * var(--ly-scale, 1)); }
.k-ls-karaoke.k-synced .k-mu-line { filter: none; transform: none; color: rgb(255 255 255 / .3); }
.k-ls-karaoke.k-synced .k-mu-line.k-past { color: color-mix(in srgb, var(--ly-c) 50%, rgb(255 255 255 / .32)); }
.k-ls-karaoke.k-synced .k-mu-line.k-cur { color: var(--ly-c); transform: scale(1.035); text-shadow: none; filter: drop-shadow(0 0 14px color-mix(in srgb, var(--ly-c) 55%, transparent)); }
.k-ls-karaoke .k-mu-line.k-cur .k-ly-u { --ly-un: rgb(255 255 255 / .55); }

/* Enfoque: big, the line being sung sharp, the rest drifts out of focus (Apple Music-like) */
.k-ls-focus { --ly-fs: calc(31px * var(--ly-scale, 1)); }
.k-ls-focus .k-mu-line { font-weight: 800; letter-spacing: -.028em; line-height: 1.16; padding: .34em 0; }
.k-ls-focus.k-synced .k-mu-line { color: #fff; opacity: max(.1, calc(.5 - var(--d, 0) * .09)); filter: blur(calc(var(--d, 0) * 1.1px)); transform: scale(.94); transition: opacity 600ms var(--mazs-ease), transform 850ms cubic-bezier(.2, 1.3, .35, 1); }
.k-ls-focus.k-synced .k-mu-line:hover { opacity: .85; filter: none; }
.k-ls-focus.k-synced .k-mu-line.k-cur { opacity: 1; filter: none; transform: none; color: var(--ly-c); text-shadow: none; }
.k-ls-focus .k-mu-line.k-cur .k-ly-u { --ly-un: rgb(255 255 255 / .3); }

/* Grande: huge and centred, only the line being sung and its neighbours */
.k-ls-big { --ly-fs: calc(42px * var(--ly-scale, 1)); }
.k-ls-big .k-mu-line { font-weight: 800; letter-spacing: -.032em; line-height: 1.08; padding: .26em 0; text-align: center; transform-origin: center; text-wrap: balance; }
.k-ls-big.k-synced .k-mu-line { color: #fff; opacity: max(.03, calc(.28 - var(--d, 0) * .08)); filter: none; transform: scale(.8); transition: opacity 550ms var(--mazs-ease), transform 800ms cubic-bezier(.2, 1.3, .35, 1); }
.k-ls-big.k-synced .k-mu-line:hover { opacity: .6; }
.k-ls-big.k-synced .k-mu-line.k-cur { opacity: 1; transform: none; color: var(--ly-c); text-shadow: 0 6px 40px rgb(0 0 0 / .35); }
.k-ls-big .k-mu-line.k-cur .k-ly-u { --ly-un: rgb(255 255 255 / .28); }

/* M\xE1quina de escribir: monospace, the line types itself out letter by letter with a caret */
.k-ls-typewriter { --ly-fs: calc(21px * var(--ly-scale, 1)); }
.k-ls-typewriter .k-mu-line { font-family: var(--mazs-font-mono); font-weight: 500; letter-spacing: -.01em; line-height: 1.5; }
.k-ls-typewriter.k-synced .k-mu-line { filter: none; transform: none; color: rgb(255 255 255 / .17); }
.k-ls-typewriter.k-synced .k-mu-line.k-past { color: rgb(255 255 255 / .46); }
.k-ls-typewriter.k-synced .k-mu-line.k-cur { color: var(--ly-c); text-shadow: 0 0 18px color-mix(in srgb, var(--ly-c) 35%, transparent); }
.k-ls-typewriter .k-mu-line.k-cur .k-ly-u { position: relative; background: none; color: inherit; text-shadow: inherit; animation-name: k-lyf-type; animation-duration: 80ms; animation-timing-function: ease-out; }
.k-ls-typewriter .k-mu-line.k-cur.k-e1 .k-ly-u { animation-name: k-lyf-type2; }
@keyframes k-lyf-type { from { opacity: 0; } }
@keyframes k-lyf-type2 { from { opacity: 0; } }
/* the caret sits after the letter just typed (each letter shows it only during its own turn) */
.k-ls-typewriter .k-mu-line.k-cur .k-ly-u::after {
    content: ""; position: absolute; left: 100%; top: .18em; bottom: .14em; width: .1em; margin-left: .03em; border-radius: 1px;
    background: var(--mazs-accent); box-shadow: 0 0 10px var(--mazs-accent); opacity: 0;
    animation: k-lyf-caret calc(var(--w) * var(--ld, 1000) * 1ms) linear calc((var(--a) * var(--ld, 1000) - var(--le, 0)) * 1ms);
}
.k-ls-typewriter .k-mu-line.k-cur .k-ly-u:last-child::after { animation: k-lyf-caret-end 1.05s linear calc((var(--a) * var(--ld, 1000) - var(--le, 0)) * 1ms) 4 forwards; }
@keyframes k-lyf-caret { from, to { opacity: 1; } }
@keyframes k-lyf-caret-end { 0%, 55% { opacity: 1; } 56%, 100% { opacity: 0; } }

/* Ne\xF3n: outlined letters that light up like a sign as they are sung */
.k-ls-neon { --ly-fs: calc(28px * var(--ly-scale, 1)); }
.k-ls-neon .k-mu-line { font-weight: 800; letter-spacing: .004em; }
.k-ls-neon.k-synced .k-mu-line { filter: none; transform: none; color: transparent; -webkit-text-stroke: 1px rgb(255 255 255 / .24); }
.k-ls-neon.k-synced .k-mu-line:hover { color: transparent; -webkit-text-stroke-color: rgb(255 255 255 / .55); }
.k-ls-neon.k-synced .k-mu-line.k-past { -webkit-text-stroke-color: color-mix(in srgb, var(--ly-c) 55%, transparent); }
.k-ls-neon.k-synced .k-mu-line.k-cur { color: #fff; -webkit-text-stroke: 0 transparent; text-shadow: 0 0 3px #fff, 0 0 10px var(--ly-c), 0 0 24px var(--ly-c), 0 0 46px color-mix(in srgb, var(--ly-c) 60%, transparent); }
.k-ls-neon .k-mu-line.k-cur .k-ly-u { background: none; color: inherit; text-shadow: inherit; animation-name: k-lyf-neon; }
.k-ls-neon .k-mu-line.k-cur.k-e1 .k-ly-u { animation-name: k-lyf-neon2; }
@keyframes k-lyf-neon { from { color: transparent; -webkit-text-stroke: 1px color-mix(in srgb, var(--ly-c) 70%, transparent); text-shadow: 0 0 0 transparent, 0 0 0 transparent, 0 0 0 transparent, 0 0 0 transparent; } }
@keyframes k-lyf-neon2 { from { color: transparent; -webkit-text-stroke: 1px color-mix(in srgb, var(--ly-c) 70%, transparent); text-shadow: 0 0 0 transparent, 0 0 0 transparent, 0 0 0 transparent, 0 0 0 transparent; } }

/* Rebote: every word jumps as it is sung */
.k-ls-bounce { --ly-fs: calc(28px * var(--ly-scale, 1)); }
.k-ls-bounce .k-mu-line { font-weight: 800; }
.k-ls-bounce.k-synced .k-mu-line { filter: none; transform: none; color: rgb(255 255 255 / .3); }
.k-ls-bounce.k-synced .k-mu-line.k-past { color: rgb(255 255 255 / .5); }
.k-ls-bounce.k-synced .k-mu-line.k-cur { color: var(--ly-c); text-shadow: none; }
.k-ls-bounce .k-mu-line.k-cur .k-ly-u { display: inline-block; white-space: pre; background: none; color: inherit; transform-origin: 50% 85%; animation-name: k-lyf-bounce; animation-duration: 640ms; animation-timing-function: ease-out; }
.k-ls-bounce .k-mu-line.k-cur.k-e1 .k-ly-u { animation-name: k-lyf-bounce2; }
@keyframes k-lyf-bounce { 0% { color: rgb(255 255 255 / .4); transform: none; } 28% { color: var(--ly-c); transform: translateY(-.2em) scale(1.09); } 62% { transform: translateY(.03em) scale(.99); } 100% { color: var(--ly-c); transform: none; } }
@keyframes k-lyf-bounce2 { 0% { color: rgb(255 255 255 / .4); transform: none; } 28% { color: var(--ly-c); transform: translateY(-.2em) scale(1.09); } 62% { transform: translateY(.03em) scale(.99); } 100% { color: var(--ly-c); transform: none; } }
.k-mu-provider { padding: 0 0 30px; font-size: 11px; color: rgb(255 255 255 / .35); }

.k-mu-list { height: 100%; overflow-y: auto; padding: 6px 18px 20px; }
.k-mu-label { padding: 14px 8px 8px; font-size: 10.5px; font-weight: 600; letter-spacing: .14em; text-transform: uppercase; color: rgb(255 255 255 / .45); }
.k-mu-row { display: flex; align-items: center; gap: 12px; padding: 7px 8px; border-radius: 10px; cursor: pointer; transition: background var(--mazs-dur-fast); }
.k-mu-row:hover { background: rgb(255 255 255 / .07); }
.k-mu-row.k-on { background: rgb(255 255 255 / .09); }
.k-mu-row img { width: 40px; height: 40px; border-radius: 7px; object-fit: cover; flex: none; }
.k-mu-row-text { flex: 1; min-width: 0; display: flex; flex-direction: column; }
.k-mu-row-title { font-size: 13.5px; font-weight: 550; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.k-mu-row.k-on .k-mu-row-title { color: var(--mazs-accent); }
.k-mu-row-sub { font-size: 12px; color: rgb(255 255 255 / .5); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.k-mu-row-dur { font-size: 11.5px; color: rgb(255 255 255 / .45); }

.k-mu-grid { height: 100%; overflow-y: auto; padding: 16px 22px 24px; display: grid; grid-template-columns: repeat(auto-fill, minmax(132px, 1fr)); gap: 18px 14px; align-content: start; }
.k-mu-tile { display: flex; flex-direction: column; gap: 6px; border: 0; background: none; text-align: left; cursor: pointer; min-width: 0; }
.k-mu-tile-art { position: relative; aspect-ratio: 1; border-radius: 10px; overflow: hidden; background: rgb(255 255 255 / .06); display: grid; place-items: center; color: rgb(255 255 255 / .4); box-shadow: 0 8px 24px rgb(0 0 0 / .3); transition: transform var(--mazs-dur) var(--mazs-ease); }
.k-mu-tile:hover .k-mu-tile-art { transform: translateY(-3px); }
.k-mu-tile-art img { width: 100%; height: 100%; object-fit: cover; }
.k-mu-tile-play { position: absolute; right: 8px; bottom: 8px; display: grid; place-items: center; width: 36px; height: 36px; border-radius: 50%; background: var(--mazs-accent); color: var(--mazs-on-accent); box-shadow: 0 6px 18px rgb(0 0 0 / .45); opacity: 0; transform: translateY(6px); transition: opacity var(--mazs-dur), transform var(--mazs-dur) var(--mazs-ease); }
.k-mu-tile-play svg { fill: currentColor; }
.k-mu-tile:hover .k-mu-tile-play { opacity: 1; transform: none; }
.k-mu-tile-name { font-size: 13px; font-weight: 600; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.k-mu-tile-sub { font-size: 11.5px; color: rgb(255 255 255 / .45); margin-top: -4px; }

.k-mu-connect { display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 12px; height: 100%; min-width: 0; box-sizing: border-box; overflow-y: auto; padding: 30px; text-align: center; animation: k-fade-up var(--mazs-dur-slow) var(--mazs-ease); }
.k-mu-connect h2 { margin: 6px 0 0; font-size: 20px; font-weight: 650; letter-spacing: -.01em; }
.k-mu-connect p { margin: 0; max-width: 420px; color: var(--mazs-text-2); font-size: 13.5px; line-height: 1.55; }
.k-mu-connect-icon { display: grid; place-items: center; width: 68px; height: 68px; border-radius: 22px; background: linear-gradient(140deg, rgb(var(--mazs-accent-rgb) / .3), rgb(var(--mazs-accent-rgb) / .06)); color: #fff; box-shadow: inset 0 0 0 1px rgb(255 255 255 / .1); }
.k-mu-connect-status { display: flex; align-items: center; gap: 8px; font-size: 12.5px; color: var(--mazs-text-2); }
.k-mu-connect-actions { display: flex; flex-wrap: wrap; justify-content: center; gap: 8px; max-width: 100%; margin-top: 6px; }
.k-mu-connect-ok { color: #6fd6a0 !important; }
.k-mu-log { max-width: 100%; max-height: 140px; overflow: auto; margin: 6px 0 0; padding: 10px 12px; border-radius: 10px; background: rgb(0 0 0 / .35); font: 11px/1.5 var(--mazs-font-mono); color: var(--mazs-text-2); text-align: left; white-space: pre-wrap; }

/* \u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550 wallpapers app \u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550 */

.k-wp { position: relative; display: flex; flex-direction: column; height: 100%; }
.k-wp-top { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; padding: 4px 16px 12px; }
.k-wp-url { flex: 1 1 220px; min-width: 0; display: flex; align-items: center; gap: 8px; height: 36px; padding: 0 4px 0 12px; border-radius: var(--mazs-radius-sm); background: rgb(0 0 0 / .25); box-shadow: inset 0 0 0 1px rgb(255 255 255 / .08); color: var(--mazs-text-3); transition: box-shadow var(--mazs-dur-fast); }
.k-wp-url:focus-within { box-shadow: inset 0 0 0 1px rgb(var(--mazs-accent-rgb) / .8), 0 0 0 3px rgb(var(--mazs-accent-rgb) / .18); }
.k-wp-banner { display: flex; align-items: center; gap: 10px; margin: 0 16px 12px; padding: 10px 12px; border-radius: 12px; background: var(--k-accent-soft); box-shadow: inset 0 0 0 1px rgb(var(--mazs-accent-rgb) / .25); font-size: 12.5px; animation: k-fade-up var(--mazs-dur) var(--mazs-ease); }
.k-wp-banner > span:first-of-type { flex: 1; }
.k-wp-banner.k-err { background: rgb(224 72 79 / .14); box-shadow: inset 0 0 0 1px rgb(224 72 79 / .3); }
.k-wp-pbar { width: 160px; height: 4px; border-radius: 99px; background: rgb(255 255 255 / .12); overflow: hidden; }
.k-wp-pbar > div { height: 100%; background: var(--mazs-accent); transition: width .4s var(--mazs-ease); }
.k-wp-errs { color: #ff8a8a; font-family: var(--mazs-font-mono); }
/* Wallpaper Engine panel (ui/apps/WallpaperEngine.tsx) */
.k-wp-grid { flex: 1; overflow-y: auto; padding: 2px 16px 16px; display: grid; grid-template-columns: repeat(auto-fill, minmax(190px, 1fr)); gap: 14px; align-content: start; }
.k-wp-tile { display: flex; flex-direction: column; gap: 7px; cursor: pointer; min-width: 0; animation: k-fade-up 500ms var(--mazs-ease) both; }
.k-wp-thumb { position: relative; aspect-ratio: 16 / 10; border-radius: 11px; background: #15171b center / cover; display: grid; place-items: center; box-shadow: 0 0 0 1px rgb(255 255 255 / .06), 0 8px 20px rgb(0 0 0 / .25); overflow: hidden; transition: transform var(--mazs-dur) var(--mazs-ease), box-shadow var(--mazs-dur) var(--mazs-ease); }
.k-wp-tile:hover .k-wp-thumb { transform: translateY(-2px); box-shadow: 0 0 0 1px rgb(255 255 255 / .14), 0 14px 30px rgb(0 0 0 / .35); }
.k-wp-tile.k-on .k-wp-thumb { box-shadow: 0 0 0 2px var(--mazs-accent), 0 14px 30px rgb(var(--mazs-accent-rgb) / .25); }
.k-wp-kind { position: absolute; left: 8px; bottom: 8px; display: flex; align-items: center; gap: 4px; padding: 2px 7px; border-radius: 99px; background: rgb(0 0 0 / .5); backdrop-filter: blur(6px); font-size: 9.5px; font-weight: 600; letter-spacing: .12em; }
.k-wp-active { position: absolute; left: 8px; top: 8px; display: grid; place-items: center; width: 22px; height: 22px; border-radius: 50%; background: var(--mazs-accent); color: var(--mazs-on-accent); box-shadow: 0 2px 8px rgb(0 0 0 / .4); animation: k-pop var(--mazs-dur) var(--mazs-ease-spring); }
.k-wp-actions { position: absolute; right: 6px; top: 6px; display: flex; gap: 2px; padding: 2px; border-radius: 999px; background: rgb(0 0 0 / .45); backdrop-filter: blur(8px); opacity: 0; transform: translateY(-4px); transition: opacity var(--mazs-dur-fast), transform var(--mazs-dur) var(--mazs-ease); }
.k-wp-tile:hover .k-wp-actions { opacity: 1; transform: none; }
.k-wp-actions .k-iconbtn { width: 26px; height: 26px; color: #fff; }
.k-wp-actions .k-iconbtn.k-star.k-active { color: #f5c451; }
.k-wp-info { display: flex; align-items: center; justify-content: space-between; gap: 8px; padding: 0 2px; }
.k-wp-name { font-size: 12.5px; font-weight: 550; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.k-wp-size { font-size: 11px; color: var(--mazs-text-3); flex: none; }
.k-wp-foot { display: flex; align-items: center; justify-content: space-between; height: 44px; padding: 0 16px; border-top: 1px solid var(--mazs-border); font-size: 12px; color: var(--mazs-text-2); flex: none; }
.k-wp-slide { display: flex; align-items: center; gap: 8px; }
.k-mini-select { height: 24px; padding: 0 6px; border: 0; border-radius: 6px; background: rgb(255 255 255 / .08); color: var(--mazs-text); font: inherit; font-size: 12px; outline: none; }
.k-mini-select option { background: #15171b; }
.k-wp-dropzone { position: absolute; inset: 8px; z-index: 10; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 12px; border-radius: 14px; border: 2px dashed rgb(var(--mazs-accent-rgb) / .7); background: rgb(var(--mazs-accent-rgb) / .1); backdrop-filter: blur(6px); color: #fff; font-size: 14px; font-weight: 600; opacity: 0; transform: scale(.98); pointer-events: none; transition: opacity var(--mazs-dur) var(--mazs-ease), transform var(--mazs-dur) var(--mazs-ease); }
.k-wp.k-drag .k-wp-dropzone { opacity: 1; transform: none; }

/* \u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550 settings app \u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550 */

.k-set { display: grid; grid-template-columns: 216px 1fr; }
.k-set-nav { display: flex; flex-direction: column; gap: 2px; padding: 4px 10px 14px 12px; overflow-y: auto; border-right: 1px solid var(--mazs-border); }
.k-set-tab { display: flex; align-items: center; gap: 11px; height: 36px; padding: 0 11px; border: 0; border-radius: 10px; background: none; color: var(--mazs-text-2) !important; font-size: 13px; font-weight: 500; text-align: left; cursor: pointer; transition: background var(--mazs-dur-fast), color var(--mazs-dur-fast); }
.k-set-tab:hover { background: var(--k-hover); color: var(--mazs-text) !important; }
.k-set-tab.k-on { background: var(--k-accent-soft); color: var(--mazs-text) !important; box-shadow: inset 0 0 0 1px rgb(var(--mazs-accent-rgb) / .18); }
.k-set-tab.k-on .k-icon { color: var(--mazs-accent); }
.k-set-sep { height: 1px; margin: 8px 10px; background: var(--mazs-border); }
.k-set-main { overflow-y: auto; min-width: 0; }
.k-set-page { max-width: 760px; padding: 6px 34px 40px; animation: k-page 420ms var(--mazs-ease); }
@keyframes k-page { from { opacity: 0; transform: translateY(10px); } }
.k-set-title { margin: 0 0 18px; font-size: 26px; font-weight: 300; letter-spacing: -.01em; }
.k-set-group { margin-bottom: 22px; }
.k-set-gtitle { margin: 0 0 8px 4px; font-size: 10.5px; font-weight: 600; letter-spacing: .14em; text-transform: uppercase; color: var(--mazs-text-3); }
.k-set-ghint { margin: 8px 4px 0; font-size: 12px; color: var(--mazs-text-3); line-height: 1.5; }
.k-set-card { border-radius: calc(var(--mazs-radius) - 2px); background: rgb(255 255 255 / .035); box-shadow: inset 0 0 0 1px rgb(255 255 255 / .055); overflow: hidden; }
.k-set-card > .k-code { border-radius: 0; box-shadow: none; background: rgb(0 0 0 / .2); }
.k-set-row { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 10px 18px; min-height: 56px; padding: 10px 16px; }
.k-set-row + .k-set-row { border-top: 1px solid rgb(255 255 255 / .045); }
/* an option the launcher jumped to: a soft accent glow that breathes twice and fades */
.k-set-flash { position: relative; border-radius: calc(var(--mazs-radius) - 4px); animation: k-set-flash 2.2s cubic-bezier(.3, 0, .2, 1) both; }
@keyframes k-set-flash {
    0% { background: rgb(var(--mazs-accent-rgb) / 0); box-shadow: inset 0 0 0 1px rgb(var(--mazs-accent-rgb) / 0); }
    18%, 46% { background: rgb(var(--mazs-accent-rgb) / .16); box-shadow: inset 0 0 0 1px rgb(var(--mazs-accent-rgb) / .55), 0 0 22px rgb(var(--mazs-accent-rgb) / .18); }
    32% { background: rgb(var(--mazs-accent-rgb) / .09); box-shadow: inset 0 0 0 1px rgb(var(--mazs-accent-rgb) / .3); }
    100% { background: rgb(var(--mazs-accent-rgb) / 0); box-shadow: inset 0 0 0 1px rgb(var(--mazs-accent-rgb) / 0); }
}
.k-set-row.k-stack { flex-direction: column; align-items: stretch; gap: 12px; }
/* in a column the label's 200px flex-basis would become its HEIGHT (big empty gap) */
.k-set-row.k-stack .k-set-label { flex: none; }
.k-set-label { display: flex; flex-direction: column; gap: 3px; min-width: 0; flex: 1 1 200px; }
.k-set-label > span { font-size: 13.5px; font-weight: 500; }
.k-set-label small { font-size: 12px; color: var(--mazs-text-3); line-height: 1.4; word-break: break-word; }
.k-set-ctrl { display: flex; align-items: center; gap: 8px; flex: 0 1 auto; min-width: 0; max-width: 100%; margin-left: auto; }
.k-set-row.k-stack .k-set-ctrl { flex-direction: column; align-items: stretch; }
/* full-width controls (tile pickers, pictures, gradients) */
.k-set-row.k-wide .k-set-ctrl { width: 100%; margin-left: 0; }
.k-set-preview { position: relative; height: 200px; margin-bottom: 22px; border-radius: var(--mazs-radius); background: #15171b center / cover; box-shadow: 0 0 0 1px rgb(255 255 255 / .08), 0 14px 40px rgb(0 0 0 / .3); overflow: hidden; cursor: pointer; }
.k-set-preview::after { content: ""; position: absolute; inset: 0; background: radial-gradient(120% 90% at 50% 50%, transparent 40%, rgb(0 0 0 / .5)); }
.k-set-preview-inner { position: absolute; inset: 0; z-index: 1; }
.k-set-preview .k-hero { top: 50%; }
.k-city { position: relative; display: flex; flex-direction: column; gap: 6px; }
.k-city-res { display: flex; flex-direction: column; padding: 4px; border-radius: 10px; background: rgb(0 0 0 / .25); box-shadow: inset 0 0 0 1px rgb(255 255 255 / .06); }
.k-flash { position: sticky; bottom: 16px; margin: 0 auto; width: fit-content; padding: 9px 16px; border-radius: 999px; background: var(--mazs-accent); color: var(--mazs-on-accent); font-size: 13px; font-weight: 600; box-shadow: 0 10px 30px rgb(0 0 0 / .4); animation: k-fade-up var(--mazs-dur) var(--mazs-ease); }
.k-about-hero { display: flex; align-items: center; gap: 18px; margin-bottom: 24px; padding: 22px; border-radius: var(--mazs-radius); background: linear-gradient(135deg, rgb(var(--mazs-accent-rgb) / .18), rgb(255 255 255 / .02)); box-shadow: inset 0 0 0 1px rgb(255 255 255 / .07); }
.k-about-mark { display: grid; place-items: center; width: 70px; height: 70px; border-radius: 20px; background: rgb(0 0 0 / .3); box-shadow: inset 0 0 0 1px rgb(255 255 255 / .08); }
.k-about-name { font-size: 22px; font-weight: 300; letter-spacing: .2em; text-transform: uppercase; }
.k-about-ver { margin-top: 4px; font-size: 12px; color: var(--mazs-text-2); }
.k-credits { display: grid; grid-template-columns: repeat(auto-fill, minmax(200px, 1fr)); gap: 1px; background: rgb(255 255 255 / .04); }
.k-credit { display: flex; flex-direction: column; gap: 2px; padding: 10px 14px; border: 0; background: rgb(15 16 19 / .6); text-align: left; cursor: pointer; transition: background var(--mazs-dur-fast); }
.k-credit:hover { background: rgb(255 255 255 / .05); }
.k-credit-name { font-size: 12.5px; font-weight: 600; }
.k-credit-by { font-size: 11px; color: var(--mazs-text-3); }

.k-mat-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(118px, 1fr)); gap: 10px; padding: 14px; }
.k-mat { display: flex; flex-direction: column; gap: 8px; padding: 0; border: 0; background: none; cursor: pointer; text-align: left; }
.k-mat-preview { position: relative; display: block; height: 78px; border-radius: 12px; overflow: hidden; background: linear-gradient(135deg, #3b4a5e, #11151b) center / cover; box-shadow: 0 0 0 1px rgb(255 255 255 / .08); transition: box-shadow var(--mazs-dur-fast) var(--mazs-ease), transform var(--mazs-dur) var(--mazs-ease); }
.k-mat:hover .k-mat-preview { transform: translateY(-2px); }
.k-mat.k-on .k-mat-preview { box-shadow: 0 0 0 2px var(--mazs-accent), 0 8px 24px rgb(var(--mazs-accent-rgb) / .25); }
.k-mat-glass { position: absolute; inset: 14px 14px 0 14px; border-radius: 9px 9px 0 0; overflow: hidden; }
.k-mat-sheen { position: absolute; inset: 0; background: linear-gradient(135deg, rgb(255 255 255 / .6), transparent 45%); }
.k-mat-noise { position: absolute; inset: 0; background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='120'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='.5'/%3E%3C/svg%3E"); mix-blend-mode: overlay; }
.k-mat-name { font-size: 12.5px; font-weight: 550; color: var(--mazs-text-2); padding-left: 2px; }
.k-mat.k-on .k-mat-name { color: var(--mazs-text); }
.k-mu-connect-hint { font-size: 12px !important; color: var(--mazs-text-3) !important; max-width: 380px; }

/* \u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550 onboarding \u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550 */

.k-ob {
    position: fixed;
    inset: 0;
    z-index: 100;
    display: grid;
    place-items: center;
    background: rgb(4 5 6 / .5);
    backdrop-filter: blur(6px);
    opacity: 0;
    transition: opacity 600ms var(--mazs-ease);
}
.k-ob.k-in { opacity: 1; }
.k-ob-card {
    width: min(560px, 92vw);
    min-height: 470px;
    display: flex;
    flex-direction: column;
    border-radius: 26px;
    background: var(--k-glass-strong);
    backdrop-filter: blur(30px) saturate(1.4);
    box-shadow: 0 40px 120px rgb(0 0 0 / .6), 0 0 0 1px var(--mazs-border-strong), var(--k-highlight);
    overflow: hidden;
    transform: translateY(18px) scale(.97);
    transition: transform 800ms var(--mazs-ease);
}
.k-ob.k-in .k-ob-card { transform: none; }
.k-ob-body { flex: 1; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 14px; padding: 40px 44px 20px; text-align: center; }
.k-ob-body.k-from-right { animation: k-ob-r 520ms var(--mazs-ease); }
.k-ob-body.k-from-left { animation: k-ob-l 520ms var(--mazs-ease); }
@keyframes k-ob-r { from { opacity: 0; transform: translateX(26px); filter: blur(3px); } }
@keyframes k-ob-l { from { opacity: 0; transform: translateX(-26px); filter: blur(3px); } }
.k-ob h1 { margin: 4px 0 0; font-size: 26px; font-weight: 300; letter-spacing: -.01em; }
.k-ob p { margin: 0; max-width: 420px; color: var(--mazs-text-2); font-size: 14px; line-height: 1.6; }
.k-ob-small { font-size: 12px !important; color: var(--mazs-text-3) !important; }
.k-ob-clock { position: relative; height: 110px; width: 100%; }
.k-ob-clock .k-hero { top: 50%; color: #fff; }
.k-ob-icon { display: grid; place-items: center; width: 64px; height: 64px; border-radius: 20px; background: linear-gradient(140deg, rgb(var(--mazs-accent-rgb) / .35), rgb(var(--mazs-accent-rgb) / .08)); box-shadow: inset 0 0 0 1px rgb(255 255 255 / .1), 0 10px 30px rgb(var(--mazs-accent-rgb) / .2); }
.k-ob-progress { display: flex; align-items: center; gap: 12px; width: 300px; font-size: 12px; color: var(--mazs-text-2); }
.k-ob-pbar { flex: 1; height: 5px; border-radius: 99px; background: rgb(255 255 255 / .1); overflow: hidden; }
.k-ob-pbar > div { height: 100%; background: var(--mazs-accent); transition: width .5s var(--mazs-ease); }
.k-ob-ok { display: flex; align-items: center; gap: 8px; color: #6fd6a0; font-size: 14px; font-weight: 500; }
.k-ob-swatches { display: flex; flex-wrap: wrap; justify-content: center; gap: 10px; max-width: 360px; }
.k-ob-row { display: flex; align-items: center; justify-content: space-between; gap: 16px; width: 100%; max-width: 420px; font-size: 13px; color: var(--mazs-text-2); }
.k-ob-keys { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; width: 100%; }
.k-ob-key { display: flex; align-items: center; justify-content: space-between; gap: 10px; padding: 10px 12px; border-radius: 12px; background: rgb(255 255 255 / .04); box-shadow: inset 0 0 0 1px rgb(255 255 255 / .05); font-size: 12.5px; text-align: left; }
.k-ob-nav { display: flex; align-items: center; justify-content: space-between; padding: 16px 20px; border-top: 1px solid var(--mazs-border); }
.k-ob-skip { border: 0; background: none; color: var(--mazs-text-3) !important; font-size: 12.5px; cursor: pointer; }
.k-ob-skip:hover { color: var(--mazs-text) !important; }
.k-ob-dots { display: flex; gap: 6px; }
.k-ob-dots i { width: 6px; height: 6px; border-radius: 99px; background: rgb(255 255 255 / .2); transition: width var(--mazs-dur) var(--mazs-ease), background var(--mazs-dur); }
.k-ob-dots i.k-on { width: 20px; background: var(--mazs-accent); }

/* \u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550 toasts \u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550 */

.k-toasts { position: fixed; right: 18px; bottom: 18px; z-index: 60; display: flex; flex-direction: column; gap: 8px; pointer-events: none !important; }
.k-toast {
    pointer-events: auto;
    display: flex;
    align-items: center;
    gap: 12px;
    width: 340px;
    padding: 12px 12px 12px 14px;
    border-radius: 16px;
    background: var(--k-glass-strong);
    backdrop-filter: var(--k-backdrop);
    box-shadow: var(--mazs-shadow), 0 0 0 1px var(--mazs-border-strong), var(--k-highlight);
    opacity: 0;
    transform: translateX(24px) scale(.98);
    transition: opacity var(--mazs-dur) var(--mazs-ease), transform var(--mazs-dur-slow) var(--mazs-ease-spring);
}
.k-toast.k-in { opacity: 1; transform: none; }
.k-toast.k-click { cursor: pointer; }
.k-toast-img { width: 36px; height: 36px; border-radius: 10px; object-fit: cover; flex: none; }
.k-toast-ico { display: grid; place-items: center; width: 36px; height: 36px; border-radius: 11px; background: var(--k-accent-soft); color: var(--mazs-accent); flex: none; }
.k-toast-text { flex: 1; min-width: 0; }
.k-toast-title { font-size: 13px; font-weight: 600; }
.k-toast-body { margin-top: 2px; font-size: 12px; color: var(--mazs-text-2); line-height: 1.4; }
.k-toast-x { display: grid; place-items: center; width: 24px; height: 24px; border: 0; border-radius: 7px; background: none; color: var(--mazs-text-3); cursor: pointer; }
.k-toast-x:hover { background: var(--k-hover); color: var(--mazs-text); }

/* \u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550 media controls \u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550 */
/* ui/MediaControls.tsx: filled glyphs, play/pause morph, skip swoosh, heart pop, spring press, ring.
   Only transform/opacity move (a tiny blur on swapped icons); the one-shot effects are WAAPI. */

:where(:root) {
    --k-spring: cubic-bezier(.34, 1.3, .64, 1);
    --k-spring-dur: 500ms;
    --k-press-ease: cubic-bezier(.25, .8, .35, 1);
}
@supports (transition-timing-function: linear(0, 1)) {
    /* a real damped spring (\u03B6 \u2248 .65, ~7 % overshoot), sampled \u2014 same curve as MediaControls.tsx */
    :where(:root) { --k-spring: linear(0, .016 2.8%, .07 6.1%, .174 10.3%, .441 18.85%, .658 26.05%, .801 31.8%, .908 37.35%, .986 43.1%, 1.039 49.45%, 1.067 56.95%, 1.065 67.3%, 1.006 99.3%, 1); }
}

/* press physics: quick press-in, spring release with a slight overshoot, a subtle hover lift.
   The doubled class and \`transform: none\` win over each site's \`:active { transform: scale(.9) }\`;
   the motion itself uses the individual \`scale\` / \`translate\` properties. */
.k-mbtn.k-mbtn, .k-mpress.k-mpress {
    transform: none !important;
    transition:
        scale var(--k-spring-dur) var(--k-spring),
        translate var(--k-spring-dur) var(--k-spring),
        background-color var(--mazs-dur-fast) var(--mazs-ease),
        color var(--mazs-dur) var(--mazs-ease),
        box-shadow var(--mazs-dur) var(--mazs-ease),
        opacity var(--mazs-dur-fast) var(--mazs-ease);
}
.k-mbtn.k-mbtn { position: relative; }
.k-mbtn.k-mbtn:hover { scale: 1.06; translate: 0 -1px; }
.k-mbtn.k-mbtn:active, .k-mbtn.k-mbtn[data-press], .k-mpress.k-mpress:active, .k-mpress.k-mpress[data-press] {
    transition:
        scale 110ms var(--k-press-ease),
        translate 110ms var(--k-press-ease),
        background-color var(--mazs-dur-fast) var(--mazs-ease),
        color var(--mazs-dur) var(--mazs-ease),
        box-shadow var(--mazs-dur) var(--mazs-ease),
        opacity var(--mazs-dur-fast) var(--mazs-ease);
}
.k-mbtn.k-mbtn:active, .k-mbtn.k-mbtn[data-press] { scale: .86; translate: 0 0; }
.k-mpress.k-mpress:active, .k-mpress.k-mpress[data-press] { scale: .965; }
/* the soft ring a click sends out (animated from JS; colour: --k-mring, else the glyph's colour) */
.k-mbtn::after {
    content: "";
    position: absolute;
    inset: -1px;
    border: 1.5px solid var(--k-mring, currentColor);
    border-radius: inherit;
    opacity: 0;
    pointer-events: none;
}
.k-mbtn-play { --k-mring: rgb(255 255 255 / .9); }

/* glyphs: filled shapes with rounded corners (fill only: no lighter rim with translucent colours) */
.k-mglyph { display: block; flex: none; overflow: visible; }
.k-mg-a, .k-mg-b, .k-mg-s { transform-box: fill-box; transform-origin: center; }
/* play \u21C4 pause: crossfade + scale + a little rotation on the spring */
.k-mg-a, .k-mg-b { transition: transform 460ms var(--k-spring), opacity 190ms var(--mazs-ease); }
.k-mg-b { opacity: 0; transform: scale(.3) rotate(-60deg); }
.k-mg-pp.k-on .k-mg-a { opacity: 0; transform: scale(.3) rotate(60deg); }
.k-mg-pp.k-on .k-mg-b { opacity: 1; transform: none; }
/* skip: at rest one path draws both triangles; the swoosh moves the separate copies, and a third
   triangle waits, invisible, in the back slot */
.k-mg-s1 { opacity: 0; }
.k-mg-s0 { opacity: 0; transform: scale(0); }
/* heart: outline \u2192 filled */
.k-mg-hp { fill-opacity: 0; transition: fill-opacity 220ms var(--mazs-ease); }
.k-mg-heart.k-on .k-mg-hp { fill-opacity: 1; }
/* the burst of dots around a heart that has just been liked (animated from JS) */
.k-mlike::before {
    --k-b1: currentColor;
    --k-b2: color-mix(in srgb, currentColor 45%, #ffd6b0);
    content: "";
    position: absolute;
    inset: -8px;
    border-radius: 50%;
    opacity: 0;
    pointer-events: none;
    background:
        radial-gradient(circle at 50% 5%, var(--k-b1) 1.7px, transparent 2.4px),
        radial-gradient(circle at 89% 27.5%, var(--k-b2) 1.7px, transparent 2.4px),
        radial-gradient(circle at 89% 72.5%, var(--k-b1) 1.7px, transparent 2.4px),
        radial-gradient(circle at 50% 95%, var(--k-b2) 1.7px, transparent 2.4px),
        radial-gradient(circle at 11% 72.5%, var(--k-b1) 1.7px, transparent 2.4px),
        radial-gradient(circle at 11% 27.5%, var(--k-b2) 1.7px, transparent 2.4px);
}

/* shuffle / repeat: the icon pops on a change, a dot under it says "on" */
.k-mdot {
    position: absolute;
    left: 50%;
    top: calc(50% + var(--k-is, 16px) / 2 + 2px);
    width: 4px;
    height: 4px;
    margin-left: -2px;
    border-radius: 50%;
    background: currentColor;
    opacity: 0;
    scale: 0;
    pointer-events: none;
    transition: scale 420ms var(--k-spring), opacity 180ms var(--mazs-ease);
}
.k-mmode.k-active .k-mdot { opacity: 1; scale: 1; }
@keyframes k-mpop { 0% { scale: .55; opacity: .35; } 55% { scale: 1.16; opacity: 1; } 100% { scale: 1; } }
.k-mpop { animation: k-mpop 440ms var(--mazs-ease) backwards; }
/* an icon swapped for another (mic \u2192 mic-off\u2026): it focuses in with a small overshoot */
@keyframes k-mswap { 0% { scale: .45; opacity: 0; filter: blur(2px); } 60% { scale: 1.12; opacity: 1; filter: blur(0); } 100% { scale: 1; } }
.k-mswap { animation: k-mswap 440ms var(--mazs-ease) backwards; }

/* a new song: its title, artist (and album) slide up into place, a beat apart */
@keyframes k-mtrack-in { from { opacity: 0; translate: 0 7px; } }
.k-mtrack-in { animation: k-mtrack-in 420ms var(--mazs-ease) backwards; }
.k-mtrack-d1 { animation-delay: 50ms; }
.k-mtrack-d2 { animation-delay: 100ms; }

/* per-site fit */
.k-isl-dash-ctrls .k-mbtn { width: 30px; padding: 0; }
/* the white play button stays white on hover (\`.k-mini-ctrls button:hover\` used to grey it) */
.k-mini-ctrls .k-mbtn-play.k-mini-play { background: #fff; }

/* \u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550 global modes \u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550 */

/* performance: windows and panels use the pre-blurred wallpaper ("mica") instead of a live backdrop
   blur, unless "Desenfoque en vivo" is on. Re-blurring the screen behind a window on every change was
   the main GPU cost of opening / clicking things in MazsOS. */
html:not(.mazs-livefx) :is(.k-win, .k-nc, .k-menu, .k-cc, .k-lr, .k-toast, .k-mini) {
    -webkit-backdrop-filter: none !important;
    backdrop-filter: none !important;
    background-image: linear-gradient(var(--k-glass-strong), var(--k-glass-strong)), var(--mazs-glass-img, none) !important;
    background-origin: border-box, padding-box !important;
    background-size: 100% 100%, cover !important;
    background-position: 0 0, center !important;
    background-repeat: no-repeat !important;
    background-attachment: scroll, fixed !important;
}
/* \u2026lined up by its resting position instead of \`fixed\` (core/glassAlign.ts): a fixed picture is frozen by
   the compositor during the open animation and repainted in place at the end \u2014 the "cut". This one moves
   with the panel and is already in place when it lands. */
html:not(.mazs-livefx) :is(.k-win, .k-nc, .k-cc, .k-lr, .k-toast, .k-mini)[data-galign] {
    background-size: 100% 100%, 100vw 100vh !important;
    background-position: 0 0, calc(var(--k-gx, 0px) * -1) calc(var(--k-gy, 0px) * -1) !important;
    background-attachment: scroll, scroll !important;
}
/* Desktop widgets (Ajustes \u2192 Escritorio \u2192 Widgets): a tint over the wallpaper itself (default: dark and
   see-through, no blur), a real blur, or solid. They never use a "still" copy of the wallpaper, so they
   follow every wallpaper change animation as it plays, with no cut at the end. */
html :is(.k-lw, .k-lock-actions, .k-lock-note),
html.mazs-desktop-open .k-mini {
    background-image: none !important;
    background-color: var(--k-dw-bg, rgb(10 11 13 / .42)) !important;
    -webkit-backdrop-filter: var(--k-dw-filter, none) !important;
    backdrop-filter: var(--k-dw-filter, none) !important;
}
/* "Imagen": each widget shows the chosen wallpaper itself, sharp and cropped to its own box (not the
   see-through view of the screen), under the tint. A new wallpaper crossfades in. */
html.mazs-dw-image :is(.k-lw, .k-lock-actions, .k-lock-note),
html.mazs-dw-image.mazs-desktop-open .k-mini {
    /* the picture alone in background-image (a single image crossfades when it changes; a list with a
       gradient doesn't), the tint on top as an inset shadow */
    background-color: rgb(10 11 13 / .5) !important;
    background-image: var(--k-dw-wall, none) !important;
    background-size: cover !important;
    background-position: center !important;
    background-repeat: no-repeat !important;
    background-attachment: scroll !important;
    -webkit-backdrop-filter: none !important;
    backdrop-filter: none !important;
}
html.mazs-dw-image :is(.k-lw, .k-lock-actions, .k-lock-note) {
    box-shadow: inset 0 0 0 100vmax var(--k-dw-bg), var(--k-dw-ring, 0 0 0 1px rgb(255 255 255 / .09)), 0 12px 40px rgb(0 0 0 / .22) !important;
}
html.mazs-dw-image.mazs-desktop-open .k-mini {
    box-shadow: inset 0 0 0 100vmax var(--k-dw-bg), 0 18px 50px rgb(0 0 0 / .5), 0 0 0 1px rgb(255 255 255 / .1) !important;
}
html.mazs-dw-image :is(.k-lw, .k-lock-actions) { transition: background-image .9s var(--mazs-ease); }
html.mazs-dw-image .k-lock-note { transition: transform var(--mazs-dur) var(--mazs-ease-spring), background-image .9s var(--mazs-ease); }
html.mazs-dw-image.mazs-desktop-open .k-mini { transition: opacity var(--mazs-dur) var(--mazs-ease), transform var(--mazs-dur-slow) var(--mazs-ease-spring), box-shadow var(--mazs-dur), background-image .9s var(--mazs-ease); }
/* a picture behind the text: a soft shadow keeps titles, details and icons readable on bright wallpapers */
html.mazs-dw-image :is(.k-lw, .k-lock-actions, .k-lock-note) { text-shadow: 0 1px 2px rgb(0 0 0 / .5), 0 0 8px rgb(0 0 0 / .25); }
html.mazs-dw-image :is(.k-lw, .k-lock-actions) :is(.k-lw-dim, .k-lw-sub) { color: rgb(255 255 255 / .82); }
html.mazs-dw-image :is(.k-lw, .k-lock-actions) svg { filter: drop-shadow(0 1px 1.5px rgb(0 0 0 / .45)); }
html :is(.k-lw, .k-lock-actions, .k-lock-note) {
    border-radius: var(--k-dw-r, 18px) !important;
    box-shadow: var(--k-dw-ring, 0 0 0 1px rgb(255 255 255 / .09)), 0 12px 40px rgb(0 0 0 / .22) !important;
}
.k-dwp { position: relative; height: 132px; margin: 4px 0 6px; border-radius: 14px; overflow: hidden; background: #111 center / cover no-repeat; box-shadow: inset 0 0 0 1px rgb(255 255 255 / .06); }
.k-dwp-row { position: absolute; left: 50%; bottom: 18px; translate: -50% 0; display: flex; align-items: center; gap: 10px; }
.k-dwp .k-lw-music { width: 260px; }
.k-dwp .k-lw-art { width: 42px; height: 42px; border-radius: 10px; }
.k-dwp .k-lw-pill { white-space: nowrap; }
.k-dwp-corner { position: absolute; right: 14px; bottom: 18px; display: flex; gap: 6px; padding: 7px 9px; color: var(--mazs-text-2); }
/* Discord drawing without the graphics card (hardware acceleration off): keep only the cheap stuff */
html.mazs-softgpu #mazs-root *, html.mazs-softgpu #mazs-bar *, html.mazs-softgpu #mazs-desktop * { backdrop-filter: none !important; }
html.mazs-softgpu .k-wall-grain, html.mazs-softgpu .k-mu-bg-aurora { display: none !important; }
/* without a graphics card every filter is redone by the CPU on every frame: the island keeps its shape,
   not its soft shadow (it cost more than all of Discord's own drawing while scrolling) */
html.mazs-softgpu .k-isl-wrap, html.mazs-softgpu.mazs-ambilight .k-isl-wrap { filter: none; }
html.mazs-softgpu.mazs-desktop-open .k-bar > :is(.k-bar-left, .k-bar-right) { filter: none; }
html.mazs-noblur #mazs-root *, html.mazs-noblur #mazs-bar * { backdrop-filter: none !important; }
html.mazs-noblur .k-win, html.mazs-noblur .k-cc, html.mazs-noblur .k-lr, html.mazs-noblur .k-menu, html.mazs-noblur .k-toast, html.mazs-noblur .k-ob-card { background: var(--k-glass-solid); }

html.mazs-reduce-motion #mazs-root *, html.mazs-reduce-motion #mazs-bar *, html.mazs-reduce-motion #mazs-desktop * {
    animation-duration: 1ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 1ms !important;
}
html.mazs-reduce-motion .k-mazstext.k-draw path { stroke-dashoffset: 0; }

/* boot: the OS fades up out of the mist */
html.mazs-booting #mazs-desktop { animation: k-boot-wall 1400ms var(--mazs-ease) both; }
html.mazs-booting #mazs-bar { animation: k-boot-bar 900ms var(--mazs-ease) both 500ms; }
@keyframes k-boot-wall { from { opacity: 0; filter: blur(30px); transform: scale(1.06); } }
html.mazs-booting:not(.mazs-wallzoom) #mazs-desktop { animation-name: k-boot-wall-flat; }
@keyframes k-boot-wall-flat { from { opacity: 0; filter: blur(30px); } }
@keyframes k-boot-bar { from { opacity: 0; transform: translateY(-10px); } }

/* \u2500\u2500 performance diagnostic (Ajustes \u2192 Rendimiento) \u2500\u2500 */
.k-diag-progress { display: flex; align-items: center; gap: 10px; padding: 12px 14px; font-size: 13px; color: var(--mazs-text-2); }
.k-diag-ask { display: flex; flex-direction: column; gap: 6px; padding: 14px; margin: 4px 0; border-radius: var(--mazs-radius-sm); background: rgb(var(--mazs-accent-rgb) / .1); box-shadow: inset 0 0 0 1px rgb(var(--mazs-accent-rgb) / .28); font-size: 13px; }
.k-diag-ask span { color: var(--mazs-text-2); line-height: 1.45; }
.k-diag-actions { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 8px; }
.k-diag-result { display: flex; flex-direction: column; gap: 2px; }
.k-diag-head { display: flex; align-items: center; justify-content: space-between; gap: 10px; padding: 6px 2px 8px; }
.k-diag-num { font-variant-numeric: tabular-nums; font-weight: 600; font-size: 13px; white-space: nowrap; }
.k-diag-note { display: flex; align-items: flex-start; gap: 8px; padding: 7px 4px; font-size: 12.5px; line-height: 1.45; color: var(--mazs-text-2); }
.k-diag-note .k-icon { flex: none; margin-top: 2px; color: var(--mazs-accent); }
.k-diag-note.k-ok .k-icon { color: #43c483; }
.k-pill-status.k-warn i { background: #e8b45a; box-shadow: 0 0 0 3px rgb(232 180 90 / .2); }
.k-diag-float { position: fixed; z-index: 99999; left: 50%; top: 56px; translate: -50% 0; padding: 9px 16px; border-radius: 999px; background: rgb(var(--mazs-accent-rgb)); color: var(--mazs-on-accent); font-size: 13px; font-weight: 600; box-shadow: 0 10px 30px rgb(0 0 0 / .35); pointer-events: none; }
html.mazs-diag-hover .k-win { opacity: .1 !important; pointer-events: none !important; transition: opacity .2s; }
.k-upd-notes { padding: 4px 14px 12px; font-size: 12.5px; line-height: 1.5; color: var(--mazs-text-2); white-space: pre-line; }

/* \u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550 island lyrics (Ajustes \u2192 M\xFAsica \u2192 Letra en la isla) \u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550 */
/* Two copies of the line: a dim one (.k-ily-base) and a lit one whose words carry their own fill
   (colour / gradient / picture clipped to the letters, continuous thanks to --x / --lw measured once
   per line) and are revealed by an animated mask. Progress = CSS animations, never JavaScript. */
.k-ily { --ily-paint: linear-gradient(var(--ily-c1), var(--ily-c1)); display: inline-flex; align-items: center; gap: 8px; min-width: 0; font-size: var(--ily-size, 12.5px); font-weight: var(--ily-weight, 650); letter-spacing: -.005em; line-height: 1.3; color: #fff; }
.k-ily-grad { --ily-paint: linear-gradient(90deg, var(--ily-c1), var(--ily-c2) 50%, var(--ily-c1)); }
/* a picture never gets too dark to read: it is screened over a mid grey (dark parts lift, colours stay) */
.k-ily-img { --ily-paint: var(--ily-img), linear-gradient(#5c5c5c, #5c5c5c); }
.k-ily-click { cursor: pointer; }
.k-ily-art { width: 16px; height: 16px; border-radius: 4px; object-fit: cover; flex: none; box-shadow: 0 0 0 1px rgb(255 255 255 / .12); }
.k-ily-stage { display: inline-grid; min-width: 0; max-width: calc(var(--ily-max, 460px) + 24px); overflow: hidden; padding: 8px 12px; margin: -8px -12px; }
.k-ily-clip { -webkit-mask-image: linear-gradient(90deg, transparent 4px, #000 22px, #000 calc(100% - 30px), transparent calc(100% - 6px)); }
.k-ily-line { grid-area: 1 / 1; display: block; white-space: nowrap; }
.k-ily-track { display: inline-grid; vertical-align: top; }
.k-ily-base, .k-ily-lit { grid-area: 1 / 1; }
.k-ily-base { color: rgb(255 255 255 / .38); }
.k-ily-m-line .k-ily-base { visibility: hidden; }
/* over a picture / colour fill the not-yet-sung words need more presence (and a soft shadow) */
.k-isl-filled .k-ily-base { color: rgb(255 255 255 / .55); text-shadow: 0 1px 6px rgb(0 0 0 / .4); }
.k-ily-lit { position: relative; }
.k-ily-u {
    color: transparent;
    -webkit-background-clip: text;
    background-clip: text;
    background-image: var(--ily-paint);
    background-repeat: no-repeat;
    background-size: 100% 100%;
    animation: var(--ily-sw, none), var(--ily-sh, none);
}
.k-ily-grad .k-ily-u { background-repeat: repeat-x; background-size: calc(var(--lw, 160) * 2px) 100%; background-position: calc(var(--x, 0) * -1px) 0; }
.k-ily-img .k-ily-u { background-size: calc(var(--lw, 160) * 1.5px) auto, 100% 100%; background-position: calc(var(--x, 0) * -1px) 50%, 0 0; background-blend-mode: screen; }
/* "Brillo animado": the gradient flows / the picture pans slowly through the letters */
.k-ily-shim.k-ily-grad .k-ily-u { --ily-sh: k-ily-flow 6s linear infinite; }
.k-ily-shim.k-ily-img .k-ily-u { --ily-sh: k-ily-pan 12s ease-in-out infinite alternate; }
@keyframes k-ily-flow { to { background-position-x: calc(var(--x, 0) * -1px - var(--lw, 160) * 2px); } }
@keyframes k-ily-pan { to { background-position-x: calc(var(--x, 0) * -1px - var(--lw, 160) * .5px); } }
/* karaoke: every word / letter is uncovered while it is sung */
.k-ily-m-word .k-ily-u, .k-ily-m-char .k-ily-u {
    -webkit-mask-image: linear-gradient(90deg, #000 40%, transparent 60%);
    -webkit-mask-size: 250% 100%;
    -webkit-mask-repeat: no-repeat;
    -webkit-mask-position: 100% 0;
    --ily-sw: k-ily-sweep calc(var(--w) * var(--ily-k, 1) * var(--ld, 1000) * 1ms) linear calc((var(--a) * var(--ld, 1000) - var(--le, 0)) * 1ms) both;
}
.k-ily-m-char { --ily-k: 2.4; }
@keyframes k-ily-sweep { from { -webkit-mask-position: 100% 0; } to { -webkit-mask-position: 0 0; } }
.k-ily-glow .k-ily-lit { filter: drop-shadow(0 0 3px color-mix(in srgb, var(--ily-c1) 80%, transparent)) drop-shadow(0 0 9px color-mix(in srgb, var(--ily-c2) 50%, transparent)); }
/* a line too long for the island glides along while it is sung */
.k-ily-long .k-ily-track { animation: k-ily-scroll calc(var(--ld, 3000) * 1ms + 700ms) cubic-bezier(.45, 0, .35, 1) calc(var(--le, 0) * -1ms) both; }
@keyframes k-ily-scroll { 0%, 16% { transform: none; } 94%, 100% { transform: translateX(calc(var(--ov, 0) * -1px)); } }
.k-ily-paused .k-ily-u, .k-ily-paused .k-ily-track { animation-play-state: paused; }
/* the line change ("Animaci\xF3n al cambiar de frase") */
.k-ily-in { animation: k-ily-in-slide 480ms var(--mazs-ease) both; }
.k-ily-out { animation: k-ily-out-slide 380ms var(--mazs-ease) both; pointer-events: none; }
/* the line that leaves no longer takes room: the island fits the NEW line straight away (it used to wait
   until the old one had gone, ~0.5 s late when the next line is shorter) */
.k-ily-stage { position: relative; }
.k-ily-stage > .k-ily-out { position: absolute; }
.k-ily-a-blur .k-ily-in { animation-name: k-ily-in-blur; }
.k-ily-a-blur .k-ily-out { animation-name: k-ily-out-blur; }
.k-ily-a-pop .k-ily-in { animation-name: k-ily-in-pop; animation-duration: 560ms; }
.k-ily-a-pop .k-ily-out { animation-name: k-ily-out-pop; }
.k-ily-a-flip .k-ily-in { animation-name: k-ily-in-flip; animation-duration: 560ms; }
.k-ily-a-flip .k-ily-out { animation-name: k-ily-out-flip; }
.k-ily-a-fade .k-ily-in { animation-name: k-ily-in-fade; animation-duration: 600ms; }
.k-ily-a-fade .k-ily-out { animation-name: k-ily-out-fade; animation-duration: 600ms; }
@keyframes k-ily-in-slide { from { opacity: 0; transform: translateY(90%); } }
@keyframes k-ily-out-slide { to { opacity: 0; transform: translateY(-90%); } }
@keyframes k-ily-in-blur { from { opacity: 0; filter: blur(7px); transform: scale(1.08); } }
@keyframes k-ily-out-blur { to { opacity: 0; filter: blur(7px); transform: scale(.92); } }
@keyframes k-ily-in-pop { 0% { opacity: 0; transform: scale(.5); } 55% { opacity: 1; transform: scale(1.07); } 100% { transform: none; } }
@keyframes k-ily-out-pop { to { opacity: 0; transform: scale(1.3); } }
@keyframes k-ily-in-flip { from { opacity: 0; transform: perspective(220px) rotateX(-88deg); } }
@keyframes k-ily-out-flip { to { opacity: 0; transform: perspective(220px) rotateX(88deg); } }
@keyframes k-ily-in-fade { from { opacity: 0; } }
@keyframes k-ily-out-fade { to { opacity: 0; } }
.k-ily-sub { flex: none; max-width: 170px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-size: .92em; font-weight: 500; color: rgb(255 255 255 / .5); }
.k-ily-sub::before { content: "\xB7"; margin-right: 7px; color: rgb(255 255 255 / .35); }

/* the island's background behind the lyric ("Fondo de la isla") */
.k-isl-fill { position: absolute; inset: 0; overflow: hidden; border-radius: inherit; opacity: 0; transition: opacity 450ms var(--mazs-ease); pointer-events: none; }
.k-isl-fill.k-on { opacity: 1; }
.k-isl-fill-paint { position: absolute; inset: 0; background: var(--if-bg) center / cover no-repeat; }
.k-isl-fill-pic .k-isl-fill-paint { inset: -40% -10%; filter: blur(var(--if-blur, 8px)) saturate(1.35); }
/* the cover as an ambient wash: the whole picture squeezed into the island, so every colour of it shows */
.k-isl-fill-album .k-isl-fill-paint { inset: -60% -6%; background-size: 100% 100%; filter: blur(var(--if-blur, 8px)) saturate(1.7) brightness(1.05); }
.k-isl-fill::after { content: ""; position: absolute; inset: 0; border-radius: inherit; background: linear-gradient(rgb(0 0 0 / calc(var(--if-dim, .4) * .8)), rgb(0 0 0 / calc(var(--if-dim, .4) * 1.15))); box-shadow: inset 0 1px 0 rgb(255 255 255 / .16), inset 0 0 0 1px rgb(255 255 255 / .07); }
.k-isl.k-isl-filled { box-shadow: 0 0 0 1px rgb(255 255 255 / .1), 0 8px 30px rgb(0 0 0 / .42); }

/* live preview: the status bar over your wallpaper */
.k-ilyp { padding: 14px 14px 12px; border-bottom: 1px solid rgb(255 255 255 / .045); }
.k-ilyp-screen { position: relative; height: 92px; border-radius: 12px; overflow: hidden; isolation: isolate; background: linear-gradient(160deg, #2a2f45, #101219) center / cover no-repeat; box-shadow: 0 10px 30px rgb(0 0 0 / .35), inset 0 0 0 1px rgb(255 255 255 / .06); }
.k-ilyp-screen::after { content: ""; position: absolute; inset: 0; z-index: -1; background: linear-gradient(rgb(0 0 0 / .42), rgb(0 0 0 / .08) 60%, rgb(0 0 0 / .2)); }
.k-ilyp-bar { position: relative; height: 46px; }
.k-ilyp-logo, .k-ilyp-chips { position: absolute; top: 17px; display: flex; gap: 6px; }
.k-ilyp-logo { left: 14px; }
.k-ilyp-chips { right: 14px; }
.k-ilyp-logo i, .k-ilyp-chips i { display: block; width: 26px; height: 7px; border-radius: 4px; background: rgb(255 255 255 / .28); }
.k-ilyp-logo i:first-child { width: 12px; background: rgb(255 255 255 / .55); }
.k-ilyp-chips i:last-child { width: 12px; }
.k-isl.k-isl-demo { position: absolute; left: 50%; top: 10px; height: 26px; border-radius: 13px; translate: -50% 0; scale: 1.22; transform-origin: 50% 0; cursor: default; }
.k-isl.k-isl-demo:active { scale: 1.22; }
.k-isl-demo-row { position: absolute; top: 0; left: 50%; translate: -50% 0; width: max-content; }
.k-ilyp-foot { display: flex; align-items: center; gap: 10px; margin-top: 10px; font-size: 12px; color: var(--mazs-text-3); }
.k-ilyp-live { display: inline-flex; align-items: center; gap: 6px; padding: 3px 9px 3px 7px; border-radius: 999px; background: rgb(var(--mazs-accent-rgb) / .14); color: var(--mazs-text); font-size: 11px; font-weight: 600; letter-spacing: .04em; }
.k-ilyp-live i { width: 6px; height: 6px; border-radius: 50%; background: #ff5a6a; box-shadow: 0 0 0 3px rgb(255 90 106 / .2); animation: k-pulse 2s ease-in-out infinite; }

/* picker tiles with live examples (lyric colours, island backgrounds, lyric styles, Music backgrounds) */
.k-pick-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(var(--pick-min, 128px), 1fr)); gap: 10px; width: 100%; }
.k-pick { display: flex; flex-direction: column; gap: 7px; min-width: 0; padding: 6px 6px 8px; border: 0; border-radius: 14px; background: rgb(255 255 255 / .035); box-shadow: inset 0 0 0 1px var(--mazs-border); color: var(--mazs-text-2); text-align: left; cursor: pointer; transition: background var(--mazs-dur-fast), box-shadow var(--mazs-dur-fast), transform var(--mazs-dur) var(--mazs-ease-spring); }
.k-pick:hover { background: rgb(255 255 255 / .06); transform: translateY(-2px); }
.k-pick:active { transform: scale(.97); }
.k-pick.k-on { background: rgb(var(--mazs-accent-rgb) / .12); box-shadow: inset 0 0 0 1.5px rgb(var(--mazs-accent-rgb) / .75), 0 8px 24px rgb(var(--mazs-accent-rgb) / .14); color: var(--mazs-text); }
.k-pick-view { position: relative; display: grid; place-items: center; height: var(--pick-h, 62px); border-radius: 10px; overflow: hidden; isolation: isolate; background: #0c0d11; box-shadow: inset 0 0 0 1px rgb(255 255 255 / .05); }
.k-pick-name { display: flex; align-items: center; gap: 5px; min-width: 0; padding: 0 4px; font-size: 12.5px; font-weight: 600; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.k-pick-name .k-icon { flex: none; color: var(--mazs-accent); }
.k-pick-desc { margin-top: -4px; padding: 0 4px; font-size: 11px; line-height: 1.3; color: var(--mazs-text-3); }
.k-ilys { display: grid; place-items: center; width: 100%; height: 100%; background: radial-gradient(120% 100% at 50% 0%, rgb(255 255 255 / .07), transparent 62%), linear-gradient(160deg, #1b1e2a, #0b0c10); }
.k-ily.k-ily-swatch { padding: 5px 15px; border-radius: 999px; background: rgb(5 5 7 / .9); box-shadow: 0 0 0 1px rgb(255 255 255 / .08), 0 6px 18px rgb(0 0 0 / .45); font-size: 16px; font-weight: 800; }
.k-isl.k-isl-swatch { display: flex; align-items: center; height: 26px; padding: 0 14px; border-radius: 13px; cursor: inherit; }
.k-isl-swatch-text { position: relative; display: inline-flex; align-items: center; gap: 6px; font-size: 12px; font-weight: 650; color: #fff; }
.k-isl-swatch-art { width: 12px; height: 12px; border-radius: 3px; background: rgb(255 255 255 / .85) center / cover; box-shadow: 0 0 0 1px rgb(255 255 255 / .15); }
/* lyric style tiles: the real lyric renderer, small */
.k-pick-view.k-pick-lyd { --pick-h: 118px; background: radial-gradient(90% 80% at 18% 0%, #5a2a5e, transparent 70%), radial-gradient(80% 70% at 100% 100%, #1d3557, transparent 70%), linear-gradient(160deg, #23152f, #0d0d14); }
.k-mu-lyrics.k-lyd { position: absolute; inset: 0; height: auto; overflow: hidden; padding: 0 12px; pointer-events: none; mask-image: linear-gradient(180deg, transparent, #000 20%, #000 80%, transparent); }
.k-lyd-list { transition: transform 700ms cubic-bezier(.2, 1, .3, 1); }
.k-lyd .k-mu-line { white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.k-lyd.k-ls-big .k-mu-line, .k-lyd.k-ly-center .k-mu-line { text-wrap: nowrap; }
/* Music background tiles */
.k-mubs { position: absolute; inset: 0; }
.k-mubs-ui { position: absolute; left: 12px; width: 32%; top: 50%; translate: 0 -50%; display: flex; flex-direction: column; gap: 5px; }
.k-mubs-art { width: 30px; height: 30px; margin-bottom: 2px; border-radius: 6px; background: #333 center / cover; box-shadow: 0 5px 12px rgb(0 0 0 / .5); }
.k-mubs-l1, .k-mubs-l2 { height: 4px; border-radius: 3px; background: rgb(255 255 255 / .85); }
.k-mubs-l1 { width: 80%; }
.k-mubs-l2 { width: 52%; background: rgb(255 255 255 / .4); }
.k-mubs-ly { position: absolute; left: 50%; right: 12px; top: 50%; translate: 0 -50%; display: flex; flex-direction: column; gap: 6px; padding-left: 10px; border-left: 1px solid rgb(255 255 255 / .08); }
.k-mubs-ly b { height: 5px; width: 70%; border-radius: 3px; background: rgb(255 255 255 / .28); }
.k-mubs-ly b.k-on { width: 92%; height: 6px; background: #fff; box-shadow: 0 0 10px rgb(255 255 255 / .35); }
.k-mubs-add { position: absolute; inset: 6px; display: grid; place-items: center; border-radius: 8px; border: 1px dashed rgb(255 255 255 / .28); background: rgb(0 0 0 / .45); color: rgb(255 255 255 / .8); }

/* your picture (choose / drop / remove) */
.k-imgslot { display: flex; align-items: center; gap: 12px; width: 100%; padding: 8px 10px 8px 8px; border-radius: 12px; background: rgb(255 255 255 / .03); box-shadow: inset 0 0 0 1px rgb(255 255 255 / .06); transition: box-shadow var(--mazs-dur-fast), background var(--mazs-dur-fast); }
.k-imgslot.k-drag { background: rgb(var(--mazs-accent-rgb) / .1); box-shadow: inset 0 0 0 1.5px rgb(var(--mazs-accent-rgb) / .8); }
.k-imgslot-thumb { display: grid; place-items: center; width: 68px; height: 46px; flex: none; border-radius: 9px; background: #15171d center / cover no-repeat; color: var(--mazs-text-3); box-shadow: inset 0 0 0 1px rgb(255 255 255 / .08), 0 4px 12px rgb(0 0 0 / .3); }
.k-imgslot-text { display: flex; flex: 1; flex-direction: column; gap: 2px; min-width: 0; }
.k-imgslot-title { font-size: 13px; font-weight: 600; color: var(--mazs-text); }
.k-imgslot-hint { font-size: 11.5px; color: var(--mazs-text-3); }
.k-imgslot-hint.k-bad { color: #ff7b7b; }
/* two-colour gradient: presets + your own */
.k-gradf { display: flex; flex-direction: column; gap: 12px; width: 100%; }
.k-gradf-presets { display: flex; flex-wrap: wrap; gap: 8px; }
.k-gradf-chip { width: 46px; height: 26px; padding: 0; border: 0; border-radius: 999px; cursor: pointer; box-shadow: inset 0 0 0 1px rgb(255 255 255 / .18); transition: transform var(--mazs-dur) var(--mazs-ease-spring), box-shadow var(--mazs-dur-fast); }
.k-gradf-chip:hover { transform: scale(1.08); }
.k-gradf-chip.k-on { box-shadow: 0 0 0 2px #0b0c0e, 0 0 0 4px #fff; }
.k-gradf-custom { display: flex; align-items: center; gap: 10px; }
.k-gradf-dot { position: relative; width: 30px; height: 30px; flex: none; border-radius: 9px; cursor: pointer; box-shadow: inset 0 0 0 1px rgb(255 255 255 / .25), 0 3px 10px rgb(0 0 0 / .3); }
.k-gradf-input { position: absolute; inset: 0; width: 100%; height: 100%; opacity: 0; cursor: pointer; }
.k-gradf-bar { flex: 1; height: 12px; border-radius: 99px; box-shadow: inset 0 0 0 1px rgb(255 255 255 / .12); }
.k-gradf-hex { width: 76px; font-family: var(--mazs-font-mono); font-size: 11.5px; color: var(--mazs-text-3); text-align: center; }
html.mazs-softgpu .k-mu-bg-pic { animation: none !important; }
/* a small preview stretched over the screen (a live wallpaper's very first start): soft focus, never pixels */
.k-wall-media.k-wall-soft { filter: blur(28px) saturate(1.08); transform: scale(1.1); }

/* \u2500\u2500 Wallpaper Engine (Fondos \u2192 Wallpaper Engine) \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 */
.k-seg-none .k-seg-pill { opacity: 0; }
.k-wp-filters { display: flex; align-items: center; gap: 8px; min-width: 0; }
.k-wp-wetab { display: inline-flex; align-items: center; gap: 7px; height: 30px; padding: 0 12px 0 4px; border: 0; border-radius: calc(var(--mazs-radius-sm) + 2px); background: rgb(255 255 255 / .06); box-shadow: inset 0 0 0 1px rgb(255 255 255 / .05); color: var(--mazs-text-2); font: inherit; font-size: 12px; font-weight: 600; white-space: nowrap; cursor: pointer; transition: color var(--mazs-dur-fast), background var(--mazs-dur-fast), box-shadow var(--mazs-dur); }
.k-wp-wetab:hover { color: var(--mazs-text); background: rgb(255 255 255 / .09); }
.k-wp-wetab-logo { display: grid; place-items: center; width: 22px; height: 22px; border-radius: 7px; color: #fff; background: linear-gradient(135deg, rgb(var(--mazs-accent-rgb)), rgb(var(--mazs-accent-rgb) / .45)); box-shadow: inset 0 1px rgb(255 255 255 / .25); }
.k-wp-wetab.k-on { color: var(--mazs-text); background: rgb(var(--mazs-accent-rgb) / .16); box-shadow: inset 0 0 0 1px rgb(var(--mazs-accent-rgb) / .45), 0 4px 18px rgb(var(--mazs-accent-rgb) / .18); }

.k-we { position: relative; display: flex; flex-direction: column; height: 100%; min-height: 0; }
.k-we-head { display: flex; flex-wrap: wrap; align-items: center; gap: 10px; padding: 4px 16px 10px; }
.k-we-brand { display: flex; align-items: center; gap: 10px; min-width: 0; margin-right: 4px; }
.k-we-brand > div { display: flex; flex-direction: column; gap: 1px; min-width: 0; }
.k-we-brand b { font-size: 14px; font-weight: 650; letter-spacing: .01em; }
.k-we-brand span { font-size: 11.5px; color: var(--mazs-text-dim); white-space: nowrap; }
.k-we-logo { display: grid; place-items: center; width: 34px; height: 34px; flex: none; border-radius: 11px; color: #fff; background: linear-gradient(140deg, rgb(var(--mazs-accent-rgb)), rgb(var(--mazs-accent-rgb) / .35) 70%, rgb(255 255 255 / .1)); box-shadow: inset 0 1px rgb(255 255 255 / .3), 0 6px 18px rgb(var(--mazs-accent-rgb) / .3); }
.k-we-search { flex: 1; min-width: 220px; }
.k-we-filters { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; padding: 0 16px 12px; }
.k-we-grow { flex: 1; }
.k-we-chip { height: 30px; padding: 0 12px; border: 0; border-radius: calc(var(--mazs-radius-sm) + 2px); background: rgb(255 255 255 / .06); box-shadow: inset 0 0 0 1px rgb(255 255 255 / .05); color: var(--mazs-text-2); font: inherit; font-size: 12px; font-weight: 700; letter-spacing: .04em; cursor: pointer; transition: color var(--mazs-dur-fast), background var(--mazs-dur-fast); }
.k-we-chip:hover { color: var(--mazs-text); }
.k-we-chip.k-on { color: #fff; background: rgb(var(--mazs-accent-rgb) / .85); box-shadow: 0 4px 14px rgb(var(--mazs-accent-rgb) / .3); }
.k-we-center { flex: 1; display: grid; place-items: center; }
.k-we-grid { grid-template-columns: repeat(auto-fill, minmax(210px, 1fr)); }
.k-we-count { grid-column: 1 / -1; margin: -2px 0 0; font-size: 11.5px; color: var(--mazs-text-dim); }
.k-we-more { grid-column: 1 / -1; display: grid; place-items: center; min-height: 24px; }

.k-we-thumb { aspect-ratio: 16 / 9; background-color: #121418; }
.k-we-shimmer { position: absolute; inset: 0; background: linear-gradient(100deg, transparent 30%, rgb(255 255 255 / .06) 50%, transparent 70%) 0 0 / 220% 100%; animation: k-we-shimmer 1.4s linear infinite; }
@keyframes k-we-shimmer { from { background-position: 120% 0; } to { background-position: -120% 0; } }
.k-we-ghost { pointer-events: none; }
.k-we-line { display: block; width: 60%; height: 10px; border-radius: 5px; background: rgb(255 255 255 / .06); }
.k-we-badges { position: absolute; left: 8px; top: 8px; display: flex; gap: 5px; }
.k-we-badge { display: inline-flex; align-items: center; gap: 4px; height: 19px; padding: 0 7px; border-radius: 99px; background: rgb(0 0 0 / .52); box-shadow: inset 0 0 0 1px rgb(255 255 255 / .1); color: #fff; font-size: 9.5px; font-weight: 650; letter-spacing: .1em; text-transform: uppercase; }
.k-we-res { color: #ffd98a; }
.k-we-onair { position: absolute; top: 8px; right: 8px; display: inline-flex; align-items: center; gap: 6px; height: 19px; padding: 0 8px; border-radius: 999px; background: rgb(0 0 0 / .6); color: #fff; font-size: 9.5px; font-weight: 700; letter-spacing: .08em; text-transform: uppercase; }
.k-we-onair i, .k-we-dot { width: 7px; height: 7px; border-radius: 50%; background: #ff4d5e; box-shadow: 0 0 0 3px rgb(255 77 94 / .22); }
.k-we-onair i { animation: k-we-pulse 1.6s ease-in-out infinite; }
@keyframes k-we-pulse { 50% { box-shadow: 0 0 0 5px rgb(255 77 94 / .08); } }
.k-we-have { background: rgb(46 204 113 / .85); }
.k-we-wait { background: rgb(var(--mazs-accent-rgb) / .85); }
.k-we-dot.k-off { background: #9aa0aa; box-shadow: 0 0 0 3px rgb(154 160 170 / .2); }
.k-we-quick { position: absolute; left: 50%; bottom: 10px; display: inline-flex; align-items: center; gap: 6px; height: 30px; padding: 0 14px; border: 0; border-radius: 999px; background: var(--mazs-accent); color: #fff; font: inherit; font-size: 12px; font-weight: 650; cursor: pointer; box-shadow: 0 6px 18px rgb(0 0 0 / .4), inset 0 1px rgb(255 255 255 / .25); opacity: 0; transform: translate(-50%, 6px); transition: opacity var(--mazs-dur-fast), transform var(--mazs-dur) var(--mazs-ease), filter var(--mazs-dur-fast); }
.k-we-quick:hover { filter: brightness(1.12); }
.k-we-tile:hover .k-we-quick { opacity: 1; transform: translate(-50%, 0); }
.k-we-tile .k-wp-thumb::after { content: ""; position: absolute; inset: 0; background: linear-gradient(transparent 55%, rgb(0 0 0 / .55)); opacity: 0; transition: opacity var(--mazs-dur-fast); pointer-events: none; }
.k-we-tile:hover .k-wp-thumb::after { opacity: 1; }
.k-we-why { position: absolute; left: 8px; bottom: 8px; padding: 3px 9px; border-radius: 999px; background: rgb(0 0 0 / .6); color: #fff; font-size: 11px; }
.k-we-off { opacity: .55; }
.k-we-off .k-wp-thumb { filter: grayscale(.7); }
.k-we-stats { display: inline-flex; gap: 9px; flex: none; font-size: 11px; color: var(--mazs-text-dim); }
.k-we-stats > span { display: inline-flex; align-items: center; gap: 3px; }

.k-we-setcard { margin: 0 16px 12px; padding: 4px 14px 6px; border-radius: 14px; background: rgb(255 255 255 / .045); box-shadow: inset 0 0 0 1px rgb(255 255 255 / .07); animation: k-fade-up 300ms var(--mazs-ease) both; }
.k-we-settings { display: grid; grid-template-columns: repeat(auto-fill, minmax(400px, 1fr)); gap: 0 24px; }
.k-we-row { display: flex; align-items: center; justify-content: space-between; gap: 12px; padding: 8px 0; }
.k-we-row-text { flex: 1; display: flex; flex-direction: column; gap: 2px; min-width: 0; }
.k-we-row > :last-child { flex: none; }
.k-we-row-text b { font-size: 12.5px; font-weight: 600; color: var(--mazs-text); }
.k-we-row-text span { font-size: 11.5px; color: var(--mazs-text-dim); line-height: 1.35; }

.k-we-livebar { position: relative; display: flex; flex-wrap: wrap; align-items: center; gap: 12px; margin: 0 16px 12px; padding: 10px 12px; border-radius: 16px; background: linear-gradient(100deg, rgb(var(--mazs-accent-rgb) / .14), rgb(255 255 255 / .035) 60%); box-shadow: inset 0 0 0 1px rgb(var(--mazs-accent-rgb) / .22); }
.k-we-livebar.k-err { background: rgb(255 107 107 / .06); box-shadow: inset 0 0 0 1px rgb(255 107 107 / .35); }
.k-we-livethumb { width: 86px; aspect-ratio: 16 / 9; flex: none; border-radius: 10px; background: #15171b center / cover; box-shadow: 0 0 0 1px rgb(255 255 255 / .1), 0 6px 16px rgb(0 0 0 / .35); }
.k-we-livetext { flex: 1; min-width: 180px; display: flex; flex-direction: column; gap: 2px; }
.k-we-eyebrow { font-size: 9.5px; font-weight: 700; letter-spacing: .14em; color: rgb(var(--mazs-accent-rgb)); }
.k-we-livetext b { font-size: 14px; font-weight: 650; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.k-we-status { display: inline-flex; align-items: center; gap: 7px; font-size: 12px; color: var(--mazs-text-dim); }
.k-we-frozen { flex-basis: 100%; display: flex; gap: 8px; align-items: flex-start; padding: 8px 10px; border-radius: 10px; background: rgb(255 196 0 / .09); color: #f2d48a; font-size: 12px; line-height: 1.45; }
.k-we-frozen > svg { flex: none; margin-top: 2px; }

/* the detail sheet: the wallpaper big, over its own blurred colours */
.k-we-sheet { position: absolute; inset: 0; z-index: 5; display: grid; place-items: center; padding: 22px; background: rgb(8 9 12 / .55); opacity: 0; transition: opacity 260ms var(--mazs-ease); }
.k-we-sheet.k-in { opacity: 1; }
.k-we-sheet:not(.k-in) { pointer-events: none; }
.k-we-sheet-bg { position: absolute; inset: 0; background: center / cover; filter: blur(40px) saturate(1.3) brightness(.45); opacity: .7; transform: scale(1.15); pointer-events: none; }
.k-we-card { position: relative; display: grid; grid-template-columns: minmax(0, 1.25fr) minmax(260px, 1fr); gap: 22px; width: min(100%, 980px); max-height: 100%; padding: 18px; border-radius: 22px; background: rgb(18 20 25 / .82); box-shadow: inset 0 0 0 1px rgb(255 255 255 / .09), 0 30px 80px rgb(0 0 0 / .55); overflow: auto; transform: translateY(14px) scale(.975); transition: transform 320ms var(--mazs-ease); }
.k-we-sheet.k-in .k-we-card { transform: none; }
.k-we-close { position: absolute; top: 10px; right: 10px; z-index: 2; }
.k-we-hero { min-width: 0; align-self: start; }
.k-we-thumb-big { border-radius: 14px; }
.k-we-body { display: flex; flex-direction: column; gap: 10px; min-width: 0; padding: 4px 26px 4px 0; }
.k-we-title { margin: 0; font-size: 19px; font-weight: 700; line-height: 1.25; overflow-wrap: anywhere; }
.k-we-author { margin-top: -6px; font-size: 12.5px; color: var(--mazs-text-dim); }
.k-we-meta { display: flex; flex-wrap: wrap; gap: 6px 14px; font-size: 12px; color: var(--mazs-text-2); }
.k-we-meta > span { display: inline-flex; align-items: center; gap: 5px; }
.k-we-stars { gap: 2px !important; color: rgb(255 255 255 / .22); }
.k-we-stars .k-on { color: #ffc94d; fill: currentColor; }
.k-we-stars em { margin-left: 6px; font-style: normal; color: var(--mazs-text-dim); }
.k-we-desc { margin: 0; font-size: 12.5px; line-height: 1.55; color: var(--mazs-text-2); display: -webkit-box; -webkit-line-clamp: 6; -webkit-box-orient: vertical; overflow: hidden; overflow-wrap: anywhere; }
.k-we-tags { display: flex; flex-wrap: wrap; gap: 6px; }
.k-we-tags > span { padding: 3px 9px; border-radius: 99px; background: rgb(255 255 255 / .07); font-size: 11px; color: var(--mazs-text-2); }
.k-we-cta { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 4px; }
.k-we-waiting { display: flex; align-items: center; gap: 10px; padding: 10px 12px; border-radius: 12px; background: rgb(var(--mazs-accent-rgb) / .12); box-shadow: inset 0 0 0 1px rgb(var(--mazs-accent-rgb) / .25); font-size: 12px; line-height: 1.45; }
.k-we-waiting > div { flex: 1; display: flex; flex-direction: column; gap: 2px; }
.k-we-waiting span { color: var(--mazs-text-2); }
.k-we-nope { background: rgb(255 255 255 / .05); box-shadow: none; color: var(--mazs-text-2); }
.k-we-note { display: flex; align-items: center; gap: 7px; font-size: 12px; color: #7ee2a8; }
@media (max-width: 820px) { .k-we-card { grid-template-columns: 1fr; } }
.k-we-stats .k-we-star { color: #ffc94d; fill: currentColor; }
.k-we-thumb > .k-we-broken { opacity: .3; }

/* Wallpaper Engine: advanced settings card and the wallpaper's own settings */
.k-we-adv { display: flex; flex-direction: column; gap: 4px; }
.k-we-adv-head { display: flex; align-items: center; gap: 8px; padding: 8px 0 4px; color: var(--mazs-text); }
.k-we-adv-head b { font-size: 13px; font-weight: 650; }
.k-we-adv-head span { font-size: 11.5px; color: var(--mazs-text-dim); }
.k-we-adv-acts { display: flex; flex-wrap: wrap; gap: 8px; padding: 6px 0 4px; border-top: 1px solid rgb(255 255 255 / .06); }
.k-we-vol { display: flex; align-items: center; gap: 10px; color: var(--mazs-text-2); }
.k-we-propcard { grid-template-columns: 1fr; width: min(100%, 720px); gap: 14px; }
.k-we-prophead { display: flex; align-items: center; gap: 12px; padding-right: 34px; }
.k-we-prophead > div:nth-child(2) { flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 2px; }
.k-we-prophead b { font-size: 15px; font-weight: 650; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.k-we-prophead span:not(.k-we-eyebrow) { font-size: 11.5px; color: var(--mazs-text-dim); }
.k-we-props { display: flex; flex-direction: column; max-height: min(60vh, 520px); overflow-y: auto; padding-right: 6px; }
.k-we-props .k-we-row { border-bottom: 1px solid rgb(255 255 255 / .05); }
.k-we-propsec { margin: 12px 0 2px; font-size: 10.5px; font-weight: 700; letter-spacing: .12em; text-transform: uppercase; color: rgb(var(--mazs-accent-rgb)); }
.k-we-noprops { display: flex; align-items: center; gap: 8px; padding: 14px 4px; font-size: 12.5px; color: var(--mazs-text-dim); }
.k-we-color { position: relative; display: inline-grid; width: 46px; height: 26px; border-radius: 8px; overflow: hidden; box-shadow: inset 0 0 0 1px rgb(255 255 255 / .18); cursor: pointer; }
.k-we-color > span { position: absolute; inset: 0; }
.k-we-color > input { position: absolute; inset: 0; opacity: 0; cursor: pointer; }
.k-we-select { max-width: 220px; }
.k-we-text { width: 200px; }

/* Wallpaper Engine: "Ajustes en vivo" inside the live bar, and the advanced settings sheet */
.k-we-inline { padding-top: 6px; border-top: 1px solid rgb(255 255 255 / .07); }
/* opens and closes smoothly: the height follows (0fr \u2192 1fr), the content fades */
.k-we-collapse { display: grid; grid-template-rows: 0fr; opacity: 0; transition: grid-template-rows 320ms var(--mazs-ease), opacity 240ms var(--mazs-ease); }
.k-we-collapse.k-in { grid-template-rows: 1fr; opacity: 1; }
.k-we-collapse > div { min-height: 0; overflow: hidden; }
.k-we-full { flex-basis: 100%; }
.k-we-advcard { grid-template-columns: 1fr; width: min(100%, 780px); gap: 12px; max-height: 100%; overflow: hidden; display: flex; flex-direction: column; }
.k-we-advbody { flex: 1; min-height: 0; overflow-y: auto; display: flex; flex-direction: column; gap: 10px; padding-right: 6px; }
.k-we-advsec { padding: 10px 14px 6px; border-radius: 14px; background: rgb(255 255 255 / .035); box-shadow: inset 0 0 0 1px rgb(255 255 255 / .06); }
.k-we-advsec h3 { display: flex; align-items: center; gap: 8px; margin: 2px 0 4px; font-size: 11px; font-weight: 700; letter-spacing: .12em; text-transform: uppercase; color: rgb(var(--mazs-accent-rgb)); }
.k-we-advsec .k-we-row + .k-we-row { border-top: 1px solid rgb(255 255 255 / .05); }
.k-we-advstatus { display: inline-flex; align-items: center; gap: 7px; }
.k-we-tools { display: flex; flex-wrap: wrap; gap: 8px; padding: 6px 0 8px; }
.k-we-propsbar { display: flex; align-items: center; justify-content: space-between; gap: 10px; font-size: 11.5px; color: var(--mazs-text-dim); }
.k-we-pad { padding: 14px 0; }
.k-we-audiocheck { display: flex; align-items: center; gap: 7px; margin: -2px 0 6px; font-size: 11.5px; color: var(--mazs-text-dim); animation: k-fade-in 260ms var(--mazs-ease) both; }
.k-we-audiocheck > svg { flex: none; color: #7ee2a8; }
.k-we-audiocheck.k-err { color: #f2b0a0; }
.k-we-audiocheck.k-err > svg { color: #ff8a7a; }`;d();var ua=`<!doctype html><html><head><meta charset="utf-8"><title>MazsOS</title><style>body,html{margin:0;height:100%;background:0 0!important;overflow:hidden;user-select:none;cursor:default}body{font-family:var(--mazs-font);color:var(--mazs-text,#fff);-webkit-font-smoothing:antialiased;font-feature-settings:"ss01","cv11";letter-spacing:-.003em;font-size:12.5px;text-shadow:0 1px 8px rgb(0 0 0 / .35)}#stage *,#stage ::after,#stage ::before{box-sizing:border-box}#stage{position:absolute;inset:0;transition:opacity 320ms cubic-bezier(.2, .8, .2, 1),scale 450ms cubic-bezier(.32, 1.25, .5, 1);transform-origin:50% 0}#stage.p-bottom{transform-origin:50% 100%}#stage.gone{opacity:0;scale:.9}#wrap{position:absolute;left:calc(50% - 280px);top:10px}#isl.k-isl.k-isl-morph[data-ifx]{translate:var(--tx,0px) var(--ty,0px);cursor:default;transition:clip-path calc(var(--isl-wd) * var(--isl-k, 1)) var(--isl-we),translate calc(var(--isl-wd) * var(--isl-k, 1)) var(--isl-we),background var(--mazs-dur) var(--mazs-ease)}#stage.edit #isl.k-isl.k-isl-morph:active{scale:none}.k-isl-fullcall:has(+ .k-ovl-edit){margin-right:0}.k-isl-fullcall+.k-ovl-edit{margin-left:2px}#stage,#stage *{cursor:inherit!important}.k-ovl-hide{position:absolute;left:0;top:0;display:flex;align-items:center;gap:6px;height:26px;padding:0 12px 0 10px;border:0;border-radius:13px;background:rgb(14 14 17 / .94);color:rgb(255 255 255 / .92);font:600 11.5px/1 var(--mazs-font);letter-spacing:.01em;white-space:nowrap;box-shadow:0 8px 20px rgb(0 0 0 / .42),inset 0 0 0 1px rgb(255 255 255 / .09);opacity:0;translate:0 -6px;scale:.94;pointer-events:none;transition:opacity .2s cubic-bezier(.2, .8, .2, 1),translate 380ms cubic-bezier(.22, 1, .36, 1),scale 380ms cubic-bezier(.22, 1, .36, 1),background 160ms ease,color 160ms ease}.k-ovl-hide.k-up{translate:0 6px}.k-ovl-hide.on{opacity:1;translate:0 0;scale:1;pointer-events:auto}.k-ovl-hide:hover{background:rgb(38 38 44 / .96);color:#fff}.k-ovl-hide:active{scale:.96}.k-ovl-hide .k-icon{opacity:.85}#stage .k-ovl-hide,#stage .k-ovl-hide *{cursor:default!important}#stage.rs,#stage.rs #isl.k-isl.k-isl-morph[data-ifx]{transition:none!important}</style></head><body><div id="stage" class="gone"><div id="wrap" class="k-isl-wrap"><div id="isl" class="k-isl k-isl-morph k-isl-m-idle" data-ifx="classic"><div id="body" class="k-isl-body"></div><div id="inner" class="k-isl-inner"></div></div></div></div><script>"use strict";!function(){var e={cfg:{pos:"top",zoom:1,onlyEvents:!1,music:!0,lyrics:!0,calls:!0,messages:!0,h24:!0,lang:"es",s:{},days:null,ifx:"classic",clockStyle:"day-time",keepStyle:!1,fallback:!0,titleInIsland:!0,fonts:[]},look:null,fill:null,loc:null,icons:{},music:null,lyrics:null,call:null,game:null,event:null,shown:!1,dash:!1,dms:[],timer:null},t=document.getElementById("stage"),i=document.getElementById("isl"),n=document.getElementById("body"),l=document.getElementById("inner"),a={clock:0,tick:0,line:0,event:0,rs:0},s=[],r=!1,o="",c={},d={},u={x:0,y:0,w:0,h:0},p=null,m="",f={i:-1,epoch:0,playing:!1,pos:0,at:0};function g(e,t,i){var n=document.createElement(e);return t&&(n.className=t),null!=i&&(n.textContent=i),n}function h(t,i,n){var l=document.createElement("template"),a=n||e.icons[t]||"";return l.innerHTML='<svg class="k-icon" width="'+i+'" height="'+i+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+a+"</svg>",l.content.firstChild}function v(e,t){var i=g("img",t);return i.alt="",i.draggable=!1,"string"!=typeof e||!/^https:\\/\\//.test(e)||c[e]?(i.style.visibility="hidden",i):(i.onerror=function(){c[e]=1,i.style.visibility="hidden"},i.src=e,i)}function k(e,t){if(t)for(var i in t)0===i.indexOf("--")&&e.style.setProperty(i,String(t[i]))}function y(e){return(e<10?"0":"")+e}function x(e){var t=Math.max(0,Math.floor(e/1e3)),i=Math.floor(t/3600),n=Math.floor(t%3600/60);return i?i+":"+y(n)+":"+y(t%60):n+":"+y(t%60)}function w(){var t=Number(e.cfg.zoom)||1;return Math.max(.5,Math.min(2.5,t))}function C(e,t){var i,n,l=e.lines[t],a=e.lines[t+1];return l?(i=String(l.text).trim(),n=(a?a.t:l.t+6e3)-l.t,Math.max(500,Math.min(n-120,Math.max(900,75*i.length)))):0}function b(e){return e.playing?e.pos+(Date.now()-e.at):e.pos}function L(){var t=e.lyrics,i=e.music;return e.cfg.lyrics&&e.cfg.music&&!1!==e.cfg.showLyrics&&t&&i&&t.uri===i.uri&&t.lines&&t.lines.length?t:null}function S(){clearTimeout(a.line);var t=L();if(t){for(var i,n=t.lines,l=Date.now(),s=!(!e.music||!e.music.playing),r=((i=e.music)?i.playing?i.pos+(Date.now()-i.ts):i.pos:0)+150,o=-1,c=0;c<n.length&&n[c].t<=r;c++)o=c;var d=Math.abs(b(f)-r)>450;(o!==f.i||s!==f.playing||d)&&(f={i:o,playing:s,pos:r,at:l,epoch:f.epoch+(s!==f.playing||d?1:0)}),e.shown&&s&&o+1<n.length&&(a.line=setTimeout((function(){S(),ae()}),Math.max(30,n[o+1].t-r+8)))}else f={i:-1,epoch:f.epoch+1,playing:!1,pos:0,at:0}}function M(t,i,n){var l=e.look||{className:"k-ily k-ily-solid k-ily-a-slide",style:{},width:460},a=l.width||460,s={line:null,lineEl:null,maxW:n?Math.min(n,a):a};return s.root=g("span",l.className),k(s.root,l.style),t&&s.root.appendChild(v(t,"k-ily-art")),s.stage=g("span","k-ily-stage"),s.root.appendChild(s.stage),i&&s.root.appendChild(g("span","k-ily-sub",i)),s.set=function(e,t){if(s.root.classList.toggle("k-ily-paused",!t),!s.line||s.line.key!==e.key){var i=s.lineEl,n=s.line;s.line=e;var l=g("span","k-ily-line k-ily-m-"+e.mode+" k-ily-in");l.style.setProperty("--ld",String(Math.round(e.dur))),l.style.setProperty("--le",String(Math.round(e.elapsed)));var a=g("span","k-ily-track"),r=g("span","k-ily-base",e.text),o=g("span","k-ily-lit");r.setAttribute("aria-hidden","true");var c="line"===e.mode?[{s:e.text,a:0,w:1}]:function(e,t){var i="word"===t?e.match(/\\S+\\s*/g)||[e]:Array.from(e),n=function(e){return"word"===t?e.trim().length+1:e.trim()?1:.3},l=i.reduce((function(e,t){return e+n(t)}),0)||1,a=0;return i.map((function(e){var t=n(e)/l,i={s:e,a:a,w:t};return a+=t,i}))}(e.text,e.mode);c.forEach((function(e){var t=g("span","k-ily-u",e.s);t.style.setProperty("--a",e.a.toFixed(4)),t.style.setProperty("--w",e.w.toFixed(4)),o.appendChild(t)})),a.appendChild(r),a.appendChild(o),l.appendChild(a),i&&(n&&n.text===e.text?i.remove():(i.classList.remove("k-ily-in"),i.classList.add("k-ily-out"),setTimeout((function(){i.remove()}),480))),s.stage.appendChild(l),s.lineEl=l,s.measure()}},s.measure=function(){var e=s.lineEl;if(e&&e.isConnected){var t=e.querySelector(".k-ily-lit"),i=t.offsetWidth;t.style.setProperty("--lw",String(i));for(var n=0;n<t.children.length;n++)t.children[n].style.setProperty("--x",String(t.children[n].offsetLeft));var l=Math.max(0,i-s.maxW);e.style.setProperty("--ov",String(l)),e.classList.toggle("k-ily-long",l>2),s.stage.classList.toggle("k-ily-clip",l>2)}},s}var E=null,A="",z=null,O={};function P(e,t){var i=g("div","k-isl-content");i.appendChild(t),E&&E.remove(),l.appendChild(i),E=i,A=e}function T(){var t=e.music,i=function(){var t=L();if(!t||f.i<0||!f.playing)return null;var i=String(t.lines[f.i].text||"").trim();return i?{key:f.i+"."+f.epoch,text:i,mode:e.look&&e.look.mode||"line",dur:C(t,f.i),elapsed:Math.max(0,b(f)-t.lines[f.i].t)}:null}();return i?{kind:"lyric",key:"lyric",line:i}:e.cfg.music&&!1!==e.cfg.showMusic&&t&&t.name&&t.playing?{kind:"song",key:"song-"+t.uri}:e.cfg.titleInIsland&&e.loc&&e.loc.text?{kind:"loc",key:"loc-"+(e.loc.img||e.loc.icon||"")}:{kind:"none",key:""}}function N(){return e.look?e.look.className+"|"+JSON.stringify(e.look.style)+"|"+e.look.art+"|"+e.look.width:""}function q(t){var i=O.mid;if(i&&i.key===t.key&&i.lookSig===N()||(i&&i.el.remove(),i=O.mid="none"===t.kind?null:function(t){var i=e.music,n=e.look||{},l=i?i.image:null,a=g("span","k-isl-swap"),s=null;if("lyric"===t.kind)s=M(n.art?l:null,null,0),a.appendChild(s.root);else if("song"===t.kind){var r=g("span","k-isl-music");s=M(n.art?l:null,e.cfg.fallback?i.artist:null,240),r.appendChild(s.root);var o=g("span","k-eq k-eq-on");o.appendChild(g("i")),o.appendChild(g("i")),o.appendChild(g("i")),r.appendChild(o),a.appendChild(r)}else if("loc"===t.kind){var c=g("span","k-isl-loc");if(e.loc.img?c.appendChild(v(e.loc.img,"k-isl-loc-img")):c.appendChild(h(e.loc.icon||"compass",13)),e.cfg.keepStyle&&e.look)s=M(null,null,260),c.appendChild(s.root);else{var d=g("span","k-isl-loc-text",e.loc.text);c.appendChild(d),c._text=d}a.appendChild(c)}return{el:a,view:s,key:t.key,kind:t.kind}}(t),i&&(i.lookSig=N(),z.insertBefore(i.el,O.clock.el))),i)if("lyric"===t.kind)i.view.set(t.line,f.playing);else if("song"===t.kind)i.view.set({key:e.music.uri,text:e.music.name,mode:"line",dur:1e3,elapsed:0},!!e.music.playing);else if("loc"===t.kind)if(i.view)i.view.set({key:"loc:"+e.loc.text,text:e.loc.text,mode:"line",dur:700,elapsed:0},!0);else{var n=i.el.querySelector(".k-isl-loc-text");n&&n.textContent!==e.loc.text&&(n.textContent=e.loc.text)}}function B(e){return Math.max(0,e.paused?e.remaining:e.endsAt-Date.now())}function F(e){var t=e/2-2,i=2*Math.PI*t,n=e/2,l=document.createElement("template");l.innerHTML='<svg class="k-isl-ring" width="'+e+'" height="'+e+'" viewBox="0 0 '+e+" "+e+'"><circle cx="'+n+'" cy="'+n+'" r="'+t+'" stroke="rgb(255 255 255 / .18)" stroke-width="2" fill="none"/><circle cx="'+n+'" cy="'+n+'" r="'+t+'" stroke="var(--mazs-accent)" stroke-width="2" fill="none" stroke-linecap="round" stroke-dasharray="'+i+'" transform="rotate(-90 '+n+" "+n+')"/></svg>';var a=l.content.firstChild;return a.set=function(e){a.lastChild.setAttribute("stroke-dashoffset",String(i*(B(e)/Math.max(1,e.total))))},a}function D(){var t=e.timer;t&&(O.timer&&(O.timer.ring.set(t),O.timer.time.textContent=x(B(t))),Y&&Y.timer&&(Y.timer.ring.set(t),Y.timer.time.textContent=x(B(t))))}function I(){var t=new Date,i=O.clock,n="time"!==e.cfg.clockStyle&&e.cfg.days&&e.cfg.days[t.getDay()]||"",l=function(t){var i=t.getHours(),n="";return e.cfg.h24||(n=i>=12?" PM":" AM",i=i%12||12),(e.cfg.h24?y(i):String(i))+":"+y(t.getMinutes())+n}(t);i.day!==n&&(i.day=n,i.daySpan.textContent=n,i.daySpan.style.display=n?"":"none"),i.b.textContent!==l&&(i.b.textContent=l)}var W="M9.26 5.17L18.16 10.36A1.9 1.9 0 0 1 18.16 13.64L9.26 18.83A1.9 1.9 0 0 1 6.4 17.18L6.4 6.82A1.9 1.9 0 0 1 9.26 5.17Z",J="M7.3 5.2L9.1 5.2A1.3 1.3 0 0 1 10.4 6.5L10.4 17.5A1.3 1.3 0 0 1 9.1 18.8L7.3 18.8A1.3 1.3 0 0 1 6 17.5L6 6.5A1.3 1.3 0 0 1 7.3 5.2ZM14.9 5.2L16.7 5.2A1.3 1.3 0 0 1 18 6.5L18 17.5A1.3 1.3 0 0 1 16.7 18.8L14.9 18.8A1.3 1.3 0 0 1 13.6 17.5L13.6 6.5A1.3 1.3 0 0 1 14.9 5.2Z",H="M5.89 6.82L12.23 10.72A1.5 1.5 0 0 1 12.23 13.28L5.89 17.18A1.5 1.5 0 0 1 3.6 15.91L3.6 8.09A1.5 1.5 0 0 1 5.89 6.82Z",X="M13.69 6.82L20.03 10.72A1.5 1.5 0 0 1 20.03 13.28L13.69 17.18A1.5 1.5 0 0 1 11.4 15.91L11.4 8.09A1.5 1.5 0 0 1 13.69 6.82Z",_=7.8,R="cubic-bezier(.22, 1, .36, 1)",Z=window.CSS&&CSS.supports("transition-timing-function","linear(0, 1)")?"linear(0, .016 2.8%, .07 6.1%, .174 10.3%, .441 18.85%, .658 26.05%, .801 31.8%, .908 37.35%, .986 43.1%, 1.039 49.45%, 1.067 56.95%, 1.065 67.3%, 1.006 99.3%, 1)":"cubic-bezier(.34, 1.3, .64, 1)",Y=null;function j(e,t){console.log("mz:"+JSON.stringify({t:"act",a:e,arg:null==t?null:t}))}function K(e,t,i){try{return e.animate(t,i)}catch(e){return null}}function U(e){K(e,[{opacity:.55,transform:"scale(.96)"},{opacity:0,transform:"scale(1.5)"}],{duration:560,easing:R,pseudoElement:"::after"})}function V(e){if(0===e.button){var t=e.currentTarget,i=performance.now();t.setAttribute("data-press","");var n=function(){window.removeEventListener("pointerup",n,!0),window.removeEventListener("pointercancel",n,!0);var e=110-(performance.now()-i);e>0?setTimeout((function(){t.removeAttribute("data-press")}),e):t.removeAttribute("data-press")};window.addEventListener("pointerup",n,!0),window.addEventListener("pointercancel",n,!0)}}function $(e,t,i){var n=g("button",e);return n.type="button",i&&n.addEventListener("pointerdown",V),n.addEventListener("click",(function(e){e.stopPropagation(),t(n,e)})),n}function G(e,t,i){if(e._icon!==t){var n=null==e._icon,l=e.querySelector(".k-icon");e._icon=t,l&&l.remove();var a=h(t,i);n||a.classList.add("k-mswap"),e.appendChild(a)}}function Q(e){var t=$("k-mbtn k-mbtn-skip",(function(){!function(e){var t=e.querySelectorAll(".k-mg-s");if(!(t.length<4)){for(var i=0;i<4;i++)t[i].getAnimations().forEach((function(e){e.cancel()}));var n=420;K(t[0],[{opacity:0},{opacity:0}],{duration:n}),K(t[3],[{transform:"translateX(0) scale(1)",opacity:1},{transform:"translateX("+.55*_+"px) scale(.55)",opacity:0,offset:.6},{transform:"translateX("+.7*_+"px) scale(.4)",opacity:0}],{duration:n,easing:"cubic-bezier(.3, .7, .4, 1)"}),K(t[2],[{transform:"translateX(0)",opacity:1},{transform:"translateX("+_+"px)",opacity:1}],{duration:n,easing:Z}),K(t[1],[{transform:"scale(0)",opacity:0},{transform:"scale(1)",opacity:1}],{duration:350,delay:70,easing:Z,fill:"backwards"})}}(t.firstChild),U(t),j(e>0?"next":"prev")}),!0);return t.innerHTML='<svg class="k-mglyph k-mg-skip" width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><g'+(e<0?' transform="matrix(-1 0 0 1 24 0)"':"")+'><path class="k-mg-s k-mg-s01" d="'+H+X+'"/><path class="k-mg-s k-mg-s0" d="'+H+'"/><path class="k-mg-s k-mg-s1" d="'+H+'"/><path class="k-mg-s k-mg-s1" d="'+X+'"/></g></svg>',t}function ee(){var t=e.loc||{text:"MazsOS",icon:"compass"},i=g("span","k-isl-loc");return t.img?i.appendChild(v(t.img,"k-isl-loc-img")):i.appendChild(h(t.icon||"compass",13)),i.appendChild(g("span","k-isl-loc-text",t.text)),i._key=JSON.stringify(t),i}function te(){var t=Y,i=e.music,n=e.cfg.calls?e.call:null,l=e.timer,a=t.top.firstChild;a._key!==JSON.stringify(e.loc||{text:"MazsOS",icon:"compass"})&&t.top.replaceChild(ee(),a),n&&!t.full?(t.full=$("k-isl-fullcall",(function(){j("fullcall")})),t.full.appendChild(h("maximize",11)),t.top.insertBefore(t.full,t.edit)):!n&&t.full&&(t.full.remove(),t.full=null),I();var s,r,o,c=JSON.stringify(e.dms||[]);if(t.dmKey!==c&&(t.dmKey=c,t.dms&&(t.dms.remove(),t.dms=null),e.dms&&e.dms.length&&(t.dms=g("div","k-isl-dms"),t.dms.appendChild(g("span","k-isl-dms-label",e.cfg.s&&e.cfg.s.unread||"Unread")),e.dms.forEach((function(e){var i=$("k-isl-dm",(function(){j("dm",e.id)}));e.avatar?i.appendChild(v(e.avatar)):i.appendChild(h("users",14)),e.mentions>0&&i.appendChild(g("i","",e.mentions>9?"9+":String(e.mentions))),t.dms.appendChild(i)})))),i&&i.name){if(!t.music){var d=g("div","k-isl-dash-music"),u=v(i.image),p=g("div","k-isl-dash-meta"),m=g("div","k-isl-dash-ctrls");u.addEventListener("click",(function(e){e.stopPropagation(),j("music")})),u.addEventListener("load",(function(){var e=u._shown;u._shown=u.src,e&&e!==u.src&&K(u,[{filter:"blur(6px)",scale:"1.08",opacity:.5},{filter:"blur(0px)",scale:"1",opacity:1}],{duration:550,easing:R})}));var f=function(){var e=$("k-mbtn k-mbtn-play k-isl-play",(function(){e.pending=!t(),e.at=Date.now(),i(),U(e),j("play"),setTimeout((function(){null!=e.pending&&Date.now()-e.at>=1490&&(e.pending=null,i())}),1500)}),!0);function t(){return null!=e.pending?e.pending:!!e.real}function i(){e.firstChild.classList.toggle("k-on",t())}return e.innerHTML='<svg class="k-mglyph k-mg-pp" width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path class="k-mg-a" d="'+W+'"/><path class="k-mg-b" d="'+J+'"/></svg>',e.setReal=function(t){t!==e.real&&(e.real=t,e.pending=null),i()},e}();m.appendChild(Q(-1)),m.appendChild(f),m.appendChild(Q(1)),d.appendChild(u),d.appendChild(p),d.appendChild(m),t.music={el:d,cover:u,meta:p,play:f,uri:null}}var k=t.music;if(k.uri!==i.uri){k.uri=i.uri,i.uri!==t.firstTrack&&(t.trackChanged=!0);var y=t.trackChanged?" k-mtrack-in":"";k.meta.textContent="",k.title=(s=i.name,r=g("span","k-marquee "+("k-isl-title"+y)),o=g("span","k-marquee-inner",s),r.appendChild(o),r.measure=function(){var e=o.scrollWidth-r.clientWidth,t=e>4?e+16:0;r.classList.toggle("k-marquee-on",!!t),r.style.setProperty("--shift","-"+t+"px"),r.style.setProperty("--mdur",Math.max(6,t/18)+"s")},r),k.meta.appendChild(k.title),k.meta.appendChild(g("span","k-isl-sub"+(t.trackChanged?" k-mtrack-in k-mtrack-d1":""),i.artist||"")),/^https:\\/\\//.test(i.image||"")&&k.cover.getAttribute("src")!==i.image&&(k.cover.src=i.image),k.measure=!0}k.play.setReal(!!i.playing)}else t.music&&(t.music.el.remove(),t.music=null);if(l){if(!t.timer){var x=g("div","k-isl-dash-timer"),w=F(26),C=g("span","k-isl-dash-timer-text"),b=g("b","k-num"),L=g("span");C.appendChild(b),C.appendChild(L);var S=$("k-mbtn",(function(e){U(e),j("timerPause")}),!0),M=$("k-mbtn",(function(){j("timerStop")}),!0);M.appendChild(h("x",14)),x.appendChild(w),x.appendChild(C),x.appendChild(S),x.appendChild(M),t.timer={el:x,ring:w,time:b,label:L,pause:S}}t.timer.label.textContent=l.label||"",G(t.timer.pause,l.paused?"play":"pause",14),D()}else t.timer&&(t.timer.el.remove(),t.timer=null);if(n){if(!t.call){var E=g("div","k-isl-dash-call"),A=g("span","k-isl-dash-call-name"),z=$("k-mbtn",(function(e){U(e),j("mute")}),!0),O=$("k-mbtn",(function(e){U(e),j("deafen")}),!0),P=$("k-mbtn k-danger",(function(){j("leave")}),!0);P.appendChild(h("mazs-phone-end",16)),E.appendChild(g("i","k-isl-call-dot")),E.appendChild(A),E.appendChild(z),E.appendChild(O),E.appendChild(P),t.call={el:E,name:A,mute:z,deaf:O}}t.call.name.textContent=n.name||"",t.call.mute.classList.toggle("k-warn",!!n.muted),t.call.deaf.classList.toggle("k-warn",!!n.deaf),G(t.call.mute,n.muted?"mic-off":"mic",14),G(t.call.deaf,n.deaf?"headphone-off":"headphones",14)}else t.call&&(t.call.el.remove(),t.call=null);[t.top,t.dms,t.music&&t.music.el,t.timer&&t.timer.el,t.call&&t.call.el].filter(Boolean).forEach((function(e,i){t.root.children[i]!==e&&t.root.insertBefore(e,t.root.children[i]||null)})),t.music&&t.music.measure&&(t.music.measure=!1,t.music.title.measure())}var ie=null,ne="";function le(t){var i=e.fill,l=i?i.cls+JSON.stringify(i.style):"";if(l!==ne){ne=l;var a=ie;ie=null,a&&(a.classList.remove("k-on"),setTimeout((function(){a.remove()}),460)),i&&(k(ie=g("span",i.cls),i.style),ie.setAttribute("aria-hidden","true"),ie.appendChild(g("i","k-isl-fill-paint")),n.appendChild(ie),ie.offsetWidth)}ie&&ie.classList.toggle("k-on",t)}function ae(){var n,l,s,o=e.event;if("dash"!==A&&(Y=null),o)A!=="ev"+o.id&&function(e){z=null,O={};var t=g("div","k-isl-ev k-isl-ev-"+e.kind);if(e.image)t.appendChild(v(e.image,"k-isl-img"+("message"===e.kind?" k-round":"")));else{var i=g("span","k-isl-ico");i.appendChild(h(e.icon||"bell",18,e.iconSvg)),t.appendChild(i)}var n=g("span","k-isl-text");if(n.appendChild(g("span","k-isl-title",e.title||"")),e.subtitle&&n.appendChild(g("span","k-isl-sub",e.subtitle)),t.appendChild(n),"track"===e.kind){var l=g("span","k-eq k-eq-on");l.appendChild(g("i")),l.appendChild(g("i")),l.appendChild(g("i")),t.appendChild(l)}P("ev"+e.id,t)}(o),n="event";else if(e.dash&&!r)"dash"!==A?function(){z=null,O={};var t=g("div","k-isl-dash"),i=g("div","k-isl-dash-row"),n=g("span","k-isl-clock"),l=g("span"),a=g("b");n.appendChild(l),n.appendChild(a),n.addEventListener("click",(function(e){e.stopPropagation(),j("calendar")})),O.clock={el:n,daySpan:l,b:a,day:null};var s=$("k-isl-fullcall k-ovl-edit",(function(){console.log("mz:"+JSON.stringify({t:"edit"}))}));s.appendChild(h("pencil",11)),i.appendChild(ee()),i.appendChild(s),i.appendChild(n),t.appendChild(i),Y={root:t,top:i,edit:s,track:e.music&&e.music.uri,firstTrack:e.music&&e.music.uri,trackChanged:!1},P("dash",t),te()}():te(),n="dash",i.classList.remove("k-isl-lyric"),i.classList.toggle("k-isl-filled",!!e.fill),le(!!e.fill);else{"idle"!==A&&function(){z=g("span","k-isl-row"),O={};var e=g("span","k-isl-clock"),t=g("span"),i=g("b");e.appendChild(t),e.appendChild(i),O.clock={el:e,daySpan:t,b:i,day:null},z.appendChild(e),P("idle",z)}(),n="idle",l=e.timer,s=O.timer,l?(s||((s=O.timer={el:g("span","k-isl-timer"),ring:F(16),time:g("b","k-num")}).el.appendChild(s.ring),s.el.appendChild(s.time),z.insertBefore(s.el,z.firstChild)),s.el.classList.toggle("k-paused",!!l.paused),D()):s&&(s.el.remove(),O.timer=null),function(){var t=e.cfg.calls?e.call:null,i=O.call;if(t){i||((i=O.call={el:g("span","k-isl-call"),who:g("span","k-isl-call-who"),time:g("b","k-num"),av:"-",muted:null}).el.appendChild(i.who),i.el.appendChild(i.time),z.insertBefore(i.el,O.timer?O.timer.el.nextSibling:z.firstChild));var n=t.avatar||"";if(i.av!==n&&(i.av=n,i.who.textContent="",i.who.classList.toggle("k-on",!!n),i.who.appendChild(n?v(n):g("i","k-isl-call-dot"))),i.since=t.since||Date.now(),i.time.textContent=x(Date.now()-i.since),i.muted!==!!t.muted){i.muted=!!t.muted;var l=i.el.querySelector(".k-icon");l&&l.remove(),i.muted&&i.el.appendChild(h("mic-off",12))}}else i&&(i.el.remove(),O.call=null)}(),function(){var t=!e.game||e.cfg.calls&&e.call?null:e.game,i=O.game;if(t){if(!i){(i=O.game={el:g("span","k-isl-game"),name:g("span","k-isl-game-name"),time:g("b","k-num")}).el.appendChild(h("gamepad-2",13)),i.el.appendChild(i.name),i.el.appendChild(i.time);var n=O.call?O.call.el.nextSibling:O.timer?O.timer.el.nextSibling:z.firstChild;z.insertBefore(i.el,n)}i.name.textContent!==t.name&&(i.name.textContent=t.name),i.since=t.since,i.time.textContent=x(Date.now()-t.since)}else i&&(i.el.remove(),O.game=null)}();var c=T();q(c),I(),i.classList.toggle("k-isl-lyric","lyric"===c.kind);var d=!!e.fill&&(e.cfg.keepStyle||"lyric"===c.kind||"song"===c.kind);i.classList.toggle("k-isl-filled",d),le(d)}if("event"===n){var u="event"===n&&"track"===o.kind&&!!e.fill&&!1!==e.cfg.keepOnTrack;i.classList.remove("k-isl-lyric"),i.classList.toggle("k-isl-filled",u),le(u)}i.classList.toggle("k-isl-m-idle","idle"===n),i.classList.toggle("k-isl-m-event","event"===n),i.classList.toggle("k-isl-m-dash","dash"===n),["message","track","info"].forEach((function(e){i.classList.toggle("k-isl-"+e,"event"===n&&o.kind===e)})),i.setAttribute("data-ifx",e.cfg.ifx||"classic");var p=e.shown&&("idle"!==n||!e.cfg.onlyEvents||!(!e.cfg.calls||!e.call));t.classList.toggle("gone",!p),fe(p),function(){if(clearTimeout(a.clock),clearInterval(a.tick),!e.shown)return;var t=new Date;a.clock=setTimeout((function(){e.event||ae()}),1e3*(60-t.getSeconds())-t.getMilliseconds()+30),!e.event&&(O.call||O.game||e.timer)&&(a.tick=setInterval((function(){O.call&&(O.call.time.textContent=x(Date.now()-O.call.since)),O.game&&(O.game.time.textContent=x(Date.now()-O.game.since)),D()}),1e3))}()}var se={},re=null;function oe(e,t,i){var n=1.2*t.w,l=1.8*t.h,a=Math.max(n/i.w,l/i.h),s=i.w*a,r=i.h*a;return{l:e/2-s/2,t:t.h/2-r/2,w:s,h:r}}function ce(e){var t=n.querySelector(".k-isl-fill-pic:not(.k-isl-fill-album)"),i=t&&t.querySelector(".k-isl-fill-paint");if(!t||!i)return null;var l=/url\\((["']?)(.*?)\\1\\)/.exec(t.style.getPropertyValue("--if-bg")),a=l?function(e,t){if(e in se)return se[e];se[e]=null;var i=new Image;return i.onload=function(){se[e]=i.naturalWidth&&i.naturalHeight?{w:i.naturalWidth,h:i.naturalHeight}:null,t()},i.src=e,null}(l[2],e):null;return a?{fill:t,paint:i,size:a}:(t.removeAttribute("data-geo"),null)}function de(e,t){var i=e.style;i.left=t.l.toFixed(1)+"px",i.top=t.t.toFixed(1)+"px",i.width=t.w.toFixed(1)+"px",i.height=t.h.toFixed(1)+"px"}function ue(e){var t=ce((function(){ue(e)}));t&&(t.fill.hasAttribute("data-geo")||t.fill.setAttribute("data-geo",""),t.paint.getAnimations().some((function(e){return"k-fill-move"===e.id}))||de(t.paint,oe(i.clientWidth,e,t.size)))}function pe(e){e.pause(),e.currentTime=0,requestAnimationFrame((function(){var t=i.getAnimations().find((function(e){return"clip-path"===e.transitionProperty}));t?t.ready.then((function(){null!=t.startTime?e.startTime=t.startTime:e.play()})).catch((function(){e.play()})):e.play()}))}function me(t,a,s){var r=Math.abs(a.w-t.w)+1.6*Math.abs(a.h-t.h);if(!(r<1)){var o,c,d,u,p,m,f,g=Math.min(1,r/150)*s,h=(o=getComputedStyle(i),c=o.transitionProperty.split(",").map((function(e){return e.trim()})),d=Math.max(0,c.indexOf("clip-path")),u=o.transitionDuration.split(","),p=(u[d]||u[0]||"0s").trim(),m=parseFloat(p)*(/ms$/.test(p)?1:1e3),f=(o.transitionTimingFunction.split(/,(?![^(]*\\))/)[d]||"ease").trim(),{ms:isFinite(m)?m:0,easing:f}),v=e.cfg.ifx;try{var k=ce((function(){ue(a)}));if(k){k.fill.setAttribute("data-geo","");var y=oe(i.clientWidth,t,k.size),x=oe(i.clientWidth,a,k.size);if(k.paint.getAnimations().filter((function(e){return"k-fill-move"===e.id})).forEach((function(e){e.cancel()})),de(k.paint,x),h.ms>0){var w=k.paint.animate([{transformOrigin:"0 0",transform:"translate("+(y.l-x.l).toFixed(1)+"px, "+(y.t-x.t).toFixed(1)+"px) scale("+(y.w/x.w).toFixed(4)+")"},{transformOrigin:"0 0",transform:"none"}],{duration:h.ms,easing:h.easing,fill:"backwards"});w.id="k-fill-move",pe(w)}}else{var C=n.querySelector(".k-isl-fill.k-on"),b=Math.max(t.w/Math.max(1,a.w),t.h/Math.max(1,a.h));if(C&&h.ms>0&&Math.abs(b-1)>.01){C.getAnimations().filter((function(e){return"k-fill-zoom"===e.id})).forEach((function(e){e.cancel()}));var L=C.animate([{scale:String(b)},{scale:"1"}],{duration:h.ms,easing:h.easing,fill:"backwards"});L.id="k-fill-zoom",pe(L)}}if(r<3||h.ms<=0)return;if("focus"===v){l.getAnimations().filter((function(e){return"k-focus"===e.id})).forEach((function(e){e.cancel()}));var S=(3+3*g).toFixed(1);l.animate([{filter:"blur(0px)",opacity:1},{filter:"blur("+S+"px)",opacity:.75,offset:.35},{filter:"blur(0px)",opacity:1}],{duration:Math.max(380,1.1*h.ms),easing:"cubic-bezier(.3, .6, .3, 1)"}).id="k-focus"}else if("halo"===v){var M=document.getElementById("wrap"),E=getComputedStyle(document.documentElement).getPropertyValue("--mazs-accent-rgb").trim()||"90 140 255",A="drop-shadow(0 7px 12px rgb(0 0 0 / .42))";M.getAnimations().filter((function(e){return"k-halo"===e.id})).forEach((function(e){e.cancel()})),M.animate([{filter:A+" drop-shadow(0 0 0px rgb("+E+" / 0))"},{filter:A+" drop-shadow(0 0 "+(10+8*g).toFixed(0)+"px rgb("+E+" / "+(.45+.35*g).toFixed(2)+"))",offset:.4},{filter:A+" drop-shadow(0 0 0px rgb("+E+" / 0))"}],{duration:Math.max(600,1.6*h.ms),easing:"cubic-bezier(.3, .6, .3, 1)"}).id="k-halo"}}catch(e){}}}function fe(t){var n=l.offsetWidth||150,a=l.offsetHeight||26,s={w:n,h:a};!re||re.w===n&&re.h===a||me(re,s,i.classList.contains("k-isl-lyric")?.4:1),re=s,ue(s);var r=w(),c=window.innerWidth/r,d=window.innerHeight/r,p=String(e.cfg.pos||"top"),m=(560-n)/2,f=(c-560)/2,g=p.indexOf("left")>=0?14-f-m:p.indexOf("right")>=0?c-14-f-m-n:0,h=p.indexOf("bottom")>=0?d-12-10-a:0;i.style.setProperty("--iw",n+"px"),i.style.setProperty("--ih",a+"px"),i.style.setProperty("--ir",Math.min(24,a/2)+"px"),i.style.setProperty("--tx",g+"px"),i.style.setProperty("--ty",h+"px");var v=JSON.stringify({t:"pill",x:Math.round(f+g+m),y:Math.round(10+h),w:n,h:a,vis:!!t});u={x:f+g+m,y:10+h,w:n,h:a},v!==o&&(o=v,console.log("mz:"+v)),ge()}function ge(){if(p){var t=p.offsetWidth||90,i=p.offsetHeight||26,n=String(e.cfg.pos||"top").indexOf("bottom")>=0,l=Math.round(u.x+u.w/2-t/2),a=Math.round(n?u.y-10-i:u.y+u.h+10);p.style.left=l+"px",p.style.top=a+"px",p.classList.toggle("k-up",n);var s=p.classList.contains("on"),r=JSON.stringify({t:"extra",x:l,y:a,w:t,h:i,on:s});r!==m&&(m=r,console.log("mz:"+r))}}function he(){clearTimeout(a.event),e.event=s.shift()||null,e.event&&(a.event=setTimeout(he,e.event.duration||6e3)),ae()}window.ResizeObserver&&new ResizeObserver((function(){fe(!t.classList.contains("gone"))})).observe(l),window.addEventListener("resize",(function(){fe(!t.classList.contains("gone"))})),document.fonts&&document.fonts.addEventListener("loadingdone",(function(){O.mid&&O.mid.view&&O.mid.view.measure(),fe(!t.classList.contains("gone"))})),window.__mz=function(n){if(n&&"object"==typeof n){var l,o,c=!1;if(n.vars&&k(document.documentElement,n.vars),n.icons)for(var m in n.icons)e.icons[m]=n.icons[m];if(n.cfg){e.cfg=Object.assign({},e.cfg,n.cfg);var f=String(e.cfg.pos||"top").split("-");["top","bottom","left","right"].forEach((function(e){t.classList.toggle("p-"+e,f.indexOf(e)>=0)})),t.style.zoom=String(w()),(e.cfg.fonts||[]).forEach((function(e){if(e&&!d[e]&&/^[\\w .-]{1,40}$/.test(e)){d[e]=1;var t=document.createElement("link");t.rel="stylesheet",t.href="https://fonts.googleapis.com/css2?family="+encodeURIComponent(e).replace(/%20/g,"+")+":wght@300..800&display=swap",document.head.appendChild(t)}})),c=!0}if("look"in n&&(e.look=n.look),"fill"in n&&(e.fill=n.fill),"loc"in n&&(e.loc=n.loc),"music"in n&&(function(e,t){if(!e||!t||e.uri!==t.uri||e.playing!==t.playing||e.name!==t.name||e.image!==t.image||e.artist!==t.artist)return!1;var i=e.playing?e.pos+(t.ts-e.ts):e.pos;return Math.abs(i-t.pos)<900}(e.music,n.music)||(c=!0),e.music=n.music),"lyrics"in n&&(e.lyrics=n.lyrics,c=!0),"call"in n&&(e.call=n.call),"dms"in n&&(e.dms=Array.isArray(n.dms)?n.dms:[]),"timer"in n&&(e.timer=n.timer),"dash"in n&&(e.dash=!!n.dash),"game"in n&&(e.game=n.game),"shown"in n&&(e.shown=!!n.shown,c=!0),"move"in n){var v=!r&&!!n.move;if(ke=v?{x:u.x,y:u.y,w:u.w,h:u.h}:null,r=!!n.move,t.classList.toggle("edit",r),ve=null,xe(null),v)try{i.animate([{scale:"1"},{scale:"1.045"},{scale:"1"}],{duration:420,easing:"cubic-bezier(.3, .7, .3, 1)"})}catch(e){}(v||p)&&(l=r,p||((p=g("button","k-ovl-hide")).type="button",p.appendChild(h("eye-off",13)),p.appendChild(g("span",null,e.cfg.s&&e.cfg.s.hide||"Ocultar")),p.addEventListener("pointerdown",(function(e){e.stopPropagation()})),p.addEventListener("click",(function(e){e.stopPropagation(),console.log("mz:"+JSON.stringify({t:"hide"}))})),t.appendChild(p)),p.classList.toggle("on",!!l),ge())}if(n.instant&&(t.classList.add("rs"),clearTimeout(a.rs),a.rs=setTimeout((function(){ve||t.classList.remove("rs")}),120)),c&&S(),n.event&&("message"===(o=n.event).kind?e.cfg.messages:"track"!==o.kind||e.cfg.music)){if(e.event&&"message"===n.event.kind&&"message"===e.event.kind)return s.unshift(n.event),void he();if(s.push(n.event),s.length>4&&s.splice(0,s.length-4),!e.event)return void he()}ae()}};var ve=null,ke=null,ye={in:"grab",tl:"nwse-resize",br:"nwse-resize",tr:"nesw-resize",bl:"nesw-resize"};function xe(e){document.documentElement.style.cursor=e||""}function we(e,t){var i=w(),n=u.x*i,l=u.y*i,a=u.w*i,s=u.h*i,r=Math.min(18*i,a/4),o=ke,c=!!o&&e>=o.x*i-8&&e<=(o.x+o.w)*i+8&&t>=o.y*i-8&&t<=(o.y+o.h)*i+8;if((!a||e<n||e>n+a||t<l||t>l+s)&&c)return"in";if(!a||e<n-8||e>n+a+8||t<l-8||t>l+s+8)return null;var d=e<n+r;return d||e>n+a-r?(t<l+s/2?"t":"b")+(d?"l":"r"):t>=l&&t<=l+s||c?"in":null}function Ce(e){if(ve){var i=ve;ve=null,console.log("mz:"+JSON.stringify("in"===i?{t:"drag",on:!1}:{t:"resize",on:!1})),"in"!==i&&(clearTimeout(a.rs),a.rs=setTimeout((function(){t.classList.remove("rs")}),200)),xe(e&&null!=e.clientX?ye[we(e.clientX,e.clientY)]:null)}}document.addEventListener("pointermove",(function(e){!ve||1&e.buttons?r&&!ve&&xe(e.target.closest&&e.target.closest(".k-ovl-hide")?null:ye[we(e.clientX,e.clientY)]):Ce(e)})),document.addEventListener("pointerdown",(function(e){if(!(!r||0!==e.button||e.target.closest&&e.target.closest(".k-ovl-hide"))){var i=we(e.clientX,e.clientY);if(i){try{document.documentElement.setPointerCapture(e.pointerId)}catch(e){}ve=i,ke=null,"in"===i?(xe("grabbing"),console.log("mz:"+JSON.stringify({t:"drag",on:!0,gx:e.clientX/w(),gy:e.clientY/w()}))):(t.classList.add("rs"),console.log("mz:"+JSON.stringify({t:"resize",on:!0,corner:i})))}}})),document.addEventListener("pointerup",Ce),document.addEventListener("pointercancel",Ce),document.addEventListener("lostpointercapture",Ce),window.addEventListener("blur",(function(){Ce()})),ae()}()</script></body></html>`;d();var En={spotify:null};d();var ba=require("child_process"),ka=require("electron"),ct=require("fs"),Gr=require("path");d();var ha="TVqQAAMAAAAEAAAA//8AALgAAAAAAAAAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgAAAAA4fug4AtAnNIbgBTM0hVGhpcyBwcm9ncmFtIGNhbm5vdCBiZSBydW4gaW4gRE9TIG1vZGUuDQ0KJAAAAAAAAABQRQAATAEDAMbT7MkAAAAAAAAAAOAAIgALATAAAAoAAAAIAAAAAAAAnikAAAAgAAAAQAAAAABAAAAgAAAAAgAABAAAAAAAAAAGAAAAAAAAAACAAAAAAgAAAAAAAAMAYIUAABAAABAAAAAAEAAAEAAAAAAAABAAAAAAAAAAAAAAAEwpAABPAAAAAEAAAGQFAAAAAAAAAAAAAAAAAAAAAAAAAGAAAAwAAAAwKQAAHAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAIAAACAAAAAAAAAAAAAAACCAAAEgAAAAAAAAAAAAAAC50ZXh0AAAApAkAAAAgAAAACgAAAAIAAAAAAAAAAAAAAAAAACAAAGAucnNyYwAAAGQFAAAAQAAAAAYAAAAMAAAAAAAAAAAAAAAAAABAAABALnJlbG9jAAAMAAAAAGAAAAACAAAAEgAAAAAAAAAAAAAAAAAAQAAAQgAAAAAAAAAAAAAAAAAAAACAKQAAAAAAAEgAAAACAAUARCEAAOwHAAABAAAAAgAABgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABMwAwCgAAAAAQAAEX4IAAAEJS0XJn4HAAAE/gYFAAAGcwwAAAolgAgAAARzDQAACiUXbw4AAApvDwAAChUKEgH+FQQAAAISAdAEAAACKBAAAAooEQAACn0DAAAEFwwSASgBAAAGLCEHewQAAAQXXywSB3sFAAAEfhIAAAooEwAACi0DFisBFwwIBi4XCAooFAAACghvFQAACigUAAAKbxYAAAofZCgXAAAKK5oucwQAAAaABwAABCoeAigYAAAKKhswAQAYAAAAAAAAACgZAAAKbxoAAAot9N4DJt4AFigbAAAKKgEQAAAAAAAADg4AAwwAAAFCU0pCAQABAAAAAAAMAAAAdjQuMC4zMDMxOQAAAAAFAGwAAADUAgAAI34AAEADAABkAwAAI1N0cmluZ3MAAAAApAYAAAQAAAAjVVMAqAYAABAAAAAjR1VJRAAAALgGAAA0AQAAI0Jsb2IAAAAAAAAAAgAAAVcVAhQJAgAAAPoBMwAWAAABAAAAGAAAAAUAAAAIAAAABQAAAAEAAAAbAAAACwAAAAEAAAABAAAAAQAAAAEAAAABAAAAAwAAAAAA3gEBAAAAAAAGAG4B7wIGAMAB7wIGAMgAvQIPAA8DAAAGAPMADAIGAKcBVQIGAE8BVQIGAAwBVQIGACkBVQIGAI4BVQIGANwAVQIGACQDQgIGAKMAQgIGAK0A7wIGAD8D+wEGAEwA+wEGAKgAQgIGAGQAQgIGAC8C0AIGALYCQgIGAIgAQgIGAIsCLwAGAIACLwAGADADQgIAAAAAGwAAAAAAAQABAIABEACeAgAAMQABAAEACwEQADkAAAA1AAEAAwALARAAJAAAADUAAwADAAMhEABIAAAAMQAHAAMABgBTA18ABgBhA18ABgDtAV8ABgAeA18ABgCWAjoABgA8A2IANgAXAGYAFgABAGoAAAAAAIAAkSBnAm4AAQBQIAAAAACRAFACdQACAPwgAAAAAJEYrwJ1AAIACCEAAAAAhhipAgYAAgAQIQAAAACDAAoABgACAAAAAQAsAgkAqQIBABEAqQIGABkAqQIKACkAqQIQADEAqQIQADkAqQIQAEEAqQIQAEkAqQIQAFEAqQIQAFkAqQIQAHEAqQIGAHkAqQIcAIEAqQIiAIEAUwAoAIEARQMGAIkAdgAtAJkA9AE0AKEAdQI6AKEAVQM9AKkASwNDALEAmQABALEAJgIGAIEAegJIAGEAqQIGAKkASQJNALkAkABSAMEAKwNIAC4ACwB5AC4AEwCCAC4AGwChAC4AIwCqAC4AKwD4AC4AMwAIAS4AOwAVAS4AQwAiAS4ASwD4AC4AUwD4AKMAWwAtARUANwIAAQMAZwIBAASAAAABAAAAAAAAAAAAAAAAAJ4CAAAEAAAAAAAAAAAAAABWAD8AAAAAAAMAAgAEAAIABQACAAAAADw+OV9fM18wADxNYWluPmJfXzNfMAA8PjkAPE1vZHVsZT4AQ1VSU09SSU5GTwBTeXN0ZW0uSU8AUE9JTlQAbXNjb3JsaWIAPD5jAFRocmVhZABzZXRfSXNCYWNrZ3JvdW5kAFJ1bnRpbWVUeXBlSGFuZGxlAEdldFR5cGVGcm9tSGFuZGxlAENvbnNvbGUAUmVhZExpbmUAV3JpdGVMaW5lAFZhbHVlVHlwZQBDb21waWxlckdlbmVyYXRlZEF0dHJpYnV0ZQBEZWJ1Z2dhYmxlQXR0cmlidXRlAEFzc2VtYmx5VGl0bGVBdHRyaWJ1dGUAVGFyZ2V0RnJhbWV3b3JrQXR0cmlidXRlAEFzc2VtYmx5RmlsZVZlcnNpb25BdHRyaWJ1dGUAQXNzZW1ibHlJbmZvcm1hdGlvbmFsVmVyc2lvbkF0dHJpYnV0ZQBBc3NlbWJseUNvbmZpZ3VyYXRpb25BdHRyaWJ1dGUAQ29tcGlsYXRpb25SZWxheGF0aW9uc0F0dHJpYnV0ZQBBc3NlbWJseVByb2R1Y3RBdHRyaWJ1dGUAQXNzZW1ibHlDb21wYW55QXR0cmlidXRlAFJ1bnRpbWVDb21wYXRpYmlsaXR5QXR0cmlidXRlAE1henNDdXJzb3IuZXhlAGNiU2l6ZQBTaXplT2YAU3lzdGVtLlRocmVhZGluZwBTeXN0ZW0uUnVudGltZS5WZXJzaW9uaW5nAEZsdXNoAGNpAE1hcnNoYWwAdXNlcjMyLmRsbABTeXN0ZW0AZ2V0X0luAE1haW4AU3lzdGVtLlJlZmxlY3Rpb24AR2V0Q3Vyc29ySW5mbwBaZXJvAFNsZWVwAFRleHRSZWFkZXIAVGV4dFdyaXRlcgBoQ3Vyc29yAE1henNDdXJzb3IALmN0b3IALmNjdG9yAEludFB0cgBTeXN0ZW0uRGlhZ25vc3RpY3MAU3lzdGVtLlJ1bnRpbWUuSW50ZXJvcFNlcnZpY2VzAFN5c3RlbS5SdW50aW1lLkNvbXBpbGVyU2VydmljZXMARGVidWdnaW5nTW9kZXMAZmxhZ3MAT2JqZWN0AEV4aXQARW52aXJvbm1lbnQAcHQAVGhyZWFkU3RhcnQAZ2V0X091dAB4AG9wX0luZXF1YWxpdHkAAAAAAAAm8RkT5GyaQKSxDdCY6/pqAAQgAQEIAyAAAQUgAQEREQQgAQEOBgcDCBEQCAUgAgEcGAUgAQESPQQgAQECBgABEkURSQUAAQgSRQIGGAUAAgIYGAQAABJZBAABAQgEAAASXQMgAA4It3pcVhk04IkCBggDBhEMAwYSFAMGEj0GAAECEBEQAwAAAQgBAAgAAAAAAB4BAAEAVAIWV3JhcE5vbkV4Y2VwdGlvblRocm93cwEIAQACAAAAAABNAQAcLk5FVEZyYW1ld29yayxWZXJzaW9uPXY0LjcuMgEAVA4URnJhbWV3b3JrRGlzcGxheU5hbWUULk5FVCBGcmFtZXdvcmsgNC43LjIPAQAKTWF6c0N1cnNvcgAADAEAB1JlbGVhc2UAAAwBAAcxLjAuMC4wAAAKAQAFMS4wLjAAAAQBAAAAAAAAAAAAAAAAAAAAAAAQAAAAAAAAAAAAAAAAAAAAdCkAAAAAAAAAAAAAjikAAAAgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAIApAAAAAAAAAAAAAAAAX0NvckV4ZU1haW4AbXNjb3JlZS5kbGwAAAAAAP8lACBAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACABAAAAAgAACAGAAAAFAAAIAAAAAAAAAAAAAAAAAAAAEAAQAAADgAAIAAAAAAAAAAAAAAAAAAAAEAAAAAAIAAAAAAAAAAAAAAAAAAAAAAAAEAAQAAAGgAAIAAAAAAAAAAAAAAAAAAAAEAAAAAAGQDAACQQAAA1AIAAAAAAAAAAAAA1AI0AAAAVgBTAF8AVgBFAFIAUwBJAE8ATgBfAEkATgBGAE8AAAAAAL0E7/4AAAEAAAABAAAAAAAAAAEAAAAAAD8AAAAAAAAABAAAAAEAAAAAAAAAAAAAAAAAAABEAAAAAQBWAGEAcgBGAGkAbABlAEkAbgBmAG8AAAAAACQABAAAAFQAcgBhAG4AcwBsAGEAdABpAG8AbgAAAAAAAACwBDQCAAABAFMAdAByAGkAbgBnAEYAaQBsAGUASQBuAGYAbwAAABACAAABADAAMAAwADAAMAA0AGIAMAAAADYACwABAEMAbwBtAHAAYQBuAHkATgBhAG0AZQAAAAAATQBhAHoAcwBDAHUAcgBzAG8AcgAAAAAAPgALAAEARgBpAGwAZQBEAGUAcwBjAHIAaQBwAHQAaQBvAG4AAAAAAE0AYQB6AHMAQwB1AHIAcwBvAHIAAAAAADAACAABAEYAaQBsAGUAVgBlAHIAcwBpAG8AbgAAAAAAMQAuADAALgAwAC4AMAAAAD4ADwABAEkAbgB0AGUAcgBuAGEAbABOAGEAbQBlAAAATQBhAHoAcwBDAHUAcgBzAG8AcgAuAGUAeABlAAAAAAAoAAIAAQBMAGUAZwBhAGwAQwBvAHAAeQByAGkAZwBoAHQAAAAgAAAARgAPAAEATwByAGkAZwBpAG4AYQBsAEYAaQBsAGUAbgBhAG0AZQAAAE0AYQB6AHMAQwB1AHIAcwBvAHIALgBlAHgAZQAAAAAANgALAAEAUAByAG8AZAB1AGMAdABOAGEAbQBlAAAAAABNAGEAegBzAEMAdQByAHMAbwByAAAAAAAwAAYAAQBQAHIAbwBkAHUAYwB0AFYAZQByAHMAaQBvAG4AAAAxAC4AMAAuADAAAAA4AAgAAQBBAHMAcwBlAG0AYgBsAHkAIABWAGUAcgBzAGkAbwBuAAAAMQAuADAALgAwAC4AMAAAAHRDAADqAQAAAAAAAAAAAADvu788P3htbCB2ZXJzaW9uPSIxLjAiIGVuY29kaW5nPSJVVEYtOCIgc3RhbmRhbG9uZT0ieWVzIj8+DQoNCjxhc3NlbWJseSB4bWxucz0idXJuOnNjaGVtYXMtbWljcm9zb2Z0LWNvbTphc20udjEiIG1hbmlmZXN0VmVyc2lvbj0iMS4wIj4NCiAgPGFzc2VtYmx5SWRlbnRpdHkgdmVyc2lvbj0iMS4wLjAuMCIgbmFtZT0iTXlBcHBsaWNhdGlvbi5hcHAiLz4NCiAgPHRydXN0SW5mbyB4bWxucz0idXJuOnNjaGVtYXMtbWljcm9zb2Z0LWNvbTphc20udjIiPg0KICAgIDxzZWN1cml0eT4NCiAgICAgIDxyZXF1ZXN0ZWRQcml2aWxlZ2VzIHhtbG5zPSJ1cm46c2NoZW1hcy1taWNyb3NvZnQtY29tOmFzbS52MyI+DQogICAgICAgIDxyZXF1ZXN0ZWRFeGVjdXRpb25MZXZlbCBsZXZlbD0iYXNJbnZva2VyIiB1aUFjY2Vzcz0iZmFsc2UiLz4NCiAgICAgIDwvcmVxdWVzdGVkUHJpdmlsZWdlcz4NCiAgICA8L3NlY3VyaXR5Pg0KICA8L3RydXN0SW5mbz4NCjwvYXNzZW1ibHk+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACAAAAwAAACgOQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA=",xa="b36bfdc1fd";var nd=String.raw`
using System;
using System.Runtime.InteropServices;
using System.Threading;

static class MazsCursor {
    [StructLayout(LayoutKind.Sequential)] struct POINT { public int x; public int y; }
    [StructLayout(LayoutKind.Sequential)] struct CURSORINFO { public int cbSize; public int flags; public IntPtr hCursor; public POINT pt; }
    [DllImport("user32.dll")] static extern bool GetCursorInfo(ref CURSORINFO ci);

    static void Main() {
        // Discord closes our input when it quits (or crashes): we go too
        Thread t = new Thread(delegate () { try { while (Console.In.ReadLine() != null) { } } catch { } Environment.Exit(0); });
        t.IsBackground = true;
        t.Start();
        int last = -1;
        CURSORINFO ci = new CURSORINFO();
        while (true) {
            ci.cbSize = Marshal.SizeOf(typeof(CURSORINFO));
            int v = 1;
            if (GetCursorInfo(ref ci)) v = ((ci.flags & 1) != 0 && ci.hCursor != IntPtr.Zero) ? 1 : 0;
            if (v != last) { last = v; Console.Out.WriteLine(v); Console.Out.Flush(); }
            Thread.Sleep(100);
        }
    }
}
`,de=null,Nt=null,Cn=!1,In=0,Rr;function Qr(){de=null,Nt=null,In++,clearTimeout(Rr),Cn&&In<6&&(Rr=setTimeout(()=>{Cn&&Ot(!0)},2e4*In))}function vl(){let t=(0,Gr.join)(ka.app.getPath("appData"),"MazsOS","bin"),e=(0,Gr.join)(t,`MazsCursor-${xa}.exe`);return(0,ct.existsSync)(e)||((0,ct.mkdirSync)(t,{recursive:!0}),(0,ct.writeFileSync)(e,Buffer.from(ha,"base64"))),e}function Ot(t){if(Cn=t,!t){if(clearTimeout(Rr),de)try{de.stdin?.end(),de.kill()}catch{}de=null,Nt=null;return}if(!(de||In>=6||process.platform!=="win32"))try{let e=(0,ba.spawn)(vl(),[],{windowsHide:!0,stdio:["pipe","pipe","ignore"]});de=e;let n="";e.stdout.setEncoding("utf8"),e.stdout.on("data",i=>{n+=i;let a=n.split(/\r?\n/);n=a.pop()??"";for(let o of a)(o==="0"||o==="1")&&(Nt=o==="1")});let r=Date.now();e.on("error",()=>{de===e&&Qr()}),e.on("exit",()=>{de===e&&(Date.now()-r<15e3?Qr():(de=null,Nt=null,Cn&&Ot(!0)))})}catch{Qr()}}function wa(){return Nt}d();var Ga=require("http");d();var Ba=require("crypto"),Sa=require("events"),Ma=require("http"),yl="258EAFA5-E914-47DA-95CA-C5AB0DC85B11",Da=16*1024*1024,zl=0,Pr=1,va=2,ya=8,za=9,Ea=10;var K=1,Lt=2,Ia=3,Ca=new TextDecoder("utf-8",{fatal:!0});function El(t){return t>=1e3&&t<=1014&&t!==1004&&t!==1005&&t!==1006||t>=3e3&&t<=4999}var Tr=class extends Sa.EventEmitter{constructor(n,r,i=Da){super();this.socket=n;this.req=r;this.maxPayload=i;this.origin=typeof r.headers.origin=="string"?r.headers.origin:void 0,this.remoteAddress=n.remoteAddress,n.setTimeout(0),n.setNoDelay(!0),n.setKeepAlive(!0,3e4),n.on("data",a=>this.feed(a)),n.on("error",a=>{this.listenerCount("error")&&this.emit("error",a)}),n.on("end",()=>{n.destroyed||n.end()}),n.on("close",()=>this.finalize())}socket;req;maxPayload;readyState=K;lastSeen=Date.now();origin;remoteAddress;chunks=[];buffered=0;fragments=null;fragOpcode=0;fragSize=0;inputClosed=!1;closeFrameSent=!1;closeCode=1006;closeReason="";closeTimer=null;emittedClose=!1;get bufferedAmount(){return this.socket.writableLength}feed(n){if(!(this.inputClosed||!n.length)){this.lastSeen=Date.now(),this.chunks.push(n),this.buffered+=n.length;try{for(;this.parseFrame(););}catch(r){this.fail(1011,"internal error"),this.listenerCount("error")&&this.emit("error",r)}}}send(n){return this.readyState!==K?!1:typeof n=="string"?this.sendFrame(Pr,Buffer.from(n,"utf8")):this.sendFrame(va,Buffer.isBuffer(n)?n:Buffer.from(n.buffer,n.byteOffset,n.byteLength))}ping(n=Buffer.alloc(0)){if(this.readyState!==K)return!1;let r=typeof n=="string"?Buffer.from(n):n;return this.sendFrame(za,r.subarray(0,125))}close(n=1e3,r=""){this.readyState>=Lt||(this.readyState=Lt,this.closeCode=n,this.closeReason=r,this.sendClose(n,r),this.closeTimer=setTimeout(()=>this.socket.destroy(),2e3),this.closeTimer.unref?.())}terminate(){this.readyState!==Ia&&(this.readyState=Lt,this.socket.destroy())}peek(n){let r=this.chunks[0];if(r.length>=n)return r.subarray(0,n);let i=Buffer.allocUnsafe(n),a=0;for(let o of this.chunks){let s=Math.min(o.length,n-a);if(o.copy(i,a,0,s),a+=s,a===n)break}return i}consume(n){this.buffered-=n;let r=this.chunks[0];if(r.length===n)return this.chunks.shift(),r;if(r.length>n)return this.chunks[0]=r.subarray(n),r.subarray(0,n);let i=Buffer.allocUnsafe(n),a=0;for(;a<n;){let o=this.chunks[0],s=Math.min(o.length,n-a);o.copy(i,a,0,s),a+=s,s===o.length?this.chunks.shift():this.chunks[0]=o.subarray(s)}return i}parseFrame(){if(this.inputClosed||this.buffered<2)return!1;let n=this.peek(2),r=n[0],i=n[1],a=(r&128)!==0,o=r&15,s=(i&128)!==0,l=i&127,A=2;if(r&112)return this.fail(1002,"reserved bits set");if(!s)return this.fail(1002,"client frames must be masked");if(l===126){if(this.buffered<4)return!1;l=this.peek(4).readUInt16BE(2),A=4}else if(l===127){if(this.buffered<10)return!1;let g=this.peek(10),u=g.readUInt32BE(2),h=g.readUInt32BE(6);if(u>2097151)return this.fail(1009,"frame too large");l=u*4294967296+h,A=10}if(o>=8){if(!a)return this.fail(1002,"fragmented control frame");if(l>125)return this.fail(1002,"control frame too large")}if(l>this.maxPayload)return this.fail(1009,"frame too large");if(this.buffered<A+4+l)return!1;this.consume(A);let c=this.consume(4),p=l?this.consume(l):Buffer.alloc(0);for(let g=0;g<p.length;g++)p[g]^=c[g&3];return this.handleFrame(a,o,p),!0}handleFrame(n,r,i){switch(r){case Pr:case va:if(this.fragments)return void this.fail(1002,"expected continuation frame");if(n)return this.deliver(r,i);this.fragments=[i],this.fragOpcode=r,this.fragSize=i.length;return;case zl:{if(!this.fragments)return void this.fail(1002,"unexpected continuation frame");if(this.fragSize+=i.length,this.fragSize>this.maxPayload)return void this.fail(1009,"message too large");if(this.fragments.push(i),!n)return;let a=Buffer.concat(this.fragments,this.fragSize),o=this.fragOpcode;return this.fragments=null,this.fragSize=0,this.deliver(o,a)}case ya:{let a=1005,o="";if(i.length===1)return void this.fail(1002,"invalid close payload");if(i.length>=2){if(a=i.readUInt16BE(0),!El(a))return void this.fail(1002,"invalid close code");try{o=Ca.decode(i.subarray(2))}catch{return void this.fail(1007,"invalid close reason")}}this.inputClosed=!0,this.readyState===K&&(this.closeCode=a,this.closeReason=o),this.readyState=Lt,this.closeFrameSent||this.sendClose(a===1005?1e3:a,""),this.socket.end(),this.closeTimer||(this.closeTimer=setTimeout(()=>this.socket.destroy(),2e3),this.closeTimer.unref?.());return}case za:this.readyState===K&&this.sendFrame(Ea,i),this.emit("ping",i);return;case Ea:this.emit("pong",i);return;default:return void this.fail(1002,"unknown opcode")}}deliver(n,r){if(this.readyState===K)if(n===Pr){let i;try{i=Ca.decode(r)}catch{return void this.fail(1007,"invalid utf-8")}this.emit("message",i,!1)}else this.emit("message",r,!0)}fail(n,r){return this.inputClosed=!0,this.chunks=[],this.buffered=0,this.readyState===K&&(this.closeCode=n,this.closeReason=r),this.readyState=Lt,this.sendClose(n,r),this.socket.end(),this.closeTimer||(this.closeTimer=setTimeout(()=>this.socket.destroy(),1e3),this.closeTimer.unref?.()),!1}sendClose(n,r){if(this.closeFrameSent)return;this.closeFrameSent=!0;let i=Buffer.from(r,"utf8").subarray(0,123),a=Buffer.allocUnsafe(2+i.length);a.writeUInt16BE(n,0),i.copy(a,2),this.sendFrame(ya,a)}sendFrame(n,r){let i=this.socket;if(i.destroyed||!i.writable)return!1;let a=r.length,o;a<126?(o=Buffer.allocUnsafe(2),o[1]=a):a<65536?(o=Buffer.allocUnsafe(4),o[1]=126,o.writeUInt16BE(a,2)):(o=Buffer.allocUnsafe(10),o[1]=127,o.writeUInt32BE(Math.floor(a/4294967296),2),o.writeUInt32BE(a>>>0,6)),o[0]=128|n;try{return a<16384?i.write(Buffer.concat([o,r],o.length+a)):(i.write(o),i.write(r)),!0}catch{return!1}}finalize(){this.closeTimer&&clearTimeout(this.closeTimer),this.closeTimer=null,this.readyState=Ia,this.inputClosed=!0,this.chunks=[],this.fragments=null,!this.emittedClose&&(this.emittedClose=!0,this.emit("close",this.closeCode,this.closeReason))}};function pt(t,e,n=[]){let r=Ma.STATUS_CODES[e]??"Error";try{t.end(`HTTP/1.1 ${e} ${r}\r
Connection: close\r
Content-Type: text/plain; charset=utf-8\r
Content-Length: ${Buffer.byteLength(r)}\r
`+n.map(i=>i+`\r
`).join("")+`\r
`+r)}catch{}setTimeout(()=>t.destroy(),1e3).unref?.()}function Qa(t,e,n){let r=new Set,i=e.maxPayload??Da,a=e.heartbeatMs??15e3,o=(l,A,c)=>{A.on("error",()=>{});let p=(l.url??"/").split("?")[0];if(e.path&&p!==e.path)return pt(A,404);if(l.method!=="GET")return pt(A,405);let g=String(l.headers.upgrade??"").toLowerCase(),u=String(l.headers.connection??"").toLowerCase().split(/\s*,\s*/);if(g!=="websocket"||!u.includes("upgrade"))return pt(A,400);let h=String(l.headers["sec-websocket-key"]??"").trim();if(!/^[A-Za-z0-9+/]{22}==$/.test(h))return pt(A,400);if(l.headers["sec-websocket-version"]!=="13")return pt(A,426,["Sec-WebSocket-Version: 13"]);if(e.verify){let B;try{B=e.verify(l)}catch{B=500}if(B!==!0)return pt(A,typeof B=="number"?B:403)}let I=["HTTP/1.1 101 Switching Protocols","Upgrade: websocket","Connection: Upgrade",`Sec-WebSocket-Accept: ${(0,Ba.createHash)("sha1").update(h+yl).digest("base64")}`],G=l.headers["sec-websocket-protocol"];if(typeof G=="string"&&G.trim()){let B=G.split(",")[0].trim();/^[\w.-]+$/.test(B)&&I.push(`Sec-WebSocket-Protocol: ${B}`)}try{A.write(I.join(`\r
`)+`\r
\r
`)}catch{A.destroy();return}let P=new Tr(A,l,i);r.add(P),P.once("close",()=>r.delete(P));try{n(P,l)}catch{P.close(1011,"internal error");return}c?.length&&P.feed(Buffer.from(c))};t.on("upgrade",o);let s=null;return a>0&&(s=setInterval(()=>{let l=Date.now();for(let A of r)A.readyState===K&&(l-A.lastSeen>a*2?A.terminate():A.ping())},a),s.unref?.()),{clients:r,close(l=1001,A="server shutting down"){t.off("upgrade",o),s&&clearInterval(s),s=null;for(let c of r)c.close(l,A),setTimeout(()=>c.terminate(),500).unref?.()}}}var Il=[47823,47824,47825,47826,47827],Ra="/mazs",Cl=new Set(["https://xpui.app.spotify.com"]),Bl=8e3,Pa=750,Ta=1e4;function Bn(){return{source:"none",connected:!1,track:null,isPlaying:!1,position:0,timestamp:Date.now(),volume:1,shuffle:!1,repeat:0,liked:!1}}var f={server:null,wss:null,port:0,listening:!1,starting:null,retryAt:0,error:void 0,active:null,client:{},lastSeen:0,connectedAt:0,state:Bn(),version:1,nextId:1,pending:new Map},O=(t,e=2048)=>typeof t=="string"?t.slice(0,e):t==null?"":String(t).slice(0,e),ke=(t,e=0)=>{let n=typeof t=="number"?t:Number(t);return Number.isFinite(n)?n:e},Sl=/^#[0-9a-f]{6}$/i;function Ml(t){return Array.isArray(t)?t.slice(0,32).filter(e=>e&&typeof e=="object").map(e=>({name:O(e.name,512),uri:O(e.uri,256)})):[]}function Dl(t){if(!t||typeof t!="object"||!t.uri)return null;let e=t.album&&typeof t.album=="object"?t.album:{},n={uri:O(t.uri,512),id:O(t.id,256),name:O(t.name,1024),artists:Ml(t.artists),album:{name:O(e.name,1024),uri:O(e.uri,512),image:O(e.image,1024)},duration:Math.max(0,ke(t.duration))};return e.imageSmall&&(n.album.imageSmall=O(e.imageSmall,1024)),t.explicit!=null&&(n.explicit=!!t.explicit),t.isLocal!=null&&(n.isLocal=!!t.isLocal),n}function Ql(t){if(!t||typeof t!="object")return;let e={},n=!1;for(let r of["vibrant","darkVibrant","lightVibrant","prominent","desaturated"])typeof t[r]=="string"&&Sl.test(t[r])&&(e[r]=t[r].toLowerCase(),n=!0);return n?e:void 0}function Gl(t){let e=t&&typeof t=="object"?t:{},n=Dl(e.track),r=Math.max(0,ke(e.position));n?.duration&&(r=Math.min(r,n.duration));let i=ke(e.repeat),a={source:"spicetify",connected:!0,track:n,isPlaying:!!e.isPlaying&&!!n,position:r,timestamp:ke(e.timestamp,Date.now())||Date.now(),volume:Math.min(1,Math.max(0,ke(e.volume,1))),shuffle:!!e.shuffle,repeat:i===1||i===2?i:0,liked:!!e.liked};e.context&&typeof e.context=="object"&&e.context.uri&&(a.context={uri:O(e.context.uri,512)},e.context.name&&(a.context.name=O(e.context.name,512)));let o=Ql(e.palette);return o&&(a.palette=o),a}function Fr(t,e){return t.isPlaying?t.position+(e-t.timestamp):t.position}function Rl(t,e){if(t.isPlaying!==e.isPlaying||t.source!==e.source||t.connected!==e.connected||Math.abs(Fr(t,e.timestamp)-e.position)>Pa)return!1;let n=({position:r,timestamp:i,...a})=>a;return JSON.stringify(n(t))===JSON.stringify(n(e))}function Vt(t){f.state=t,f.version++;try{En.spotify?.(t)}catch{}}function Sn(t,e){if(!t||t.readyState!==K)return!1;try{return t.send(JSON.stringify(e))}catch{return!1}}function Ur(t,e){for(let[n,r]of f.pending)t&&r.ws!==t||(clearTimeout(r.timer),f.pending.delete(n),r.reject(new Error(e)))}function Pl(t){let e=f.active;f.active=t,f.client={},f.connectedAt=f.lastSeen=Date.now(),e&&e!==t&&(Ur(e,"Spotify bridge connection was replaced"),e.close(4e3,"replaced by a newer connection")),t.on("message",(n,r)=>{r||Fl(t,n)}),t.on("close",()=>Tl(t)),Vt({...Bn(),source:"spicetify",connected:!0}),Sn(t,{type:"welcome",server:"mazs-os",protocol:1})}function Tl(t){Ur(t,"Spotify bridge disconnected"),f.active===t&&(f.active=null,f.client={},Vt(Bn()))}function Fl(t,e){let n;try{n=JSON.parse(e)}catch{return}if(!(!n||typeof n!="object")){if(n.type==="response"){let r=ke(n.id,-1),i=f.pending.get(r);if(!i||i.ws!==t)return;f.pending.delete(r),clearTimeout(i.timer),n.ok===!1?i.reject(new Error(O(n.error)||`Spotify request "${i.method}" failed`)):i.resolve(n.result??null);return}if(t===f.active)switch(f.lastSeen=Date.now(),n.type){case"hello":f.client={version:n.version?O(n.version,64):void 0,spotifyVersion:n.spotifyVersion?O(n.spotifyVersion,128):void 0,spicetifyVersion:n.spicetifyVersion?O(n.spicetifyVersion,64):void 0};break;case"state":{let r=Gl(n.state);Rl(f.state,r)||Vt(r);break}case"position":{let r=f.state;if(!r.track||!r.connected)break;let i=ke(n.timestamp,Date.now())||Date.now(),a=n.isPlaying==null?r.isPlaying:!!n.isPlaying,o=Math.max(0,ke(n.position,Fr(r,i)));r.track.duration&&(o=Math.min(o,r.track.duration)),(a!==r.isPlaying||Math.abs(Fr(r,i)-o)>Pa)&&Vt({...r,isPlaying:a,position:o,timestamp:i});break}case"ping":Sn(t,{type:"pong",t:Date.now()});break}}}function Ul(t){return new Promise((e,n)=>{let r=(0,Ga.createServer)((a,o)=>{let s=(a.url??"").split("?")[0]===Ra;o.writeHead(s?426:404,{"Content-Type":"text/plain; charset=utf-8","Cache-Control":"no-store"}),o.end(s?"Upgrade Required":"Not Found")}),i=a=>{r.close(),n(a)};r.once("error",i),r.listen(t,"127.0.0.1",()=>{r.off("error",i),r.on("error",a=>{f.error=String(a?.message??a)}),e(r)})})}async function Wl(){let t=[];for(let e of Il)try{let n=await Ul(e);f.server=n,f.port=e,f.listening=!0,f.error=void 0,f.wss=Qa(n,{path:Ra,heartbeatMs:15e3,verify:r=>{let{origin:i}=r.headers;return i===void 0||Cl.has(i)?!0:403}},Pl),n.on("close",()=>{f.server===n&&(f.listening=!1,f.server=null)});return}catch(n){t.push(`${e}: ${n?.code??n?.message??n}`)}f.error=`Could not listen on any port (${t.join(", ")})`,f.retryAt=Date.now()+Ta}function Yt(){return f.listening?Promise.resolve():f.starting?f.starting:Date.now()<f.retryAt?Promise.resolve():(f.starting=Wl().catch(t=>{f.error=String(t?.message??t),f.retryAt=Date.now()+Ta}).finally(()=>{f.starting=null}),f.starting)}async function Nl(t){return await Yt(),Fa()}async function Ol(t){f.starting&&await f.starting,Ur(null,"Spotify bridge stopped");let{server:e,wss:n}=f;f.active=null,f.client={},f.wss=null,f.server=null,f.listening=!1,f.port=0,f.retryAt=0,Vt(Bn()),n?.close(1001,"server stopped"),e&&await new Promise(r=>{e.close(()=>r()),e.closeAllConnections?.();for(let i of n?.clients??[])i.terminate()})}async function Ll(t,e){return await Yt(),e===f.version?null:{version:f.version,state:f.state}}async function Vl(t,e,n){return await Yt(),typeof e!="string"||!/^[A-Za-z][\w.-]{0,63}$/.test(e)?!1:Sn(f.active,{type:"cmd",cmd:e,args:Array.isArray(n)?n:[]})}async function Wr(t,e,n,r){if(await Yt(),typeof e!="string"||!/^[A-Za-z][\w.-]{0,63}$/.test(e))throw new Error("Invalid Spotify request method");let i=f.active;if(!i||i.readyState!==K)throw new Error("Spotify bridge not connected");let a=Math.min(6e4,Math.max(50,ke(r?.timeoutMs,Bl))),o=f.nextId++;return new Promise((s,l)=>{let A=setTimeout(()=>{f.pending.delete(o),l(new Error(`Spotify request "${e}" timed out after ${a}ms`))},a);f.pending.set(o,{ws:i,method:e,resolve:s,reject:l,timer:A}),Sn(i,{type:"req",id:o,method:e,args:Array.isArray(n)?n:[]})||(clearTimeout(A),f.pending.delete(o),l(new Error("Spotify bridge not connected")))})}async function Fa(t){await Yt();let e=!!f.active&&f.active.readyState===K;return{port:f.port,listening:f.listening,connected:e,clientVersion:e?f.client.version:void 0,spotifyVersion:e?f.client.spotifyVersion:void 0,spicetifyVersion:e?f.client.spicetifyVersion:void 0,lastSeen:f.lastSeen||void 0,connectedAt:e?f.connectedAt:void 0,version:f.version,error:f.error}}function ve(t){return(...e)=>{try{t(...e)}catch(n){console.warn("[MazsOS] island outside Discord:",n)}}}var Yl=640,Hl=290,Mn={x:14,top:10,bottom:12},Qn={top:{h:"center",v:"top",dx:0,dy:10},"top-left":{h:"left",v:"top",dx:16,dy:10},"top-right":{h:"right",v:"top",dx:16,dy:10},bottom:{h:"center",v:"bottom",dx:0,dy:12},"bottom-left":{h:"left",v:"bottom",dx:16,dy:12},"bottom-right":{h:"right",v:"bottom",dx:16,dy:12}},k=null,ft=!1,Gn=[],_=null,M=null,Vr=!0,q=!1,Yr,Nr,Ua=0,Rn=null,mt,Y=null,Va=null,Pn=null,Ya={},_l=["look","fill","loc","vars","icons","dms","timer"],$={x:250,y:10,w:140,h:32,vis:!1},Hr={x:0,y:0,w:0,h:0,vis:!1},dt=0,je=!1,U=!1,He=!1,gt=0,_r={x:0,y:0},Kr,Or={x:NaN,y:NaN},Me=null,jr=!1,Ht=!1,Zr=null,ht=!1,Ha=0,_e=null,ut=null,Jr=()=>(0,Un.join)(L.app.getPath("appData"),"MazsOS","island.json");function jl(){try{let t=JSON.parse((0,xt.readFileSync)(Jr(),"utf8"));if(t.ver===2&&["left","center","right"].includes(t.h)&&["top","bottom"].includes(t.v)&&Number.isFinite(t.dx)&&Number.isFinite(t.dy))return t.scale!=null&&!(t.scale>=.3&&t.scale<=4)&&delete t.scale,t}catch{}return{...Qn.top,follow:!0,ver:2}}var Wn=null,Ze=()=>Wn??=jl();function _a(t){Wn=t={...t,ver:2},t.scale!=null&&Math.abs(t.scale-1)<.005&&delete t.scale;try{(0,xt.mkdirSync)((0,Un.dirname)(Jr()),{recursive:!0}),(0,xt.writeFileSync)(Jr(),JSON.stringify(t))}catch{}}var Nn=(t,e,n)=>Math.max(e,Math.min(n,t)),ja=.5,Za=2.5,Ja=1,$r=()=>Ja;function Xa(t){let e=t.getContentBounds();return t.isFullScreen()?L.screen.getDisplayMatching(e).bounds:t.isMaximized()?L.screen.getDisplayMatching(e).workArea:e}function qr(t){t&&(ut=t),Ja=_e&&ut?Nn(_e.dpr/L.screen.getDisplayMatching(ut).scaleFactor,.5,3):1}var ge=()=>Nn($r()*(Ze().scale??1),ja,Za),On=t=>t.v+(t.h==="center"?"":"-"+t.h);function Je(){let t=Zl(),e=_?.edge??0;return e?{...t,dy:Math.max(t.dy,e),dx:t.h==="center"?t.dx:Math.max(t.dx,e)}:t}function Zl(){let t=Ze();if(!t.follow||!_e||!ut)return t;let e=$r(),n=ut.x+_e.cx*e,r=ut.y+_e.top*e,i=L.screen.getDisplayNearestPoint({x:Math.round(n),y:Math.round(r)});return{...t,display:i.id,h:"center",v:"top",dx:n-(i.bounds.x+i.bounds.width/2),dy:Math.max(0,r-i.bounds.y)}}function ei(t=Je()){return L.screen.getAllDisplays().find(e=>e.id===t.display)??L.screen.getPrimaryDisplay()}function Tn(){let t=Je(),e=ge(),n=ei(t).bounds,r=Math.round(Yl*e),i=Math.round(Hl*e),a=t.h==="left"?n.x+t.dx-Mn.x*e:t.h==="right"?n.x+n.width-t.dx-r+Mn.x*e:n.x+n.width/2+t.dx-r/2,o=t.v==="top"?n.y+t.dy-Mn.top*e:n.y+n.height-t.dy-i+Mn.bottom*e;return{x:Math.round(a),y:Math.round(o),width:r,height:i}}function ee(t){if(!(!k||k.isDestroyed())){if(!ft){Gn.push(t);return}k.webContents.executeJavaScript(`window.__mz(${JSON.stringify(t)})`,!1).catch(()=>{})}}function _t(t){let e=k;if(!e||e.isDestroyed())return;let n={cfg:{pos:On(Je()),zoom:ge()},instant:!0,...t};if(!ft){ee(n),e.setBounds(Tn()),we(ht,!0);return}jr=!0,e.webContents.executeJavaScript(`window.__mz(${JSON.stringify(n)})`,!1).catch(()=>{}).finally(()=>{jr=!1,e.isDestroyed()||(e.setBounds(Tn()),we(ht,!0))})}function Ka(){let t=_;return{...t.extra,pos:On(Je()),zoom:ge(),onlyEvents:t.onlyEvents,music:t.music,lyrics:t.lyrics,calls:t.calls,messages:t.messages,h24:t.h24,lang:t.lang,s:t.s}}var Jl=()=>mt!==void 0?mt:Rn;function Xl(t){if(typeof t!="string"||!t.startsWith("mz:"))return;let e;try{e=JSON.parse(t.slice(3))}catch{return}if(e?.t==="pill")$={x:+e.x||0,y:+e.y||0,w:+e.w||0,h:+e.h||0,vis:!!e.vis};else if(e?.t==="extra")Hr={x:+e.x||0,y:+e.y||0,w:+e.w||0,h:+e.h||0,vis:!!e.on};else if(e?.t==="act"&&je)aA(e.a,e.arg);else if(e?.t==="edit"&&je&&q)Vn(!0);else if(e?.t==="hide"&&U)tA();else if(e?.t==="resize"&&U)e.on&&/^[tb][lr]$/.test(e.corner)?oA(e.corner):Me&&(Me=null,Na(lA(),!1));else if(e?.t==="drag"&&U)if(e.on){let n=ge();_r={x:(+e.gx||0)*n,y:(+e.gy||0)*n},He=!0,Ht=!0,Xe(),clearTimeout(Kr),De(16)}else He&&(He=!1,Na())}var Kl=null,$l=()=>Kl??=ua.replace("<style>",()=>"<style>"+ma+"</style><style>");function ql(){if(k&&!k.isDestroyed())return k;ft=!1,k=new L.BrowserWindow({...Tn(),show:!1,frame:!1,transparent:!0,backgroundColor:"#00000000",resizable:!1,minimizable:!1,maximizable:!1,fullscreenable:!1,focusable:!0,skipTaskbar:!0,hasShadow:!1,alwaysOnTop:!0,type:"toolbar",webPreferences:{sandbox:!0,contextIsolation:!0,nodeIntegration:!1,backgroundThrottling:!1,spellcheck:!1}});let t=k;return t.setAlwaysOnTop(!0,"screen-saver"),t.setIgnoreMouseEvents(!0),ht=!1,t.webContents.setWindowOpenHandler?.(()=>({action:"deny"})),t.webContents.on("will-navigate",e=>e.preventDefault()),t.webContents.on("console-message",ve((e,n,r)=>Xl(typeof r=="string"?r:e?.message))),t.webContents.on("did-finish-load",ve(()=>{if(t.isDestroyed())return;ft=!0;let e=Gn;Gn=[],ee({...Ya,cfg:Ka(),music:Jl(),lyrics:Y,call:Va,game:Pn,shown:q});for(let n of e)ee(n)})),t.on("closed",()=>{k===t&&(k=null,ft=!1)}),t.loadURL("data:text/html;charset=utf-8;base64,"+Buffer.from($l()).toString("base64")).catch(()=>{}),t}function ti(){q&&(q=!1,Xe()),clearTimeout(Yr),Ot(!1),De(0),q=!1,U=He=je=!1,Me=null,k&&!k.isDestroyed()&&k.destroy(),k=null,ft=!1,Gn=[]}var Fn=!1;function Xe(){let t=q&&!!Ze().follow&&!He&&!Me;t===Fn||!M||M.isDestroyed()||(Fn=t,M.webContents.executeJavaScript(`window.__mazsOutsideCover?.(${t})`,!0).catch(()=>{}))}function Ln(){let t=!!_?.on&&!Vr&&(_.mode==="away"||!!Pn);if(t!==q)if(q=t,Xe(),clearTimeout(Yr),t){M&&!M.isDestroyed()&&!M.isMinimized()&&M.isVisible()&&qr(Xa(M));let e=ql();e.setBounds(Tn()),e.setAlwaysOnTop(!0,"screen-saver"),e.showInactive(),we(!1,!0),ee({shown:!0,cfg:{pos:On(Je()),zoom:ge()}}),Ot(!0),De(110)}else Vn(!1),Xr(!1),De(0),ee({shown:!1}),Yr=setTimeout(ve(()=>{!q&&k&&!k.isDestroyed()&&k.hide()}),500)}function eA(t){if(!t||t===M||t.isDestroyed())return;M=t,Vr=t.isFocused();let e=r=>ve(()=>{M===t&&(n(),Vr=r,Ln())}),n=()=>{M===t&&!t.isDestroyed()&&!t.isMinimized()&&t.isVisible()&&qr(Xa(t))};n();for(let r of["move","resize","maximize","unmaximize","enter-full-screen","leave-full-screen","show"])t.on(r,ve(n));t.on("focus",e(!0)),t.on("blur",e(!1)),t.on("hide",e(!1)),t.on("minimize",e(!1)),t.on("closed",ve(()=>{M===t&&(M=null,ti())}))}function De(t){t!==Ua&&(clearInterval(Nr),Nr=void 0,Ua=t,t&&(Nr=setInterval(nA,t)))}function we(t,e=!1){!k||k.isDestroyed()||t===ht&&!e||(ht=t,Ha=Date.now(),k.setIgnoreMouseEvents(!t))}function ni(){k&&!k.isDestroyed()&&k.isFocused()&&k.blur()}function tA(){Vn(!1),_&&(_.on=!1),Ln(),M&&!M.isDestroyed()&&M.webContents.executeJavaScript('window.__mazsOutside?.("hide", null)',!0).catch(()=>{})}function Vn(t){clearTimeout(Kr),U!==t&&(U=t,He=!1,Me=null,Ht=!1,Zr=t?{...$}:null,gt=0,dt=0,t&&(je=!1),we(t),ee(t?{move:!0,dash:!1}:{move:!1}),q&&De(t?50:110),t||ni())}function Xr(t){je!==t&&(je=t,gt=0,dt=0,U||we(t),ee({dash:t}),q&&!U&&De(t?50:110),!t&&!U&&ni())}var nA=ve(()=>rA());function rA(){if(!k||k.isDestroyed()||!q)return;let t=L.screen.getCursorScreenPoint();if(He){we(!0),k.setPosition(Math.round(t.x-_r.x),Math.round(t.y-_r.y));return}if(Me){we(!0),jr||sA(t);return}let e=k.getBounds(),n=ge(),r=U?10:6,i=t.x!==Or.x||t.y!==Or.y;Or=t;let a=wa(),o=A=>t.x>=e.x+(A.x-r)*n&&t.x<=e.x+(A.x+A.w+r)*n&&t.y>=e.y+(A.y-r)*n&&t.y<=e.y+(A.y+A.h+r)*n,s=a!==!1&&$.vis&&(o($)||U&&(!Ht&&!!Zr&&o(Zr)||Hr.vis&&o(Hr))),l=Date.now();if(U||je){we(s),s?gt=0:gt?l-gt>(U?Ht?2500:8e3:220)&&(U?Vn(!1):Xr(!1)):gt=l;return}if((ht||l-Ha>2e3)&&we(!1,!0),!s){dt=0;return}if(!dt){if(a===null&&!i)return;dt=l}l-dt>=260&&Xr(!0)}var iA=new Set(["prev","play","next","mute","deafen","leave","timerPause","timerStop","music","calendar","fullcall","dm"]),Wa=new Set(["music","calendar","fullcall","dm"]);function aA(t,e){if(typeof t!="string"||!iA.has(t)||!M||M.isDestroyed())return;let n=t==="dm"&&typeof e=="string"&&/^\d{5,25}$/.test(e)?e:null;t==="dm"&&!n||(Wa.has(t)&&(M.isMinimized()&&M.restore(),M.show(),M.focus()),M.webContents.executeJavaScript(`window.__mazsOutside?.(${JSON.stringify(t)}, ${JSON.stringify(n)})`,!0).catch(()=>{}),Wa.has(t)||ni())}function $a(){let t=k.getBounds(),e=ge();return{x:t.x+$.x*e,y:t.y+$.y*e,w:$.w*e,h:$.h*e}}function oA(t){if(!k||k.isDestroyed())return;let e=$a(),n=t[1]==="r"?1:-1,r=t[0]==="b"?1:-1;Wn={...Je(),follow:!1,custom:!0},Me={sx:n,sy:r,fx:n>0?e.x:e.x+e.w,fy:r>0?e.y:e.y+e.h,w:$.w,h:$.h},Ht=!0,Xe(),clearTimeout(Kr),De(16)}function sA(t){let e=Me,n=Ze(),r=(t.x-e.fx)*e.sx,i=(t.y-e.fy)*e.sy,a=Nn((r*e.w+i*e.h)/(e.w*e.w+e.h*e.h),ja,Za);if(Math.abs(a-ge())<.004)return;let o=e.w*a,s=e.h*a,l=e.sx>0?e.fx:e.fx-o,A=e.sy>0?e.fy:e.fy-s,c=ei(n).bounds,p=n.h==="left"?l-c.x:n.h==="right"?c.x+c.width-l-o:l+o/2-(c.x+c.width/2),g=n.v==="top"?A-c.y:c.y+c.height-A-s;Wn={...n,dx:p,dy:g,scale:a/$r()},_t()}function lA(){let t=Je(),e=ei(t).bounds,n=ge(),r=$.w*n,i=$.h*n,a=t.h==="left"?e.x+t.dx:t.h==="right"?e.x+e.width-t.dx-r:e.x+e.width/2+t.dx-r/2,o=t.v==="top"?e.y+t.dy:e.y+e.height-t.dy-i;return{x:a,y:o,w:r,h:i}}function Na(t=k&&!k.isDestroyed()?$a():null,e=!0){if(!k||k.isDestroyed()||!t)return;let n=ge(),r=t.x,i=t.y,a=t.w,o=t.h,s=r+a/2,l=i+o/2,A=L.screen.getDisplayNearestPoint({x:Math.round(s),y:Math.round(l)}),c=A.bounds,p=(s-c.x)/c.width,g=p<1/3?"left":p>2/3?"right":"center",u=l-c.y<c.height/2?"top":"bottom",h=g==="left"?r-c.x:g==="right"?c.x+c.width-(r+a):s-(c.x+c.width/2);e&&g==="center"&&Math.abs(h)<36*n&&(h=0),g!=="center"&&(h=Math.max(0,h));let z=Math.max(0,u==="top"?i-c.y:c.y+c.height-(i+o));_a({display:A.id,h:g,v:u,dx:Math.round(h),dy:Math.round(z),custom:!0,scale:Ze().scale}),Xe(),_t(),De(50)}function AA(t){if(!t)return null;let e=/^#?([\da-f]{2})([\da-f]{2})([\da-f]{2})/i.exec(t);if(e)return`${parseInt(e[1],16)} ${parseInt(e[2],16)} ${parseInt(e[3],16)}`;let n=/rgba?\(\s*(\d+)[\s,]+(\d+)[\s,]+(\d+)/i.exec(t);return n?`${n[1]} ${n[2]} ${n[3]}`:null}function cA(t){let e=t.track;return e?{uri:e.uri,name:String(e.name??"").slice(0,120),artist:(e.artists??[]).map(n=>n.name).join(", ").slice(0,120),image:e.album?.imageSmall??e.album?.image??"",playing:!!t.isPlaying,pos:t.position,ts:t.timestamp,accent:AA(t.palette?.vibrant??t.palette?.prominent)}:null}var Oa="";En.spotify=ve(t=>{if(!_?.on)return;if(!t.connected||t.source!=="spicetify"){mt!==void 0&&(mt=void 0,ee({music:Rn}));return}let e=cA(t);mt=e;let n=e?`${e.uri}|${e.playing}|${Math.round((e.pos-(Date.now()-e.ts))/500)}|${e.accent}`:"";if(n!==Oa&&(Oa=n,ee({music:e})),e&&_.lyrics&&Y?.uri!==e.uri){let r=e.uri;Y={uri:r,lines:[]},Wr(void 0,"lyrics",[r]).then(i=>{Y?.uri!==r||!i?.synced||!Array.isArray(i.lines)||!i.lines.length||(Y={uri:r,lines:qa(i.lines)},ee({lyrics:Y}))}).catch(()=>{})}});function qa(t){return t.slice(0,400).map(e=>({t:Number(e?.t)||0,text:String(e?.text??"").slice(0,200)}))}L.app.once("will-quit",ve(ti));function pA(t){let e={};if(!t||typeof t!="object")return e;for(let n of["ifx","clockStyle"])typeof t[n]=="string"&&(e[n]=t[n].slice(0,20));for(let n of["keepStyle","fallback","titleInIsland","showMusic","showLyrics","keepOnTrack"])typeof t[n]=="boolean"&&(e[n]=t[n]);return Array.isArray(t.days)&&(e.days=t.days.slice(0,7).map(n=>String(n).slice(0,12))),Array.isArray(t.fonts)&&(e.fonts=t.fonts.slice(0,4).map(n=>String(n).slice(0,40))),e}var dA=/<\s*(script|iframe|object|embed|foreignObject|style|a)\b|\bon\w+\s*=|javascript:|expression\(/i,gA=(t,e=4e5)=>(typeof t=="string"||typeof t=="number")&&String(t).length<=e&&!/[<>]|javascript:|expression\(/i.test(String(t))?String(t):null;function Lr(t){if(!t||typeof t!="object")return{};let e={};for(let[n,r]of Object.entries(t).slice(0,80)){let i=gA(r);/^--[\w-]{1,40}$/.test(n)&&i!=null&&(e[n]=i)}return e}var eo=t=>typeof t=="string"&&t.length<=4e3&&!dA.test(t)?t:null;function fA(t,e){if(!e||typeof e!="object")return null;switch(t){case"look":return{className:String(e.className??"k-ily").replace(/[^\w -]/g,"").slice(0,200),style:Lr(e.style),mode:["line","word","char"].includes(e.mode)?e.mode:"line",width:Math.max(120,Math.min(800,Number(e.width)||460)),art:!!e.art};case"fill":return{cls:String(e.cls??"k-isl-fill").replace(/[^\w -]/g,"").slice(0,120),style:Lr(e.style)};case"loc":return{text:String(e.text??"").slice(0,120),icon:String(e.icon??"compass").replace(/[^\w-]/g,"").slice(0,30),img:typeof e.img=="string"&&e.img.startsWith("https://")?e.img.slice(0,600):""};case"vars":return Lr(e);case"icons":return Object.fromEntries(Object.entries(e).slice(0,40).flatMap(([n,r])=>eo(r)?[[n.replace(/[^\w-]/g,"").slice(0,30),r]]:[]));case"dms":return Array.isArray(e)?e.slice(0,7).map(n=>({id:String(n?.id??"").replace(/\D/g,"").slice(0,25),name:String(n?.name??"").slice(0,80),avatar:typeof n?.avatar=="string"&&n.avatar.startsWith("https://")?n.avatar.slice(0,600):"",mentions:Math.max(0,Math.min(999,Number(n?.mentions)||0))})):[];case"timer":return{label:String(e.label??"").slice(0,80),total:Number(e.total)||1,endsAt:Number(e.endsAt)||0,remaining:Number(e.remaining)||0,paused:!!e.paused}}}var La=0;function mA(t,e){if(eA(L.BrowserWindow.fromWebContents(t.sender)),_={on:!!e?.on,mode:e?.mode==="game"?"game":"away",onlyEvents:!!e?.onlyEvents,music:e?.music!==!1,lyrics:e?.lyrics!==!1,calls:e?.calls!==!1,messages:e?.messages!==!1,h24:e?.h24!==!1,lang:String(e?.lang??"es").slice(0,8),edge:Nn(Number(e?.edge)||0,0,12),s:Object.fromEntries(Object.entries(e?.s??{}).slice(0,20).map(([n,r])=>[n,String(r).slice(0,80)])),extra:pA(e?.extra)},!_.on){ti();return}ee({cfg:Ka()}),_.edge!==La&&k&&!k.isDestroyed()&&!U&&_t(),La=_.edge,Ln(),Fn=!Fn,Xe()}function uA(t,e){if(!_?.on||!e||typeof e!="object")return;let n={};if("music"in e&&(Rn=e.music??null,mt===void 0&&(n.music=Rn)),"lyrics"in e){let i=e.lyrics;i?typeof i.uri=="string"&&Array.isArray(i.lines)&&(!Y||Y.uri!==i.uri||!Y.lines.length)&&(Y={uri:i.uri,lines:qa(i.lines)},n.lyrics=Y):Y&&!Y.lines.length&&(Y=null)}for(let i of _l)i in e&&(n[i]=Ya[i]=fA(i,e[i]));if(e.anchor&&typeof e.anchor=="object"){let i=e.anchor,a={cx:Number(i.cx),top:Number(i.top),dpr:Number(i.dpr)};[a.cx,a.top,a.dpr].every(Number.isFinite)&&a.dpr>0&&JSON.stringify(a)!==JSON.stringify(_e)&&(_e=a,qr(null),k&&!k.isDestroyed()&&!U&&_t())}"call"in e&&(n.call=Va=e.call??null);let r=!1;if("game"in e){let i=e.game&&typeof e.game.name=="string"?{name:e.game.name.slice(0,60),since:Number(e.game.since)||Date.now()}:null;r=!!i!=!!Pn,n.game=Pn=i}if(e.event&&typeof e.event=="object"){let i=e.event;n.event={id:i.id,kind:String(i.kind??"info"),title:String(i.title??"").slice(0,120),subtitle:i.subtitle?String(i.subtitle).slice(0,220):"",image:typeof i.image=="string"&&i.image.startsWith("https://")?i.image.slice(0,600):"",icon:i.icon?String(i.icon).slice(0,40):"",where:i.where?String(i.where).slice(0,80):"",duration:Math.max(2500,Math.min(12e3,Number(i.duration)||6e3)),iconSvg:eo(i.iconSvg)??""}}Object.keys(n).length&&ee(n),r&&Ln()}var Dn={discord:void 0,s:.85,l:1.2};function hA(t,e){let n=Ze(),r=null;e?.at==="discord"?r={...Qn.top,follow:!0,scale:n.scale}:e?.at&&Qn[e.at]&&(r={...Qn[e.at],scale:n.scale}),e?.size&&e.size in Dn&&(r={...r??n,scale:Dn[e.size]}),r&&(_a(r),Xe(),k&&!k.isDestroyed()&&_t());let i=Ze(),a=Object.keys(Dn).find(o=>Math.abs((Dn[o]??1)-(i.scale??1))<.01)??"custom";return{at:i.follow?"discord":i.custom?"custom":On(i),size:a}}d();var so=require("child_process"),D=require("fs"),ai=require("https"),se=require("os"),m=require("path"),bt="mazs-bridge.js",fe=process.platform==="win32",xA=/\x1b\[[0-9;?]*[ -/]*[@-~]|\x1b\][^\x07]*\x07/g,to=t=>t.replace(xA,"").replace(/\r(?!\n)/g,`
`).replace(/\r\n/g,`
`);function Ge(t){try{return(0,D.statSync)(t).isFile()}catch{return!1}}function Qe(t,e,n){return new Promise(r=>{let i="",a="",o=!1,s=null,l=g=>{o||(o=!0,s&&clearTimeout(s),r({...g,stdout:to(g.stdout),stderr:to(g.stderr)}))},A=t,c=e;fe&&/\.(cmd|bat)$/i.test(t)&&(A=process.env.ComSpec||"cmd.exe",c=["/d","/s","/c",`"${[`"${t}"`,...e.map(g=>/[\s"]/.test(g)?`"${g.replace(/"/g,'""')}"`:g)].join(" ")}"`]);let p;try{p=(0,so.execFile)(A,c,{timeout:n,killSignal:"SIGTERM",windowsHide:!0,windowsVerbatimArguments:A!==t,maxBuffer:8*1024*1024,encoding:"utf8",env:{...process.env,NO_COLOR:"1",TERM:"dumb"}},(g,u,h)=>{let z=g;l({code:z?typeof z.code=="number"?z.code:null:0,stdout:String(u??i),stderr:String(h??a),error:z&&typeof z.code!="number"?String(z.message):void 0,timedOut:!!z?.killed})})}catch(g){l({code:null,stdout:"",stderr:"",error:String(g?.message??g)});return}p.stdout?.on("data",g=>{o||(i+=g)}),p.stderr?.on("data",g=>{o||(a+=g)}),p.stdin?.on("error",()=>{}),p.stdin?.end(),p.on("exit",g=>{s=setTimeout(()=>l({code:g,stdout:i,stderr:a}),1500)}),p.on("error",g=>l({code:null,stdout:i,stderr:a,error:String(g?.message??g)}))})}function bA(){let t=fe?process.env.APPDATA||(0,m.join)((0,se.homedir)(),"AppData","Roaming"):(0,m.join)((0,se.homedir)(),".config");return(0,m.join)(t,"MazsOS","spicetify-path.txt")}function kA(){try{let t=(0,D.readFileSync)(bA(),"utf8").trim();return t&&Ge(t)?t:void 0}catch{return}}var wA=t=>t.replace(/%([^%]+)%/g,(e,n)=>process.env[n]??process.env[n.toUpperCase()]??e);async function vA(){if(!fe)return[];let t=["HKCU\\Environment","HKLM\\SYSTEM\\CurrentControlSet\\Control\\Session Manager\\Environment"],e=[];for(let n of t){let r=await Qe("reg.exe",["query",n,"/v","Path"],8e3),i=/Path\s+REG_(?:EXPAND_)?SZ\s+(.*)/i.exec(r.stdout);i&&e.push(...i[1].trim().split(";").map(a=>wA(a.trim())).filter(Boolean))}return e}function yA(){if(!fe)return[];let t=(0,m.join)(process.env.LOCALAPPDATA||(0,m.join)((0,se.homedir)(),"AppData","Local"),"Microsoft","WinGet","Packages");try{return(0,D.readdirSync)(t).filter(e=>/spicetify/i.test(e)).map(e=>(0,m.join)(t,e,"spicetify.exe"))}catch{return[]}}function no(t=[]){let e=(0,se.homedir)(),{env:n}=process,r=[],i=fe?["spicetify.exe","spicetify.cmd","spicetify.bat"]:["spicetify"],a=kA();if(a&&r.push(a),n.SPICETIFY_INSTALL)for(let o of i)r.push((0,m.join)(n.SPICETIFY_INSTALL,o));for(let o of[...t,...(n.PATH??n.Path??"").split(m.delimiter)]){if(!o)continue;let s=o.replace(/^"(.*)"$/,"$1");for(let l of i)r.push((0,m.join)(s,l))}if(fe){let o=n.LOCALAPPDATA||(0,m.join)(e,"AppData","Local"),s=n.APPDATA||(0,m.join)(e,"AppData","Roaming");r.push((0,m.join)(o,"spicetify","spicetify.exe"),(0,m.join)(e,"spicetify-cli","spicetify.exe"),(0,m.join)(s,"spicetify","spicetify.exe"),(0,m.join)(e,"scoop","shims","spicetify.exe"),(0,m.join)(e,"scoop","apps","spicetify-cli","current","spicetify.exe"),(0,m.join)(o,"Microsoft","WinGet","Links","spicetify.exe"),...yA(),(0,m.join)(n.ProgramData||"C:\\ProgramData","scoop","shims","spicetify.exe"),(0,m.join)(n.ProgramData||"C:\\ProgramData","chocolatey","bin","spicetify.exe"),(0,m.join)(o,"Programs","spicetify","spicetify.exe"),(0,m.join)(n.ProgramFiles||"C:\\Program Files","spicetify","spicetify.exe"))}else r.push((0,m.join)(e,".spicetify","spicetify"),(0,m.join)(e,".local","bin","spicetify"),(0,m.join)(e,"bin","spicetify"),"/usr/local/bin/spicetify","/opt/homebrew/bin/spicetify","/usr/bin/spicetify","/opt/spicetify-cli/spicetify","/usr/share/spicetify-cli/spicetify",(0,m.join)(e,".nix-profile","bin","spicetify"));return[...new Set(r)]}function zA(){if(!fe)return;let{env:t}=process,e=(0,se.homedir)(),n=[t.LOCALAPPDATA||(0,m.join)(e,"AppData","Local"),t.APPDATA||(0,m.join)(e,"AppData","Roaming"),e,t.ProgramFiles||"C:\\Program Files",t["ProgramFiles(x86)"]||"C:\\Program Files (x86)"],r=/^(node_modules|\.git|\$recycle\.bin|windows|winsxs|temp|tmp|cache|caches|crashpad|packages|microsoft|google|mozilla|discord.*|steam.*|nvidia.*|amd)$/i,i=6e3,a=(o,s)=>{if(i--<=0)return;let l;try{l=(0,D.readdirSync)(o,{withFileTypes:!0})}catch{return}for(let A of l)if(A.isFile()&&/^spicetify\.exe$/i.test(A.name))return(0,m.join)(o,A.name);if(!(s<=0))for(let A of l){if(!A.isDirectory()||r.test(A.name)||A.name.startsWith(".")&&A.name!==".spicetify")continue;let c=a((0,m.join)(o,A.name),s-1);if(c)return c}};for(let o of n){let s=a(o,3);if(s)return s}}async function EA(){return no().find(Ge)??no(await vA()).find(Ge)??zA()}var ro={store:{es:"Tu Spotify es el de la Microsoft Store, y Spicetify no funciona con ese. Desinst\xE1lalo, instala el de https://www.spotify.com/download/ y vuelve a pulsar Instalar.",en:"Your Spotify is the Microsoft Store one, which Spicetify doesn't support. Uninstall it, install the one from https://www.spotify.com/download/ and press Install again.",ru:"\u0423 \u0432\u0430\u0441 Spotify \u0438\u0437 Microsoft Store \u2014 Spicetify \u0441 \u043D\u0438\u043C \u043D\u0435 \u0440\u0430\u0431\u043E\u0442\u0430\u0435\u0442. \u0423\u0434\u0430\u043B\u0438\u0442\u0435 \u0435\u0433\u043E, \u0443\u0441\u0442\u0430\u043D\u043E\u0432\u0438\u0442\u0435 \u0432\u0435\u0440\u0441\u0438\u044E \u0441 https://www.spotify.com/download/ \u0438 \u0441\u043D\u043E\u0432\u0430 \u043D\u0430\u0436\u043C\u0438\u0442\u0435 \xAB\u0423\u0441\u0442\u0430\u043D\u043E\u0432\u0438\u0442\u044C\xBB."},noSpotify:{es:"No encuentro Spotify instalado. Inst\xE1lalo desde https://www.spotify.com/download/ (no el de la Microsoft Store), \xE1brelo una vez y vuelve a pulsar Instalar.",en:"Spotify isn't installed. Install it from https://www.spotify.com/download/ (not the Microsoft Store one), open it once and press Install again.",ru:"Spotify \u043D\u0435 \u043D\u0430\u0439\u0434\u0435\u043D. \u0423\u0441\u0442\u0430\u043D\u043E\u0432\u0438\u0442\u0435 \u0435\u0433\u043E \u0441 https://www.spotify.com/download/ (\u043D\u0435 \u0438\u0437 Microsoft Store), \u043E\u0442\u043A\u0440\u043E\u0439\u0442\u0435 \u043E\u0434\u0438\u043D \u0440\u0430\u0437 \u0438 \u0441\u043D\u043E\u0432\u0430 \u043D\u0430\u0436\u043C\u0438\u0442\u0435 \xAB\u0423\u0441\u0442\u0430\u043D\u043E\u0432\u0438\u0442\u044C\xBB."},installing:{es:"Spicetify no est\xE1 instalado: lo instalo yo desde su p\xE1gina oficial (github.com/spicetify/cli)\u2026",en:"Spicetify isn't installed: installing it from its official page (github.com/spicetify/cli)\u2026",ru:"Spicetify \u043D\u0435 \u0443\u0441\u0442\u0430\u043D\u043E\u0432\u043B\u0435\u043D: \u0443\u0441\u0442\u0430\u043D\u0430\u0432\u043B\u0438\u0432\u0430\u044E \u0441 \u043E\u0444\u0438\u0446\u0438\u0430\u043B\u044C\u043D\u043E\u0439 \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u044B (github.com/spicetify/cli)\u2026"},installed:{es:"Spicetify {v} instalado.",en:"Spicetify {v} installed.",ru:"Spicetify {v} \u0443\u0441\u0442\u0430\u043D\u043E\u0432\u043B\u0435\u043D."},failed:{es:"No se pudo instalar Spicetify ({e}). Puedes instalarlo a mano: abre PowerShell (sin administrador) y pega: iwr -useb https://raw.githubusercontent.com/spicetify/cli/main/install.ps1 | iex",en:"Couldn't install Spicetify ({e}). You can install it by hand: open PowerShell (not as administrator) and paste: iwr -useb https://raw.githubusercontent.com/spicetify/cli/main/install.ps1 | iex",ru:"\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0443\u0441\u0442\u0430\u043D\u043E\u0432\u0438\u0442\u044C Spicetify ({e}). \u041C\u043E\u0436\u043D\u043E \u0443\u0441\u0442\u0430\u043D\u043E\u0432\u0438\u0442\u044C \u0432\u0440\u0443\u0447\u043D\u0443\u044E: \u043E\u0442\u043A\u0440\u043E\u0439\u0442\u0435 PowerShell (\u043D\u0435 \u043E\u0442 \u0430\u0434\u043C\u0438\u043D\u0438\u0441\u0442\u0440\u0430\u0442\u043E\u0440\u0430) \u0438 \u0432\u0441\u0442\u0430\u0432\u044C\u0442\u0435: iwr -useb https://raw.githubusercontent.com/spicetify/cli/main/install.ps1 | iex"}},jt=(t,e,n={})=>(ro[e][t]??ro[e].en).replace(/\{(\w+)\}/g,(r,i)=>n[i]??"");function IA(){if(!fe)return"desktop";let{env:t}=process,e=(0,se.homedir)(),n=t.APPDATA||(0,m.join)(e,"AppData","Roaming"),r=t.LOCALAPPDATA||(0,m.join)(e,"AppData","Local");if(Ge((0,m.join)(n,"Spotify","Spotify.exe"))||Ge((0,m.join)(r,"Spotify","Spotify.exe")))return"desktop";try{if((0,D.readdirSync)((0,m.join)(r,"Packages")).some(i=>/^SpotifyAB\.SpotifyMusic_/i.test(i)))return"store"}catch{}return"none"}var lo={"User-Agent":"MazsOS",Accept:"application/octet-stream, application/json"};function ri(t,e,n=0){return new Promise((r,i)=>{let a=new URL(t);if(a.protocol!=="https:"||!/(^|\.)(github\.com|githubusercontent\.com)$/i.test(a.hostname)){i(new Error("unexpected host "+a.hostname));return}let o=(0,ai.get)(t,{headers:lo,timeout:6e4},s=>{let l=s.statusCode??0;if(l>=300&&l<400&&s.headers.location&&n<6){s.resume(),r(ri(new URL(s.headers.location,t).toString(),e,n+1));return}if(l!==200){s.resume(),i(new Error("HTTP "+l));return}if(!e){let c="";s.setEncoding("utf8"),s.on("data",p=>{c+=p,c.length>2e6&&o.destroy()}),s.on("end",()=>r(c));return}let A=(0,D.createWriteStream)(e);s.pipe(A),A.on("finish",()=>A.close(()=>r(e))),A.on("error",i)});o.on("timeout",()=>o.destroy(new Error("timeout"))),o.on("error",i)})}function CA(){return new Promise((t,e)=>{let n=(0,ai.get)("https://github.com/spicetify/cli/releases/latest",{headers:lo,timeout:3e4},r=>{r.resume();let i=/\/tag\/(v?\d+\.\d+\.\d+)/.exec(String(r.headers.location??""));i?t(i[1]):e(new Error("no latest tag (HTTP "+r.statusCode+")"))});n.on("timeout",()=>n.destroy(new Error("timeout"))),n.on("error",e)})}async function BA(){if(!fe)return{ok:!1,error:"only on Windows"};try{let t="";try{let c=JSON.parse(await ri("https://api.github.com/repos/spicetify/cli/releases/latest",null));t=String(c.tag_name??"").replace(/^v/,"")}catch{t=(await CA()).replace(/^v/,"")}if(!/^\d+\.\d+\.\d+$/.test(t))throw new Error("no version");let e=process.arch==="arm64"?"arm64":process.arch==="ia32"?"x32":"x64",n=(0,m.join)((0,se.tmpdir)(),`mazsos-spicetify-${t}.zip`);await ri(`https://github.com/spicetify/cli/releases/download/v${t}/spicetify-${t}-windows-${e}.zip`,n);let r=Buffer.alloc(2),i=await D.promises.open(n,"r");if(await i.read(r,0,2,0),await i.close(),r.toString("latin1")!=="PK")throw new Error("bad download");let a=(0,m.join)(process.env.LOCALAPPDATA||(0,m.join)((0,se.homedir)(),"AppData","Local"),"spicetify"),o=c=>c.replace(/'/g,"''"),s=(0,m.join)(process.env.SystemRoot||"C:\\Windows","System32","WindowsPowerShell","v1.0","powershell.exe"),l=`$ErrorActionPreference = 'Stop'
New-Item -ItemType Directory -Force -Path '${o(a)}' | Out-Null
Expand-Archive -LiteralPath '${o(n)}' -DestinationPath '${o(a)}' -Force
$p = [Environment]::GetEnvironmentVariable('Path', 'User')
if ((($p -split ';') | Where-Object { $_ -eq '${o(a)}' }).Count -eq 0) { [Environment]::SetEnvironmentVariable('Path', (($p.TrimEnd(';') + ';${o(a)}').TrimStart(';')), 'User') }
'ok'`,A=await Qe(Ge(s)?s:"powershell.exe",["-NoProfile","-NonInteractive","-ExecutionPolicy","Bypass","-Command",l],12e4);if(await D.promises.unlink(n).catch(()=>{}),!Ge((0,m.join)(a,"spicetify.exe")))throw new Error((A.stderr||A.error||"unpack failed").trim().split(`
`).pop()??"unpack failed");return{ok:!0,version:t}}catch(t){return{ok:!1,error:String(t?.message??t)}}}function io(){let{env:t}=process;if(t.SPICETIFY_CONFIG)return t.SPICETIFY_CONFIG;let e=(0,se.homedir)();return fe?(0,m.join)(t.APPDATA||(0,m.join)(e,"AppData","Roaming"),"spicetify"):process.platform==="linux"?(0,m.join)(t.XDG_CONFIG_HOME||(0,m.join)(e,".config"),"spicetify"):(0,m.join)(e,".config","spicetify")}var ao=t=>t.split(`
`).map(e=>e.trim()).filter(Boolean).pop()??"";function oo(t){return/^([A-Za-z]:[\\/]|\/|~)/.test(t)&&!/\s(error|not found)/i.test(t)}async function Ao(t){try{let e=await D.promises.readFile(t,"utf8"),n=/^\s*extensions\s*=\s*(.*)$/m.exec(e);return n?n[1].split("|").map(r=>r.trim()).includes(bt):!1}catch{return}}async function ii(t){let e=await EA();if(!e){let A=io();return{found:!1,userdata:(0,D.existsSync)((0,m.join)(A,"config-xpui.ini"))?A:void 0,error:"spicetify CLI not found (PATH, registry PATH, %LOCALAPPDATA%\\spicetify, WinGet, Scoop)"}}let n={found:!0,path:e},r=await Qe(e,["-v"],15e3),i=/(\d+\.\d+\.\d+[\w.-]*)/.exec(r.stdout+`
`+r.stderr);i?n.version=i[1]:r.error&&(n.error=r.error);let a,o=await Qe(e,["path","userdata"],15e3),s=ao(o.stdout);o.code===0&&oo(s)&&(a=s);let l;if(!a){let A=await Qe(e,["-c"],15e3),c=ao(A.stdout);oo(c)&&/\.ini$/i.test(c)&&(l=c,a=(0,m.dirname)(c))}if(!a){let A=io(),c=(0,m.dirname)(e);a=(0,D.existsSync)((0,m.join)(A,"config-xpui.ini"))||!(0,D.existsSync)((0,m.join)(c,"config-xpui.ini"))?A:c}return n.userdata=a,n.configPath=l??(0,m.join)(a,"config-xpui.ini"),n.extensionsDir=(0,m.join)(a,"Extensions"),n.installed=Ge((0,m.join)(n.extensionsDir,bt)),n.enabled=await Ao(n.configPath),n}async function SA(t,e,n="en"){let r=[],i=o=>r.push(o),a=(o,s)=>{i(`$ spicetify ${o}  (exit ${s.code??"?"}${s.timedOut?", timed out":""})`);let l=(s.stdout+(s.stderr?`
`+s.stderr:"")).trim();l&&i(l),s.error&&i(`error: ${s.error}`)};try{if(typeof e!="string"||e.length<100||e.length>4*1024*1024)return{ok:!1,log:"Invalid extension source."};let o=await ii();if(!o.found){let u=IA();if(u!=="desktop")return{ok:!1,log:jt(n,u==="store"?"store":"noSpotify")};i(jt(n,"installing"));let h=await BA();if(!h.ok)return i(jt(n,"failed",{e:h.error??"?"})),{ok:!1,log:r.join(`
`)};i(jt(n,"installed",{v:h.version??""})),o=await ii()}if(!o.found||!o.path||!o.extensionsDir)return{ok:!1,log:[...r,jt(n,"failed",{e:"spicetify.exe not found after installing"})].join(`
`)};let s=o.path;i(`spicetify ${o.version??"(unknown version)"} at ${s}`),i(`userdata: ${o.userdata}`),await D.promises.mkdir(o.extensionsDir,{recursive:!0});let l=(0,m.join)(o.extensionsDir,bt),A=l+".tmp-"+process.pid;if(await D.promises.writeFile(A,e,"utf8"),await D.promises.rename(A,l).catch(async()=>{await D.promises.copyFile(A,l),await D.promises.unlink(A).catch(()=>{})}),i(`wrote ${l} (${Buffer.byteLength(e)} bytes)`),o.enabled)i(`${bt} already enabled in config`);else{let u=await Qe(s,["config","extensions",bt],3e4);a(`config extensions ${bt}`,u);let h=await Ao(o.configPath);if(u.code!==0&&h!==!0)return{ok:!1,log:r.join(`
`)}}let c=await Qe(s,["apply"],18e4);a("apply",c);let p=c.stdout+`
`+c.stderr;if(c.code!==0){let u=null;/restore backup apply/i.test(p)?u=["restore","backup","apply"]:/backup apply/i.test(p)&&!/re-install Spotify/i.test(p)&&(u=["backup","apply"]),u&&(i(`\u2192 running the suggested fix: spicetify ${u.join(" ")}`),c=await Qe(s,u,3e5),a(u.join(" "),c))}let g=c.code===0&&!c.timedOut;return i(g?"Done. Spotify restarts with the MazsOS bridge; it connects to Discord automatically.":"spicetify apply failed \u2014 see the log above. You can run `spicetify apply` manually in a terminal."),{ok:g,log:r.join(`
`)}}catch(o){return i(`error: ${o?.message??o}`),{ok:!1,log:r.join(`
`)}}}d();var Ke=require("electron"),oi=require("fs"),si=require("path");async function MA(t){let e=Ke.BrowserWindow.fromWebContents(t.sender)??void 0,n={title:"spicetify.exe",properties:["openFile"],filters:process.platform==="win32"?[{name:"spicetify",extensions:["exe","cmd","bat"]}]:[]},r=e?await Ke.dialog.showOpenDialog(e,n):await Ke.dialog.showOpenDialog(n);if(r.canceled||!r.filePaths[0])return{ok:!1};let i=(0,si.join)(Ke.app.getPath("appData"),"MazsOS");return await oi.promises.mkdir(i,{recursive:!0}),await oi.promises.writeFile((0,si.join)(i,"spicetify-path.txt"),r.filePaths[0],"utf8"),{ok:!0,path:r.filePaths[0]}}d();var po=require("electron"),Re=ln(require("os")),Yn=go();function go(){let t=0,e=0;for(let n of Re.default.cpus()){let r=n.times;t+=r.idle,e+=r.user+r.nice+r.sys+r.idle+r.irq}return{idle:t,total:e,at:Date.now()}}var co=0;function DA(t){let e=go(),n=e.idle-Yn.idle,r=e.total-Yn.total;r>0&&e.at-Yn.at>250&&(co=Math.max(0,Math.min(100,100*(1-n/r))),Yn=e);let i=Re.default.cpus();return{cpu:Math.round(co*10)/10,memUsed:Re.default.totalmem()-Re.default.freemem(),memTotal:Re.default.totalmem(),uptime:Re.default.uptime(),cpuModel:i[0]?.model?.replace(/\s+/g," ").trim()??"",cores:i.length,platform:process.platform,hostname:Re.default.hostname()}}function QA(t){return po.app.getAppMetrics().map(e=>({type:String(e.type),cpu:Math.round((e.cpu?.percentCPUUsage??0)*10)/10,memMB:Math.round((e.memory?.workingSetSize??0)/1024)}))}d();var fo=require("child_process"),Zt=require("electron"),kt=require("fs"),Hn=require("os"),Z=require("path"),GA="https://github.com/Vencord/Installer/releases/latest/download/VencordInstallerCli.exe",j=t=>"'"+t.replace(/['‘’‚‛]/g,"$&$&")+"'";async function RA(t,e){if(process.platform!=="win32")return{ok:!1,error:"La desinstalaci\xF3n autom\xE1tica solo funciona en Windows."};let n=(0,Z.join)(Zt.app.getPath("appData"),"MazsOS"),r=(0,Z.join)((0,Hn.tmpdir)(),"mazsos-uninstall-cli.exe"),i=(0,Z.join)(n,"vencord","VencordInstallerCli.exe");try{if((0,kt.existsSync)(i))await kt.promises.copyFile(i,r);else{let h=await Zt.net.fetch(GA);if(!h.ok)throw new Error(`HTTP ${h.status}`);await kt.promises.writeFile(r,Buffer.from(await h.arrayBuffer()))}}catch(h){return{ok:!1,error:`No se pudo obtener el instalador de Vencord: ${h?.message??h}`}}let a=(0,Z.basename)(process.execPath),o=a.replace(/\.exe$/i,""),s=(0,Z.dirname)((0,Z.dirname)(process.execPath)),l=(0,Z.join)(s,"Update.exe"),A=(0,Z.join)((0,Hn.tmpdir)(),"MazsOS-uninstall.log"),c=`if (Test-Path -LiteralPath ${j(l)}) { Start-Process -FilePath ${j(l)} -ArgumentList '--processStart', ${j(a)} } else { Start-Process -FilePath ${j(process.execPath)} }`,p=`Remove-Item -Force -LiteralPath ${j(r)}; Remove-Item -Force -LiteralPath $MyInvocation.MyCommand.Path`,g=["$ErrorActionPreference = 'SilentlyContinue'",`for ($i = 0; $i -lt 40; $i++) { if (-not (Get-Process -Name ${j(o)})) { break }; Start-Sleep -Milliseconds 500 }`,`Get-Process -Name ${j(o)} | Stop-Process -Force`,"Start-Sleep -Seconds 2","try { [Console]::OutputEncoding = [Text.Encoding]::UTF8 } catch { }","$ErrorActionPreference = 'Continue'",`& ${j(r)} --uninstall --location ${j(s)} 2>&1 | ForEach-Object { "$_" } | Out-File -FilePath ${j(A)} -Encoding utf8`,`if ($LASTEXITCODE -ne 0) { "C\xF3digo de salida: $LASTEXITCODE" | Out-File -FilePath ${j(A)} -Append -Encoding utf8; ${c}; ${p}; exit 1 }`,"$ErrorActionPreference = 'SilentlyContinue'",`Remove-Item -Recurse -Force -LiteralPath ${j((0,Z.join)(n,"vencord"))}`,e?`Remove-Item -Recurse -Force -LiteralPath ${j(n)}`:"",c,p].filter(Boolean).join(`\r
`),u=(0,Z.join)((0,Hn.tmpdir)(),"mazsos-uninstall.ps1");try{await kt.promises.writeFile(u,"\uFEFF"+g,"utf8")}catch(h){return{ok:!1,error:`No se pudo preparar la desinstalaci\xF3n: ${h?.message??h}`}}return new Promise(h=>{let z=I=>h({ok:!1,error:`No se pudo iniciar PowerShell: ${I?.message??I}`});try{let I=(0,fo.spawn)("powershell.exe",["-NoProfile","-ExecutionPolicy","Bypass","-WindowStyle","Hidden","-File",u],{detached:!0,stdio:"ignore",windowsHide:!0});I.once("error",z),I.once("spawn",()=>{I.unref(),h({ok:!0}),setTimeout(()=>Zt.app.quit(),800)})}catch(I){z(I)}})}d();var uo=require("crypto"),Pe=require("electron"),$e=require("fs"),Jt=require("path");var mo=["patcher.js","preload.js","renderer.js","renderer.css"],PA=40*1024*1024,wt={busy:!1,done:0,total:0,error:""};function TA(){if((0,$e.existsSync)((0,Jt.join)(__dirname,"patcher.js")))return __dirname;let t;try{t=Pe.app.getPath("appData")}catch{t=process.env.APPDATA||"."}return(0,Jt.join)(t,"MazsOS","vencord","dist")}async function ho(t,e){if(!t.startsWith(bn))throw new Error("URL not allowed");let n=Pe.net?.fetch?Pe.net.fetch.bind(Pe.net):fetch,r=new AbortController,i=setTimeout(()=>r.abort(),12e4);try{let a=await n(t+(t.includes("?")?"&":"?")+"t="+Date.now(),{signal:r.signal,headers:{"User-Agent":"MazsOS updater","Cache-Control":"no-cache"}});if(!a.ok)throw new Error(`HTTP ${a.status}`);let o=Buffer.from(await a.arrayBuffer());if(o.length>e)throw new Error("Too large");return o}finally{clearTimeout(i)}}async function xo(){let t=JSON.parse((await ho(bn+"latest.json",262144)).toString("utf8"));if(typeof t?.version!="string"||!/^\d+(\.\d+){1,3}$/.test(t.version)||typeof t.files!="object")throw new Error("Bad manifest");return t}async function FA(t){let e=await xo();return{current:lt,latest:e.version,available:Sr(e.version,lt),notes:e.notes??{}}}function UA(t){return{...wt}}async function WA(t){if(wt.busy)throw new Error("busy");Object.assign(wt,{busy:!0,done:0,total:mo.length,error:""});try{let e=await xo();if(!Sr(e.version,lt))return e.version;let n=TA(),r=[];for(let i of mo){let a=e.files[i];if(!a?.sha256)throw new Error(`missing ${i}`);let o=await ho(`${bn}${e.version}/${i}`,PA);if((0,uo.createHash)("sha256").update(o).digest("hex")!==a.sha256)throw new Error(`checksum ${i}`);r.push([i,o]),wt.done++}for(let[i,a]of r)await $e.promises.writeFile((0,Jt.join)(n,i+".new"),a);for(let[i]of r){let a=(0,Jt.join)(n,i);(0,$e.existsSync)(a)&&await $e.promises.copyFile(a,a+".bak").catch(()=>{}),await $e.promises.rename(a+".new",a)}return e.version}catch(e){throw wt.error=String(e?.message??e),e}finally{wt.busy=!1}}function NA(t){Pe.app.relaunch(),Pe.app.exit(0)}d();var ye=require("child_process"),R=require("electron"),yo=require("crypto"),C=require("fs"),w=require("path");d();var bo="TVqQAAMAAAAEAAAA//8AALgAAAAAAAAAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgAAAAA4fug4AtAnNIbgBTM0hVGhpcyBwcm9ncmFtIGNhbm5vdCBiZSBydW4gaW4gRE9TIG1vZGUuDQ0KJAAAAAAAAABQRQAATAEDAGvOuOIAAAAAAAAAAOAAIiALATAAADQAAAAGAAAAAAAAulIAAAAgAAAAYAAAAAAAEAAgAAAAAgAABAAAAAAAAAAGAAAAAAAAAACgAAAAAgAAAAAAAAMAYIUAABAAABAAAAAAEAAAEAAAAAAAABAAAAAAAAAAAAAAAGhSAABPAAAAAGAAAAgDAAAAAAAAAAAAAAAAAAAAAAAAAIAAAAwAAABMUgAAHAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAIAAACAAAAAAAAAAAAAAACCAAAEgAAAAAAAAAAAAAAC50ZXh0AAAAwDIAAAAgAAAANAAAAAIAAAAAAAAAAAAAAAAAACAAAGAucnNyYwAAAAgDAAAAYAAAAAQAAAA2AAAAAAAAAAAAAAAAAABAAABALnJlbG9jAAAMAAAAAIAAAAACAAAAOgAAAAAAAAAAAAAAAAAAQAAAQgAAAAAAAAAAAAAAAAAAAACcUgAAAAAAAEgAAAACAAUAZDIAAOgfAAABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABswAgA2AAAAAQAAEQIoDgAACm8PAAAKbxAAAAoKBnIBAABwbxEAAAotDQZyFQAAcG8RAAAKKwEXC94FJt4AFioHKgAAARAAAAAAAAAvLwADDAAAARswBQAiAQAAAgAAERYKcxwAAAZ0BgAAAhYXEgFvHQAABiYHEgJvHgAABibQCQAAAigSAAAKbxMAAAoNfhQAAAoTBBYTBTjaAAAAAAcRBRIGbx8AAAYmEQYSAx8XfhUAAAoSB28gAAAGJhEHdAkAAAISCG8jAAAGJhEIEglvJAAABiYWEwo4hgAAAAARCBEKEgtvJQAABiYRCxIMbzEAAAYmEQwsChEMAygBAAAGLQLeWRELdAwAAAITDQYXWAoRDRIObzUAAAYmEQ4CLgsRDQISBG80AAAGJgQiAAAAADclEQ0SD28zAAAGJhEPBFkoFgAACiIK16M7NgsRDQQSBG8yAAAGJt4DJt4AEQoXWBMKEQoRCT9x////3gMm3gARBRdYEwURBQg/Hv///wYqAAABHAAAAAB/AHz7AAMMAAABAAA/ANAPAQMMAAABGzADADgAAAADAAARFgorLw4EFjENDgQoDgAACibeAybeIQACAwQoAgAABibeAybeACDcBQAAKBcAAAoGF1gKBgUyzSoBHAAAAAAJAAoTAAMMAAABAAAXAAsiAAMMAAABGzAFAP8BAAAEAAARcxgAAAoKcxkAAAoLfhQAAAoMcxwAAAZ0BgAAAhYXEgRvHQAABiYRBBIFbx4AAAYm0AkAAAIoEgAACm8TAAAKEwYWEwc42QAAAAARBBEHEghvHwAABiYRCBIGHxd+FQAAChIJbyAAAAYmEQl0CQAAAhIKbyMAAAYmEQoSC28kAAAGJhYTDDiEAAAAABEKEQwSDW8lAAAGJhENEg5vMQAABiYRDiwKEQ4CKAEAAAYtAt5XEQ10DAAAAhMPEQ8SEG81AAAGJhEPEhFvMwAABiYRECwhIgAAAAATEREPIgAAAAASAm8yAAAGJhEPFhICbzQAAAYmBhEPbxoAAAoHERFvGwAACt4DJt4AEQwXWBMMEQwRCz9z////3gMm3gARBxdYEwcRBxEFPx7////eAybeAAZvHAAACi0BKhcEHyhbKB0AAAoNFxMSK2wREmsJa1sTExETERNaIgAAQEAiAAAAQBETWllaExQWExUrMgAGERVvHgAACgcRFW8fAAAKAwcRFW8fAAAKWREUWlgSAm8yAAAGJt4DJt4AERUXWBMVERUGbxwAAAoyxB8oKBcAAAoREhdYExIREgkxjwMiAAAAADU8Bm8gAAAKExYrGRIWKCEAAAoTFxEXFxICbzQAAAYm3gMm3gASFigiAAAKLd7eDhIW/hYDAAAbbyMAAArcKgBBlAAAAAAAAIsAAAB6AAAABQEAAAMAAAAMAAABAAAAAEoAAADPAAAAGQEAAAMAAAAMAAABAAAAABIAAAAbAQAALQEAAAMAAAAMAAABAAAAAG0BAAAoAAAAlQEAAAMAAAAMAAABAAAAANUBAAANAAAA4gEAAAMAAAAMAAABAgAAAMoBAAAmAAAA8AEAAA4AAAAAAAAAGzAFADIAAAAAAAAAAgMEKAQAAAbeAybeAAMiAAAAAP4DFv4BAgMiAAAAADEDAysFIgAAgL8FDgQoAwAABioAAAEQAAAAAAAACgoAAwwAAAEeAigHAAAGKhswBQD2AQAABQAAEXMkAAAKCnMcAAAGdAYAAAIWFxIBbx0AAAYmBxICbx4AAAYmBnIvAABwbyUAAAoIbyYAAApyQQAAcG8lAAAKJtAJAAACKBIAAApvEwAACg0WEwQ4TQEAAAcRBBIFbx8AAAYmEQUSAx8XfhUAAAoSBm8gAAAGJhEGdAkAAAISB28jAAAGJhEHEghvJAAABiYWEwk4/wAAAAARBxEJEgpvJQAABiYRChILbzEAAAYmEQstBd3ZAAAAckUAAHATDBELKA4AAApvDwAAChMM3gMm3gARCnQMAAACJRINbzUAAAYmEg5vMwAABiYRChIPbyYAAAYmBhEMbyUAAApySQAAcG8lAAAKEQsCKAEAAAYW/gNvJgAACnJJAABwbyUAAAoRDRb+A28mAAAKckkAAHBvJQAAChEOIgAAyEJabCgnAAAKaW8mAAAKckkAAHBvJQAAChEPbyYAAApyQQAAcG8lAAAKJt4rExAGck0AAHBvJQAAChEQbygAAApvKQAACm8lAAAKckEAAHBvJQAACibeABEJF1gTCREJEQg/+P7//xEEF1gTBBEECD+r/v//3kETEQZyawAAcG8lAAAKERFvKAAACm8pAAAKbyUAAApyeQAAcG8lAAAKERFvKgAACm8lAAAKckEAAHBvJQAACibeAAZvKwAACioAAEFMAAAAAAAAvQAAABAAAADNAAAAAwAAAAwAAAEAAAAAlwAAAM0AAABkAQAAKwAAABEAAAEAAAAABgAAAKgBAACuAQAAQQAAABEAAAEbMAQAIgEAAAYAABECJS0GJnJ/AABwgAUAAAQDJS0GJnJ/AABwgAYAAAQU/gYKAAAGcywAAAoUFRVzLQAACoAHAAAEKC4AAAoKKC8AAAoLB3KBAABwbzAAAAoHbzEAAAoragAIbzIAAAooCQAABg3eJxMEco0AAHARBG8oAAAKbykAAApyeQAAcBEEbyoAAAooMwAACg3eAAcJJS0GJnJ/AABwcpsAAHBynwAAcG80AAAKcqMAAHBynwAAcG80AAAKbzAAAAoHbzEAAAoGbzUAAAolDC2MAH4BAAAEEwYWEwcRBhIHKDYAAAp+AgAABCIAAAAA/gUW/gETBSIAAIC/gAIAAATeDBEHLAcRBig3AAAK3BEFLBEWfgUAAAQiAACAPygCAAAGJt4DJt4AKgAAASgAAAAAVwAOZQAnEQAAAQIA1QAm+wAMAAAAAAAAywBTHgEDDAAAARswBgBOBAAABwAAEQIfIG84AAAKCgYWMgoCFgZvOQAACisBAgsGFjILAgYXWG86AAAKKwVyfwAAcAwoOwAACg0HOQgEAAAHKDwAAAoTBBEEGVlFBQAAAJgAAAAFAAAARQAAACsBAAAfAAAAON4DAAAHFig9AAAKEwURBR9pLm8RBR9wLlQ4xAMAAAcXKD0AAAoTBREFH2UufxEFH2w7oAAAABEFH3U7ggAAADieAwAABxYoPQAAChMFEQUfYzuqAAAAEQUfZzu2AAAAEQUfcDuDAAAAOHUDAAAHcqcAAHAoPgAACjrCAAAAOGADAAAHcrEAAHAoPgAACjoqAgAAOEsDAAAHcrsAAHAoPgAACjqeAAAAODYDAAAHcsMAAHAoPgAACjqkAQAAOCEDAAAHctMAAHAoPgAACjr2AQAAOAwDAAAHcuMAAHAoPgAACjqwAgAAOPcCAAAHcvMAAHAoPgAACjr0AQAAOOICAAAHcv8AAHAoPgAACjolAgAAOM0CAAAHcgsBAHAoPgAACjobAgAAOLgCAAAHchcBAHAoPgAACjoxAgAAOKMCAAByJQEAcCoIF40qAAABJRYfIJ1vPwAAChMGIgAAAAAiAACAPxEGFpoJKEAAAAooQQAACihCAAAKEwcRBo5pFzADFisKEQYXmgkoQwAAChMIfgEAAAQTChYTCxEKEgsoNgAAChEHgAIAAAQfDIAEAAAEEQgW/gKAAwAABN4MEQssBxEKKDcAAArcABEIFjEYfgUAAAQRBxEIIIgTAAAoRAAACigEAAAG3ih+AQAABBMKFhMLEQoSCyg2AAAKFoADAAAE3gwRCywHEQooNwAACtzcEQciAAAAAP4DFv4BfgUAAAQRByIAAAAAMQQRBysFIgAAgL8oAgAABhMJfgcAAAQg0AcAACDQBwAAb0UAAAomci8BAHASCShGAAAKKEcAAAoqfgEAAAQTChYTCxEKEgsoNgAACiIAAIC/gAIAAATeDBELLAcRCig3AAAK3H4HAAAEFRVvRQAACiZyLwEAcBZ+BQAABCIAAIA/KAIAAAYTBBIEKEYAAAooRwAACip+BQAABCgGAAAGKnJJAQBwKEgAAAqOaXJhAQBwKEgAAAqOaVgWMAZyeQEAcCpyfwEAcCoIF40qAAABJRYfIJ1vPwAAChMMfgYAAAQRDBaaCShDAAAKEQwXmgkoQwAAChEMGJoJKEMAAAoRDBmaCShDAAAKKBgAAAYqfgYAAAQoGgAABip+CQAABCUtFyZ+CAAABP4GOAAABnNJAAAKJYAJAAAEKEoAAAomcocBAHAqfgoAAAQlLRcmfggAAAT+BjkAAAZzSQAACiWACgAABChKAAAKJnKHAQBwKgAIco0BAHB+BgAABHLVAQBwKEsAAApzTAAACiUWb00AAAolF29OAAAKKE8AAAoTDRENLA0RDSCgDwAAb1AAAAom3gMm3gByhwEAcCpy2QEAcAcoRwAACioAAAFAAAACAPgBIxsCDAAAAAACAFECEWICDAAAAAACACgCH0cCKAAAAAACAMoCFd8CDAAAAAAAAPcDQjkEAwwAAAEbMAQAqgAAAAgAABF+AQAABAwWDQgSAyg2AAAKfgIAAAQKfgMAAAQL3goJLAYIKDcAAArcBiIAAAAA/gQHYCwBKgAGIgAAAAD+Axb+AX4FAAAEBiIAAAAAMQMGKwUiAACAvygCAAAGJt4DJt4AfgEAAAQMFg0IEgMoNgAACn4EAAAEFjEkfgQAAAQXWSWABAAABC0VfgcAAAQgECcAACAQJwAAb0UAAAom3goJLAYIKDcAAArcKgAAASgAAAIACAAWHgAKAAAAAAAANgAoXgADDAAAAQIAaQA2nwAKAAAAAKZzUQAACoABAAAEIgAAgL+AAgAABHJ/AABwgAUAAARyfwAAcIAGAAAEKtJzRwAABiUCfQ0AAAQlc1IAAAp9DgAABCX+BkgAAAZzOgAABn4VAAAKKAwAAAYmew4AAAQqABMwAgAfAAAAAwAAEQIf7CgQAAAGCgYggAAAAF8sCwYgAAAEAF8W/gEqFioAGzAEAGUAAAADAAARAigWAAAGLUACH+woEAAABiCAAAAAYCAAAAAIYCD///v/XwoCKA8AAAYlLAgCFigSAAAGJgIf7AYoEQAABiYsCAIaKBIAAAYmAHNDAAAGdA8AAAIlbz4AAAYCb0AAAAbeAybeACoAAAABEAAAAABJABhhAAMMAAABGzAHAGAAAAAJAAARAigVAAAGCgZvUwAACi0GcvcBAHAqBm9UAAAKCysjEgEoVQAACiUoFwAABhcoVgAACgMEBQ4EIBECAAAoEwAABiYSAShXAAAKLdTeDhIB/hYFAAAbbyMAAArccocBAHAqARAAAAIAHAAwTAAOAAAAABswAgBUAAAACgAAERYKK0sCKBUAAAZvVAAACgsrFhIBKFUAAAoMCCgWAAAGLQYIKBcAAAYSAShXAAAKLeHeDhIB/hYFAAAbbyMAAArcICADAAAoFwAACgYXWAoGAzKxKgEQAAACABAAIzMADgAAAAAbMAQARgAAAAsAABECKBUAAAZvVAAACgorGRIAKFUAAAofEH4VAAAKfhUAAAooFAAABiYSAChXAAAKLd7eDhIA/hYFAAAbbyMAAArccocBAHAqAAABEAAAAgAMACYyAA4AAAAAEzACAEEAAAADAAARFgorOH4MAAAEJS0XJn4LAAAE/gZGAAAGczoAAAYlgAwAAAR+FQAACigMAAAGJiDoAwAAKBcAAAoGF1gKBgIyxCouczcAAAaACAAABCoeAihRAAAKKgAAABswAgASAAAAAAAAAH4GAAAEHyAoGQAABt4DJt4AKgAAARAAAAAAAAAODgADDAAAARswAQANAAAAAAAAAB8UKBsAAAbeAybeACoAAAABEAAAAAAAAAkJAAMMAAABLnNFAAAGgAsAAAQqHgIoUQAACiobMAQAWAAAAAwAABEDKA8AAAYtAhcqAxIAKA4AAAYmBigOAAAKbw8AAApvEAAACgsHcgECAHAoPgAACi0NB3ILAgBwKD4AAAosEwMfEH4VAAAKfhUAAAooFAAABibeAybeABcqARAAAAAAEwBAUwADDAAAAR4CKFEAAAoqEzADADkAAAANAAARIAABAABzWAAACgoDBiAAAQAAKA0AAAYmBm8rAAAKAnsNAAAEKD4AAAosDAJ7DgAABANvWQAAChcqAAAAQlNKQgEAAQAAAAAADAAAAHY0LjAuMzAzMTkAAAAABQBsAAAAXA0AACN+AADIDQAAKAoAACNTdHJpbmdzAAAAAPAXAAAYAgAAI1VTAAgaAAAQAAAAI0dVSUQAAAAYGgAA0AUAACNCbG9iAAAAAAAAAAIAAAFXNQIcCQIAAAD6ATMAFgAAAQAAAC8AAAASAAAADgAAAEgAAAB6AAAAWQAAAB8AAAADAAAADQAAAAEAAAAFAAAACQAAAAEAAAACAAAADgAAAAAA1gUBAAAAAAAGAE0EewgGAJ8EewgGAJADQggPAJsIAAAGANIDAwUGAIYEzwYGAC4EzwYGAOsDzwYGAAgEzwYGAG0EzwYGAKQDzwYGAPwIRQYGAGIBRQYGAG8A9gA7ABcIAAAGAGgHxAkGAPUGRQYGAIIDXAgGAOsCXAgGALsDXAgGAKgH6wQGAE0HvgAGALQHvgAGAP8GugYKAMkIQggGAGcDewgGAKsF6wQGAC0DRQYGAEcJRQYGAI8FRQYGAB8FRQYGAP8CRQYGAPQBRQYGADcIRQYGAFUFRQYGAE8B6wQGANgBRQYGAAsHzwYGAJ0F6wQGAB8CRQYGAC8I6wQGAEgHRQYGABgCRQYGAFgHRQYGAHYARQYGAOIF6wQKABYHQggAAAAArAAAAAAAAQABAIEBEAAnBwAAMQABAAEAgQEQAKoJAAAxAAEACACBARAAYwYAADEACAAMAAMQEADUBwAAMQAIABwAoxAQANMHAAAAAAgAHQCjEBAA4QYAAAAACAAeAKMQEACPAQAAAAAIACAAoxAQAJIAAAAAAAgAIQCjEBAA5wcAAAAACAAkAKMQEAB8AAAAAAAIACYAoxAQAIsCAAAAAAgAMgADIRAA8gAAADEACAA2AAIBAAARAQAAcQALADoAoxAQAJ0JAAAAAAsAPgADEBAAngkAADEACwBDAAMhEADyAAAAMQALAEQAAwEQAAEAAAAxAA0ARwAxADoDJwIRAA4JKgIRAPwELQIRAJgJMAIRAM8HMwIRADsCMwIRAK4HNgI2AKgAOgIWADEAPgIWAFcAPgI2AKgAQgIWABcARgIGANwJMwIGADwISgJQIAAAAACRAMQIUQIBAKQgAAAAAJYACglXAgMA8CEAAAAAlgA9B14CBgBQIgAAAACWAJkBZwILAPAkAAAAAJYAOQduAg4AQCUAAAAAlgDcBHcCEwBIJQAAAACWACIHdwIUAJgnAAAAAJYA1gR8AhUA8CgAAAAAkQARAncCFwCMLQAAAACRAMEFSgEYAGwuAAAAAJEYKAiCAhkAAAAAAIAAkSDpCIYCGQAAAAAAgACRINAJjQIbAAAAAACAAJEgGgGVAh4AAAAAAIAAkSDkAZwCIAAAAAAAgACRIDAFoQIhAAAAAACAAJEgPgWnAiMAAAAAAIAAkSD1Ca4CJgAAAAAAgACRIK0ItAIoAAAAAACAAJEgrwG/Ai8Ali4AAAAAlgAzAscCMwDMLgAAAACRAFgGnAI0APguAAAAAJYAngHQAjUAfC8AAAAAlgCBAdUCNgD4LwAAAACWAHsB3gI7AGgwAAAAAJYAGQN3Aj0AzDAAAAAAlgCIBWcAPgAAAAAAAxCGGCIIBgA/AAAAAAAAAMYF0QjkAj8AAAAAAAAAxgWJCe0CQgAAAAAAAADGBUAG8wJDAAAAAAAAAMYFTgP7AkUAAAAAAAAAxgXtBQYDSQAAAAAAAADGBZ4CBgNMAAAAAAAAAMYF/wcOA08AAAAAAAAAxgWJCe0CUAAAAAAAAADGBWsGFQNRAAAAAAAAAMYFPwPtAlMAAAAAAAAAxgVtAh0DVAAAAAAAAADGBXwCIgNVAAAAAAAAAMYFWgUdA1cAAAAAAAAAxgVmBSIDWAAAAAAAAADGBQgGHQNaAAAAAAAAAMYFGQYiA1sAAAAAAAAAxgV2Bh0DXQAAAAAAAADGBZcGHQNeAAAAAAAAAMYFkwcdA18AAAAAAAAAxgV2Bx0DYAAAAAAAAADGBTMBKANhAAAAAAAAAMYFwwIuA2IAAAAAAAAAxgWzAjYDZAAAAAAAAADGBV8DPANlAAAAAAAAAMYFVwNEA2cAGTEAAAAAkRgoCIICaAAlMQAAAACGGCIIBgBoADAxAAAAAIMAOgBKA2gAYDEAAAAAgwBgAEoDaQAAAAAAAwCGGCIIGwFqAAAAAAADAMYB0QFPA2wAAAAAAAMAxgHMAVUDbgAAAAAAAwDGAcIBXwNyAAAAAAAAAMYFJwkGAHMAAAAAAAAAxgXMAGUDcwAAAAAAAADGBd8AZQN0AAAAAAAAAMYF0wBlA3UAAAAAAAAAxgU6CWUDdgAAAAAAAxCGGCIIBgB3AIwxAAAAAJEYKAiCAncAmDEAAAAAhhgiCAYAdwCgMQAAAACDACEATwN3ABQyAAAAAIYYIggGAHkAHDIAAAAAgwBJAE8DeQAAAAEAXgEAAAIAzwcAAAEA0QQAAAIAzwcAAAMABAYAAAEA0QQAAAIAzwcAAAMABAYAAAQAVQgAAAUAbAkAAAEAzwcAAAIANgcAAAMAqggAAAEAzwcAAAIANgcAAAMAqggAAAQAVQgAAAUAbAkAAAEAzwcAAAEAzwcAAAEAxQcAAAIAJwIAAAEA5gIAAAEASAMAAAEA6QQAAAIABgYAAAEAhgUAAAIA8wgAAAMA/QYAAAEAhgUCAAIAXgEAAAEAhgUAAAEAhgUAAAIAjQUAAAEAhgUAAAIAjQUAAAMA4AkAAAEAhgUAAAIAGAEAAAEAhgUAAAIAygAAAAMADgoAAAQAIwoAAAUACQoAAAYAEAoAAAcA6QQAAAEAhgUAAAIATwYAAAMAAwoAAAQABgYAAAEA3AkAAAEAhgUAAAEAhgUAAAEA3AkAAAIADgoAAAMAIwoAAAQAAwoAAAUATAUAAAEA3AkAAAIAVQgAAAEA3AkAAAEAVQgAAAEAAAoAAAIAxgUCAAMA5AgCAAEA/QYAAAEAjQUCAAIA3gkAAAEAWgEAAAIADAoAAAMARgcCIAQANwcAAAEASgUAAAIA6QQCAAMAGAEAAAEASgUAAAIA6QQCAAMA4AkCAAEA2gQCAAEA/QYAAAEAjQUCAAIA8wgCAAEA8wgAAAEARgcAAAEAygAAAAIA8AAAAAEARgcAAAEAygAAAAIA8AAAAAEARgcAAAEAygAAAAIA8AAAAAEAygAAAAEAygAAAAEARgcAAAEARgcCAAEAXgEAAAEA4AkAAAIAGAECAAEA4AkAIAEATwYAAAIAGAECIAEATwYAAAEAyAAAAAEAyAAAAAEAAwkAAAIAdAEAAAEAhgUAAAIABgYAAAEAhgUAAAIABgYAAAMAuAUAAAQAAwkAAAEAVAkAAAEAhgUAAAEAhgUAAAEAhgUAAAEAhgUAAAEAhgUAAAIABgYAAAEAhgUAAAIABgYJACIIAQARACIIBgAZACIICgApACIIEAAxACIIEAA5ACIIEABBACIIEABJACIIEABRACIIEABZACIIEACRACIIEAChACIIFQDRACIIBgDJAEABIADJAEoCJgD5AFsJJgD5AH0FKgABAQYCSQABAbUAUgBpAB8KVwARATEHWwAZAT4IXgAhAUIHZwAMACIIBgAUACIIBgAMAFYBqgAUAFYBqgAMAH8JsAAZAQUKtAAMACoGugAUACoGugAMABQIwAAcAHMJ0AAcALsJ1QApAR8DBgCBACIIBgCBAGcB9gCBAGcB/AAZAW4BAgGJAPwCBwExAUECJgCJAKMBJgBhAB0FJgA5ASIIGwGpACIIIQFBAVEGKwFBAbMJMAG5ANwCEAC5AE8FBgD5AEwGJgD5APUINQH5AIcBPQGxANMCJgBJAb8HQwFJATUJSgH5AOMEZAH5ACYFaQH5ACYFbwHBAAQDdAH5AHIFsAD5ALoIeQH5ABMKfgH5ACEJhAFZAScDiwEZAV8GkwEZAQUKkwFpAScDmQEZAV8GtACpALsBoQFpAR0FJgD5APUIpwHJAFoCrQHZACIIGwFxATMGtAH5APUIugF5ASIIwQF5Ab0ExwF5AeIJxwHJAJIJzAHJAC4J1AFhACIIBgAkACIIBgAkAH8JsAAkABQIwAAsAHMJ0AARARUJ+QEsALsJ1QCBACIIAQAkAFYBqgAuAAsAagMuABMAcwMuABsAkgMuACMAmwMuACsA6QMuADMA9gMuADsAAwQuAEMAEAQuAEsA6QMuAFMA6QOjAFsAGwTDAFsARQTDAGMAbwTjAFsAeATjAGMAbwQDAVsAogQDAWMAbwQjAVsAzAQjAWMAbwRDAVsA9gRDAWMAbwRjAVsAIAVjAWMAbwSDAVsASgWDAWMAbwSjAWsAdAXjAVsAeQXjAWMAbwQDAlsAowUjAmsAdAVDAmsAdAWRACMCywAlAs8AJQIbAC8AYwBsANkADQFPAdkB5gH+AQgCEAIVAssFnQCkAMkA4AHzAQABGQDpCAEABAEbANAJAQAAAR0AGgEBAAABHwDkAQEAAAEhADAFAQAAASMAPgUBAAABJQD1CQEAAAEnAK0IAQAAASkArwEBAASAAAABAAAAAAAAAAAAAAAAAGMGAAAEAAAAAAAAAAAAAAAaAukAAAAAAAQAAAAAAAAAAAAAABoCRQYAAAAABQACAAYAAgAHAAIACAACAAkAAgAKAAIACwACAAwAAgANAAMADgAEAA8ABAAQAAQAEQAEABIABAAAAAAAADw+Y19fRGlzcGxheUNsYXNzMTJfMAA8PjlfXzE4XzAAPEhpZGVVaT5iX18xOF8wADw+OV9fOF8wADxIYW5kbGU+Yl9fOF8wADxCeVRpdGxlPmJfXzAAPD45X184XzEAPEhhbmRsZT5iX184XzEATGlzdGAxAEludDMyAElBdWRpb1Nlc3Npb25Db250cm9sMgBJQXVkaW9TZXNzaW9uTWFuYWdlcjIAPD45ADxNb2R1bGU+AGdldF9HVUlEAFN5c3RlbS5JTwBfAGEAQWRkVGFiAEFjdGl2YXRlVGFiAERlbGV0ZVRhYgBtc2NvcmxpYgA8PmMAU3lzdGVtLkNvbGxlY3Rpb25zLkdlbmVyaWMARW51bVByb2MAR2V0V2luZG93VGhyZWFkUHJvY2Vzc0lkAEdldFByb2Nlc3NJZABHZXRQcm9jZXNzQnlJZABUaHJlYWQAQWRkAGlpZABwaWQAR3VpZABBcHBlbmQAUm91bmQAbWV0aG9kAEd1YXJkAFBsYWNlAFJlcGxhY2UASU1NRGV2aWNlAEZhZGUASGlkZQBnZXRfTWVzc2FnZQBQb3N0TWVzc2FnZQBDaGFuZ2UARW5kSW52b2tlAEJlZ2luSW52b2tlAElEaXNwb3NhYmxlAElzV2luZG93VmlzaWJsZQBSdW50aW1lVHlwZUhhbmRsZQBHZXRUeXBlRnJvbUhhbmRsZQBTaW5nbGUAQ29uc29sZQB3aW5kb3dUaXRsZQBCeVRpdGxlAHRpdGxlAGdldF9OYW1lAGdldF9Qcm9jZXNzTmFtZQBHZXRQcm9jZXNzZXNCeU5hbWUAR2V0RGlzcGxheU5hbWUAU2V0RGlzcGxheU5hbWUASVNpbXBsZUF1ZGlvVm9sdW1lAEdldFNpbXBsZUF1ZGlvVm9sdW1lAEdldE1hc3RlclZvbHVtZQBTZXRNYXN0ZXJWb2x1bWUAUmVhZExpbmUAV3JpdGVMaW5lAGxpbmUAQ29tSW50ZXJmYWNlVHlwZQBHZXRUeXBlAGdldF9JbnZhcmlhbnRDdWx0dXJlAENsb3NlAERpc3Bvc2UAUGFyc2UATXVsdGljYXN0RGVsZWdhdGUAR2V0U3RhdGUAc3RhdGUAQWN0aXZhdGUAR2V0TXV0ZQBTZXRNdXRlAENvbXBpbGVyR2VuZXJhdGVkQXR0cmlidXRlAEd1aWRBdHRyaWJ1dGUARGVidWdnYWJsZUF0dHJpYnV0ZQBBc3NlbWJseVRpdGxlQXR0cmlidXRlAEludGVyZmFjZVR5cGVBdHRyaWJ1dGUAVGFyZ2V0RnJhbWV3b3JrQXR0cmlidXRlAEFzc2VtYmx5RmlsZVZlcnNpb25BdHRyaWJ1dGUAQXNzZW1ibHlJbmZvcm1hdGlvbmFsVmVyc2lvbkF0dHJpYnV0ZQBBc3NlbWJseUNvbmZpZ3VyYXRpb25BdHRyaWJ1dGUAQ29tcGlsYXRpb25SZWxheGF0aW9uc0F0dHJpYnV0ZQBBc3NlbWJseVByb2R1Y3RBdHRyaWJ1dGUAQXNzZW1ibHlDb21wYW55QXR0cmlidXRlAFJ1bnRpbWVDb21wYXRpYmlsaXR5QXR0cmlidXRlAHNldF9Vc2VTaGVsbEV4ZWN1dGUAbXV0ZQBTZXJ2ZQBJbmZvT2YASW5kZXhPZgBTeXN0ZW0uVGhyZWFkaW5nAGZhZGluZwBTeXN0ZW0uUnVudGltZS5WZXJzaW9uaW5nAFRvU3RyaW5nAFN1YnN0cmluZwBHZXRXaW5kb3dMb25nAFNldFdpbmRvd0xvbmcAaGgARmx1c2gATWF0aABHZXRJY29uUGF0aABTZXRJY29uUGF0aABnZXRfTGVuZ3RoAFN0YXJ0c1dpdGgASGlkZVVpAEFzeW5jQ2FsbGJhY2sAVGltZXJDYWxsYmFjawBXYWl0Q2FsbGJhY2sAY2FsbGJhY2sAVGljawBtYXNrAHVzZXIzMi5kbGwATWF6c1dpbi5kbGwAVGhyZWFkUG9vbABHZXRBdWRpb1Nlc3Npb25Db250cm9sAHZvbABHZXRHcm91cGluZ1BhcmFtAFNldEdyb3VwaW5nUGFyYW0AZ2V0X0l0ZW0AUXVldWVVc2VyV29ya0l0ZW0AU3lzdGVtAFRyaW0AZ2V0X0luAEhpZGRlbgBNaW4ATWF6c1dpbgBHZXRTZXNzaW9uAFJlZ2lzdGVyQXVkaW9TZXNzaW9uTm90aWZpY2F0aW9uAFVucmVnaXN0ZXJBdWRpb1Nlc3Npb25Ob3RpZmljYXRpb24AU3lzdGVtLkdsb2JhbGl6YXRpb24AU3lzdGVtLlJlZmxlY3Rpb24ASU1NRGV2aWNlQ29sbGVjdGlvbgBFeGNlcHRpb24AQ3VsdHVyZUluZm8ATWVtYmVySW5mbwBQcm9jZXNzU3RhcnRJbmZvAE1henNBdWRpbwBaZXJvAHRvAEZhZGVLZWVwAFNsZWVwAENoYXIAVGV4dFJlYWRlcgBJRm9ybWF0UHJvdmlkZXIAU3RyaW5nQnVpbGRlcgBHZXRTZXNzaW9uSW5zdGFuY2VJZGVudGlmaWVyAEdldFNlc3Npb25JZGVudGlmaWVyAFRpbWVyAHRpbWVyAFRleHRXcml0ZXIARW50ZXIAZW5naW5lRGlyAGRpcgBJTU1EZXZpY2VFbnVtZXJhdG9yAElBdWRpb1Nlc3Npb25FbnVtZXJhdG9yAEdldFNlc3Npb25FbnVtZXJhdG9yAEdldEVudW1lcmF0b3IALmN0b3IALmNjdG9yAE1vbml0b3IASW50UHRyAEFicwBTeXN0ZW0uRGlhZ25vc3RpY3MAcm91bmRzAFN5c3RlbS5SdW50aW1lLkludGVyb3BTZXJ2aWNlcwBTeXN0ZW0uUnVudGltZS5Db21waWxlclNlcnZpY2VzAERlYnVnZ2luZ01vZGVzAG1zAFNldFdpbmRvd1BvcwBnZXRfQ2hhcnMAT3VycwBQcm9jZXNzAEVudW1BdWRpb0VuZHBvaW50cwBkZXZzAEVudW1XaW5kb3dzAENvbmNhdABPYmplY3QAb2JqZWN0AFNldAB0YXJnZXQAb3BfRXhwbGljaXQAU3BsaXQASHJJbml0AFdhaXRGb3JFeGl0AFNldEFjdGl2ZUFsdABJQXN5bmNSZXN1bHQAcmVzdWx0AFRvTG93ZXJJbnZhcmlhbnQAcGFyZW50AGdldF9DdXJyZW50AGdldF9Db3VudABHZXRDb3VudABTdGFydABmYXN0AElUYXNrYmFyTGlzdABNYXpzSG9zdABnZXRfT3V0AE1vdmVOZXh0AFN5c3RlbS5UZXh0AEdldFdpbmRvd1RleHQAZGV2AHNldF9DcmVhdGVOb1dpbmRvdwBTaG93V2luZG93AGZsb3cATWF4AGN4AGN0eABjeQBvcF9FcXVhbGl0eQBFbXB0eQAAAAAAE3cAYQBsAGwAcABhAHAAZQByAAAZdwBlAGIAdwBhAGwAbABwAGEAcABlAHIAABFkAGUAdgBpAGMAZQBzAD0AAAM7AAADPwAAA3wAAB1zAGUAcwBzAGkAbwBuAC0AZQByAHIAbwByAD0AAQ1lAHIAcgBvAHIAPQAABToAIAAAAQALcgBlAGEAZAB5AAANZQByAHIAbwByACAAAAMNAAADIAAAAwoAAAlwAGkAbgBnAAAJaQBuAGYAbwAAB3YAbwBsAAAPcgBlAHMAdABvAHIAZQAAD3IAdQBuAG4AaQBuAGcAAA9jAGwAbwBzAGUAdwBlAAALcABsAGEAYwBlAAALYwBsAG8AcwBlAAALZwB1AGEAcgBkAAANaABpAGQAZQB1AGkAAAlwAG8AbgBnAAAZbwBrACAAcwBlAHMAcwBpAG8AbgBzAD0AABd3AGEAbABsAHAAYQBwAGUAcgA2ADQAABd3AGEAbABsAHAAYQBwAGUAcgAzADIAAAVuAG8AAAd5AGUAcwAABW8AawAARy0AYwBvAG4AdAByAG8AbAAgAGMAbABvAHMAZQBXAGEAbABsAHAAYQBwAGUAcgAgAC0AbABvAGMAYQB0AGkAbwBuACAAIgABAyIAAB1lAHIAcgBvAHIAIAB1AG4AawBuAG8AdwBuACAAAAluAG8AbgBlAAAJdQBpADMAMgAACXUAaQA2ADQAAAAAAOrNNAZVSvhHjmtsH0FEbe4ABCABAQgDIAABBSABARERBCABAQ4FIAEBEU0EBwIOAgUAARJlCAMgAA4EIAECDhkHEAgSHAgRNRE1CBIgHBIoCAgSLAkSMAIMCAABEoCBEYCFBCAAETUDBhE1AgYYBAABDAwDBwEIBAABAQgwBxgVEjkBEjAVEjkBDBE1CBIcCBE1CBIgHBIoCAgSLAkSMAIMCAwMCBURPQESMBIwBhUSOQESMAUVEjkBDAUgAQETAAMgAAgFAAIICAgFIAETAAgIIAAVET0BEwAGFRE9ARIwBCAAEwADIAACHAcSEkESHAgRNQgSIBwSKAgIEiwJDgIMCBJFEkUFIAESQQ4FIAESQQgEAAENDQUgABKAgQ0HCBJZEl0ODhJFAhwCBSACARwYCSAEARKAnRwICAQAABJZBAAAEl0HAAQODg4ODgUgAg4ODgYAAgEcEAIEAAEBHBQHDggODhJhCAMdDgwICBwCHQ4SZQQgAQgDBSACDggIBCABDggEAAASYQQgAQMIBQACAg4OBiABHQ4dAwcAAgwOEoCxBQACDAwMBwACCA4SgLEFIAICCAgFAAIODg4GAAEdEmUOBQABAhJtBgADDg4ODgUgAgEODgQgAQECBwABEmUSgL0EIAECCAYHBAwCHAIFFRI5ARgMBwIVEjkBGBURPQEYBRURPQEYBAABGAgJBwMIFRE9ARgYBwcBFRE9ARgEBwIJDgQHARJBCLd6XFYZNOCJARkBAgIGHAIGDAIGAgIGCAIGDgMGElUDBhI0AwYSbQMGEkQDBhI4BgYVEjkBGAUAAgIJDgYAAwgCDgwIAAUBAg4MCAgGAAMBDgwICAAFAQ4MCAgIBAABDg4FAAIBDg4DAAABBgACAhI4GAcAAwgYEkEIBgACCRgQCQQAAQIYBQACCBgIBgADCBgICAUAAgIYCAoABwIYGAgICAgJBwAEAhgJGBgIAAEVEjkBGA4EAAEBGAgABQ4OCAgICAUAAgEOCAggAwgICBASHAUgAQgQCAcgAggIEBIgCiAECBARNQgYEBwHIAMIGAgQGAYgAQgQEigHIAIICBASLAQgAQgYBSACCBgYBSABCBAJByACCAwQETUFIAEIEAwHIAIIAhARNQUgAQgQAgQgAQEcBSACAhgYCSAEEnUYGBJ5HAUgAQISdQQgAQEYCAEACAAAAAAAHgEAAQBUAhZXcmFwTm9uRXhjZXB0aW9uVGhyb3dzAQgBAAIAAAAAAE0BABwuTkVURnJhbWV3b3JrLFZlcnNpb249djQuNy4yAQBUDhRGcmFtZXdvcmtEaXNwbGF5TmFtZRQuTkVUIEZyYW1ld29yayA0LjcuMgwBAAdNYXpzV2luAAAMAQAHUmVsZWFzZQAADAEABzEuMC4wLjAAAAoBAAUxLjAuMAAAKQEAJEJDREUwMzk1LUU1MkYtNDY3Qy04RTNELUM0NTc5MjkxNjkyRQAAKQEAJEE5NTY2NEQyLTk2MTQtNEYzNS1BNzQ2LURFOERCNjM2MTdFNgAACAEAAQAAAAAAKQEAJDBCRDdBMUJFLTdBMUEtNDREQi04Mzk3LUNDNTM5MjM4N0I1RQAAKQEAJEQ2NjYwNjNGLTE1ODctNEU0My04MUYxLUI5NDhFODA3MzYzRgAAKQEAJDc3QUE5OUEwLTFCRDYtNDg0Ri04QkM3LTJDNjU0QzlBOUI2RgAAKQEAJEUyRjVCQjExLTA1NzAtNDBDQS1BQ0RELTNBQTAxMjc3REVFOAAAKQEAJGJmYjdmZjg4LTcyMzktNGZjOS04ZmEyLTA3Yzk1MGJlOWM2ZAAAKQEAJDg3Q0U1NDk4LTY4RDYtNDRFNS05MjE1LTZEQTQ3RUY4ODNEOAAABAEAAAApAQAkNTZGREYzNDItRkQ2RC0xMWQwLTk1OEEtMDA2MDk3QzlBMDkwAAApAQAkNTZGREYzNDQtRkQ2RC0xMWQwLTk1OEEtMDA2MDk3QzlBMDkwAAAAAAAAAAAAAAAAAAAAAAAQAAAAAAAAAAAAAAAAAAAAkFIAAAAAAAAAAAAAqlIAAAAgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAJxSAAAAAAAAAAAAAAAAX0NvckRsbE1haW4AbXNjb3JlZS5kbGwAAAAAAP8lACAAEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABABAAAAAYAACAAAAAAAAAAAAAAAAAAAABAAEAAAAwAACAAAAAAAAAAAAAAAAAAAABAAAAAABIAAAAWGAAAKwCAAAAAAAAAAAAAKwCNAAAAFYAUwBfAFYARQBSAFMASQBPAE4AXwBJAE4ARgBPAAAAAAC9BO/+AAABAAAAAQAAAAAAAAABAAAAAAA/AAAAAAAAAAQAAAACAAAAAAAAAAAAAAAAAAAARAAAAAEAVgBhAHIARgBpAGwAZQBJAG4AZgBvAAAAAAAkAAQAAABUAHIAYQBuAHMAbABhAHQAaQBvAG4AAAAAAAAAsAQMAgAAAQBTAHQAcgBpAG4AZwBGAGkAbABlAEkAbgBmAG8AAADoAQAAAQAwADAAMAAwADAANABiADAAAAAwAAgAAQBDAG8AbQBwAGEAbgB5AE4AYQBtAGUAAAAAAE0AYQB6AHMAVwBpAG4AAAA4AAgAAQBGAGkAbABlAEQAZQBzAGMAcgBpAHAAdABpAG8AbgAAAAAATQBhAHoAcwBXAGkAbgAAADAACAABAEYAaQBsAGUAVgBlAHIAcwBpAG8AbgAAAAAAMQAuADAALgAwAC4AMAAAADgADAABAEkAbgB0AGUAcgBuAGEAbABOAGEAbQBlAAAATQBhAHoAcwBXAGkAbgAuAGQAbABsAAAAKAACAAEATABlAGcAYQBsAEMAbwBwAHkAcgBpAGcAaAB0AAAAIAAAAEAADAABAE8AcgBpAGcAaQBuAGEAbABGAGkAbABlAG4AYQBtAGUAAABNAGEAegBzAFcAaQBuAC4AZABsAGwAAAAwAAgAAQBQAHIAbwBkAHUAYwB0AE4AYQBtAGUAAAAAAE0AYQB6AHMAVwBpAG4AAAAwAAYAAQBQAHIAbwBkAHUAYwB0AFYAZQByAHMAaQBvAG4AAAAxAC4AMAAuADAAAAA4AAgAAQBBAHMAcwBlAG0AYgBsAHkAIABWAGUAcgBzAGkAbwBuAAAAMQAuADAALgAwAC4AMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABQAAAMAAAAvDIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA",li="83bcc0d531";var $n="431960",OA=new Set([".mp4",".webm",".mov",".m4v",".mkv"]),LA={".jpg":"image/jpeg",".jpeg":"image/jpeg",".png":"image/png",".gif":"image/gif",".webp":"image/webp"},Kt=new Map,qt=[];function zo(t,e){return new Promise(n=>(0,ye.execFile)(t,e,{timeout:4e3,windowsHide:!0},(r,i)=>n(String(i??""))))}var Ai=null;async function VA(){if(Ai)return Ai.filter(n=>(0,C.existsSync)(n));let t=new Set,e=!1;if(process.platform==="win32"){for(let n of["HKCU\\Software\\Valve\\Steam","HKLM\\SOFTWARE\\WOW6432Node\\Valve\\Steam"]){let r=await zo("reg",["query",n,"/v",n.startsWith("HKCU")?"SteamPath":"InstallPath"]),i=/REG_SZ\s+(.+)\s*$/m.exec(r);i&&(t.add(i[1].trim().replace(/\//g,"\\")),e=!0)}t.add("C:\\Program Files (x86)\\Steam"),t.add("C:\\Program Files\\Steam")}else{let n=R.app.getPath("home");t.add((0,w.join)(n,".steam","steam")),t.add((0,w.join)(n,".local","share","Steam")),t.add((0,w.join)(n,"Library","Application Support","Steam"))}return(e||process.platform!=="win32")&&(Ai=[...t]),[...t].filter(n=>(0,C.existsSync)(n))}var _n=null;async function Eo(){if(_n&&Date.now()-_n.at<6e4)return _n.libs;let t=new Set;for(let n of await VA()){t.add(n);for(let r of[(0,w.join)(n,"steamapps","libraryfolders.vdf"),(0,w.join)(n,"config","libraryfolders.vdf")])try{let i=await C.promises.readFile(r,"utf8");for(let a of i.matchAll(/"path"\s+"([^"]+)"/g))t.add(a[1].replace(/\\\\/g,"\\"))}catch{}}let e=[...t].filter(n=>(0,C.existsSync)(n));return _n={at:Date.now(),libs:e},e}async function Io(t){try{let e=(await C.promises.readFile((0,w.join)(t,"project.json"),"utf8")).replace(/^\uFEFF/,"");return JSON.parse(e)}catch{return null}}function ko(t,e){if(typeof e!="string"||!e||e.includes("..")||/^[\\/]|^[a-z]:/i.test(e))return null;let n=(0,w.join)(t,e);return(0,C.existsSync)(n)?n:null}async function en(t){Kt.clear(),qt=[];let e=[],n=!1;for(let r of await Eo()){let i=(0,w.join)(r,"steamapps","common","wallpaper_engine");(0,C.existsSync)(i)&&qt.push(i);let a=[[(0,w.join)(r,"steamapps","workshop","content",$n),"workshop"],[(0,w.join)(r,"steamapps","common","wallpaper_engine","projects","defaultprojects"),"default"],[(0,w.join)(r,"steamapps","common","wallpaper_engine","projects","myprojects"),"mine"]];for(let[o,s]of a){let l;try{l=(await C.promises.readdir(o,{withFileTypes:!0})).filter(A=>A.isDirectory()).map(A=>A.name)}catch{continue}n=!0;for(let A of l){let c=(0,w.join)(o,A),p=await Io(c);if(!p)continue;let g=String(p.type??"").toLowerCase(),u=g==="video"?ko(c,p.file):null,h=!!u&&OA.has((0,w.extname)(u).toLowerCase()),z=ko(c,p.preview),I=`${s}:${A}`;if(Kt.has(I))continue;Kt.set(I,{video:h?u:null,preview:z,project:(0,w.join)(c,"project.json"),title:String(p.title??A)});let G=0,P=0;if(h)try{G=(await C.promises.stat(u)).size}catch{}try{P=(await C.promises.stat(c)).mtimeMs}catch{}e.push({id:I,title:String(p.title??A).slice(0,120),type:g||"?",usable:h,tags:Array.isArray(p.tags)?p.tags.map(String).slice(0,12):[],rating:String(p.contentrating??""),source:s,workshopId:s==="workshop"?A:p.workshopid?String(p.workshopid):null,size:G,live:["scene","video","web"].includes(g),added:P})}}}return e.sort((r,i)=>Number(i.usable)-Number(r.usable)||r.title.localeCompare(i.title)),{found:n,items:e}}async function tn(t){return Kt.has(t)||await en(null),Kt.get(t)??null}async function YA(t,e){let n=(await tn(e))?.preview;if(!n)return null;let r=LA[(0,w.extname)(n).toLowerCase()];if(!r||(await C.promises.stat(n)).size>12*1024*1024)return null;let a=await C.promises.readFile(n);return{mime:r,bytes:new Uint8Array(a.buffer,a.byteOffset,a.byteLength)}}async function HA(t,e,n){let r=(await tn(e))?.video;if(!r)throw new Error("Not a video wallpaper");let i;try{i=R.app.getPath("appData")}catch{i=process.env.APPDATA||process.env.HOME||"."}let a=(0,w.join)(i,"MazsOS","wallpapers");await C.promises.mkdir(a,{recursive:!0});let o=(0,w.extname)(r).toLowerCase(),s=String(n||(0,w.basename)(r,o)).normalize("NFKD").replace(/[\u0300-\u036f]/g,"").replace(/[^\w\- .()]+/g,"").replace(/\s+/g,"-").replace(/^[.-]+|[.\s-]+$/g,"").slice(0,70)||"wallpaper-engine";s="we-"+s;let l=(await C.promises.stat(r)).size,A=s+o;for(let c=2;(0,C.existsSync)((0,w.join)(a,A));c++){try{if((await C.promises.stat((0,w.join)(a,A))).size===l)return{file:A}}catch{}A=`${s}-${c}${o}`}return await C.promises.copyFile(r,(0,w.join)(a,A)),{file:A}}async function _A(t,e){if(!/^\d{1,20}$/.test(e))return!1;for(let n of await Eo()){let r=(0,w.join)(n,"steamapps","workshop","content",$n,e);if((0,C.existsSync)((0,w.join)(r,"project.json")))return!0}return!1}async function jA(t){await R.shell.openExternal(`steam://store/${$n}`)}async function ZA(t,e){/^\d{1,20}$/.test(e)&&await R.shell.openExternal(`steam://url/CommunityFilePage/${e}`)}var Et="MazsOS Live Wallpaper",wo=!1;function qe(){for(let t of qt)for(let e of["wallpaper64.exe","wallpaper32.exe"]){let n=(0,w.join)(t,e);if((0,C.existsSync)(n))return n}return null}var Xn=0;async function Kn(){if(process.platform!=="win32")return!1;if(Date.now()-Xn<12e4)return!0;let t=null;if(await Bo()){let e=await nn("running",5e3);(e==="yes"||e==="no")&&(t=e==="yes")}return t===null&&(t=/"wallpaper(64|32)\.exe"/i.test(await zo("tasklist",["/FO","CSV","/NH"]))),t&&(Xn=Date.now()),t}function pi(t,e){return new Promise((n,r)=>(0,ye.execFile)(t,e,{timeout:15e3,windowsHide:!0},i=>i&&i.killed?r(i):n()))}var ci=t=>new Promise(e=>setTimeout(e,t)),JA=String.raw`
using System; using System.Collections.Generic; using System.Text; using System.Diagnostics; using System.Runtime.InteropServices;
public static class MazsWin {
  public delegate bool EnumProc(IntPtr h, IntPtr l);
  [DllImport("user32.dll")] static extern bool EnumWindows(EnumProc f, IntPtr l);
  [DllImport("user32.dll", CharSet = CharSet.Unicode)] static extern int GetWindowText(IntPtr h, StringBuilder s, int n);
  [DllImport("user32.dll")] static extern uint GetWindowThreadProcessId(IntPtr h, out uint pid);
  [DllImport("user32.dll")] static extern bool IsWindowVisible(IntPtr h);
  [DllImport("user32.dll")] static extern int GetWindowLong(IntPtr h, int i);
  [DllImport("user32.dll")] static extern int SetWindowLong(IntPtr h, int i, int v);
  [DllImport("user32.dll")] static extern bool ShowWindow(IntPtr h, int c);
  [DllImport("user32.dll")] static extern bool SetWindowPos(IntPtr h, IntPtr a, int x, int y, int cx, int cy, uint f);
  [DllImport("user32.dll")] static extern bool PostMessage(IntPtr h, uint m, IntPtr w, IntPtr l);
  [ComImport, Guid("56FDF342-FD6D-11d0-958A-006097C9A090"), InterfaceType(ComInterfaceType.InterfaceIsIUnknown)]
  interface ITaskbarList { void HrInit(); void AddTab(IntPtr h); void DeleteTab(IntPtr h); void ActivateTab(IntPtr h); void SetActiveAlt(IntPtr h); }
  [ComImport, Guid("56FDF344-FD6D-11d0-958A-006097C9A090")] class TaskbarList { }
  public static List<IntPtr> ByTitle(string t) {
    var r = new List<IntPtr>();
    EnumWindows((h, l) => { var sb = new StringBuilder(256); GetWindowText(h, sb, 256); if (sb.ToString() == t) r.Add(h); return true; }, IntPtr.Zero);
    return r;
  }
  static bool Hidden(IntPtr h) { int ex = GetWindowLong(h, -20); return (ex & 0x80) != 0 && (ex & 0x40000) == 0; }
  public static void Hide(IntPtr h) {
    if (!Hidden(h)) {
      int ex = (GetWindowLong(h, -20) | 0x80 | 0x08000000) & ~0x40000;
      bool vis = IsWindowVisible(h);
      if (vis) ShowWindow(h, 0);
      SetWindowLong(h, -20, ex);
      if (vis) ShowWindow(h, 4);
    }
    try { var tb = (ITaskbarList)new TaskbarList(); tb.HrInit(); tb.DeleteTab(h); } catch { }
  }
  public static string Place(string t, int x, int y, int w, int hh) {
    var all = ByTitle(t); if (all.Count == 0) return "none";
    // moved and sent to the bottom, never resized: Wallpaper Engine sized it (and its scene) itself
    foreach (var h in all) { Hide(h); SetWindowPos(h, (IntPtr)1, x, y, w, hh, 0x0001 | 0x0010 | 0x0200); }
    return "ok";
  }
  public static void Guard(string t, int rounds) {
    for (int i = 0; i < rounds; i++) { foreach (var h in ByTitle(t)) if (!Hidden(h)) Hide(h); System.Threading.Thread.Sleep(800); }
  }
  public static string Close(string t) { foreach (var h in ByTitle(t)) PostMessage(h, 0x0010, IntPtr.Zero, IntPtr.Zero); return "ok"; }
  public static void HideUi(int rounds) {
    for (int i = 0; i < rounds; i++) {
      EnumWindows((h, l) => {
        if (!IsWindowVisible(h)) return true;
        uint pid; GetWindowThreadProcessId(h, out pid);
        try { var n = Process.GetProcessById((int)pid).ProcessName.ToLowerInvariant(); if (n == "ui32" || n == "ui64") PostMessage(h, 0x0010, IntPtr.Zero, IntPtr.Zero); } catch { }
        return true;
      }, IntPtr.Zero);
      System.Threading.Thread.Sleep(1000);
    }
  }
}`,Xt;function XA(){if(Xt!==void 0)return Xt;try{let t=Buffer.from(bo,"base64");if((0,yo.createHash)("sha1").update(t).digest("hex").slice(0,10)!==li)throw new Error("bad helper");let e;try{e=R.app.getPath("appData")}catch{e=process.env.APPDATA||process.env.HOME||"."}let n=(0,w.join)(e,"MazsOS","bin");(0,C.mkdirSync)(n,{recursive:!0});let r=(0,w.join)(n,`MazsWin-${li}.dll`);(0,C.existsSync)(r)||(0,C.writeFileSync)(r,t),Xt=r}catch{Xt=null}return Xt}var KA=(()=>{let t=process.env.SystemRoot||process.env.windir||"C:\\Windows",e=(0,w.join)(t,"System32","WindowsPowerShell","v1.0","powershell.exe");try{return(0,C.existsSync)(e)?e:"powershell.exe"}catch{return"powershell.exe"}})();function $A(t){let e=XA();return e?`Add-Type -Path '${e.replace(/'/g,"''")}'`:`Add-Type -TypeDefinition @'
${t}
'@`}async function $t(t,e=0,n=0,r=0,i=0){if(process.platform!=="win32")return"none";let a=[e,n,r,i].map(s=>String(Math.round(Number(s)||0)));return(await nn(t==="place"?`place ${a.join(" ")}`:t==="guard"?"guard":t==="hideUi"?"hideui":"close")).trim().split(/\s+/).pop()??""}var qA=String.raw`
using System; using System.Diagnostics; using System.Runtime.InteropServices;
public static class MazsAudio {
  [ComImport, Guid("BCDE0395-E52F-467C-8E3D-C4579291692E")] class MMDeviceEnumerator { }
  [ComImport, Guid("A95664D2-9614-4F35-A746-DE8DB63617E6"), InterfaceType(ComInterfaceType.InterfaceIsIUnknown)]
  interface IMMDeviceEnumerator { int EnumAudioEndpoints(int flow, int mask, out IMMDeviceCollection devs); }
  [ComImport, Guid("0BD7A1BE-7A1A-44DB-8397-CC5392387B5E"), InterfaceType(ComInterfaceType.InterfaceIsIUnknown)]
  interface IMMDeviceCollection { int GetCount(out int n); int Item(int i, out IMMDevice dev); }
  [ComImport, Guid("D666063F-1587-4E43-81F1-B948E807363F"), InterfaceType(ComInterfaceType.InterfaceIsIUnknown)]
  interface IMMDevice { int Activate(ref Guid iid, int ctx, IntPtr p, [MarshalAs(UnmanagedType.IUnknown)] out object o); }
  [ComImport, Guid("77AA99A0-1BD6-484F-8BC7-2C654C9A9B6F"), InterfaceType(ComInterfaceType.InterfaceIsIUnknown)]
  interface IAudioSessionManager2 { int GetAudioSessionControl(IntPtr g, int f, out IntPtr c); int GetSimpleAudioVolume(IntPtr g, int f, out IntPtr v); int GetSessionEnumerator(out IAudioSessionEnumerator e); }
  [ComImport, Guid("E2F5BB11-0570-40CA-ACDD-3AA01277DEE8"), InterfaceType(ComInterfaceType.InterfaceIsIUnknown)]
  interface IAudioSessionEnumerator { int GetCount(out int n); int GetSession(int i, out IAudioSessionControl2 s); }
  [ComImport, Guid("bfb7ff88-7239-4fc9-8fa2-07c950be9c6d"), InterfaceType(ComInterfaceType.InterfaceIsIUnknown)]
  interface IAudioSessionControl2 {
    int GetState(out int s); int GetDisplayName(IntPtr p); int SetDisplayName(IntPtr a, IntPtr b); int GetIconPath(IntPtr p); int SetIconPath(IntPtr a, IntPtr b);
    int GetGroupingParam(IntPtr p); int SetGroupingParam(IntPtr a, IntPtr b); int RegisterAudioSessionNotification(IntPtr a); int UnregisterAudioSessionNotification(IntPtr a);
    int GetSessionIdentifier(IntPtr p); int GetSessionInstanceIdentifier(IntPtr p); int GetProcessId(out uint pid);
  }
  [ComImport, Guid("87CE5498-68D6-44E5-9215-6DA47EF883D8"), InterfaceType(ComInterfaceType.InterfaceIsIUnknown)]
  interface ISimpleAudioVolume { int SetMasterVolume(float v, ref Guid c); int GetMasterVolume(out float v); int SetMute([MarshalAs(UnmanagedType.Bool)] bool m, ref Guid c); int GetMute([MarshalAs(UnmanagedType.Bool)] out bool m); }
  static bool Ours(uint pid, string dir) {
    try {
      var n = Process.GetProcessById((int)pid).ProcessName.ToLowerInvariant();
      return n.StartsWith("wallpaper") || n.StartsWith("webwallpaper");
    } catch { }
    return false;
  }
  public static int Set(bool mute, string dir, float vol) {
    int done = 0;
    var en = (IMMDeviceEnumerator)new MMDeviceEnumerator();
    IMMDeviceCollection devs; en.EnumAudioEndpoints(0, 1, out devs);
    int n; devs.GetCount(out n);
    var iid = typeof(IAudioSessionManager2).GUID; var ctx = Guid.Empty;
    for (int i = 0; i < n; i++) {
      try {
        IMMDevice d; devs.Item(i, out d);
        object o; d.Activate(ref iid, 23, IntPtr.Zero, out o);
        var mgr = (IAudioSessionManager2)o;
        IAudioSessionEnumerator se; mgr.GetSessionEnumerator(out se);
        int c; se.GetCount(out c);
        for (int k = 0; k < c; k++) {
          try {
            IAudioSessionControl2 s; se.GetSession(k, out s);
            uint pid; s.GetProcessId(out pid);
            if (pid == 0 || !Ours(pid, dir)) continue;
            var v = (ISimpleAudioVolume)s;
            done++;
            bool cur; v.GetMute(out cur);
            if (cur != mute) v.SetMute(mute, ref ctx);
            if (vol >= 0) { float now; v.GetMasterVolume(out now); if (Math.Abs(now - vol) > 0.005f) v.SetMasterVolume(vol, ref ctx); }
          } catch { }
        }
      } catch { }
    }
    return done;
  }
  public static void Keep(bool mute, string dir, float vol, int rounds, int parent) {
    for (int i = 0; i < rounds; i++) {
      // Discord gone (even without a clean quit): stop
      if (parent > 0) { try { Process.GetProcessById(parent); } catch { return; } }
      try { Set(mute, dir, vol); } catch { }
      System.Threading.Thread.Sleep(1500);
    }
  }
  /** Wallpaper Engine's sessions slide to a volume (0–1) over some milliseconds: a soft fade out (then muted) or in */
  public static void Fade(string dir, float to, int ms) {
    var vols = new System.Collections.Generic.List<ISimpleAudioVolume>();
    var from = new System.Collections.Generic.List<float>();
    var ctx = Guid.Empty;
    try {
      var en = (IMMDeviceEnumerator)new MMDeviceEnumerator();
      IMMDeviceCollection devs; en.EnumAudioEndpoints(0, 1, out devs);
      int n; devs.GetCount(out n);
      var iid = typeof(IAudioSessionManager2).GUID;
      for (int i = 0; i < n; i++) {
        try {
          IMMDevice d; devs.Item(i, out d);
          object o; d.Activate(ref iid, 23, IntPtr.Zero, out o);
          IAudioSessionEnumerator se; ((IAudioSessionManager2)o).GetSessionEnumerator(out se);
          int c; se.GetCount(out c);
          for (int k = 0; k < c; k++) {
            try {
              IAudioSessionControl2 s; se.GetSession(k, out s);
              uint pid; s.GetProcessId(out pid);
              if (pid == 0 || !Ours(pid, dir)) continue;
              var v = (ISimpleAudioVolume)s;
              bool m; v.GetMute(out m); float cur; v.GetMasterVolume(out cur);
              if (m) { cur = 0; v.SetMasterVolume(0, ref ctx); v.SetMute(false, ref ctx); }
              vols.Add(v); from.Add(cur);
            } catch { }
          }
        } catch { }
      }
    } catch { }
    if (vols.Count == 0) return;
    int steps = Math.Max(1, ms / 40);
    for (int st = 1; st <= steps; st++) {
      float t = (float)st / steps;
      float e = t * t * (3 - 2 * t);
      for (int i = 0; i < vols.Count; i++) { try { vols[i].SetMasterVolume(from[i] + (to - from[i]) * e, ref ctx); } catch { } }
      System.Threading.Thread.Sleep(40);
    }
    if (to <= 0) foreach (var v in vols) { try { v.SetMute(true, ref ctx); } catch { } }
  }
  /** a fade, then kept there (see Keep) */
  public static void FadeKeep(string dir, float to, int ms, int rounds, int parent) {
    try { Fade(dir, to, ms); } catch { }
    Keep(to <= 0, dir, to <= 0 ? -1 : to, rounds, parent);
  }
  /** every audio session: process | ours | muted | volume % | state */
  public static string InfoOf(string dir) { return Info(dir); }
  public static string Info(string dir) {
    var sb = new System.Text.StringBuilder();
    try {
      var en = (IMMDeviceEnumerator)new MMDeviceEnumerator();
      IMMDeviceCollection devs; en.EnumAudioEndpoints(0, 1, out devs);
      int n; devs.GetCount(out n);
      sb.Append("devices=").Append(n).Append(";");
      var iid = typeof(IAudioSessionManager2).GUID;
      for (int i = 0; i < n; i++) {
        IMMDevice d; devs.Item(i, out d);
        object o; d.Activate(ref iid, 23, IntPtr.Zero, out o);
        var mgr = (IAudioSessionManager2)o;
        IAudioSessionEnumerator se; mgr.GetSessionEnumerator(out se);
        int c; se.GetCount(out c);
        for (int k = 0; k < c; k++) {
          try {
            IAudioSessionControl2 s; se.GetSession(k, out s);
            uint pid; s.GetProcessId(out pid);
            if (pid == 0) continue;
            string name = "?"; try { name = Process.GetProcessById((int)pid).ProcessName; } catch { }
            var v = (ISimpleAudioVolume)s;
            bool m; v.GetMute(out m); float vol; v.GetMasterVolume(out vol);
            int st; s.GetState(out st);
            sb.Append(name).Append("|").Append(Ours(pid, dir) ? 1 : 0).Append("|").Append(m ? 1 : 0).Append("|").Append((int)Math.Round(vol * 100)).Append("|").Append(st).Append(";");
          } catch (Exception e) { sb.Append("session-error=").Append(e.GetType().Name).Append(";"); }
        }
      }
    } catch (Exception e) { sb.Append("error=").Append(e.GetType().Name).Append(": ").Append(e.Message).Append(";"); }
    return sb.ToString();
  }
}
public static class MazsHost {
  static readonly object gate = new object();
  static float target = -1;
  static bool fading;
  static int fast;
  static string dir = "", title = "";
  static System.Threading.Timer timer;
  /** reads one command per line from Discord, answers one line each; ends when Discord goes */
  public static void Serve(string engineDir, string windowTitle) {
    dir = engineDir ?? ""; title = windowTitle ?? "";
    timer = new System.Threading.Timer(Tick, null, System.Threading.Timeout.Infinite, System.Threading.Timeout.Infinite);
    var input = Console.In; var output = Console.Out;
    output.WriteLine("ready"); output.Flush();
    string line;
    while ((line = input.ReadLine()) != null) {
      string res;
      try { res = Handle(line.Trim()); } catch (Exception e) { res = "error " + e.GetType().Name + ": " + e.Message; }
      output.WriteLine((res ?? "").Replace("\r", " ").Replace("\n", " "));
      output.Flush();
    }
    // Discord is gone: Wallpaper Engine's sound back to normal
    try { bool touched; lock (gate) { touched = target >= 0; target = -1; } if (touched) MazsAudio.Set(false, dir, 1f); } catch { }
  }
  static string Handle(string line) {
    int sp = line.IndexOf(' ');
    string cmd = sp < 0 ? line : line.Substring(0, sp);
    string rest = sp < 0 ? "" : line.Substring(sp + 1);
    var inv = System.Globalization.CultureInfo.InvariantCulture;
    switch (cmd) {
      case "ping": return "pong";
      case "vol": {
        var a = rest.Split(' ');
        float v = Math.Max(0f, Math.Min(1f, float.Parse(a[0], inv)));
        int ms = a.Length > 1 ? int.Parse(a[1], inv) : 0;
        lock (gate) { target = v; fast = 12; fading = ms > 0; }
        try { if (ms > 0) MazsAudio.Fade(dir, v, Math.Min(ms, 5000)); } finally { lock (gate) { fading = false; } }
        int n = MazsAudio.Set(v <= 0, dir, v <= 0 ? -1 : v);
        timer.Change(2000, 2000);
        return "ok sessions=" + n;
      }
      case "restore": {
        lock (gate) { target = -1; }
        timer.Change(System.Threading.Timeout.Infinite, System.Threading.Timeout.Infinite);
        return "ok sessions=" + MazsAudio.Set(false, dir, 1f);
      }
      case "info": return MazsAudio.InfoOf(dir);
      case "running": return (Process.GetProcessesByName("wallpaper64").Length + Process.GetProcessesByName("wallpaper32").Length) > 0 ? "yes" : "no";
      case "place": {
        var a = rest.Split(' ');
        return MazsWin.Place(title, int.Parse(a[0], inv), int.Parse(a[1], inv), int.Parse(a[2], inv), int.Parse(a[3], inv));
      }
      case "close": return MazsWin.Close(title);
      case "guard": System.Threading.ThreadPool.QueueUserWorkItem(_ => { try { MazsWin.Guard(title, 32); } catch { } }); return "ok";
      case "hideui": System.Threading.ThreadPool.QueueUserWorkItem(_ => { try { MazsWin.HideUi(20); } catch { } }); return "ok";
      case "closewe": {
        try {
          var psi = new ProcessStartInfo(rest, "-control closeWallpaper -location \"" + title + "\"");
          psi.UseShellExecute = false; psi.CreateNoWindow = true;
          var p = Process.Start(psi);
          if (p != null) p.WaitForExit(4000);
        } catch { }
        return "ok";
      }
    }
    return "error unknown " + cmd;
  }
  /** a sound that starts later, or Wallpaper Engine setting its own volume again: back to the target
   *  (every 2 s for a little while after a change, then every 10 s — a few milliseconds each) */
  static void Tick(object state) {
    float t; bool skip;
    lock (gate) { t = target; skip = fading; }
    if (t < 0 || skip) return;
    try { MazsAudio.Set(t <= 0, dir, t <= 0 ? -1 : t); } catch { }
    lock (gate) { if (fast > 0 && --fast == 0) timer.Change(10000, 10000); }
  }
}`,ec=t=>["-NoProfile","-NonInteractive","-WindowStyle","Hidden","-ExecutionPolicy","Bypass","-Command",t],le=null,vt=null,yt="",zt=[],Te=null,jn=!1,Zn=0,Jn=0,Co=null;function tc(){let t=(JA+`
`+qA).split(`
`);return[...new Set(t.filter(n=>n.trim().startsWith("using ")).flatMap(n=>n.split(";").map(r=>r.trim()).filter(r=>r.startsWith("using ")).map(r=>r+";")))].join(`
`)+`
`+t.filter(n=>!n.trim().startsWith("using ")).join(`
`)}function Bo(){if(process.platform!=="win32")return Promise.resolve(!1);if(vt)return vt;let t=[0,3e4,12e4,6e5][Jn]??1/0;return Zn&&Date.now()-Zn<t?Promise.resolve(!1):(yt="",jn=!1,vt=new Promise(e=>{let n=(qt[0]??"").replace(/'/g,"''"),r=`$ErrorActionPreference = 'Stop'
try {
${$A(tc())}
[MazsHost]::Serve('${n}', '${Et}')
} catch { 'fatal ' + $_.Exception.Message }`,i=!1,a=s=>{if(!i){if(i=!0,jn=s,s&&(Jn=0),!s){Zn=Date.now(),Jn++,vt=null;try{o?.kill()}catch{}}e(s)}},o;try{o=(0,ye.spawn)(KA,ec(r),{stdio:["pipe","pipe","pipe"],windowsHide:!0})}catch(s){Te=String(s?.message??s),a(!1);return}le=o,o.stdin.on("error",()=>{}),o.stdout.setEncoding("utf8"),o.stdout.on("data",s=>{yt+=s;let l;for(;(l=yt.indexOf(`
`))>=0;){let A=yt.slice(0,l).trim();if(yt=yt.slice(l+1),!!A){if(A==="ready"){Te=null,a(!0);continue}if(A.startsWith("fatal")){Te=A.slice(6).slice(0,300),a(!1);continue}zt.shift()?.(A)}}}),o.stderr.setEncoding("utf8"),o.stderr.on("data",s=>{let l=String(s).trim();l&&!jn&&(Te=l.slice(0,300))}),o.on("error",s=>{Te=String(s?.message??s)}),o.on("exit",()=>{le===o&&(le=null);let s=jn;for(a(!1),s&&(Zn=0,Jn=0),vt=null;zt.length;)zt.shift()("error helper exited")}),setTimeout(()=>a(!1),2e4)}),vt)}async function nn(t,e=12e3){return!await Bo()||!le?.stdin?"error "+(Te??"no helper"):new Promise(n=>{let r=!1,i=o=>{r||(r=!0,clearTimeout(a),n(o))},a=setTimeout(()=>{r||(r=!0,n("error timeout"))},e);zt.push(i);try{le.stdin.write(t+`
`)}catch{let o=zt.indexOf(i);o>=0&&zt.splice(o,1),i("error write")}})}function nc(){if(process.platform!=="win32")return;if(le?.stdin){try{le.stdin.write(`vol 0 450
`)}catch{}try{Atomics.wait(new Int32Array(new SharedArrayBuffer(4)),0,0,550)}catch{}}let t=qe();if(t)try{(0,ye.spawnSync)(t,["-control","closeWallpaper","-location",Et],{timeout:3e3,windowsHide:!0})}catch{}try{le?.stdin?.write(`close
`),le?.stdin?.end()}catch{}}function rc(){le&&nn("restore").catch(()=>{})}async function ic(t){if(process.platform!=="win32")return{error:"notWindows",sessions:[]};qt.length||await en(null).catch(()=>{});let e=await nn("info"),n=[],r=0,i=null;if(e.startsWith("error "))i=e.slice(6);else for(let a of e.trim().split(";")){let o=a.trim();if(o)if(o.startsWith("devices="))r=Number(o.slice(8))||0;else if(o.includes("error="))i=(i?i+" / ":"")+o.slice(o.indexOf("error=")+6);else{let[s,l,A,c,p]=o.split("|");s&&c!==void 0&&n.push({name:s.slice(0,40),ours:l==="1",muted:A==="1",volume:Number(c)||0,active:p==="1"})}}return i&&(i=i.replace(/[A-Za-z]:\\Users\\[^\\\s]+/g,"C:\\Users\\\u2026").slice(0,300)),{devices:r,error:i,sessions:n,last:Co,helper:Te?"error: "+Te:le?"running":"off"}}function So(t,e){let n=R.screen.getAllDisplays(),r=Math.max(...n.map(a=>(a.bounds.x+a.bounds.width)*a.scaleFactor)),i=Math.min(...n.map(a=>a.bounds.y*a.scaleFactor));return{x:Math.round(r+600),y:Math.round(i),w:t,h:e}}function ac(t,e){let n=R.BrowserWindow.getAllWindows().find(a=>!a.isDestroyed()&&a.isVisible()&&!a.isMinimized()),r=n?R.screen.getDisplayMatching(n.getNormalBounds()):R.screen.getPrimaryDisplay(),i=process.platform==="win32"?R.screen.dipToScreenRect(null,r.bounds):r.bounds;return{x:i.x,y:i.y,w:t,h:e}}async function oc(t){let e=Date.now()+t;for(;Date.now()<e;){try{let n=(await R.desktopCapturer.getSources({types:["window"],thumbnailSize:{width:0,height:0},fetchWindowIcons:!1})).find(r=>r.name===Et);if(n)return n.id}catch{}await ci(400)}return null}async function sc(t,e,n,r,i){if(process.platform!=="win32")return{ok:!1,error:"notWindows"};let a=await tn(e);if(!a||!(0,C.existsSync)(a.project))return{ok:!1,error:"noWallpaper"};let o=qe();if(!o)return{ok:!1,error:"noEngine"};if(!await Kn()){try{(0,ye.spawn)(o,[],{detached:!0,stdio:"ignore",windowsHide:!0}).unref()}catch{return{ok:!1,error:"engineStart"}}$t("hideUi");let p=!1;for(let g=0;g<40&&!p;g++)await ci(500),p=await Kn();if(!p)return{ok:!1,error:"engineStart"};await ci(3e3)}let s=Math.max(640,Math.min(7680,Math.round(n))),l=Math.max(360,Math.min(4320,Math.round(r))),A=So(s,l);try{await pi(o,["-control","openWallpaper","-file",a.project,"-playInWindow",Et,"-width",String(s),"-height",String(l),"-x",String(A.x),"-y",String(A.y),"-borderless"]),Mo(o,i)}catch{return Xn=0,{ok:!1,error:"engineStart"}}let c=await oc(12e3);return c?(await $t("place",A.x,A.y,s,l),$t("guard"),wo||(wo=!0,R.app.once("will-quit",nc)),{ok:!0,sourceId:c,width:s,height:l}):(Xn=0,{ok:!1,error:"noWindow"})}async function lc(t,e,n,r){if(process.platform!=="win32")return"none";let i=Math.max(640,Math.min(7680,Math.round(n))),a=Math.max(360,Math.min(4320,Math.round(r))),o=e==="behind"?ac(i,a):So(i,a);return $t("place",o.x,o.y,o.w,o.h)}async function Ac(t,e=!1){if(process.platform!=="win32")return;let n=qe();n&&await Kn()&&await pi(n,["-control","closeWallpaper","-location",Et]).catch(()=>{}),await $t("close"),e||rc()}function Mo(t,e,n=0){let r=Math.max(0,Math.min(100,Math.round(Number(e)||0)));nn(`vol ${(r/100).toFixed(3)} ${Math.max(0,Math.round(n))}`,15e3).then(i=>{Co=i}).catch(()=>{})}async function cc(t,e,n=0){process.platform==="win32"&&Mo("",e,Math.min(5e3,Math.max(0,Number(n)||0)))}async function pc(t,e){let n=await tn(e);n&&R.shell.showItemInFolder(n.project)}async function dc(t){let e=qe()??(await en(null),qe());if(e)try{(0,ye.spawn)(e,[],{detached:!0,stdio:"ignore"}).unref();return}catch{}await R.shell.openExternal(`steam://rungameid/${$n}`)}var vo={ui_browse_properties_scheme_color:{es:"Color del esquema",en:"Scheme color",ru:"\u0426\u0432\u0435\u0442 \u0441\u0445\u0435\u043C\u044B"},ui_browse_properties_alignment:{es:"Alineaci\xF3n",en:"Alignment",ru:"\u0412\u044B\u0440\u0430\u0432\u043D\u0438\u0432\u0430\u043D\u0438\u0435"},ui_browse_properties_volume:{es:"Volumen",en:"Volume",ru:"\u0413\u0440\u043E\u043C\u043A\u043E\u0441\u0442\u044C"},ui_browse_properties_play_rate:{es:"Velocidad",en:"Playback rate",ru:"\u0421\u043A\u043E\u0440\u043E\u0441\u0442\u044C"},ui_browse_properties_brightness:{es:"Brillo",en:"Brightness",ru:"\u042F\u0440\u043A\u043E\u0441\u0442\u044C"},ui_browse_properties_contrast:{es:"Contraste",en:"Contrast",ru:"\u041A\u043E\u043D\u0442\u0440\u0430\u0441\u0442"},ui_browse_properties_saturation:{es:"Saturaci\xF3n",en:"Saturation",ru:"\u041D\u0430\u0441\u044B\u0449\u0435\u043D\u043D\u043E\u0441\u0442\u044C"}},gc=t=>String(t??"").replace(/<br\s*\/?>/gi," ").replace(/<[^>]*>/g,"").replace(/&nbsp;/g," ").replace(/&amp;/g,"&").replace(/\s+/g," ").trim().slice(0,120);async function fc(t,e,n){let r=await tn(e);if(!r)return null;let i=await Io((0,w.dirname)(r.project)),a=i?.general?.properties;if(!a||typeof a!="object")return{props:[]};let o=i?.general?.localization??{},s=n==="es"?["es-es","es"]:n==="ru"?["ru-ru","ru"]:["en-us","en"],l=p=>{for(let g of[...s,"en-us"]){let u=o?.[g]?.[p];if(typeof u=="string")return u}return vo[p]?.[n]??vo[p]?.en??null},A=(p,g)=>{let u=String(p??""),h=l(u)??(/^ui_/.test(u)?null:u);return gc(h??u.replace(/^ui_browse_properties_/,"").replace(/_/g," "))||g},c=[];for(let[p,g]of Object.entries(a)){if(!g||typeof g!="object"||!/^[\w.-]{1,80}$/.test(p))continue;let u=String(g.type??"").toLowerCase();if(!["color","slider","bool","combo","textinput","text"].includes(u))continue;let h={key:p,type:u,label:A(g.text,p),value:g.value,order:Number(g.order)||0};u==="slider"&&(h.min=Number(g.min??0),h.max=Number(g.max??100),h.step=Number(g.step??(g.precision?10**-Number(g.precision):1))||1),u==="combo"&&(h.options=(Array.isArray(g.options)?g.options:[]).slice(0,40).map(z=>({label:A(z?.label,String(z?.value)),value:z?.value}))),!(u==="text"&&!h.label)&&c.push(h)}return c.sort((p,g)=>p.order-g.order),{props:c.slice(0,120)}}async function mc(t,e){if(process.platform!=="win32"||typeof e!="string"||e.length>2e4)return;let n;try{n=JSON.parse(e)}catch{return}if(!n||typeof n!="object"||Array.isArray(n))return;let r={};for(let[a,o]of Object.entries(n))/^[\w.-]{1,80}$/.test(a)&&(typeof o=="number"||typeof o=="boolean"||typeof o=="string"&&o.length<500)&&(r[a]=o);if(!Object.keys(r).length)return;let i=qe()??(await en(null),qe());i&&await Kn()&&await pi(i,["-control","applyProperties","-properties",`RAW~(${JSON.stringify(r)})~END`,"-location",Et]).catch(()=>{})}var Do={BetterYouTubeEmbeds:Ki,ConsoleShortcuts:wr,DirectFileDownload:vr,FixSpotifyEmbeds:qi,OpenInApp:yr,Translate:zr,VoiceMessages:Er,XSOverlay:Ir,MazsOS:di};var Qo={};for(let[t,e]of Object.entries(Do)){let n=Object.entries(e);if(!n.length)continue;let r=Qo[t]={};for(let[i,a]of n){let o=`VencordPluginNative_${t}_${i}`;gi.ipcMain.handle(o,a),r[i]=o}}gi.ipcMain.on("VencordGetPluginIpcMethodMap",t=>{t.returnValue=Qo});Se();d();function fi(t,e=300){let n;return function(...r){clearTimeout(n),n=setTimeout(()=>{t(...r)},e)}}Gt();var E=require("electron"),ze=require("fs"),Ue=require("fs/promises"),Uo=require("os"),qn=require("path");d();Se();Gt();var It=require("electron");function Go(){It.ipcMain.handle("VencordCspRemoveOverride",bc),It.ipcMain.handle("VencordCspRequestAddOverride",xc),It.ipcMain.handle("VencordCspIsDomainAllowed",kc)}function uc(t,e){try{let{host:n}=new URL(t);if(/[;'"\\]/.test(n))return!1}catch{return!1}return!(e.length===0||e.some(n=>!T.includes(n)))}function hc(t,e,n){let r=new URL(t).host,i=`${n} wants to allow connections to ${r}`,a=`Unless you recognise and fully trust ${r}, you should cancel this request!

You will have to fully close and restart Discord for the changes to take effect.`;if(e.length===1&&e[0]==="connect-src")return{message:i,detail:a};let o=e.filter(s=>s!=="connect-src").map(s=>{switch(s){case"img-src":return"Images";case"style-src":return"CSS & Themes";case"font-src":return"Fonts";default:throw new Error(`Illegal CSP directive: ${s}`)}}).sort().join(", ");return a=`The following types of content will be allowed to load from ${r}:
${o}

${a}`,{message:i,detail:a}}async function xc(t,e,n,r){if(!uc(e,n))return"invalid";let i=new URL(e).host;if(i in pe.store.customCspRules)return"conflict";let{checkboxChecked:a,response:o}=await It.dialog.showMessageBox({...hc(e,n,r),type:r?"info":"warning",title:"Vencord Host Permissions",buttons:["Cancel","Allow"],defaultId:0,cancelId:0,checkboxLabel:`I fully trust ${i} and understand the risks of allowing connections to it.`,checkboxChecked:!1});return o!==1?"cancelled":a?(pe.store.customCspRules[i]=n,"ok"):"unchecked"}function bc(t,e){return e in pe.store.customCspRules?(delete pe.store.customCspRules[e],!0):!1}function kc(t,e,n){try{let r=new URL(e).host,i=Pt[r]??pe.store.customCspRules[r];return i?n.every(a=>i.includes(a)):!1}catch{return!1}}d();var wc=/[^\S\r\n]*?\r?(?:\r\n|\n)[^\S\r\n]*?\*[^\S\r\n]?/,vc=/^\\@/;function mi(t,e={}){return{fileName:t,name:e.name??t.replace(/\.css$/i,""),author:e.author??"Unknown Author",description:e.description??"A Discord Theme.",version:e.version,license:e.license,source:e.source,website:e.website,invite:e.invite}}function Ro(t){return t.charCodeAt(0)===65279&&(t=t.slice(1)),t}function Po(t,e){if(!t)return mi(e);let n=t.split("/**",2)?.[1]?.split("*/",1)?.[0];if(!n)return mi(e);let r={},i="",a="";for(let o of n.split(wc))if(o.length!==0)if(o.charAt(0)==="@"&&o.charAt(1)!==" "){r[i]=a.trim();let s=o.indexOf(" ");i=o.substring(1,s),a=o.substring(s+1)}else a+=" "+o.replace("\\n",`
`).replace(vc,"@");return r[i]=a.trim(),delete r[""],mi(e,r)}st();d();var Ct=require("path");function Fe(t,e){let n=(0,Ct.normalize)(t+"/"),r=(0,Ct.join)(t,e),i=(0,Ct.normalize)(r);return i===(0,Ct.normalize)(t)||i.startsWith(n)?i:null}d();var To=require("electron");function Fo(t){t.webContents.setWindowOpenHandler(({url:e})=>{switch(e){case"about:blank":case"https://discord.com/popout":case"https://ptb.discord.com/popout":case"https://canary.discord.com/popout":return{action:"allow"}}try{var{protocol:n}=new URL(e)}catch{return{action:"deny"}}switch(n){case"http:":case"https:":case"mailto:":case"steam:":case"spotify:":To.shell.openExternal(e)}return{action:"deny"}})}var yc=(0,qn.join)(__dirname,"renderer.css");(0,ze.mkdirSync)(Be,{recursive:!0});Go();function Wo(){return(0,Ue.readFile)(ot,"utf-8").catch(()=>"")}async function zc(){let t=await(0,Ue.readdir)(Be).catch(()=>[]),e=[];for(let n of t){if(!n.endsWith(".css"))continue;let r=await No(n).then(Ro).catch(()=>null);r!=null&&e.push(Po(r,n))}return e}function No(t){t=t.replace(/\?v=\d+$/,"");let e=Fe(Be,t);return e?(0,Ue.readFile)(e,"utf-8"):Promise.reject(`Unsafe path ${t}`)}E.ipcMain.handle("VencordOpenQuickCss",()=>E.shell.openPath(ot));E.ipcMain.handle("VencordOpenExternal",(t,e)=>{try{var{protocol:n}=new URL(e)}catch{throw"Malformed URL"}if(!Li.includes(n))throw"Disallowed protocol.";E.shell.openExternal(e).catch(r=>console.error("[Vencord] Failed to open external link",e,r))});E.ipcMain.handle("VencordGetQuickCss",()=>Wo());E.ipcMain.handle("VencordSetQuickCss",(t,e)=>(0,ze.writeFileSync)(ot,e));E.ipcMain.handle("VencordGetThemesList",()=>zc());E.ipcMain.handle("VencordGetThemeData",(t,e)=>No(e));E.ipcMain.handle("VencordGetThemeSystemValues",()=>{let t=E.systemPreferences.getAccentColor?.()??"";return t.length&&t[0]!=="#"&&(t=`#${t}`),{"os-accent-color":t}});E.ipcMain.handle("VencordOpenThemesFolder",()=>E.shell.openPath(Be));E.ipcMain.handle("VencordOpenSettingsFolder",()=>E.shell.openPath(Le));var ui=[];E.ipcMain.handle("VencordInitFileWatchers",({sender:t})=>{ui.forEach(i=>i.close());let e,n;(0,Ue.open)(ot,"a+").then(i=>{i.close(),e=(0,ze.watch)(ot,{persistent:!1},fi(async()=>{t.postMessage("VencordQuickCssUpdate",await Wo())},50))}).catch(()=>{});let r=(0,ze.watch)(Be,{persistent:!1},fi(()=>{t.postMessage("VencordThemeUpdate",void 0)}));ui=[e,r,n].filter(Boolean),t.once("destroyed",()=>{e?.close(),r.close(),n?.close(),ui=[]})});E.ipcMain.on("VencordGetMonacoTheme",t=>{t.returnValue=E.nativeTheme.shouldUseDarkColors?"vs-dark":"vs-light"});E.ipcMain.handle("VencordOpenMonacoEditor",async()=>{let t="Vencord QuickCSS Editor",e=E.BrowserWindow.getAllWindows().find(r=>r.title===t);if(e&&!e.isDestroyed()){e.focus();return}let n=new E.BrowserWindow({title:t,autoHideMenuBar:!0,darkTheme:!0,backgroundColor:E.nativeTheme.shouldUseDarkColors?"#1e1e1e":"white",webPreferences:{preload:(0,qn.join)(__dirname,"preload.js"),contextIsolation:!0,nodeIntegration:!1,sandbox:!1}});n.webContents.on("before-input-event",(r,i)=>{if(i.type!=="keyDown")return;let a=i.key.toLowerCase();(i.control&&!i.alt&&!i.shift&&a==="q"||i.alt&&!i.control&&!i.shift&&a==="f4")&&(r.preventDefault(),n.close())}),Fo(n),await n.loadURL("https://cdn.jsdelivr.net/npm/@vencord/monaco-editor@0.57.0-beta.4/dist/index.html")});E.ipcMain.handle("VencordGetRendererCss",()=>(0,Ue.readFile)(yc,"utf-8"));E.ipcMain.on("VencordPreloadGetRendererJs",t=>{t.returnValue=(0,ze.readFileSync)((0,qn.join)(__dirname,"renderer.js"),"utf-8")});E.ipcMain.on("VencordSupportsWindowsMaterial",t=>{t.returnValue=process.platform==="win32"&&Number((0,Uo.release)().split(".")[2])>=22621});var tt=require("electron"),fs=require("path"),Ci=require("url");Se();st();d();var or=require("electron");d();var Vo=require("module"),Ec=(0,Vo.createRequire)("/"),Bt,tr,xi,Ic=";var __w=require('worker_threads');__w.parentPort.on('message',function(m){onmessage({data:m})}),postMessage=function(m,t){__w.parentPort.postMessage(m,t)},close=process.exit;self=global";try{Bt=Ec("worker_threads"),tr=Bt.Worker,xi=Bt.isMarkedAsUntransferable}catch{}var Cc=tr?function(t,e,n,r,i){var a=!1,o=new tr(t+Ic,{eval:!0}).on("error",function(s){return i(s,null)}).on("message",function(s){return i(null,s)}).on("exit",function(s){s&&!a&&i(new Error("exited with code "+s),null)});return xi&&(r=r.filter(function(s){return!xi(s)})),o.postMessage(n,r),o.terminate=function(){return a=!0,tr.prototype.terminate.call(o)},o}:function(t,e,n,r,i){setImmediate(function(){return i(new Error("async operations unsupported - update to Node 12+ (or Node 10-11 with the --experimental-worker CLI flag)"),null)});var a=function(){};return{terminate:a,postMessage:a}},V=Uint8Array,et=Uint16Array,Yo=Int32Array,ki=new V([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),wi=new V([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),Ho=new V([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),_o=function(t,e){for(var n=new et(31),r=0;r<31;++r)n[r]=e+=1<<t[r-1];for(var i=new Yo(n[30]),r=1;r<30;++r)for(var a=n[r];a<n[r+1];++a)i[a]=a-n[r]<<5|r;return{b:n,r:i}},Bt=_o(ki,2),vi=Bt.b,Bc=Bt.r;vi[28]=258,Bc[258]=28;var jo=_o(wi,0),Zo=jo.b,Sg=jo.r,ir=new et(32768);for(v=0;v<32768;++v)Ee=(v&43690)>>1|(v&21845)<<1,Ee=(Ee&52428)>>2|(Ee&13107)<<2,Ee=(Ee&61680)>>4|(Ee&3855)<<4,ir[v]=((Ee&65280)>>8|(Ee&255)<<8)>>1;var Ee,v,St=(function(t,e,n){for(var r=t.length,i=0,a=new et(e);i<r;++i)t[i]&&++a[t[i]-1];var o=new et(e);for(i=1;i<e;++i)o[i]=o[i-1]+a[i-1]<<1;var s;if(n){s=new et(1<<e);var l=15-e;for(i=0;i<r;++i)if(t[i])for(var A=i<<4|t[i],c=e-t[i],p=o[t[i]-1]++<<c,g=p|(1<<c)-1;p<=g;++p)s[ir[p]>>l]=A}else for(s=new et(r),i=0;i<r;++i)t[i]&&(s[i]=ir[o[t[i]-1]++]>>15-t[i]);return s}),rn=new V(288);for(v=0;v<144;++v)rn[v]=8;var v;for(v=144;v<256;++v)rn[v]=9;var v;for(v=256;v<280;++v)rn[v]=7;var v;for(v=280;v<288;++v)rn[v]=8;var v,Jo=new V(32);for(v=0;v<32;++v)Jo[v]=5;var v;var Xo=St(rn,9,1);var Ko=St(Jo,5,1),nr=function(t){for(var e=t[0],n=1;n<t.length;++n)t[n]>e&&(e=t[n]);return e},te=function(t,e,n){var r=e/8|0;return(t[r]|t[r+1]<<8)>>(e&7)&n},rr=function(t,e){var n=e/8|0;return(t[n]|t[n+1]<<8|t[n+2]<<16)>>(e&7)},$o=function(t){return(t+7)/8|0},ar=function(t,e,n){return(e==null||e<0)&&(e=0),(n==null||n>t.length)&&(n=t.length),new V(t.subarray(e,n))};var qo=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","extra field too long","date not in range 1980-2099","filename too long","stream finishing","invalid zip data"],W=function(t,e,n){var r=new Error(e||qo[t]);if(r.code=t,Error.captureStackTrace&&Error.captureStackTrace(r,W),!n)throw r;return r},es=function(t,e,n,r){var i=t.length,a=r?r.length:0;if(!i||e.f&&!e.l)return n||new V(0);var o=!n,s=o||e.i!=2,l=e.i;o&&(n=new V(i*3));var A=function(Gi){var Ri=n.length;if(Gi>Ri){var Pi=new V(Math.max(Ri*2,Gi));Pi.set(n),n=Pi}},c=e.f||0,p=e.p||0,g=e.b||0,u=e.l,h=e.d,z=e.m,I=e.n,G=i*8;do{if(!u){c=te(t,p,1);var P=te(t,p+1,3);if(p+=3,P)if(P==1)u=Xo,h=Ko,z=9,I=5;else if(P==2){var Mt=te(t,p,31)+257,an=te(t,p+10,15)+4,Ne=Mt+te(t,p+5,31)+1;p+=14;for(var J=new V(Ne),rt=new V(19),F=0;F<an;++F)rt[Ho[F]]=te(t,p+F*3,7);p+=an*3;for(var Dt=nr(rt),ms=(1<<Dt)-1,us=St(rt,Dt,1),F=0;F<Ne;){var Bi=us[te(t,p,ms)];p+=Bi&15;var B=Bi>>4;if(B<16)J[F++]=B;else{var it=0,on=0;for(B==16?(on=3+te(t,p,3),p+=2,it=J[F-1]):B==17?(on=3+te(t,p,7),p+=3):B==18&&(on=11+te(t,p,127),p+=7);on--;)J[F++]=it}}var Si=J.subarray(0,Mt),Ie=J.subarray(Mt);z=nr(Si),I=nr(Ie),u=St(Si,z,1),h=St(Ie,I,1)}else W(1);else{var B=$o(p)+4,xe=t[B-4]|t[B-3]<<8,nt=B+xe;if(nt>i){l&&W(0);break}s&&A(g+xe),n.set(t.subarray(B,nt),g),e.b=g+=xe,e.p=p=nt*8,e.f=c;continue}if(p>G){l&&W(0);break}}s&&A(g+131072);for(var hs=(1<<z)-1,xs=(1<<I)-1,sr=p;;sr=p){var it=u[rr(t,p)&hs],at=it>>4;if(p+=it&15,p>G){l&&W(0);break}if(it||W(2),at<256)n[g++]=at;else if(at==256){sr=p,u=null;break}else{var Mi=at-254;if(at>264){var F=at-257,Qt=ki[F];Mi=te(t,p,(1<<Qt)-1)+vi[F],p+=Qt}var lr=h[rr(t,p)&xs],Ar=lr>>4;lr||W(3),p+=lr&15;var Ie=Zo[Ar];if(Ar>3){var Qt=wi[Ar];Ie+=rr(t,p)&(1<<Qt)-1,p+=Qt}if(p>G){l&&W(0);break}s&&A(g+131072);var Di=g+Mi;if(g<Ie){var Qi=a-Ie,bs=Math.min(Ie,Di);for(Qi+g<0&&W(3);g<bs;++g)n[g]=r[Qi+g]}for(;g<Di;++g)n[g]=n[g-Ie]}}e.l=u,e.p=sr,e.b=g,e.f=c,u&&(c=1,e.m=z,e.d=h,e.n=I)}while(!c);return g!=n.length&&o?ar(n,0,g):n.subarray(0,g)};var Sc=new V(0);var Mc=function(t,e){var n={};for(var r in t)n[r]=t[r];for(var r in e)n[r]=e[r];return n},Oo=function(t,e,n){for(var r=t(),i=t.toString(),a=i.slice(i.indexOf("[")+1,i.lastIndexOf("]")).replace(/\s+/g,"").split(","),o=0;o<r.length;++o){var s=r[o],l=a[o];if(typeof s=="function"){e+=";"+l+"=";var A=s.toString();if(s.prototype)if(A.indexOf("[native code]")!=-1){var c=A.indexOf(" ",8)+1;e+=A.slice(c,A.indexOf("(",c))}else{e+=A;for(var p in s.prototype)e+=";"+l+".prototype."+p+"="+s.prototype[p].toString()}else e+=A}else n[l]=s}return e},er=[],Dc=function(t){var e=[];for(var n in t)t[n].buffer&&e.push((t[n]=new t[n].constructor(t[n])).buffer);return e},Qc=function(t,e,n,r){if(!er[n]){for(var i="",a={},o=t.length-1,s=0;s<o;++s)i=Oo(t[s],i,a);er[n]={c:Oo(t[o],i,a),e:a}}var l=Mc({},er[n].e);return Cc(er[n].c+";onmessage=function(e){for(var k in e.data)self[k]=e.data[k];onmessage="+e.toString()+"}",n,l,Dc(l),r)},Gc=function(){return[V,et,Yo,ki,wi,Ho,vi,Zo,Xo,Ko,ir,qo,St,nr,te,rr,$o,ar,W,es,yi,ts,ns]};var ts=function(t){return postMessage(t,[t.buffer])},ns=function(t){return t&&{out:t.size&&new V(t.size),dictionary:t.dictionary}},Rc=function(t,e,n,r,i,a){var o=Qc(n,r,i,function(s,l){o.terminate(),a(s,l)});return o.postMessage([t,e],e.consume?[t.buffer]:[]),function(){o.terminate()}};var me=function(t,e){return t[e]|t[e+1]<<8},ne=function(t,e){return(t[e]|t[e+1]<<8|t[e+2]<<16|t[e+3]<<24)>>>0},hi=function(t,e){return ne(t,e)+ne(t,e+4)*4294967296};function Pc(t,e,n){return n||(n=e,e={}),typeof n!="function"&&W(7),Rc(t,e,[Gc],function(r){return ts(yi(r.data[0],ns(r.data[1])))},1,n)}function yi(t,e){return es(t,{i:2},e&&e.out,e&&e.dictionary)}var bi=typeof TextDecoder<"u"&&new TextDecoder,Tc=0;try{bi.decode(Sc,{stream:!0}),Tc=1}catch{}var Fc=function(t){for(var e="",n=0;;){var r=t[n++],i=(r>127)+(r>223)+(r>239);if(n+i>t.length)return{s:e,r:ar(t,n-1)};i?i==3?(r=((r&15)<<18|(t[n++]&63)<<12|(t[n++]&63)<<6|t[n++]&63)-65536,e+=String.fromCharCode(55296|r>>10,56320|r&1023)):i&1?e+=String.fromCharCode((r&31)<<6|t[n++]&63):e+=String.fromCharCode((r&15)<<12|(t[n++]&63)<<6|t[n++]&63):e+=String.fromCharCode(r)}};function Uc(t,e){if(e){for(var n="",r=0;r<t.length;r+=16384)n+=String.fromCharCode.apply(null,t.subarray(r,r+16384));return n}else{if(bi)return bi.decode(t);var i=Fc(t),a=i.s,n=i.r;return n.length&&W(8),a}}var Wc=function(t,e){return e+30+me(t,e+26)+me(t,e+28)},Nc=function(t,e,n){var r=me(t,e+28),i=me(t,e+30),a=Uc(t.subarray(e+46,e+46+r),!(me(t,e+8)&2048)),o=e+46+r,s=Oc(t,o,i,n,ne(t,e+20),ne(t,e+24),ne(t,e+42)),l=s[0],A=s[1],c=s[2];return[me(t,e+10),l,A,a,o+i+me(t,e+32),c]},Oc=function(t,e,n,r,i,a,o){var s=i==4294967295,l=a==4294967295,A=o==4294967295,c=e+n,p=s+l+A;if(r&&p){for(;e+4<c;e+=4+me(t,e+2))if(me(t,e)==1)return[s?hi(t,e+4+8*l):i,l?hi(t,e+4):a,A?hi(t,e+4+8*(l+s)):o,1];r<2&&W(13)}return[i,a,o,0]};var Lo=typeof queueMicrotask=="function"?queueMicrotask:typeof setTimeout=="function"?setTimeout:function(t){t()};function rs(t,e,n){n||(n=e,e={}),typeof n!="function"&&W(7);var r=[],i=function(){for(var I=0;I<r.length;++I)r[I]()},a={},o=function(I,G){Lo(function(){n(I,G)})};Lo(function(){o=n});for(var s=t.length-22;ne(t,s)!=101010256;--s)if(!s||t.length-s>65558)return o(W(13,0,1),null),i;var l=me(t,s+8);if(l){var A=l,c=ne(t,s+16),p=ne(t,s-20)==117853008;if(p){var g=ne(t,s-12);p=ne(t,g)==101075792,p&&(A=l=ne(t,g+32),c=ne(t,g+48))}for(var u=e&&e.filter,h=function(I){var G=Nc(t,c,p),P=G[0],B=G[1],xe=G[2],nt=G[3],Mt=G[4],an=G[5],Ne=Wc(t,an);c=Mt;var J=function(F,Dt){F?(i(),o(F,null)):(Dt&&(a[nt]=Dt),--l||o(null,a))};if(!u||u({name:nt,size:B,originalSize:xe,compression:P}))if(!P)J(null,ar(t,Ne,Ne+B));else if(P==8){var rt=t.subarray(Ne,Ne+B);if(xe<524288||B>.8*xe)try{J(null,yi(rt,{out:new V(xe)}))}catch(F){J(F,null)}else r.push(Pc(rt,{size:xe},J))}else J(W(14,"unknown compression type "+P,1),null);else J(null,null)},z=0;z<A;++z)h(z)}else o(null,{});return i}var os=require("fs"),ue=require("fs/promises"),zi=require("path");st();d();function is(t){function e(o,s,l,A){let c=0;return c+=o<<0,c+=s<<8,c+=l<<16,c+=A<<24>>>0,c}if(t[0]===80&&t[1]===75&&t[2]===3&&t[3]===4)return t;if(t[0]!==67||t[1]!==114||t[2]!==50||t[3]!==52)throw new Error("Invalid header: Does not start with Cr24");let n=t[4]===3,r=t[4]===2;if(!r&&!n||t[5]||t[6]||t[7])throw new Error("Unexpected crx format version number.");if(r){let o=e(t[8],t[9],t[10],t[11]),s=e(t[12],t[13],t[14],t[15]),l=16+o+s;return t.subarray(l,t.length)}let a=12+e(t[8],t[9],t[10],t[11]);return t.subarray(a,t.length)}d();var Lc=require("original-fs");async function Vc(t,e){try{var n=await fetch(t,e)}catch(i){throw i instanceof Error&&i.cause&&(i=i.cause),new Error(`${e?.method??"GET"} ${t} failed: ${i}`)}if(n.ok)return n;let r=`${e?.method??"GET"} ${t}: ${n.status} ${n.statusText}`;try{let i=await n.text();r+=`
${i}`}catch{}throw new Error(r)}async function as(t,e){let r=await(await Vc(t,e)).arrayBuffer();return Buffer.from(r)}var Yc=(0,zi.join)(An,"ExtensionCache");async function Hc(t,e){return await(0,ue.mkdir)(e,{recursive:!0}),new Promise((n,r)=>{rs(t,(i,a)=>{if(i)return void r(i);Promise.all(Object.keys(a).map(async o=>{if(o.startsWith("_metadata/"))return;if(o.includes("\0"))throw new Error(`Invalid filename: "${o}"`);if(o.endsWith("/")){let p=Fe(e,o);if(!p)throw new Error(`Path traversal detected: "${o}"`);return void await(0,ue.mkdir)(p,{recursive:!0})}let l=o.split("/").slice(0,-1).join("/"),A=Fe(e,l);if(!A)throw new Error(`Path traversal detected: "${o}"`);let c=Fe(e,o);if(!c)throw new Error(`Path traversal detected: "${o}"`);l&&await(0,ue.mkdir)(A,{recursive:!0}),await(0,ue.writeFile)(c,a[o])})).then(()=>n()).catch(o=>{(0,ue.rm)(e,{recursive:!0,force:!0}),r(o)})})})}async function ss(t){let e=(0,zi.join)(Yc,t);try{await(0,ue.access)(e,os.constants.F_OK)}catch{let r=`https://clients2.google.com/service/update2/crx?response=redirect&acceptformat=crx2,crx3&x=id%3D${t}%26uc&prodversion=${process.versions.chrome}`,i=await as(r,{headers:{"User-Agent":`Electron ${process.versions.electron} ~ Vencord (https://github.com/Vendicated/Vencord)`}});await Hc(is(i),e).catch(a=>console.error(`Failed to extract extension ${t}`,a))}or.session.defaultSession.extensions?or.session.defaultSession.extensions.loadExtension(e):or.session.defaultSession.loadExtension(e)}cn||tt.app.whenReady().then(()=>{tt.protocol.handle("vencord",({url:t})=>{let e=decodeURI(t).slice(10).replace(/\?v=\d+$/,"");if(e.endsWith("/")&&(e=e.slice(0,-1)),e.startsWith("/themes/")){let n=e.slice(8),r=Fe(Be,n);return r?tt.net.fetch((0,Ci.pathToFileURL)(r).toString()):new Response(null,{status:404})}switch(e){case"renderer.js.map":case"vencordDesktopRenderer.js.map":case"preload.js.map":case"vencordDesktopPreload.js.map":case"patcher.js.map":case"vencordDesktopMain.js.map":return tt.net.fetch((0,Ci.pathToFileURL)((0,fs.join)(__dirname,e)).toString());default:return new Response(null,{status:404})}});try{H.store.enableReactDevtools&&ss("fmkadmapgofadopljbjfkapdkoienihi").then(()=>console.info("[Vencord] Installed React Developer Tools")).catch(t=>console.error("[Vencord] Failed to install React Developer Tools",t))}catch{}ji()});gs();
//# sourceURL=file:///VencordPatcher
//# sourceMappingURL=vencord://patcher.js.map
/*! For license information please see patcher.js.LEGAL.txt */
