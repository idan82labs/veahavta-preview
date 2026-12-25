(function(){
var B="/veahavta-preview",API={"/api/search?trending=1&l=en":"74ee99bac9fae79e.json","/api/search?trending=1":"3ea4290686637b13.json"},SEARCH={"ring":"s-5c7d283db5846bba.json","rings":"s-7a84324031620b9e.json","engagement":"s-d8db051bbe1b3d6a.json","engagement ring":"s-2fb75545131904e7.json","solitaire":"s-a2f75a022a7a814b.json","diamond":"s-f872caad177d67bb.json","diamonds":"s-55f673bc290dc57a.json","diamond ring":"s-0863f51002243314.json","necklace":"s-eb46d0d489de25a1.json","pendant":"s-672c6729550ee9df.json","earrings":"s-6ad5d06a818d6195.json","studs":"s-6184aaa04010a35a.json","hoops":"s-6725986a91dbf90b.json","bracelet":"s-9e3650e87f831a44.json","tennis":"s-9c881bdb6bc930d1.json","band":"s-2502deb44ba556ab.json","wedding band":"s-16bb1c3b233a93a3.json","eternity":"s-37fa424484de9dd4.json","heart":"s-ef8201e13a29bcc3.json","gift":"s-b7b2fb7443bcfed3.json","gold":"s-09feb137fd5e58ac.json","yellow gold":"s-3e6e4c69f7584dcf.json","white gold":"s-d90ae64e26238135.json","rose gold":"s-b7f4532d2b468439.json","oval":"s-181b45bdf7b262b5.json","pear":"s-3e2bf5faa2c3fec1.json","emerald":"s-46c80c42aee41cae.json","cushion":"s-db894fbfe7493c71.json","marquise":"s-396939796eee5cc1.json","round":"s-f0590a6dd3663be1.json","halo":"s-33b1eac210971fb0.json","chain":"s-2cf64e447b84b497.json","engraving":"s-61ce7aff649b9809.json","lab diamond":"s-b3035f9d42b6f8af.json","1 carat":"s-228227877a8a2061.json","2 carat":"s-50f3bb0e6215420f.json","under 2000":"s-fcadd865f576df84.json","under 5000":"s-afc30968be47893a.json","kamocha":"s-089596268f01326d.json","lev":"s-ca5ec77d6f2bd7cd.json","atelier":"s-37300a0f64fdbddc.json","new":"s-0c07bbc964689513.json","ahava":"s-4f22f13c2855469e.json","ahava collection":"s-226d83ab81561793.json","אהבה":"s-a37d2a94eab3d7cc.json","new collection":"s-d799367fb51c9899.json","veahavta":"s-9e67eaf44af118f3.json","name necklace":"s-7eaa12b6b919a161.json","pink":"s-f9dab65d445a0895.json","pink diamond":"s-8a191d9799bf3e1d.json","yellow diamond":"s-44c9dbf03ee19668.json","east west":"s-c181be029860f2d1.json","hearts":"s-c375f4979db566ea.json","rounded":"s-21d04787ba59ee57.json"};
var MSG="This is a preview of the site: ordering, sign-in, reviews and sign-ups are switched off.";
var css=document.createElement("style");css.textContent="[data-lang-switch]{display:none!important}#va-preview-note{position:fixed;left:50%;bottom:20px;transform:translateX(-50%);z-index:2147483647;max-width:min(92vw,420px);background:#222;color:#fff;font:14px/1.4 system-ui,sans-serif;padding:12px 16px;border-radius:12px;box-shadow:0 6px 24px rgba(0,0,0,.25);transition:opacity .3s}";
document.documentElement.appendChild(css);
var t=0;function note(){var n=document.getElementById("va-preview-note");if(!n){n=document.createElement("div");n.id="va-preview-note";n.setAttribute("role","status");document.body.appendChild(n)}n.textContent=MSG;n.style.opacity="1";clearTimeout(t);t=setTimeout(function(){n.style.opacity="0"},4200)}
function json(o,s){return Promise.resolve(new Response(JSON.stringify(o),{status:s||200,headers:{"content-type":"application/json"}}))}
function words(s){return s.toLowerCase().split(/[^a-z0-9\u0590-\u05ff]+/).filter(Boolean)}
function hit(a,b){return a.indexOf(b)===0||b.indexOf(a)===0}
function bestSearch(q){q=q.trim().toLowerCase();if(SEARCH[q])return SEARCH[q];var w=words(q),keys=Object.keys(SEARCH),best=null,score=0;
  // rarer words decide: "oval ring" should land on "oval", not on one of the many "ring" queries
  var df=w.map(function(x){return keys.filter(function(k){return words(k).some(function(y){return hit(x,y)})}).length||1});
  keys.forEach(function(k){var kw=words(k),s=0;w.forEach(function(x,i){if(kw.some(function(y){return hit(x,y)}))s+=1/df[i]});s-=kw.length*0.001;if(s>score){score=s;best=SEARCH[k]}});return best}
var of=window.fetch.bind(window);
window.fetch=function(input,init){
  var req=input instanceof Request?input:null,url=req?req.url:String(input),method=((init&&init.method)||(req&&req.method)||"GET").toUpperCase();
  var h=new Headers((init&&init.headers)||(req&&req.headers)||{});
  var u;try{u=new URL(url,location.href)}catch(e){return of(input,init)}
  if(u.origin!==location.origin)return of(input,init);
  if(h.has("next-action")){note();return Promise.reject(new Error("preview"))}
  if(h.has("rsc")||u.searchParams.has("_rsc"))return Promise.resolve(new Response("",{status:404}));
  var p=u.pathname;if(p.indexOf(B+"/")!==0&&p!==B){p=B+p;u.pathname=p}
  var rel=p.slice(B.length);
  if(rel.indexOf("/api/")===0){
    if(rel.indexOf("/api/events")===0||rel.indexOf("/api/marketing")===0)return Promise.resolve(new Response(null,{status:204}));
    if(method!=="GET"){note();return json({error:MSG},400)}
    var f=API[rel+u.search];
    if(!f&&rel==="/api/search"&&u.searchParams.get("q")){var s=bestSearch(u.searchParams.get("q"));if(s)return of(B+"/__api/"+s);return json({understood:[],results:[],exact:0,closest:false})}
    if(!f&&rel==="/api/search")f=API["/api/search?trending=1&l=en"]||API["/api/search?trending=1"];
    if(!f&&rel.indexOf("/api/cart")===0)f=API["/api/cart"];
    if(f)return of(B+"/__api/"+f);
    return json({})
  }
  return of(req?new Request(u.href,req):u.href,init)
};
if(navigator.sendBeacon)navigator.sendBeacon=function(){return true};
document.addEventListener("submit",function(e){var f=e.target;if(f&&f.method&&f.method.toLowerCase()==="post"){e.preventDefault();note()}},true);
})();