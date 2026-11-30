var USER_NAME='Io Jannela';
var KEY='studyspace:v1',ACC=['#4B5BD6','#C2487A','#1F8F7A','#D9822B','#7A4BD6'];
var $=function(s){return document.querySelector(s)};
function iso(d){return d.getFullYear()+'-'+('0'+(d.getMonth()+1)).slice(-2)+'-'+('0'+d.getDate()).slice(-2)}
var today=new Date();today.setHours(0,0,0,0);
function monday(){var d=new Date(today);d.setDate(d.getDate()-(d.getDay()+6)%7);return iso(d)}
function fresh(){return{name:'My course',weeks:[],goal:{target:5,done:0,wk:monday()},studied:[],theme:'',accent:''}}
var S={view:'dash',wk:null,tab:'materials'};
function snap(){return{name:S.name,weeks:S.weeks,goal:S.goal,studied:S.studied,theme:S.theme,accent:S.accent}}
function save(){try{localStorage.setItem(KEY,JSON.stringify(snap()))}catch(e){toast('Could not save. Browser storage may be full.')}}
function applyLook(){var r=document.documentElement;S.theme?r.setAttribute('data-theme',S.theme):r.removeAttribute('data-theme');
 if(S.accent){r.style.setProperty('--acc',S.accent);r.style.setProperty('--soft',S.accent+'22')}else{r.style.removeProperty('--acc');r.style.removeProperty('--soft')}}
function load(){var d=null;try{d=JSON.parse(localStorage.getItem(KEY))}catch(e){}
 Object.assign(S,fresh(),d||{});applyLook()}

/* file storage (IndexedDB) */
function idb(mode,fn){return new Promise(function(res,rej){var r=indexedDB.open('studyspace',1);
 r.onupgradeneeded=function(){r.result.createObjectStore('files')};r.onerror=function(){rej(r.error)};
 r.onsuccess=function(){var t=r.result.transaction('files',mode),q=fn(t.objectStore('files'));t.oncomplete=function(){res(q&&q.result)};t.onerror=function(){rej(t.error)}}})}
function saveBlob(b,name){var u=URL.createObjectURL(b),l=document.createElement('a');l.href=u;l.download=name;document.body.appendChild(l);l.click();l.remove();setTimeout(function(){URL.revokeObjectURL(u)},1000)}

function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function cur(){return S.weeks[S.wk]}
function pct(w){var d=w.acts.filter(function(a){return a.s===2}).length;return w.acts.length?Math.round(d/w.acts.length*100):0}
function days(d){return Math.round((new Date(d+'T00:00')-today)/864e5)}
function due(d){var n=days(d);return n<0?'Overdue':n===0?'Due today':n===1?'Due tomorrow':'Due in '+n+' days'}
function toast(m){var t=$('#toast');t.textContent=m;t.style.display='block';clearTimeout(toast.h);toast.h=setTimeout(function(){t.style.display='none'},2200)}
function go(v,i){S.view=v;S.wk=(i===undefined?null:i);S.tab='materials';render();document.querySelectorAll('nav button').forEach(function(b){b.classList.toggle('on',b.dataset.v===v)});window.scrollTo(0,0)}

function streakN(){var d=new Date(today);if(S.studied.indexOf(iso(d))<0)d.setDate(d.getDate()-1);var n=0;while(S.studied.indexOf(iso(d))>=0){n++;d.setDate(d.getDate()-1)}return n}
function streakCard(){var L=['M','T','W','T','F','S','S'],idx=(today.getDay()+6)%7,done=S.studied.indexOf(iso(today))>=0;
 return '<div class="card"><h2>Study streak</h2><div style="display:flex;align-items:baseline;gap:8px"><span style="font:700 34px \'Bricolage Grotesque\',sans-serif">'+streakN()+'</span><span class="mut">day streak</span></div><div style="display:flex;justify-content:space-between;gap:4px;margin-top:10px">'+L.map(function(l,i){var d=new Date(today);d.setDate(d.getDate()-idx+i);return '<div style="text-align:center"><div style="width:22px;height:22px;border-radius:50%;background:'+(S.studied.indexOf(iso(d))>=0?'var(--acc)':'var(--soft)')+'"></div><div class="mut" style="font-size:11px">'+l+'</div></div>'}).join('')+'</div><div class="form">'+(done?'<span class="mut">You studied today. Nice work.</span>':'<button class="b" data-a="studied">I studied today</button>')+'</div></div>'}

function dash(){
 var up=[],recent=[];
 S.weeks.forEach(function(w,i){w.acts.forEach(function(a){if(a.s!==2)up.push({i:i,a:a})});w.mats.forEach(function(m){recent.push({i:i,m:m})})});
 up.sort(function(x,y){return new Date(x.a.d)-new Date(y.a.d)});recent.sort(function(x,y){return y.m.id-x.m.id});
 var hero='<div class="card hero"><h2 style="font-size:24px;margin-bottom:4px">Upcoming deadlines</h2><p class="mut" style="margin:0 0 10px">'+(up.length?up.length+' left to finish. Start with the one due first.':'You are all caught up.')+'</p>'+(up.slice(0,5).map(function(u,k){return '<div class="row" style="padding:'+(k===0?'16px':'10px')+' 0"><div class="g"><b style="font-size:'+(k===0?'20px':'15px')+'">'+esc(u.a.t)+'</b><div class="mut">Week '+(u.i+1)+': '+esc(S.weeks[u.i].t)+'</div></div><span class="tag">'+due(u.a.d)+'</span></div>'}).join('')||'<div class="empty">Nothing due. Add an activity to a week.</div>')+'</div>';
 var t=S.weeks.length,d=S.weeks.filter(function(w){return w.done}).length,goal='<div class="card"><h2>Weekly goal</h2><p style="margin:0">'+d+' of '+t+' lessons completed</p><div class="bar"><i style="width:'+(t?d/t*100:0)+'%"></i></div><p class="mut" style="margin:10px 0 0">'+(t?'Mark a lesson as completed inside its week.':'Add your first lesson in My course to start tracking.')+'</p><div class="form"><button class="b" data-a="gocourse">Go to My course</button></div></div>';
 var pages=Math.ceil(recent.length/3),pg=Math.min(S.upPage||0,Math.max(0,pages-1));
 var rec='<div class="card"><h2>Recent uploads</h2>'+(recent.slice(pg*3,pg*3+3).map(function(r){return '<div class="row"><span class="tag">'+esc(r.m.t)+'</span><div class="g ell" title="'+esc(r.m.n)+'">'+esc(r.m.n)+'</div><span class="mut">Week '+(r.i+1)+'</span></div>'}).join('')||'<div class="empty">No uploads yet.</div>')+(pages>1?'<div class="pager"><button class="b o" data-a="upprev"'+(pg===0?' disabled':'')+'>‹ Previous</button><span class="mut">'+(pg+1)+' of '+pages+'</span><button class="b o" data-a="upnext"'+(pg>=pages-1?' disabled':'')+'>Next ›</button></div>':'')+'</div>';
 var hr=new Date().getHours();
 return '<h1>Good '+(hr<12?'morning':hr<18?'afternoon':'evening')+', '+esc(USER_NAME)+'</h1><p class="sub">'+today.toLocaleDateString([],{weekday:'long',month:'long',day:'numeric'})+' · '+esc(S.name)+'</p>'+hero+'<div class="three">'+goal+streakCard()+rec+'</div>'}

function course(){
 if(S.wk!==null)return week();
 var tot=0,done=0;S.weeks.forEach(function(w){w.acts.forEach(function(a){tot++;if(a.s===2)done++})});
 return '<h1 style="border-left:6px solid var(--acc);padding-left:12px">'+esc(S.name)+'</h1><p class="sub">'+S.weeks.length+' weekly lessons · '+(tot?Math.round(done/tot*100):0)+'% of activities done</p><div class="grid">'+
 S.weeks.map(function(w,i){return '<div class="card course" style="--c:var(--acc)" data-a="open" data-id="'+i+'" tabindex="0" role="button"><div class="mut">Week '+(i+1)+(w.done?' <span class="tag">Completed</span>':'')+'</div><h3>'+esc(w.t)+'</h3><div class="mut">'+w.mats.length+' files · '+w.acts.length+' activities</div><div class="bar"><i style="width:'+pct(w)+'%"></i></div><div class="mut" style="margin-top:6px">'+pct(w)+'% done</div></div>'}).join('')+
 '<div class="card"><h3>New weekly lesson</h3><div class="form"><input id="nw" placeholder="Lesson title" aria-label="Lesson title"><button class="b" data-a="newweek">Add week</button></div></div></div>'}

function week(){
 var c=cur(),nd=new Date(today);nd.setDate(nd.getDate()+7);
 var h='<button class="back" data-a="back">‹ All weeks</button><div class="mut">Week '+(S.wk+1)+'</div><h1>'+esc(c.t)+'</h1><div class="form" style="margin:10px 0 0"><button class="b'+(c.done?' o':'')+'" data-a="togdone">'+(c.done?'Completed ✓ Undo':'Mark lesson as completed')+'</button><button class="b o" data-a="delweek">Delete lesson</button></div>'+
 '<div class="tabs">'+['materials','activities','scores','notes'].map(function(t){return '<button data-a="tab" data-t="'+t+'" class="'+(S.tab===t?'on':'')+'">'+t[0].toUpperCase()+t.slice(1)+'</button>'}).join('')+'</div><div class="card">';
 if(S.tab==='materials'){
  h+=c.mats.map(function(m,i){return '<div class="row file"><span class="tag">'+esc(m.t)+'</span><div class="g"><a href="#" data-a="dl" data-i="'+i+'" style="color:var(--acc);font-weight:500;text-decoration:none;word-break:break-word">'+esc(m.n)+'</a></div><button class="b o" data-a="dl" data-i="'+i+'">'+(m.url?'Open':'Download')+'</button><button class="b o" data-a="fav" data-i="'+i+'" aria-label="Favorite">'+(m.fav?'★':'☆')+'</button><button class="b o" data-a="rmfile" data-i="'+i+'" aria-label="Remove file">Remove</button></div>'}).join('')||'<div class="empty">No files yet. Upload a presentation or document.</div>';
  h+='<div class="form"><input type="file" id="up" multiple aria-label="Choose files"><button class="b" data-a="upload">Upload files</button></div><div class="form"><input id="ln" placeholder="Link name (optional)" aria-label="Link name"><input id="lu" placeholder="Paste a link, for example a Google Drive link" aria-label="Link"><button class="b o" data-a="addlink">Add link</button></div>'}
 if(S.tab==='activities'){
  h+=c.acts.map(function(a,i){return '<div class="row"><div class="g '+(a.s===2?'dim':'')+'"><b>'+esc(a.t)+'</b><div class="mut">'+due(a.d)+' · '+a.d+'</div></div><button class="st st'+a.s+'" data-a="status" data-i="'+i+'">'+['Not started','In progress','Done'][a.s]+'</button></div>'}).join('')||'<div class="empty">No activities yet. Add your first one below.</div>';
  h+='<div class="form"><input id="at" placeholder="Activity title" aria-label="Activity title"><input type="date" id="ad" value="'+iso(nd)+'" aria-label="Due date"><button class="b" data-a="addact">Add activity</button></div>'}
 if(S.tab==='scores'){
  h+=c.scores.map(function(x){return '<div class="row"><div class="g">'+esc(x.a)+'</div><b>'+x.p+' / '+x.o+'</b><span class="tag">'+Math.round(x.p/x.o*100)+'%</span></div>'}).join('')||'<div class="empty">No scores yet.</div>';
  h+='<div class="form"><input id="sa" placeholder="Activity or quiz" aria-label="Activity name"><input id="sp" type="number" placeholder="Score" aria-label="Score" style="max-width:90px"><input id="so" type="number" placeholder="Out of" aria-label="Total" style="max-width:90px"><button class="b" data-a="addscore">Add score</button></div>'}
 if(S.tab==='notes'){h+='<textarea id="nt" rows="4" style="width:100%" placeholder="Write a new note" aria-label="New note"></textarea><div class="form"><button class="b" data-a="savenote">Save note</button></div></div><div class="card" style="margin-top:14px"><h2>Saved notes</h2>'+(c.notes.map(function(n,i){return '<div class="card" style="margin-bottom:10px;background:var(--bg)"><div style="white-space:pre-wrap">'+esc(n.x)+'</div><div class="mut" style="margin-top:8px;display:flex;justify-content:space-between;align-items:center">'+esc(n.d)+'<button class="st st0" data-a="delnote" data-i="'+i+'">Delete</button></div></div>'}).join('')||'<div class="empty">No notes yet. Each note you save appears here.</div>')}
 return h+'</div>'}

function settings(){
 return '<h1>Personalize</h1><p class="sub">Make the space look and feel like yours.</p><div class="two"><div class="card"><h2>Theme</h2><div class="tabs" style="margin-top:0">'+[['light','Light'],['dark','Dark'],['','Auto']].map(function(x){return '<button data-a="theme" data-t="'+x[0]+'" class="'+(S.theme===x[0]?'on':'')+'">'+x[1]+'</button>'}).join('')+'</div>'+
 '<h2 style="margin-top:18px">Accent color</h2><div style="display:flex;gap:10px">'+ACC.map(function(c){return '<button class="sw'+((S.accent||ACC[0])===c?' on':'')+'" data-a="acc" data-c="'+c+'" style="background:'+c+'" aria-label="Accent '+c+'"></button>'}).join('')+'</div></div>'+
 '<div class="card"><h2>Course name</h2><div class="form" style="margin-top:0"><input id="cn" value="'+esc(S.name)+'" aria-label="Course name"><button class="b" data-a="rename">Save name</button></div></div></div>'+
 '<div class="card" style="margin-top:14px"><h2>Backup</h2><p class="mut" style="margin-top:0">Your data is stored only in this browser. Export a backup file to keep it safe or move it to another device.</p><div class="form"><button class="b" data-a="export">Export backup</button><button class="b o" data-a="exportdemo">Export demo data</button><button class="b o" data-a="resetdemo">Reset to demo</button><input type="file" id="imp" accept=".json" aria-label="Import backup"></div></div>'}

/* Restore a backup object (used by Import and by demo data) */
function restore(j){
 return Promise.all((j.files||[]).map(function(x){return fetch(x.d).then(function(r){return r.blob()}).then(function(b){return idb('readwrite',function(st){return st.put(b,x.id)})})})).then(function(){Object.assign(S,fresh(),j.data);applyLook();render()})}
/* Load demo-data.json (shipped next to index.html). force=true replaces everything in this browser. */
function loadDemo(force){
 return fetch('demo-data.json',{cache:'no-store'}).then(function(r){if(!r.ok)throw 0;return r.json()}).then(function(j){
  if(!j.data)throw 0;
  return (force?idb('readwrite',function(st){return st.clear()}):Promise.resolve()).then(function(){return restore(j)}).then(function(){if(force)toast('Demo data loaded')})
 }).catch(function(){if(force)toast('No demo data found')})}

function render(){$('#app').innerHTML=S.view==='dash'?dash():S.view==='course'?course():settings();save()}

document.addEventListener('click',function(e){
 var nb=e.target.closest('nav button');if(nb){go(nb.dataset.v);return}
 var el=e.target.closest('[data-a]');if(!el)return;if(el.tagName==='A')e.preventDefault();
 var a=el.dataset.a,c=S.wk!==null?cur():null,i=+el.dataset.i;
 if(a==='open')go('course',+el.dataset.id);
 else if(a==='back')go('course');
 else if(a==='tab'){S.tab=el.dataset.t;render()}
 else if(a==='fav'){c.mats[i].fav=!c.mats[i].fav;render()}
 else if(a==='status'){c.acts[i].s=(c.acts[i].s+1)%3;render()}
 else if(a==='upload'){var fs=$('#up').files;if(!fs.length){toast('Choose a file first');return}
  Promise.all(Array.prototype.map.call(fs,function(f,k){var id=Date.now()+k;return idb('readwrite',function(st){return st.put(f,id)}).then(function(){c.mats.unshift({id:id,n:f.name,t:f.name.split('.').pop().toLowerCase().slice(0,5),fav:false})})})).then(function(){toast('Uploaded');render()}).catch(function(){toast('Could not store the file. Storage may be full.')})}
 else if(a==='dl'){var m=c.mats[i];if(m.url){window.open(m.url,'_blank','noopener');return}
  /* use the copy in this browser; if missing (demo visitors), fetch it from the demo-files folder */
  idb('readonly',function(st){return st.get(m.id)}).then(function(b){
   return b||fetch('demo-files/'+encodeURIComponent(m.n)).then(function(r){if(!r.ok)throw 0;return r.blob()}).then(function(bb){idb('readwrite',function(st){return st.put(bb,m.id)}).catch(function(){});return bb})
  }).then(function(b){saveBlob(b,m.n)}).catch(function(){toast('File not found.')})}
 else if(a==='addlink'){var u=$('#lu').value.trim(),ln=$('#ln').value.trim();if(!/^https?:\/\//i.test(u)){toast('Enter a full link starting with https://');return}c.mats.unshift({id:Date.now(),n:ln||u,t:'link',url:u,fav:false});toast('Link added');render()}
 else if(a==='rmfile'){var f=c.mats[i];idb('readwrite',function(st){return st.delete(f.id)}).then(function(){c.mats.splice(i,1);render()})}
 else if(a==='addact'){var t=$('#at').value.trim();if(!t){toast('Enter a title');return}c.acts.push({t:t,d:$('#ad').value||iso(today),s:0});toast('Activity added');render()}
 else if(a==='addscore'){var n=$('#sa').value.trim(),p=+$('#sp').value,o=+$('#so').value;if(!n||!o){toast('Fill in name and total');return}c.scores.push({a:n,p:p,o:o});toast('Score added');render()}
 else if(a==='savenote'){var v=$('#nt').value.trim();if(!v){toast('Write something first');return}c.notes.unshift({x:v,d:new Date().toLocaleString([],{month:'short',day:'numeric',hour:'numeric',minute:'2-digit'})});toast('Note saved');render()}
 else if(a==='delnote'){c.notes.splice(i,1);render()}
 else if(a==='newweek'){var nm=$('#nw').value.trim();if(!nm){toast('Enter a lesson title');return}S.weeks.push({t:nm,done:false,notes:[],mats:[],acts:[],scores:[]});toast('Week added');render()}
 else if(a==='studied'){S.studied.push(iso(today));toast('Streak extended');render()}
 else if(a==='gocourse')go('course');
 else if(a==='upnext'){S.upPage=(S.upPage||0)+1;render()}
 else if(a==='upprev'){S.upPage=Math.max(0,(S.upPage||0)-1);render()}
 else if(a==='togdone'){c.done=!c.done;render()}
 else if(a==='delweek'){if(!confirm('Delete "'+c.t+'" with all its files, activities, scores, and notes? This cannot be undone.'))return;
  Promise.all(c.mats.map(function(m){return idb('readwrite',function(st){return st.delete(m.id)})})).then(function(){S.weeks.splice(S.wk,1);toast('Lesson deleted');go('course')}).catch(function(){toast('Could not delete the lesson')})}
 else if(a==='rename'){S.name=$('#cn').value.trim()||S.name;save();toast('Name saved')}
 else if(a==='theme'){S.theme=el.dataset.t;applyLook();render()}
 else if(a==='acc'){S.accent=el.dataset.c;applyLook();render()}
 else if(a==='resetdemo'){if(confirm('Replace everything in this browser with the demo data?'))loadDemo(true)}
 else if(a==='exportdemo'){saveBlob(new Blob([JSON.stringify({v:1,data:snap(),files:[]})],{type:'application/json'}),'demo-data.json');toast('demo-data.json exported')}
 else if(a==='export'){toast('Preparing backup...');
  Promise.all([idb('readonly',function(st){return st.getAllKeys()}),idb('readonly',function(st){return st.getAll()})]).then(function(r){
   var parts=[new Blob(['{"v":1,"data":'+JSON.stringify(snap())+',"files":['])],seq=Promise.resolve();
   /* convert one file at a time and park it in a Blob, so memory stays low */
   r[1].forEach(function(b,k){seq=seq.then(function(){return new Promise(function(res,rej){var fr=new FileReader();fr.onload=function(){parts.push(new Blob([(k?',':'')+'{"id":'+JSON.stringify(r[0][k])+',"d":'+JSON.stringify(fr.result)+'}']));res()};fr.onerror=rej;fr.readAsDataURL(b)})})});
   return seq.then(function(){parts.push(new Blob([']}']));return new Blob(parts,{type:'application/json'})})}).then(function(blob){saveBlob(blob,'study-space-backup-'+iso(today)+'.json');toast('Backup exported')}).catch(function(){toast('Export failed')})}});
document.addEventListener('change',function(e){if(e.target.id!=='imp')return;var f=e.target.files[0];if(!f)return;var fr=new FileReader();
 fr.onload=function(){try{var j=JSON.parse(fr.result);if(!j.data)throw 0;
  restore(j).then(function(){toast('Backup restored')}).catch(function(){toast('Could not restore files')})
 }catch(err){toast('That file is not a valid backup')}};fr.readAsText(f)});
document.addEventListener('keydown',function(e){if(e.key==='Enter'&&e.target.classList.contains('course'))e.target.click()});
var firstVisit=true;try{firstVisit=!localStorage.getItem(KEY)}catch(e){}
load();render();
if(firstVisit)loadDemo(false);
try{navigator.storage&&navigator.storage.persist&&navigator.storage.persist()}catch(e){}