// Diorama kelas 5: pernapasan-darah, kalor
(function(){
window.DIORAMAS=window.DIORAMAS||{};
const W='viewBox="0 0 800 500"';
const sun=(window.DH&&window.DH.sun)||((x,y,r=40)=>`<g id="sun"><circle cx="${x}" cy="${y}" r="${r}" fill="#ffd23f"/></g>`);

window.DIORAMAS['pernapasan-darah']={title:'Pernapasan & Peredaran Darah',grade:5,icon:'🫁',
svg:`<svg ${W}>
<rect width="800" height="500" fill="#fff4ec"/>
<g id="pd-body"><circle cx="150" cy="70" r="45" fill="#ffd9b8" stroke="#e0a370" stroke-width="3"/><rect x="125" y="110" width="50" height="35" fill="#ffd9b8"/><path d="M60 150 Q150 125 240 150 L260 480 L40 480Z" fill="#ffe8d4" stroke="#e0a370" stroke-width="3"/><text x="150" y="82" font-size="30" text-anchor="middle">🙂</text></g>
<g id="pd-hidung" data-step="1"><ellipse cx="150" cy="72" rx="13" ry="9" fill="#ff9aa2" opacity=".0"/><path d="M150 95 V150" stroke="#74b9ff" stroke-width="5" stroke-dasharray="6 5" class="float"/><text x="200" y="60" font-size="18" font-weight="700" fill="#2b2d42">Hidung 👃</text></g>
<g id="pd-tenggorokan" data-step="2"><rect x="142" y="130" width="16" height="70" rx="6" fill="#a0c4ff" stroke="#4a7fd4" stroke-width="2"/><path d="M150 200 L110 235 M150 200 L190 235" stroke="#4a7fd4" stroke-width="8" stroke-linecap="round" fill="none"/></g>
<g id="pd-paru" data-step="3"><path d="M105 225 Q60 240 70 320 Q80 360 130 345 Q140 300 125 240Z" fill="#ff8fa3" stroke="#c9485b" stroke-width="3"/><path d="M195 225 Q240 240 230 320 Q220 360 170 345 Q160 300 175 240Z" fill="#ff8fa3" stroke="#c9485b" stroke-width="3"/></g>
<g id="pd-jantung" data-step="5" class="float"><path d="M150 330 C120 305 110 345 150 380 C190 345 180 305 150 330Z" fill="#e63946" stroke="#9d0208" stroke-width="3"/><text x="150" y="420" font-size="16" font-weight="700" text-anchor="middle" fill="#9d0208">Jantung ❤️</text></g>
<g id="pd-darah" data-step="5" fill="none" stroke-width="5" stroke-linecap="round"><path d="M135 380 Q60 420 60 470" stroke="#e63946"/><path d="M165 380 Q240 420 240 470" stroke="#e63946"/><path d="M70 470 Q150 495 230 470" stroke="#4361ee" stroke-dasharray="8 6"/></g>
<line x1="270" y1="30" x2="270" y2="480" stroke="#e0a370" stroke-dasharray="6 6"/>
<g data-step="1"><text x="530" y="40" font-size="20" font-weight="800" text-anchor="middle" fill="#2b2d42">Udara masuk ke paru-paru</text></g>
<g id="pd-alveolus" data-step="4"><circle cx="530" cy="180" r="95" fill="#ffc2cd" stroke="#c9485b" stroke-width="3"/><circle cx="530" cy="180" r="60" fill="#fff" stroke="#c9485b" stroke-width="2"/><text x="530" y="187" font-size="18" font-weight="700" text-anchor="middle" fill="#c9485b">Alveolus</text><text x="530" y="300" font-size="15" text-anchor="middle" fill="#2b2d42">(kantong udara kecil di paru-paru)</text></g>
<g id="pd-o2" data-step="6" class="float"><text x="400" y="150" font-size="22" font-weight="800" fill="#1d70d6">O₂ →</text><path d="M440 170 L480 190" stroke="#1d70d6" stroke-width="4"/><text x="400" y="185" font-size="14" fill="#1d70d6">oksigen masuk ke darah</text></g>
<g id="pd-co2" data-step="6" class="float"><text x="640" y="150" font-size="22" font-weight="800" fill="#6d6875">← CO₂</text><text x="620" y="185" font-size="14" fill="#6d6875">karbon dioksida keluar</text></g>
<g id="pd-kapiler" data-step="5"><path d="M330 400 Q430 330 530 330 Q640 330 740 400" fill="none" stroke="#e63946" stroke-width="12" stroke-linecap="round"/><text x="535" y="365" font-size="15" font-weight="700" text-anchor="middle" fill="#9d0208">Pembuluh darah ➜ ke seluruh tubuh 💪</text></g>
<g data-step="6"><rect x="330" y="430" width="420" height="44" rx="12" fill="#fff" stroke="#e0a370"/><text x="540" y="458" font-size="16" font-weight="700" text-anchor="middle" fill="#2b2d42">Dihirup: O₂ banyak · Dihembus: CO₂ banyak 😮‍💨</text></g>
</svg>`,
steps:[
{title:'Udara masuk lewat hidung',text:'Saat menarik napas, udara masuk lewat hidung. Rambut halus di hidung menyaring debu.',fact:'Hidung juga menghangatkan dan melembapkan udara yang masuk.',focus:['pd-hidung']},
{title:'Lewat tenggorokan',text:'Udara mengalir turun lewat tenggorokan (batang tenggorok) lalu bercabang menuju dua paru-paru.',fact:'Tenggorokan dilindungi cincin tulang rawan supaya tidak mudah menutup.',focus:['pd-tenggorokan']},
{title:'Tiba di paru-paru',text:'Paru-paru mengembang saat kita menarik napas dan mengempis saat menghembuskan napas.',fact:'Manusia bernapas sekitar 15–20 kali setiap menit saat istirahat.',focus:['pd-paru']},
{title:'Alveolus: tempat pertukaran',text:'Di ujung saluran napas ada ribuan kantong udara kecil bernama alveolus. Dindingnya sangat tipis dan dikelilingi pembuluh darah halus.',fact:'Paru-paru manusia memiliki ratusan juta alveolus.',focus:['pd-alveolus']},
{title:'Jantung memompa darah',text:'Jantung memompa darah ke paru-paru untuk mengambil oksigen, lalu mengalirkannya ke seluruh tubuh lewat pembuluh darah.',fact:'Jantung berdetak sekitar 70–100 kali per menit pada anak-anak dan orang dewasa saat istirahat.',focus:['pd-jantung','pd-darah','pd-kapiler']},
{title:'Pertukaran O₂ dan CO₂',text:'Di alveolus, oksigen (O₂) pindah ke darah. Karbon dioksida (CO₂) sisa tubuh pindah dari darah ke alveolus lalu dihembuskan keluar.',fact:'Oksigen dipakai tubuh untuk mengubah makanan menjadi tenaga.',focus:['pd-o2','pd-co2']}],
quiz:{q:'Gas apa yang pindah dari alveolus ke dalam darah?',o:['Oksigen','Karbon dioksida','Uap air saja'],a:0}};

window.DIORAMAS['kalor']={title:'Perpindahan Kalor',grade:5,icon:'🔥',
svg:`<svg ${W}>
<rect width="800" height="500" fill="#e8f6ff"/>
<rect y="400" width="800" height="100" fill="#c9a66b"/>
<g id="kl-sun-g">${sun(700,80,45)}</g>
<g id="kl-radiasi" data-step="5" stroke="#ff9f1c" stroke-width="5" stroke-linecap="round" class="float"><line x1="660" y1="130" x2="590" y2="230"/><line x1="700" y1="140" x2="680" y2="260"/><line x1="735" y1="130" x2="780" y2="240"/><text x="560" y="270" font-size="18" font-weight="800" fill="#d9480f" stroke="none">Radiasi ☀️</text></g>
<g id="kl-orang" data-step="6"><text x="690" y="350" font-size="60">🧍</text><text x="610" y="390" font-size="15" font-weight="700" fill="#d9480f">Terasa hangat tanpa menyentuh!</text></g>
<g id="kl-api"><rect x="40" y="380" width="170" height="20" rx="6" fill="#6c757d"/><text x="125" y="375" font-size="40" text-anchor="middle" class="float">🔥</text></g>
<g id="kl-sendok"><rect x="70" y="330" width="230" height="14" rx="7" fill="#adb5bd" stroke="#6c757d" stroke-width="2"/><ellipse cx="320" cy="337" rx="28" ry="16" fill="#adb5bd" stroke="#6c757d" stroke-width="2"/><rect x="70" y="330" width="230" height="14" rx="7" fill="#ff6b35" opacity="0" data-step="2"/></g>
<g id="kl-konduksi" data-step="2"><rect x="70" y="330" width="60" height="14" rx="7" fill="#e63946"/><rect x="130" y="330" width="60" height="14" fill="#ff7b3a"/><rect x="190" y="330" width="60" height="14" fill="#ffb347"/><rect x="250" y="330" width="50" height="14" fill="#ffd9a0"/><text x="190" y="305" font-size="18" font-weight="800" text-anchor="middle" fill="#d9480f">Konduksi ➜ ➜ ➜</text></g>
<g id="kl-panci" data-step="3"><path d="M400 250 H590 L575 395 H415Z" fill="#ced4da" stroke="#6c757d" stroke-width="4"/><path d="M412 290 H578 L572 388 H420Z" fill="#74c0fc"/><circle cx="450" cy="360" r="8" fill="#fff" opacity=".7" class="float"/><circle cx="500" cy="340" r="10" fill="#fff" opacity=".7" class="float"/><circle cx="545" cy="365" r="7" fill="#fff" opacity=".7" class="float"/><text x="495" y="235" font-size="30" text-anchor="middle">🍲</text></g>
<g id="kl-konveksi" data-step="4" fill="none" stroke="#e03131" stroke-width="5" stroke-linecap="round"><path d="M450 370 V310 Q450 295 475 295"/><path d="M540 370 V310 Q540 295 515 295" /><path d="M495 295 V365" stroke="#1971c2"/><text x="495" y="275" font-size="17" font-weight="800" text-anchor="middle" fill="#2b2d42" stroke="none">Konveksi 🔄</text></g>
<text x="40" y="450" font-size="18" font-weight="700" fill="#2b2d42" data-step="1">Kalor = energi panas yang berpindah dari benda panas ke benda dingin 🌡️</text>
</svg>`,
steps:[
{title:'Apa itu kalor?',text:'Kalor adalah energi panas. Kalor selalu pindah dari benda yang panas ke benda yang lebih dingin. Ada tiga cara perpindahannya.',fact:'Benda terasa dingin karena kalor tubuhmu pindah ke benda itu.',focus:['kl-api','kl-sun-g']},
{title:'1. Konduksi',text:'Ujung sendok dipanaskan api. Panasnya merambat lewat sendok sampai ke ujung lain tanpa sendoknya berpindah. Ini terjadi pada benda padat.',fact:'Logam adalah penghantar panas yang baik (konduktor). Kayu dan plastik tidak baik (isolator).',focus:['kl-konduksi','kl-sendok']},
{title:'Air dipanaskan',text:'Sekarang kita memanaskan air di dalam panci. Air di dasar panci lebih dulu menjadi panas.',fact:'Air mendidih pada suhu 100 °C di permukaan laut.',focus:['kl-panci']},
{title:'2. Konveksi',text:'Air panas menjadi ringan lalu naik, air dingin yang berat turun. Perpindahan panas yang ikut membawa zat (air atau udara) ini disebut konveksi.',fact:'Konveksi juga membuat angin laut dan angin darat.',focus:['kl-konveksi']},
{title:'3. Radiasi',text:'Matahari memancarkan panas lewat ruang hampa tanpa zat perantara. Perpindahan panas seperti ini disebut radiasi.',fact:'Panas Matahari sampai ke Bumi dalam sekitar 8 menit.',focus:['kl-radiasi','kl-sun-g']},
{title:'Ringkasan',text:'Konduksi: lewat benda padat. Konveksi: bersama aliran air atau udara. Radiasi: tanpa perantara. Kita bisa merasakan hangat Matahari tanpa menyentuhnya.',fact:'Baju berwarna gelap menyerap radiasi lebih banyak, jadi terasa lebih panas.',focus:['kl-orang']}],
quiz:{q:'Panas Matahari sampai ke Bumi dengan cara...',o:['Konduksi','Konveksi','Radiasi'],a:2}};
})();
