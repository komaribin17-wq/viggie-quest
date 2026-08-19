const VEGETABLES=[
["carrot","wortel","🥕","orange"],["spinach","bayam","🥬","green"],["broccoli","brokoli","🥦","green"],["tomato","tomat","🍅","red"],["cucumber","timun","🥒","green"],["cabbage","kubis","🥬","green"],["corn","jagung","🌽","yellow"],["potato","kentang","🥔","brown"],["eggplant","terong","🍆","purple"],["pumpkin","labu","🎃","orange"]
];
/* Game flow: 10 Pre-test (MC) -> Mission 1: 10 soal Pilihan Ganda -> Mission 2: 5 soal Benar/Salah -> Mission 3: 10 soal Menjodohkan -> Healthy Plate -> Post-test (10 soal, sama dengan Pre-test). */
const PRE=[
["Vocabulary","The word “spinach” appears on a menu: “Spinach soup”. What does spinach mean?","bayam",["bayam","wortel","jagung","timun"]],
["Vocabulary","A recipe says “add one carrot”. Which picture/word matches carrot?","wortel",["wortel","bayam","kubis","tomat"]],
["Vocabulary","“Cucumber salad” is fresh and green. What is cucumber?","timun",["timun","kentang","labu","terong"]],
["Meaning","Which statement best explains “healthy vegetable”?","a vegetable that provides useful nutrients",["a vegetable that provides useful nutrients","a sweet drink","a type of candy","a fizzy drink"]],
["Critical","Rani wants a vegetable that is green and leafy. Which is the best match?","spinach",["spinach","carrot","corn","potato"]],
["Critical","Bima wants an orange vegetable. Which choice fits the clue?","carrot",["carrot","cucumber","eggplant","spinach"]],
["Meaning","Which sentence uses “broccoli” correctly?","I eat broccoli with my lunch.",["I eat broccoli with my lunch.","I drink broccoli after school.","Broccoli is a kind of juice.","I wear broccoli on my head."]],
["Critical","A classmate says vegetables are unnecessary because water is enough. Which response is best?","Vegetables provide useful nutrients that water alone does not provide.",["Vegetables provide useful nutrients that water alone does not provide.","Vegetables are always sweet.","Water has no role in health.","Only candy provides nutrients."]],
["Decision","You are choosing a healthier snack. Which is the best vegetable choice?","cucumber",["cucumber","candy","soda","chips"]],
["Vocabulary","Which Indonesian meaning matches “pumpkin”?","labu",["labu","kubis","kentang","tomat"]]
];
const M=[
{title:"Mission 1 • Vocabulary Detective",type:"mc",qs:[
["A recipe says: “Wash the carrot before eating.” Which meaning of carrot is correct?","wortel",["wortel","bayam","timun","kubis"]],
["You see a green leafy vegetable. The label says “spinach”. What does it mean?","bayam",["bayam","jagung","tomat","labu"]],
["A picture shows a small green tree-like vegetable. Which word fits?","broccoli",["broccoli","potato","corn","pumpkin"]],
["A salad contains a red, round vegetable. Which word fits best?","tomato",["tomato","cabbage","cucumber","eggplant"]],
["A vegetable is long, green, and watery. Which word fits?","cucumber",["cucumber","carrot","potato","corn"]],
["Which word means “kubis”?","cabbage",["cabbage","spinach","pumpkin","tomato"]],
["Which word means “jagung”?","corn",["corn","eggplant","potato","cucumber"]],
["Which word means “kentang”?","potato",["potato","pumpkin","carrot","broccoli"]],
["Which word means “terong”?","eggplant",["eggplant","tomato","spinach","corn"]],
["Which word means “labu”?","pumpkin",["pumpkin","cucumber","potato","broccoli"]]]},
{title:"Mission 2 • True or False",type:"tf",qs:[
["Spinach is a green leafy vegetable.","True"],
["Carrots are usually purple in color.","False"],
["Vegetables can provide nutrients that our body needs.","True"],
["Candy is a good example of a healthy vegetable.","False"],
["Broccoli looks like a small green tree.","True"]]},
{title:"Mission 3 • Vocabulary Matching",type:"match",pairs:VEGETABLES.map(v=>[v[0],v[1]])}
];
let DB=JSON.parse(localStorage.getItem("VQ3_DB")||'{"students":[],"validation":[],"instrument":[]}');
let S=JSON.parse(localStorage.getItem("VQ3_CURRENT")||'null')||newState();let timer=null;
let CLOUD=false,cloudDB=null,cloudUnsub=null,cloudCache=[];
(function initCloud(){
 try{
  let c=window.FIREBASE_CONFIG;
  if(c&&c.apiKey&&!String(c.apiKey).startsWith("GANTI")&&typeof firebase!=="undefined"){
   firebase.initializeApp(c);cloudDB=firebase.firestore();CLOUD=true
  }
 }catch(e){console.warn("Firebase tidak aktif, memakai penyimpanan lokal.",e);CLOUD=false}
})();
function allStudents(){return CLOUD?cloudCache:DB.students}
function newState(){return{name:"",stage:"pre",qi:0,temp:0,pre:0,post:0,score:0,plate:[],reason:"",rubric:{critical:0,collab:0,creative:0},match:{done:[],sel:null},matchRight:null}}
const $=id=>document.getElementById(id);
function save(){localStorage.setItem("VQ3_CURRENT",JSON.stringify(S));localStorage.setItem("VQ3_DB",JSON.stringify(DB));$("score").textContent=S.score;$("player").textContent=S.name||"Guest"}
document.querySelectorAll(".nav").forEach(b=>b.onclick=()=>show(b.dataset.page));
function show(id){document.querySelectorAll(".page").forEach(x=>x.classList.remove("active"));$(id).classList.add("active");document.querySelectorAll(".nav").forEach(x=>x.classList.toggle("active",x.dataset.page===id));if(id==="leader")renderLeader();if(id==="teacher")renderTeacher();if(id==="report")renderReport();if(id==="validation")renderValidation();if(id==="instrument")renderInstrument();if(id==="materi")renderMateri()}
function renderMateri(){let box=$("materiBox");if(!box)return;box.innerHTML=`<div class="foodgrid">${VEGETABLES.map(v=>`<div class="food"><div class="emoji">${v[2]}</div><b>${v[0]}</b><small>${v[1]}</small><br><button class="secondary" style="margin-top:8px" onclick="speak('${esc(v[0])}')">🔊 Dengarkan</button></div>`).join("")}</div><div class="hint" style="margin-top:20px">💡 <b>Tips:</b> Sayuran sehat (healthy vegetables) memberi nutrisi penting bagi tubuh. Saat mengerjakan Healthy Plate nanti, pilih minimal 3 sayuran dan tulis alasanmu dalam Bahasa Inggris sederhana, misalnya: "I choose spinach because it is nutritious."</div><button class="primary big" style="margin-top:20px" onclick="show('play')">🚀 Lanjut ke Game</button>`}
function toggleBgm(){let a=$("bgm");if(!a)return;a.muted=!a.muted;localStorage.setItem("VQ3_MUTED",a.muted?"1":"0");let btn=$("bgmToggle");if(btn)btn.textContent=a.muted?"🔇":"🔊";if(!a.muted&&a.paused){a.play().catch(()=>{})}}
function initBgm(){let a=$("bgm");if(!a)return;a.volume=0.25;let muted=localStorage.getItem("VQ3_MUTED")==="1";a.muted=muted;let btn=$("bgmToggle");if(btn)btn.textContent=muted?"🔇":"🔊"}
function start(){if(S.stage!=="pre"||S.qi>0){if(!confirm("Kamu punya progres yang sedang berjalan ("+labelStage(S.stage)+"). Mulai ulang dari awal?"))return}S=newState();S.name=$("name").value.trim()||"Explorer";show("play");render();save();let bgm=$("bgm");if(bgm){bgm.volume=0.25;bgm.play().catch(()=>{})}}
function labelStage(s){if(s==="pre")return"Pre-test";if(s==="post")return"Post-test";if(s==="plate")return"Healthy Plate";if(s==="done")return"Selesai";if(s.startsWith("m"))return"Mission "+s.slice(1);return s}
function shuffle(a){return [...a].sort(()=>Math.random()-.5)}
let voicesReady=false,enVoice=null;
function loadVoices(){if(!("speechSynthesis"in window))return;let list=speechSynthesis.getVoices();if(list.length){voicesReady=true;enVoice=list.find(v=>v.lang&&v.lang.startsWith("en"))||list[0]}}
if("speechSynthesis"in window){loadVoices();speechSynthesis.onvoiceschanged=loadVoices;setInterval(()=>{if(speechSynthesis.speaking){speechSynthesis.pause();speechSynthesis.resume()}},4000)}
function speak(w){
 if(!("speechSynthesis"in window)){alert("Maaf, perangkat/browser ini tidak mendukung fitur suara (Text-to-Speech).");return}
 if(!voicesReady)loadVoices();
 speechSynthesis.cancel();
 setTimeout(()=>{
  let u=new SpeechSynthesisUtterance(w);
  u.lang="en-US";u.rate=.8;if(enVoice)u.voice=enVoice;
  u.onerror=()=>console.warn("Speech synthesis failed to play.");
  speechSynthesis.speak(u)
 },60)
}
function startTimer(sec){clearInterval(timer);S.t=sec;timer=setInterval(()=>{S.t--;let el=$("timer");if(el)el.textContent="⏱ "+S.t+"s";if(S.t<=0){clearInterval(timer);next(false)}},1000)}
function currentMission(){return M[+S.stage.slice(1)-1]}
function render(){
 if(S.stage==="pre"||S.stage==="post"){let arr=S.stage==="pre"?PRE:shuffle(PRE);S.arr=arr;renderQ(arr,S.stage.toUpperCase());return}
 if(S.stage.startsWith("m")){
  let mission=currentMission();
  if(mission.type==="match"){renderMatch();return}
  if(mission.type==="tf"){renderQ(mission.qs.map(q=>["Benar atau Salah (True or False)",q[0],q[1],["True","False"]]),mission.title);return}
  renderQ(mission.qs.map(q=>["MOTS/HOTS",q[0],q[1],q[2]]),mission.title);return
 }
 if(S.stage==="plate"){renderPlate();return} if(S.stage==="done"){renderDone();return}
}
function renderQ(arr,title){let q=arr[S.qi];$("game").innerHTML=`<div class="gamehead"><div><div class="eyebrow">${title}</div><h2>Question ${S.qi+1} / ${arr.length}</h2></div><span id="timer" class="timer"></span></div><div class="progress"><i style="width:${S.qi/arr.length*100}%"></i></div><div class="context">${q[0]}</div><div class="row"><h3>${q[1]}</h3><button class="secondary" onclick="speak('${esc(q[1])}')">🔊</button></div><div class="options">${shuffle(q[3]).map(o=>`<button class="option" onclick="answer(this,'${esc(o)}','${esc(q[2])}')">${o}</button>`).join("")}</div><div id="fb"></div><div class="hint">💡 <b>Hint:</b> Look for evidence in the clue before choosing.</div>`;startTimer(30)}
function answer(btn,chosen,correct){clearInterval(timer);document.querySelectorAll(".option").forEach(x=>x.disabled=true);let ok=chosen===correct;btn.classList.add(ok?"correct":"wrong");$("fb").className="feedback "+(ok?"good":"bad");$("fb").innerHTML=ok?"✅ Correct!":`❌ Correct answer: <b>${correct}</b>`;if(ok){S.temp+=10; if(S.stage.startsWith("m"))S.score+=10}save();setTimeout(()=>next(ok),650)}
function next(){S.qi++;let arr=S.stage==="pre"||S.stage==="post"?S.arr:S.stage.startsWith("m")?currentMission().qs:null;if(S.qi>=arr.length){if(S.stage==="pre"){S.pre=S.temp;S.temp=0;S.qi=0;S.stage="m1"}else if(S.stage.startsWith("m")&&+S.stage.slice(1)===M.length){S.qi=0;S.stage="plate"}else if(S.stage==="post"){S.post=S.temp;S.temp=0;S.stage="done";record()}else{S.qi=0;S.stage="m"+(+S.stage.slice(1)+1);if(S.stage==="m3"){S.match={done:[],sel:null};S.matchRight=null}}}save();render()}
function renderMatch(){
 let mission=currentMission(),pairs=mission.pairs;
 if(!S.match)S.match={done:[],sel:null};
 if(!S.matchRight)S.matchRight=shuffle(pairs.map(p=>p[1]));
 let doneCount=S.match.done.length;
 $("game").innerHTML=`<div class="gamehead"><div><div class="eyebrow">MENJODOHKAN</div><h2>${mission.title}</h2></div></div><div class="progress"><i style="width:${doneCount/pairs.length*100}%"></i></div><p>Jodohkan kata Bahasa Inggris (kiri) dengan artinya dalam Bahasa Indonesia (kanan). Terjodohkan: ${doneCount} / ${pairs.length}</p><div class="matchgrid"><div class="matchcol">${pairs.map(p=>`<button class="matchitem ${S.match.done.includes(p[0])?"matched":""} ${S.match.sel===p[0]?"selected":""}" ${S.match.done.includes(p[0])?"disabled":""} onclick="matchPick('${esc(p[0])}')">${p[0]}</button>`).join("")}</div><div class="matchcol">${S.matchRight.map(w=>{let doneMatch=pairs.find(p=>p[1]===w&&S.match.done.includes(p[0]));return `<button class="matchitem ${doneMatch?"matched":""}" ${doneMatch?"disabled":""} onclick="matchAnswer('${esc(w)}')">${w}</button>`}).join("")}</div></div><div id="fb"></div><div class="hint">💡 <b>Hint:</b> Pilih dulu kata Bahasa Inggris di kiri, lalu pilih artinya di kanan.</div>`
}
function matchPick(w){if(S.match.done.includes(w))return;S.match.sel=w;save();renderMatch()}
function matchAnswer(w){if(!S.match.sel)return;let mission=currentMission();let correctPair=mission.pairs.find(p=>p[0]===S.match.sel);let ok=correctPair&&correctPair[1]===w;let sel=S.match.sel;if(ok){S.match.done.push(sel);S.score+=10;$("fb").className="feedback good";$("fb").innerHTML=`✅ Correct! <b>${sel}</b> = <b>${w}</b>`}else{$("fb").className="feedback bad";$("fb").innerHTML="❌ Belum tepat, coba lagi."}S.match.sel=null;save();setTimeout(()=>{if(S.match.done.length>=mission.pairs.length){S.qi=0;S.stage="plate";S.matchRight=null;save();render()}else{renderMatch()}},600)}
function renderPlate(){$("game").innerHTML=`<div class="eyebrow">FINAL PROJECT</div><h2>🎨 Healthy Plate Challenge</h2><p>Choose at least <b>3 vegetables</b> and write one short English reason.</p><div class="foodgrid">${VEGETABLES.map(v=>`<button class="food ${S.plate.includes(v[0])?"selected":""}" onclick="food('${v[0]}')"><div class="emoji">${v[2]}</div><b>${v[0]}</b><small>${v[1]}</small></button>`).join("")}</div><div class="plate">${S.plate.map(w=>{let v=VEGETABLES.find(x=>x[0]===w);return `<span style="font-size:42px">${v[2]}</span>`}).join("")||"Your plate is empty."}</div><textarea id="reason" class="textarea" placeholder="Example: I choose spinach because it is nutritious.">${S.reason}</textarea><button class="primary big" onclick="finishPlate()">Submit Healthy Plate</button>`}
function food(w){S.plate.includes(w)?S.plate=S.plate.filter(x=>x!==w):S.plate.push(w);save();renderPlate()}
function finishPlate(){S.reason=$("reason").value.trim();if(S.plate.length<3||!S.reason){alert("Choose at least 3 vegetables and write a reason.");return}S.score+=50;S.qi=0;S.stage="post";S.temp=0;save();render()}
function record(){let r={name:S.name,pre:S.pre,post:S.post,growth:S.post-S.pre,game:S.score,rubric:S.rubric,plate:S.plate,reason:S.reason,date:new Date().toLocaleString("id-ID")};let x=DB.students.find(a=>a.name===S.name);if(x)Object.assign(x,r);else DB.students.push(r);save();if(CLOUD){cloudDB.collection("vq3_students").doc(S.name).set(r).catch(e=>{console.warn("Gagal simpan ke cloud:",e);alert("Skor tersimpan di HP ini, tapi gagal terkirim ke leaderboard online. Cek koneksi internet lalu buka menu Leaderboard untuk mencoba lagi.")})}}
function renderDone(){$("game").innerHTML=`<div class="hero"><div style="font-size:65px">🏆</div><h2>Quest Complete!</h2><p><b>${S.name}</b>, you completed VEGGIE QUEST.</p><div class="stats"><div><b>${S.pre}%</b><span>Pre-test</span></div><div><b>${S.post}%</b><span>Post-test</span></div><div><b>+${S.post-S.pre}%</b><span>Growth</span></div><div><b>${S.score}</b><span>Game Score</span></div></div><div class="doneactions"><button class="secondary" onclick="show('report')">📄 View My Report</button><button class="primary big" onclick="show('leader')">🏁 Finish &amp; See Leaderboard</button></div></div>`}
function drawLeaderboard(a){let sorted=[...a].sort((x,y)=>y.game-x.game);$("leaderboard").innerHTML=sorted.length?sorted.map((x,i)=>`<div class="rank"><div class="medal">${i===0?"🥇":i===1?"🥈":i===2?"🥉":i+1}</div><div><b>${x.name}</b><br><small>Post-test ${x.post}% • Growth ${x.growth>=0?"+":""}${x.growth}%</small></div><strong>${x.game} pts</strong><span>${dpl(x.rubric)} DPL</span><button class="delrow" title="Hapus data ${esc(x.name)}" onclick="deleteStudent('${esc(x.name)}')">🗑️</button></div>`).join(""):"<p>Belum ada data. Selesaikan game sebagai siswa.</p>";let cs=$("cloudStatus");if(cs)cs.textContent=CLOUD?"🟢 Mode Online: leaderboard ini tergabung dari semua HP siswa.":"⚪ Mode Lokal: leaderboard hanya menampilkan data dari HP/browser ini. Lihat menu QR App untuk mengaktifkan mode online."}
function renderLeader(){
 if(CLOUD){
  $("leaderboard").innerHTML="<p>Memuat leaderboard online...</p>";
  if(cloudUnsub)cloudUnsub();
  cloudUnsub=cloudDB.collection("vq3_students").onSnapshot(snap=>{cloudCache=[];snap.forEach(d=>cloudCache.push(d.data()));drawLeaderboard(cloudCache);if($("teacher").classList.contains("active"))renderTeacher()},err=>{console.warn("Gagal memuat leaderboard cloud:",err);$("leaderboard").innerHTML="<p>Gagal memuat leaderboard online. Menampilkan data lokal HP ini saja.</p>";drawLeaderboard(DB.students)})
 }else{drawLeaderboard(DB.students)}
}
function deleteStudent(name){if(!confirm(`Hapus data "${name}" dari leaderboard? Tindakan ini tidak dapat dibatalkan.`))return;DB.students=DB.students.filter(x=>x.name!==name);save();if(CLOUD){cloudDB.collection("vq3_students").doc(name).delete().catch(e=>alert("Gagal hapus data online: "+e.message))}else{renderLeader();renderTeacher()}}
function resetAllData(){if(!confirm("Hapus SEMUA data siswa (leaderboard, dashboard, laporan)? Gunakan ini setelah admin selesai uji coba, sebelum aplikasi dipakai siswa sungguhan."))return;if(!confirm("Konfirmasi sekali lagi: semua data siswa akan dihapus permanen. Lanjutkan?"))return;DB.students=[];save();if(CLOUD){cloudDB.collection("vq3_students").get().then(snap=>{let batch=cloudDB.batch();snap.forEach(d=>batch.delete(d.ref));return batch.commit()}).then(()=>alert("Semua data online berhasil dihapus.")).catch(e=>alert("Gagal hapus data online: "+e.message))}else{renderLeader();renderTeacher()}}
function dpl(r){return r?Math.round(((r.critical+r.collab+r.creative)/12)*100):0}
function renderTeacher(){let a=allStudents();let avg=k=>a.length?Math.round(a.reduce((s,x)=>s+(x[k]||0),0)/a.length):0;$("n").textContent=a.length;$("pre").textContent=avg("pre")+"%";$("post").textContent=avg("post")+"%";$("growth").textContent=avg("growth")+"%";$("rows").innerHTML=a.map((x,i)=>`<tr><td>${i+1}</td><td>${x.name}</td><td>${x.pre}%</td><td>${x.post}%</td><td>${x.growth>=0?"+":""}${x.growth}%</td><td>${x.game}</td><td>${dpl(x.rubric)}%</td><td>Complete</td></tr>`).join("");drawChart(a);populateRubricSelect(a)}
function populateRubricSelect(a){let sel=$("rubricStudent");if(!sel)return;let prev=sel.value;sel.innerHTML=a.length?a.map(x=>`<option value="${hesc(x.name)}">${hesc(x.name)}</option>`).join(""):`<option value="">(Belum ada siswa)</option>`;if(a.some(x=>x.name===prev)){sel.value=prev}else if(a.length){sel.value=a[0].name}loadRubricForSelected()}
function loadRubricForSelected(){let sel=$("rubricStudent");if(!sel)return;let name=sel.value;let x=allStudents().find(a=>a.name===name);let r=(x&&x.rubric)||{critical:1,collab:1,creative:1};$("rc").value=r.critical||1;$("rcv").textContent=r.critical||1;$("rl").value=r.collab||1;$("rlv").textContent=r.collab||1;$("rk").value=r.creative||1;$("rkv").textContent=r.creative||1}
function hesc(s){return String(s).replace(/&/g,"&amp;").replace(/"/g,"&quot;").replace(/</g,"&lt;").replace(/>/g,"&gt;")}
function drawChart(a){let c=$("chart"),ctx=c.getContext("2d");ctx.clearRect(0,0,c.width,c.height);let w=c.width,h=c.height,p=45,max=100;ctx.strokeStyle="#ccd8cc";ctx.beginPath();ctx.moveTo(p,15);ctx.lineTo(p,h-35);ctx.lineTo(w-20,h-35);ctx.stroke();let n=Math.max(a.length,1),bw=Math.min(45,(w-100)/(n*2));a.slice(0,10).forEach((x,i)=>{let X=p+30+i*((w-90)/Math.max(a.slice(0,10).length,1));let hp=(h-55)*(x.pre/100),hq=(h-55)*(x.post/100);ctx.fillStyle="#9dbd9f";ctx.fillRect(X,h-35-hp,bw,hp);ctx.fillStyle="#28713c";ctx.fillRect(X+bw+4,h-35-hq,bw,hq);ctx.fillStyle="#405140";ctx.font="11px Arial";ctx.fillText(x.name.slice(0,9),X,h-15)});ctx.fillStyle="#9dbd9f";ctx.fillRect(w-180,20,12,12);ctx.fillStyle="#28713c";ctx.fillRect(w-180,40,12,12);ctx.fillStyle="#405140";ctx.fillText("Pre",w-160,30);ctx.fillText("Post",w-160,50)}
function renderReport(){let x=allStudents().find(a=>a.name===S.name)||S;let pre=x.pre||0,post=x.post||0,g=(x.growth??post-pre);$("reportBox").innerHTML=`<div class="reportbox"><h2>${x.name}</h2><p><b>Sekolah:</b> MI Nurul Ulum Gumeng • Kelas VI • Bahasa Inggris</p><p><b>Topik:</b> Healthy Vegetables</p><h3>Hasil Belajar</h3><p>Pre-test: <b>${pre}%</b></p><div class="bar"><i style="width:${pre}%"></i></div><p>Post-test: <b>${post}%</b></p><div class="bar"><i style="width:${post}%"></i></div><p>Growth: <b>${g>=0?"+":""}${g}%</b></p><h3>DPL</h3><p>Berpikir kritis: ${x.rubric?.critical||0}/4 • Kolaborasi: ${x.rubric?.collab||0}/4 • Kreatif: ${x.rubric?.creative||0}/4</p><h3>Healthy Plate</h3><p>${(x.plate||[]).join(" • ")}</p><p><b>Alasan siswa:</b> ${x.reason||"-"}</p><h3>Interpretasi</h3><p>Gunakan hasil pre/post sebagai bukti perubahan belajar setelah uji coba. Interpretasi akhir harus disesuaikan dengan data nyata dan kriteria keberhasilan penelitian.</p></div>`}
function saveRubric(){let sel=$("rubricStudent");let name=sel&&sel.value;if(!name){alert("Belum ada siswa yang bisa dinilai. Minta siswa menyelesaikan game terlebih dahulu, lalu buka menu Dashboard ini kembali.");return}let r={critical:+$("rc").value,collab:+$("rl").value,creative:+$("rk").value};let x=DB.students.find(a=>a.name===name);if(x)x.rubric=r;if(S.name===name)S.rubric=r;save();if(CLOUD){cloudDB.collection("vq3_students").doc(name).set({rubric:r},{merge:true}).catch(e=>{console.warn("Gagal update rubrik online:",e);alert("Rubrik tersimpan lokal, tapi gagal terkirim ke server online. Cek koneksi internet lalu coba lagi.")})}renderTeacher();alert(`Rubrik untuk "${name}" tersimpan.`)}
const VAL=["Kesesuaian tujuan pembelajaran","Kebenaran materi dan vocabulary","Kualitas soal MOTS/HOTS","Kejelasan instruksi","Kesesuaian dengan karakteristik siswa","Keterlibatan/interaktivitas","Kualitas desain visual","Keterbacaan di HP/laptop","Konsistensi navigasi","Potensi meningkatkan kemandirian belajar","Potensi mendukung berpikir kritis","Potensi mendukung kolaborasi","Potensi mendukung kreativitas","Kemudahan digunakan guru","Kelayakan digunakan dalam pembelajaran"];
function renderValidation(){$("validationForm").innerHTML=VAL.map((q,i)=>`<div class="formitem">${i+1}. ${q}<select id="v${i}"><option value="1">1</option><option value="2">2</option><option value="3" selected>3</option><option value="4">4</option></select></div>`).join("")}
function saveValidation(){let vals=VAL.map((_,i)=>+$("v"+i).value),avg=(vals.reduce((a,b)=>a+b,0)/vals.length).toFixed(2);DB.validation.push({date:new Date().toLocaleString("id-ID"),values:vals,average:avg});save();$("validationResult").innerHTML=`<div class="reportbox"><b>Rata-rata validasi: ${avg}/4</b><p>Persentase = ${(avg/4*100).toFixed(1)}%. Gunakan hasil ini sebagai data ahli setelah formulir benar-benar diisi oleh validator.</p></div>`}
const INS=["Saya dapat memahami arti vocabulary sayuran dengan bantuan konteks/gambar.","Saya dapat mencari arti kata secara mandiri sebelum bertanya kepada guru.","Saya dapat memilih sayuran berdasarkan alasan yang logis.","Saya dapat menjelaskan alasan memilih makanan yang lebih sehat.","Saya dapat bekerja sama saat menyusun Healthy Plate.","Saya dapat menghasilkan ide kreatif dalam tugas Healthy Plate.","Game membuat saya lebih aktif belajar Bahasa Inggris.","Instruksi game mudah dipahami.","Saya merasa percaya diri menggunakan vocabulary sayuran.","Saya ingin menggunakan media seperti ini lagi."];
function renderInstrument(){$("instrumentBox").innerHTML=INS.map((q,i)=>`<div class="formitem">${i+1}. ${q}<select id="i${i}"><option value="1">1 - sangat tidak setuju</option><option value="2">2 - tidak setuju</option><option value="3">3 - setuju</option><option value="4">4 - sangat setuju</option></select></div>`).join("")}
function saveInstrument(){let vals=INS.map((_,i)=>+$("i"+i).value),avg=(vals.reduce((a,b)=>a+b,0)/vals.length).toFixed(2);DB.instrument.push({name:S.name||"Anonymous",date:new Date().toLocaleString("id-ID"),values:vals,average:avg});save();$("instrumentResult").innerHTML=`<div class="reportbox">Respons tersimpan. Rata-rata: <b>${avg}/4</b>.</div>`}
function makeQR(){let url=$("appUrl").value.trim();$("qrcode").innerHTML="";if(!url){alert("Masukkan URL aplikasi.");return}if(window.QRCode){new QRCode($("qrcode"),{text:url,width:220,height:220})}else{$("qrcode").innerHTML="<p>Library QR tidak tersedia. Buka kembali saat internet aktif atau gunakan generator QR lokal.</p>"}}
function exportCSV(){let rows=[["Nama","Pre","Post","Growth","Game","Critical","Collaboration","Creative","DPL%","Tanggal"],...allStudents().map(x=>[x.name,x.pre,x.post,x.growth,x.game,x.rubric?.critical||0,x.rubric?.collab||0,x.rubric?.creative||0,dpl(x.rubric),x.date])];let csv=rows.map(r=>r.map(v=>`"${String(v??"").replaceAll('"','""')}"`).join(",")).join("\n");let a=document.createElement("a");a.href=URL.createObjectURL(new Blob([csv],{type:"text/csv"}));a.download="VEGGIE_QUEST_v3_rekap.csv";a.click()}
function esc(s){return String(s).replace(/\\/g,"\\\\").replace(/'/g,"\\'")}
save();renderValidation();renderInstrument();renderTeacher();renderLeader();renderMateri();initBgm();
