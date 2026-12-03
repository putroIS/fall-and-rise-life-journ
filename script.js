const $ = id => document.getElementById(id);
const stage = $("stage"), stickman = $("stickman");
const startBtn = $("startBtn"), restartBtn = $("restartBtn");
let running = false, timer = null, soundOn = false, audioCtx = null;
let step = 0;

const scenes = [
 {chapter:"BAB 01 · LANGKAH PERTAMA",eyebrow:"SEBUAH PERJALANAN HIDUP",title:"Terus berjalan,<br><em>meski belum tahu arah.</em>",body:"Ada hari ketika semuanya terasa mungkin. Ada hari ketika satu langkah saja terasa begitu berat. Tapi perjalanan ini belum selesai.",caption:"SEMUA PERJALANAN DIMULAI DARI SATU LANGKAH",sub:"Dia belum tahu apa yang menunggunya di depan.",thought:"Aku harus mulai melangkah.",left:"18%",progress:5,walk:true},
 {chapter:"BAB 02 · MENCARI PELUANG",title:"Mencari satu pintu<br><em>yang mau terbuka.</em>",body:"Ia mengetuk banyak pintu. Membawa harapan, pengalaman, dan keberanian untuk mencoba lagi.",caption:"SETIAP PINTU ADALAH KEMUNGKINAN",sub:"Satu lamaran dikirim. Lalu satu lagi.",thought:"Semoga kali ini berhasil.",left:"32%",progress:17,walk:true,job:true},
 {chapter:"BAB 03 · PENOLAKAN",title:"Terkadang jawaban<br><em>yang datang adalah tidak.</em>",body:"Pesan singkat itu datang. Belum lolos. Harapan yang tadi dibawa terasa jatuh bersama langkahnya.",caption:"MOHON MAAF, ANDA BELUM LOLOS",sub:"Ia diam. Kecewa. Mencoba memahami.",thought:"Apa yang kurang dari diriku?",left:"38%",progress:28,fall:true,reject:true},
 {chapter:"BAB 04 · JATUH",title:"Jalan yang terlihat mudah<br><em>ternyata menyimpan lubang.</em>",body:"Ia kembali berjalan, tetapi kali ini terperosok. Tidak semua luka terlihat oleh orang lain.",caption:"ADA JATUH YANG TAK DIDENGAR SIAPA PUN",sub:"Untuk sesaat, ia hanya bisa terdiam.",thought:"Rasanya ingin berhenti...",left:"51%",progress:40,hole:true,down:true},
 {chapter:"BAB 05 · HUJAN PANJANG",title:"Saat dunia terasa<br><em>tidak berpihak.</em>",body:"Hujan turun. Jalan semakin berat. Ia tidak punya banyak hal, hanya tas di punggung dan alasan untuk bertahan.",caption:"TIDAK SEMUA HARI ADALAH HARI BAIK",sub:"Ia tetap melangkah, meski perlahan.",thought:"Bertahan dulu. Satu hari lagi.",left:"56%",progress:52,storm:true,rain:true,walk:true},
 {chapter:"BAB 06 · JALAN BUNTU",title:"Sudah berusaha,<br><em>tetapi jalan tertutup lagi.</em>",body:"Kesempatan lain gagal. Rencana berubah. Ia mulai bertanya apakah dirinya sedang berjalan ke arah yang benar.",caption:"JALAN BUNTU BUKAN AKHIR DARI SEMUA JALAN",sub:"Ia berhenti, menarik napas, lalu mencari arah lain.",thought:"Mungkin aku perlu mencoba cara berbeda.",left:"66%",progress:65,barrier:true,walk:false},
 {chapter:"BAB 07 · MENEMUKAN DIRI",title:"Di tengah perjalanan,<br><em>ia belajar mengenal dirinya.</em>",body:"Ia mulai mengerti: nilai dirinya tidak ditentukan oleh satu penolakan, satu pekerjaan, atau satu kegagalan.",caption:"PERLAHAN, IA MENEMUKAN KEMBALI DIRINYA",sub:"Bukan menjadi orang lain. Menjadi dirinya yang lebih kuat.",thought:"Aku masih punya sesuatu untuk diperjuangkan.",left:"73%",progress:78,night:true,walk:true},
 {chapter:"BAB 08 · BANGKIT",title:"Luka tetap ada,<br><em>tetapi langkah kembali tegak.</em>",body:"Ia mungkin belum sampai. Belum mendapatkan semua yang diinginkan. Namun hari ini, ia memilih untuk tidak menyerah.",caption:"BANGKIT BUKAN BERARTI TAK PERNAH TERLUKA",sub:"Ia berjalan lagi, membawa pelajaran dari setiap jatuh.",thought:"Aku belum selesai.",left:"83%",progress:91,walk:true},
 {chapter:"BAB 09 · TERUS BERJALAN",title:"Ini bukan akhir.<br><em>Ini baru perjalanan.</em>",body:"Mungkin esok ada rintangan baru. Mungkin ada pintu yang kembali tertutup. Tetapi ia tahu satu hal: selama masih mau melangkah, kisahnya belum berakhir.",caption:"JATUH BOLEH. MENYERAH BUKAN SATU-SATUNYA PILIHAN.",sub:"Terus berjalan. Temukan jalanmu sendiri.",thought:"Suatu hari, semua ini akan berarti.",left:"88%",progress:100,ending:true,walk:false}
];

function showScene(index){
 const s=scenes[index]; step=index;
 $("chapter").textContent=s.chapter;
 $("eyebrow").textContent=s.eyebrow||"SEBUAH PERJALANAN HIDUP";
 $("storyTitle").innerHTML=s.title;
 $("storyBody").textContent=s.body;
 $("sceneTitle").textContent=s.caption;
 $("sceneText").textContent=s.sub;
 $("thought").textContent=s.thought;
 $("thought").classList.add("show");
 stickman.style.left=s.left;
 $("progressFill").style.width=s.progress+"%";
 $("progressText").textContent=s.progress+"%";
 stage.classList.toggle("storm",!!s.storm);
 stage.classList.toggle("night",!!s.night);
 $("rain").classList.toggle("show",!!s.rain);
 $("hole").style.display=s.hole?"block":"none";
 $("barrier").style.display=s.barrier?"block":"none";
 $("hill").style.display=index===1?"block":"none";
 $("jobSign").style.display=s.job?"block":"none";
 $("rejection").style.display=s.reject?"block":"none";
 $("briefcase").style.display=s.reject?"block":"none";
 $("lightAtEnd").style.display=s.ending?"block":"none";
 stickman.classList.remove("fall","down","climb","walking");
 if(s.fall) stickman.classList.add("fall");
 if(s.down) stickman.classList.add("down");
 if(s.walk) stickman.classList.add("walking");
 if(s.barrier) stickman.classList.add("climb");
 if(s.ending){$("sun").style.background="#fff0bc";$("sun").style.boxShadow="0 0 90px 35px #fff0bc88"}
 else {$("sun").style.background="";$("sun").style.boxShadow=""}
 startBtn.innerHTML=index===scenes.length-1?'Ulangi perjalanan <span>↻</span>':'Lanjutkan cerita <span>↗</span>';
}

function pause(ms){return new Promise(resolve=>timer=setTimeout(resolve,ms))}
async function run(){
 if(running)return;
 if(step===scenes.length-1){reset();return}
 running=true;startBtn.disabled=true;
 while(step<scenes.length-1 && running){
   await pause(4200);
   if(!running)break;
   showScene(step+1);
   if(soundOn) beep(step===2||step===3?180:280,.12);
 }
 running=false;startBtn.disabled=false;
}
function reset(){
 running=false;clearTimeout(timer);step=0;
 stickman.classList.remove("fall","down","climb","walking");
 showScene(0);startBtn.disabled=false;
}
startBtn.addEventListener("click",()=>{if(!running)run()});
restartBtn.addEventListener("click",reset);
$("soundBtn").addEventListener("click",()=>{
 soundOn=!soundOn;$("soundLabel").textContent="Suara: "+(soundOn?"Aktif":"Mati");
 if(soundOn){beep(440,.12);$("soundBtn").style.borderColor="#f0bd70"}
 else $("soundBtn").style.borderColor="";
});
function beep(freq,duration){
 try{
  audioCtx=audioCtx||new (window.AudioContext||window.webkitAudioContext)();
  const osc=audioCtx.createOscillator(),gain=audioCtx.createGain();
  osc.type="sine";osc.frequency.value=freq;gain.gain.setValueAtTime(.035,audioCtx.currentTime);
  gain.gain.exponentialRampToValueAtTime(.001,audioCtx.currentTime+duration);
  osc.connect(gain);gain.connect(audioCtx.destination);osc.start();osc.stop(audioCtx.currentTime+duration);
 }catch(e){}
}
showScene(0);
