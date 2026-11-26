/* =====================================================================
   AXIOM design layer (behaviour). Watches the page for new content and:
   - labels table cells so tables can turn into cards on phones
   - gives "Try it" answer buttons a letter badge
   Pairs with css/design.css. Safe to remove with its script tag.
   ===================================================================== */
(function(){
  function tables(root){
    root.querySelectorAll("table.nxd-tab:not(.nxd-cards)").forEach(function(t){
      var hs=[].map.call(t.querySelectorAll("thead th"),function(th){return th.textContent.trim()});
      if(hs.length<2)return;
      t.querySelectorAll("tbody tr").forEach(function(tr){
        [].forEach.call(tr.children,function(td,i){if(hs[i]&&!td.hasAttribute("data-label"))td.setAttribute("data-label",hs[i])})});
      t.classList.add("nxd-cards")});
  }
  function choices(root){
    root.querySelectorAll(".qch-opts button:not([data-l])").forEach(function(b){
      var m=/^\s*([A-D])\)\s*/.exec(b.textContent);b.setAttribute("data-l",m?m[1]:"");if(!m)return;
      b.innerHTML='<span class="qch-l" aria-hidden="true">'+m[1]+'</span><span>'+b.innerHTML.replace(/^\s*[A-D]\)\s*/,"")+'</span>';
      b.setAttribute("aria-label",m[1]+": "+b.textContent.slice(1).trim())});
  }
  function run(root){try{tables(root);choices(root)}catch(e){console.error(e)}}
  var queued=false;
  function schedule(){if(queued)return;queued=true;requestAnimationFrame(function(){queued=false;run(document)})}
  function start(){run(document);new MutationObserver(function(ms){for(var i=0;i<ms.length;i++)if(ms[i].addedNodes.length){schedule();return}}).observe(document.body,{childList:true,subtree:true})}
  if(document.body)start();else document.addEventListener("DOMContentLoaded",start);
})();
