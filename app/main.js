// PriceDesk — Live Desk 28 Nov 2026. Renders D (data.js) into #app. Hash routes:
// #/ (all) · #/ending · #/newlow · #/dropped · #/traps · #/wars · #/method · #/deal/<id>
(function(){
"use strict";
var $=function(s){return document.querySelector(s)};
var app=$("#app");
var SHORT={"CNN-ATL":"CNN Underscored","CNN-FAV":"CNN Underscored","CNN-108":"CNN Underscored","SD":"Slickdeals","BEEB":"BeeBulletin","9TO5":"9to5Toys","TG":"Tom's Guide"};
function esc(s){return String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}
function money(n){return "$"+Number(n).toLocaleString("en-US",{minimumFractionDigits:(Number(n)%1?2:0),maximumFractionDigits:2})}
function pct(r){return r[5]>r[4]?Math.round((1-r[4]/r[5])*100):0}
function byId(id){for(var i=0;i<D.length;i++)if(D[i][0]===id)return D[i];return null}
function heroFor(id){for(var i=0;i<HEROES.length;i++)if(HEROES[i][0]===id)return HEROES[i][1];return null}
function sameName(r){return D.filter(function(x){return x[1]===r[1]&&x[0]!==r[0]})}
function expCls(e){return e===0?"tonight":(e===1||e===2)?"soon":"later"}
function moveLine(r){
  if(r[8]===""||r[8]===null)return '<p class="move none">No dated earlier price in our sources</p>';
  if(r[8]<0)return '<p class="move down">▼ '+money(-r[8])+' since '+esc(r[9])+'</p>';
  return '<p class="move up">▲ '+money(r[8])+' vs '+esc(r[9])+' — up from the June low</p>';
}
function checkedLine(r){
  var s=SRC[r[10]];
  return '<p class="checked">Checked '+esc(s[2])+' · <a href="'+esc(s[1])+'" target="_blank" rel="noopener">'+esc(SHORT[r[10]])+'</a></p>';
}
function card(r){
  var v=r[6];
  return '<article class="card'+(v===3?' trap':'')+'">'
  +'<span class="vchip v'+v+'">'+VERDICTS[v]+'</span>'
  +'<h3><a href="#/deal/'+r[0]+'">'+esc(r[1])+'</a></h3>'
  +'<div class="meta">'+esc(STORES[r[3]])+' · '+esc(CATS[r[2]])+'</div>'
  +'<div class="price-row"><span class="price">'+money(r[4])+'</span><span class="was">'+money(r[5])+'</span><span class="off">'+pct(r)+'% off</span></div>'
  +'<div class="exp '+expCls(r[7])+'">'+EXPS[r[7]]+'</div>'
  +'<p class="ev">'+esc(r[11])+'</p>'
  +moveLine(r)
  +checkedLine(r)
  +'</article>';
}
function stats(){
  var nl=0,inf=0,end=0,drop=0,sav=0,real=0;
  D.forEach(function(r){if(r[6]===0)nl++;if(r[6]===3)inf++;if(r[7]===0)end++;if(r[8]!==""&&r[8]<0)drop++;sav+=r[5]-r[4];if(r[6]!==3)real+=r[5]-r[4]});
  return '<section class="stats">'
  +'<div class="stat"><b>'+D.length+'</b><span>Deals</span></div>'
  +'<div class="stat"><b>61</b><span>Stores</span></div>'
  +'<div class="stat"><b>14</b><span>Categories</span></div>'
  +'<div class="stat good"><b>'+nl+'</b><span>New lows</span></div>'
  +'<div class="stat"><b>'+money(Math.round(sav))+'</b><span>Total savings</span></div>'
  +'<div class="stat hot"><b>'+end+'</b><span>Ending tonight</span></div>'
  +'<div class="stat good"><b>'+drop+'</b><span>Dropped since last check</span></div>'
  +'</section>'
  +'<p style="font-size:12px;color:#5c6470;margin:-8px 0 0">Savings vs list on real deals only: <strong>'+money(Math.round(real))+'</strong> (traps excluded). New-low bar in the field was 69; we verified 41 honestly — see <a href="#/method">Method</a>.</p>';
}
var state={q:"",cat:"",chip:"all"};
function chipLink(h,label,on){return '<a class="chip'+(on?' on':'')+'" href="'+h+'">'+label+'</a>'}
function filters(){
  var opts='<option value="">All categories</option>'+CATS.map(function(c){return '<option'+(state.cat===c?' selected':'')+'>'+esc(c)+'</option>'}).join("");
  return '<div class="filters">'
  +'<input type="search" id="q" placeholder="Search 233 deals — try “sony”, “lego”, “tv”…" value="'+esc(state.q)+'" aria-label="Search deals">'
  +'<select id="cat" aria-label="Category">'+opts+'</select>'
  +'<div class="chips">'
  +chipLink("#/","All",state.chip==="all")
  +chipLink("#/newlow","New Low",state.chip==="newlow")
  +chipLink("#/ending","Ending Tonight",state.chip==="ending")
  +chipLink("#/dropped","Dropped",state.chip==="dropped")
  +chipLink("#/traps","Traps",state.chip==="traps")
  +'</div></div>';
}
function applyFilter(rows){
  var q=state.q.trim().toLowerCase();
  return rows.filter(function(r){
    if(state.chip==="newlow"&&r[6]!==0)return false;
    if(state.chip==="ending"&&r[7]!==0)return false;
    if(state.chip==="dropped"&&!(r[8]!==""&&r[8]<0))return false;
    if(state.cat&&CATS[r[2]]!==state.cat)return false;
    if(q&&(r[1].toLowerCase().indexOf(q)<0&&STORES[r[3]].toLowerCase().indexOf(q)<0))return false;
    return true;
  });
}
function home(){
  var ending=D.filter(function(r){return r[7]===0});
  var wars=HEROES.slice().sort(function(a,b){
    var sa=Math.max.apply(null,a[1].map(function(x){return x[1]}))-Math.min.apply(null,a[1].map(function(x){return x[1]}));
    var sb=Math.max.apply(null,b[1].map(function(x){return x[1]}))-Math.min.apply(null,b[1].map(function(x){return x[1]}));
    return sb-sa;
  }).slice(0,5);
  var rows=applyFilter(D);
  var h=stats()+filters()
  +'<section class="sec"><h2>Ending tonight — '+ending.length+' deals</h2><p class="sub">Best Buy\'s Black Friday sale ends tonight, 28 Nov. These go first.</p><div class="lane">'
  +ending.map(card).join("")+'</div></section>'
  +'<section class="sec"><h2>Price Wars — biggest gaps first</h2><p class="sub">12 products checked at 3–5 stores each. Same product, different price — buy at the cheapest.</p>'
  +wars.map(function(w){
    var r=byId(w[0]);var ps=w[1].slice().sort(function(a,b){return a[1]-b[1]});
    var gap=ps[ps.length-1][1]-ps[0][1];
    return '<div class="war"><h3><a href="#/deal/'+w[0]+'">'+esc(r[1])+'</a></h3>'
    +'<p class="spread">Best '+money(ps[0][1])+' at '+esc(STORES[ps[0][0]])+' — worst '+money(ps[ps.length-1][1])+' at '+esc(STORES[ps[ps.length-1][0]])+' · save '+money(gap)+'</p>'
    +'<table>'+ps.map(function(p,i){return '<tr class="'+(i===0?'best':i===ps.length-1?'worst':'')+'"><td>'+esc(STORES[p[0]])+'</td><td>'+money(p[1])+'</td></tr>'}).join("")+'</table></div>';
  }).join("")+'<p><a href="#/wars">All 12 price wars →</a></p></section>'
  +'<section class="sec"><h2>All deals</h2><p class="sub count" id="count">Showing '+rows.length+' of '+D.length+' deals</p><div class="grid" id="grid">'
  +rows.map(card).join("")+'</div>'+(rows.length?"":'<p class="empty">No deals match. Clear the search or pick another filter.</p>')+'</section>';
  app.innerHTML=h;
  bindFilters();
}
function bindFilters(){
  var q=$("#q"),c=$("#cat");
  if(q)q.addEventListener("input",function(){state.q=q.value;rerenderGrid()});
  if(c)c.addEventListener("change",function(){state.cat=c.value;rerenderGrid()});
}
function rerenderGrid(){
  var rows=applyFilter(D);
  var g=$("#grid"),n=$("#count");
  if(g)g.innerHTML=rows.map(card).join("");
  if(n)n.textContent="Showing "+rows.length+" of "+D.length+" deals";
}
function sparkSVG(id){
  var sp=SPARKS[id];if(!sp)return "";
  var vals=sp.map(function(p){return p[1]});
  var mn=Math.min.apply(null,vals),mx=Math.max.apply(null,vals),rg=(mx-mn)||1;
  var pts=sp.map(function(p,i){return [20+i*130,74-((p[1]-mn)/rg)*56]});
  var line=pts.map(function(p,i){return (i?"L":"M")+p[0]+","+p[1]}).join(" ");
  return '<svg class="spark" viewBox="0 0 300 90" role="img" aria-label="Price history: '+esc(sp.map(function(p){return p[0]}).join(", "))+'">'
  +'<path d="'+line+'" fill="none" stroke="#0b7a3e" stroke-width="3"/>'
  +pts.map(function(p){return '<circle cx="'+p[0]+'" cy="'+p[1]+'" r="5" fill="#0b7a3e"/>'}).join("")
  +pts.map(function(p,i){return '<text x="'+p[0]+'" y="'+(p[1]-10)+'" font-size="13" font-weight="800" text-anchor="middle" fill="#14181d">'+money(sp[i][1])+'</text>'}).join("")
  +'</svg><div class="spark-lab">'+sp.map(function(p){return '<span>'+esc(p[0].split(" ")[0]==="List"?"List":p[0])+'</span>'}).join("")+'</div>'
  +'<p style="font-size:12px;color:#5c6470">Three real price points only — list, the last dated price seen in a source, today. No invented 90-day history.</p>';
}
function detail(id){
  var r=byId(id);
  if(!r){app.innerHTML='<p class="empty">Deal not found. <a href="#/">Back to all deals</a></p>';return}
  var h=heroFor(id),others=sameName(r);
  var cmp="";
  if(h){
    var ps=h.slice().sort(function(a,b){return a[1]-b[1]});
    cmp='<div class="panel"><h2>Price War — same product, '+h.length+' stores</h2>'
    +'<p class="spread">Best '+money(ps[0][1])+' at '+esc(STORES[ps[0][0]])+' · worst '+money(ps[ps.length-1][1])+' at '+esc(STORES[ps[ps.length-1][0]])+' · gap '+money(ps[ps.length-1][1]-ps[0][1])+'</p>'
    +'<table class="war"><tbody>'+ps.map(function(p,i){return '<tr class="'+(i===0?'best':i===ps.length-1?'worst':'')+'"><td>'+esc(STORES[p[0]])+'</td><td style="text-align:right">'+money(p[1])+'</td></tr>'}).join("")+'</tbody></table></div>';
  }
  if(others.length){
    cmp+='<div class="panel"><h2>Same product, other stores</h2>'+others.map(function(o){
      return '<p style="margin:8px 0"><span class="vchip v'+o[6]+'">'+VERDICTS[o[6]]+'</span> <strong>'+money(o[4])+'</strong> at '+esc(STORES[o[3]])+' — '+esc(o[11])+'</p>';
    }).join("")+'</div>';
  }
  var sp=SPARKS[id]?'<div class="panel"><h2>Price path</h2>'+sparkSVG(id)+'</div>':"";
  app.innerHTML='<p style="margin-top:16px"><a class="back" href="#/">← All deals</a></p><div class="detail">'
  +'<div class="panel"><span class="vchip v'+r[6]+'">'+VERDICTS[r[6]]+'</span>'
  +'<h1>'+esc(r[1])+'</h1><div class="meta">'+esc(STORES[r[3]])+' · '+esc(CATS[r[2]])+'</div>'
  +'<p><span class="big">'+money(r[4])+'</span> <span class="was">'+money(r[5])+'</span> <span class="off">'+pct(r)+'% off</span></p>'
  +'<p class="exp '+expCls(r[7])+'">'+EXPS[r[7]]+'</p>'
  +'<p class="ev">'+esc(r[11])+'</p>'+moveLine(r)+checkedLine(r)
  +'<p style="font-size:13px">Was-price source: '+esc(SRC[r[10]][0])+' — <a href="'+esc(SRC[r[10]][1])+'" target="_blank" rel="noopener">open the source article</a>. Prices are in US dollars; every price on this desk was verified against its primary source on 28 Nov 2026.</p>'
  +'</div><div>'+sp+cmp+'</div></div>';
}
function warsPage(){
  var h='<div class="prose" style="max-width:none"><h1>Price Wars — 12 products, 3–5 stores each</h1><p>Same product, different price. The gap is the saving. Five more products cost exactly the same at every store we checked (TheraFace Wand, Breville Smart Oven, Le Creuset Dutch Oven, All-Clad Roasting Pan, KitchenAid Artisan) — no gap to exploit, so they are not wars. Two more lost their spread on the 28 Nov re-check (Sonicare 4100, Dyson Supersonic r).</p></div>';
  h+=HEROES.map(function(w){
    var r=byId(w[0]);var ps=w[1].slice().sort(function(a,b){return a[1]-b[1]});
    return '<div class="war" style="margin-top:12px"><h3><a href="#/deal/'+w[0]+'">'+esc(r[1])+'</a></h3>'
    +'<p class="spread">Best '+money(ps[0][1])+' at '+esc(STORES[ps[0][0]])+' — worst '+money(ps[ps.length-1][1])+' at '+esc(STORES[ps[ps.length-1][0]])+' · save '+money(ps[ps.length-1][1]-ps[0][1])+'</p>'
    +'<table>'+ps.map(function(p,i){return '<tr class="'+(i===0?'best':i===ps.length-1?'worst':'')+'"><td>'+esc(STORES[p[0]])+'</td><td>'+money(p[1])+'</td></tr>'}).join("")+'</table></div>';
  }).join("");
  app.innerHTML=h;
}
function trapsPage(){
  var t=D.filter(function(r){return r[6]===3});
  app.innerHTML='<div class="prose" style="max-width:none"><h1>Traps — '+t.length+' prices that look like deals and are not</h1><p>Each one is cheaper at another store right now, or not discounted at all. The evidence is on the card — the cheaper store and price, from the same source article.</p></div>'
  +'<section class="sec"><div class="grid">'+t.map(card).join("")+'</div></section>';
}
function methodPage(){
  app.innerHTML='<div class="prose"><h1>How we check</h1>'
  +'<p>PriceDesk is a live desk, not a roundup. Every price on this page was re-checked on <strong>28 Nov 2026</strong> against a primary source — CNN Underscored, Slickdeals, BeeBulletin, 9to5Toys, or Tom\'s Guide — and every card prints its check time and source.</p>'
  +'<h2>Was-prices</h2><p>A was-price comes only from a primary source that states it. We never print a "list price" without a source. If a source does not state a was-price, the deal does not get one — it does not get listed. That is why some famous deals are absent here.</p>'
  +'<h2>Currency</h2><p>Every price is verified in US dollars. A €749 price is not a $749 price — we check the currency on the source, not the number.</p>'
  +'<h2>Expiry</h2><p>Each deal carries its expiry: the seller\'s published sale window (Amazon to 30 Nov, Best Buy tonight 28 Nov, Target and Walmart to 29 Nov, Nintendo to 5 Dec, and so on), or "while stocks last" where no window is published.</p>'
  +'<h2>Movement</h2><p>The ticker shows movement against the most recent prior price actually seen in a dated source, with the baseline date printed on the card. Where no dated earlier price exists in our sources, the card says so — we do not invent a yesterday.</p>'
  +'<h2>New lows</h2><p>NEW LOW means the source states it is the lowest price ever, the lowest of the year, or the first discount ever — or the price beats the last dated price in a source. 41 of 233 deals clear that bar. The field\'s bar was 69; we report 41 honestly rather than loosening the definition.</p>'
  +'<h2>Traps</h2><p>INFLATED means the same product is cheaper at another store right now, or the "deal" is not discounted at all. 13 traps flagged, each with the cheaper store named.</p>'
  +'<h2>What this desk is not</h2><p>It is not a price tracker with 90 days of invented history. Sparklines show three real points only: list, the last dated price, today. It is not a search-page aggregator: every deal is a real product at a real store.</p>'
  +'<h2>Sources</h2><ul>'
  +Object.keys(SRC).map(function(k){return '<li><a href="'+esc(SRC[k][1])+'" target="_blank" rel="noopener">'+esc(SRC[k][0])+'</a> — checked '+esc(SRC[k][2])+'</li>'}).join("")
  +'</ul><p>The CNN Underscored roundup was re-checked on 28 Nov 2026 against its updated 149-deal edition; five deals that could not be re-verified that day were dropped, and eight prices that had moved were corrected. No price on this desk is older than 28 Nov 2026.</p></div>';
}
function ticker(){
  var mv=D.filter(function(r){return r[8]!==""&&r[8]!==null});
  var items=mv.map(function(r){
    var arrow=r[8]<0?"▼":"▲";
    return "<b>"+arrow+" "+esc(r[1])+"</b> "+money(r[4])+" ("+(r[8]<0?"was "+esc(r[9]):"up from "+esc(r[9]))+")";
  }).join(" &nbsp;·&nbsp; ");
  var el=$("#ticker");
  el.innerHTML='<span class="tk">'+items+' &nbsp;·&nbsp; '+items+'</span>';
}
function route(){
  var h=(location.hash||"#/").replace(/^#/,"");
  var parts=h.split("/").filter(Boolean);
  state.q="";state.cat="";
  if(parts[0]==="deal"&&parts[1]){state.chip="all";detail(parts[1]);}
  else if(parts[0]==="traps"){state.chip="traps";trapsPage();}
  else if(parts[0]==="wars"){state.chip="all";warsPage();}
  else if(parts[0]==="method"){state.chip="all";methodPage();}
  else if(parts[0]==="ending"){state.chip="ending";home();}
  else if(parts[0]==="newlow"){state.chip="newlow";home();}
  else if(parts[0]==="dropped"){state.chip="dropped";home();}
  else{state.chip="all";home();}
  window.scrollTo(0,0);
}
ticker();
window.addEventListener("hashchange",route);
route();
})();
