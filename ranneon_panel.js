(function(){
let c=document.getElementById('RaNeonPanel');
c.innerHTML=`
<div class="video-bg">
  <video autoplay muted loop playsinline>
    <source src="https://cdn.coverr.co/videos/coverr-lightning-storm-1234/1080p.mp4" type="video/mp4">
  </video>
  <div class="overlay"></div>
</div>
<div class="container">
  <h2>⚡ RaNeon MERNİS Paneli</h2>
  <input id="ad" placeholder="Ad">
  <input id="soyad" placeholder="Soyad (isteğe bağlı)">
  <input id="dogum" placeholder="Doğum Yılı" type="number">
  <input id="anne" placeholder="Anne Adı">
  <button id="sorgulaBtn">⚡ Sorgula</button>
  <audio id="bip" src="https://cdn.pixabay.com/download/audio/2021/09/20/audio_b9b6b9b6b9.mp3?filename=beep-1-100722.mp3"></audio>
  <div class="loader"><div></div><div></div><div></div></div>
  <div id="results"></div>
</div>`;

let s=document.createElement("style");
s.innerHTML=`
@import url('https://fonts.googleapis.com/css2?family=Poppins:wght@400;600&display=swap');
*{font-family:'Poppins',sans-serif;box-sizing:border-box;margin:0;padding:0;}
body{margin:0;overflow-x:hidden;background:#000;}
.video-bg video{position:fixed;top:0;left:0;width:100%;height:100%;object-fit:cover;z-index:-2;}
.overlay{position:fixed;top:0;left:0;width:100%;height:100%;background:rgba(0,0,30,0.6);z-index:-1;}
.container{text-align:center;background:rgba(0,0,0,0.65);border:2px solid gold;border-radius:20px;padding:25px;max-width:520px;margin:80px auto;color:gold;box-shadow:0 0 35px rgba(0,191,255,0.7);}
h2{text-shadow:0 0 15px #00bfff,0 0 25px gold;animation:glow 2s infinite alternate;font-size:1.5rem;margin-bottom:10px;}
@keyframes glow{from{text-shadow:0 0 10px gold;}to{text-shadow:0 0 25px #00bfff,0 0 40px gold;}}
input{width:90%;padding:12px;margin:6px 0;border-radius:8px;border:1px solid #333;background:#111;color:gold;transition:0.3s;font-size:1rem;}
input:focus{border-color:#00bfff;box-shadow:0 0 12px #00bfff;outline:none;}
button{padding:14px 28px;margin-top:10px;border:none;border-radius:10px;background:linear-gradient(90deg,#00bfff,gold);color:#000;font-weight:700;font-size:1rem;cursor:pointer;box-shadow:0 0 15px #00bfff;transition:0.4s;position:relative;overflow:hidden;}
button::after{content:'';position:absolute;top:50%;left:50%;width:0;height:0;background:rgba(0,191,255,0.5);border-radius:50%;transform:translate(-50%,-50%);transition:width .4s,height .4s,opacity .6s;}
button:active::after{width:200%;height:200%;opacity:0;}
button:hover{transform:scale(1.08);box-shadow:0 0 25px #00bfff;}
.loader{margin-top:15px;display:none;}
.loader div{width:14px;height:14px;background:#00bfff;border-radius:50%;display:inline-block;animation:pulse 1s infinite alternate;}
.loader div:nth-child(2){animation-delay:0.2s;} .loader div:nth-child(3){animation-delay:0.4s;}
@keyframes pulse{from{opacity:.3;transform:scale(1);}to{opacity:1;transform:scale(1.5);}}
table{width:100%;border-collapse:collapse;margin-top:15px;color:gold;text-align:left;animation:fadeIn 1s;font-size:0.9rem;}
th,td{border:1px solid gold;padding:8px;}
.map{margin-top:15px;height:180px;border-radius:10px;background:radial-gradient(circle,#00bfff 6px,transparent 8px),#000;background-repeat:no-repeat;background-position:center;animation:mapPulse 1.5s infinite alternate;}
@keyframes fadeIn{from{opacity:0;}to{opacity:1;}}
@keyframes mapPulse{from{box-shadow:0 0 10px #00bfff;}to{box-shadow:0 0 25px gold;}}
.searchFilter{margin:10px 0;width:95%;padding:8px;border-radius:8px;border:1px solid #00bfff;background:#111;color:gold;}
@media(max-width:600px){
  .container{width:90%;margin:40px auto;padding:20px;}
  h2{font-size:1.2rem;}
  input,button{font-size:0.9rem;}
  table{font-size:0.8rem;}
}
`;
document.head.appendChild(s);

let sahte=[
{ad:"Ahmet",soyad:"Yılmaz",dogum:1990,anne:"Fatma",sehir:"İstanbul"},
{ad:"Ayşe",soyad:"Demir",dogum:1985,anne:"Emine",sehir:"Ankara"},
{ad:"Mehmet",soyad:"Kaya",dogum:1998,anne:"Hatice",sehir:"İzmir"},
{ad:"Elif",soyad:"Şahin",dogum:1992,anne:"Meryem",sehir:"Bursa"},
{ad:"Ali",soyad:"Çelik",dogum:1980,anne:"Ayten",sehir:"Adana"}
];

function rastgeleSehir(){let s=["İstanbul","Ankara","İzmir","Bursa","Antalya","Trabzon","Konya"];return s[Math.floor(Math.random()*s.length)];}
function filtreSonuc(q){document.querySelectorAll(".satir").forEach(r=>{r.style.display=r.innerText.toLowerCase().includes(q.toLowerCase())?"":"none";});}

function sorgula(){
document.getElementById("bip").play();
let ad=document.getElementById("ad").value.toLowerCase(),
soyad=document.getElementById("soyad").value.toLowerCase(),
dogum=document.getElementById("dogum").value,
anne=document.getElementById("anne").value.toLowerCase(),
loader=document.querySelector(".loader"),
res=document.getElementById("results");
res.innerHTML="";loader.style.display="block";
setTimeout(()=>{
loader.style.display="none";
let f=sahte.filter(p=>(!ad||p.ad.toLowerCase().includes(ad))&&(!soyad||p.soyad.toLowerCase().includes(soyad))&&(!dogum||p.dogum==dogum)&&(!anne||p.anne.toLowerCase().includes(anne)));
if(!f.length){res.innerHTML="<p class='neonPulse'>❌ Sonuç bulunamadı.</p>";return;}
let html="<input type='text' class='searchFilter' placeholder='Sonuçlarda ara...' onkeyup='("+filtreSonuc.toString()+")(this.value)'>";
html+="<table><tr><th>Ad</th><th>Soyad</th><th>Doğum</th><th>Anne</th><th>Şehir</th></tr>";
f.forEach(p=>html+=`<tr class='satir'><td>${p.ad}</td><td>${p.soyad}</td><td>${p.dogum}</td><td>${p.anne}</td><td>${p.sehir}</td></tr>`);
html+="</table><div class='map'></div><p>📍 Konum: "+rastgeleSehir()+"</p>";
res.innerHTML=html;
},1500);
}
document.getElementById("sorgulaBtn").addEventListener("click",sorgula);
})();
