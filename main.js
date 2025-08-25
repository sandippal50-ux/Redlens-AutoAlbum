(function(){
var cs=new CSInterface();function log(s){var l=document.getElementById('log');l.innerHTML+='<div>'+s+'</div>';l.scrollTop=l.scrollHeight}
function run(jsx){var p=cs.getSystemPath(SystemPath.EXTENSION)+' /jsx/'+jsx; p=p.replace(/\\/g,'/'); cs.evalScript('$.evalFile(\"'+p+'\")', function(res){ log(jsx+' → '+(res||'OK')) })}
document.getElementById('btn-link-assets').onclick=function(){ run('RL_LinkAssets.jsx') };
document.getElementById('btn-convert-template').onclick=function(){ run('RL_ConvertTemplate.jsx') };
document.getElementById('btn-create-template').onclick=function(){ run('RL_CreateTemplate.jsx') };
document.getElementById('btn-auto-place').onclick=function(){ run('RL_AutoPlace.jsx') };
document.getElementById('btn-batch').onclick=function(){ run('RL_BatchFromTemplates.jsx') };
document.getElementById('btn-background-swap').onclick=function(){ run('RL_BackgroundSwap.jsx') };
document.getElementById('btn-overlays').onclick=function(){ run('RL_ApplyOverlays.jsx') };
document.getElementById('btn-adjustments').onclick=function(){ run('RL_Adjustments.jsx') };
document.getElementById('btn-skin-retouch').onclick=function(){ run('RL_SkinRetouch.jsx') };
document.getElementById('btn-export').onclick=function(){ run('RL_Export.jsx') };
document.getElementById('btn-swap').onclick=function(){ var a=document.getElementById('swap-a').value,b=document.getElementById('swap-b').value; if(!a||!b||a===b){alert('Choose two different Photo_ layers');return} cs.evalScript('var _RL_swapA=\"'+a+'\";var _RL_swapB=\"'+b+'\";$.evalFile(\"'+cs.getSystemPath(SystemPath.EXTENSION).replace(/\\/g,'/')+'/jsx/RL_SwapPhoto.jsx\")') };
setInterval(function(){ cs.evalScript('((function(){if(app.documents.length===0) return \"NO_DOC\";var doc=app.activeDocument;var out=[];function walk(c){for(var i=0;i<c.layers.length;i++){var L=c.layers[i];if(L.typename==\"ArtLayer\"&&/^Photo_\\d+/.test(L.name)) out.push(L.name); if(L.typename==\"LayerSet\") walk(L)} } walk(doc); return out.join(\"||\");})())', function(res){ if(res && res!=='NO_DOC'){ var names=res.split('||'); var a=document.getElementById('swap-a'),b=document.getElementById('swap-b'); a.innerHTML=''; b.innerHTML=''; names.forEach(function(n){ var o=document.createElement('option'); o.value=n; o.text=n; a.appendChild(o); var o2=o.cloneNode(true); b.appendChild(o2); }); } }) },2000);
})();