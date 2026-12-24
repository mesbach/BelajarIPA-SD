// Diorama kelas 1: Panca Indra, Bagian Tubuh, Makhluk Hidup, Cuaca
(function(){
window.DIORAMAS=window.DIORAMAS||{};
const H=window.DH||{W:'viewBox="0 0 800 500"'};
const W=H.W;
const T=(x,y,s,step,fs=22,extra='')=>`<text x="${x}" y="${y}" font-size="${fs}" font-weight="700" fill="#2b2d42" ${step?`data-step="${step}"`:''} ${extra}>${s}</text>`;

// ===== PANCA INDRA =====
window.DIORAMAS['panca-indra']={title:'Panca Indra',grade:1,icon:'👀',
svg:`<svg ${W}>
<rect width="800" height="500" fill="#fff3d6"/>
<circle cx="400" cy="250" r="150" fill="#ffd8b1" stroke="#e0a370" stroke-width="5"/>
<path d="M255 215 Q400 60 545 215 Q500 120 400 115 Q300 120 255 215Z" fill="#5a3825"/>
<g id="ear"><ellipse cx="250" cy="260" rx="20" ry="35" fill="#ffc79a" stroke="#e0a370" stroke-width="4"/><ellipse cx="550" cy="260" rx="20" ry="35" fill="#ffc79a" stroke="#e0a370" stroke-width="4"/></g>
<g id="eye"><ellipse cx="350" cy="225" rx="28" ry="20" fill="#fff" stroke="#2b2d42" stroke-width="3"/><circle cx="350" cy="225" r="11" fill="#3a86ff"/><circle cx="350" cy="225" r="5" fill="#000"/><ellipse cx="450" cy="225" rx="28" ry="20" fill="#fff" stroke="#2b2d42" stroke-width="3"/><circle cx="450" cy="225" r="11" fill="#3a86ff"/><circle cx="450" cy="225" r="5" fill="#000"/></g>
<g id="nose"><path d="M400 245 Q380 295 400 300 Q420 295 400 245Z" fill="#f2a679" stroke="#e0a370" stroke-width="3"/></g>
<g id="tongue"><path d="M350 335 Q400 375 450 335 Q400 345 350 335Z" fill="#c1121f"/><path d="M380 345 Q400 395 420 345Z" fill="#ff758f" stroke="#c1121f" stroke-width="3"/></g>
<g class="float"><text x="330" y="95" font-size="40">👁️</text><text x="395" y="95" font-size="22" font-weight="700" fill="#2b2d42">Mata: melihat</text></g>
<g data-step="1" class="float"><text x="80" y="200" font-size="40">👂</text>${T(40,250,'Telinga: mendengar',1,20)}<text x="100" y="290" font-size="32" data-step="1">🎵</text></g>
<g data-step="2" class="float"><text x="610" y="170" font-size="40">🌸</text>${T(590,215,'Hidung: mencium',2,20)}</g>
<g data-step="3" class="float"><text x="600" y="400" font-size="40">🍎</text>${T(560,445,'Lidah: mengecap',3,20)}</g>
<g data-step="4" class="float"><text x="80" y="400" font-size="48">🤚</text><text x="150" y="400" font-size="36">🧊</text>${T(50,445,'Kulit: meraba',4,20)}</g>
</svg>`,
steps:[
{title:'Aku punya mata',text:'Mata untuk melihat. Dengan mata, aku bisa melihat warna, bunga, dan teman-temanku.',fact:'Kita berkedip supaya mata tetap basah dan bersih.',focus:['eye']},
{title:'Aku punya telinga',text:'Telinga untuk mendengar. Aku bisa mendengar suara ibu guru dan nyanyian merdu.',fact:'Telinga juga membantu tubuh kita tetap seimbang.',focus:['ear']},
{title:'Aku punya hidung',text:'Hidung untuk mencium bau. Bunga itu harum, sampah itu bau.',fact:'Hidung juga dipakai untuk bernapas.',focus:['nose']},
{title:'Aku punya lidah',text:'Lidah untuk mengecap rasa. Ada rasa manis, asam, asin, dan pahit.',fact:'Lidah punya bintik-bintik kecil untuk merasakan rasa.',focus:['tongue']},
{title:'Aku punya kulit',text:'Kulit untuk meraba. Aku tahu es itu dingin dan api itu panas.',fact:'Kulit adalah bagian tubuh yang paling luas. Ia menutupi seluruh tubuh kita.',focus:['eye']}],
quiz:{q:'Alat indra apa yang dipakai untuk mendengar?',o:['Mata','Telinga','Hidung'],a:1}};

// ===== BAGIAN TUBUH =====
window.DIORAMAS['bagian-tubuh']={title:'Bagian Tubuhku',grade:1,icon:'🧍',
svg:`<svg ${W}>
<rect width="800" height="500" fill="#e3f6ff"/><rect y="440" width="800" height="60" fill="#8fd68f"/>
<g id="head"><circle cx="400" cy="100" r="55" fill="#ffd8b1" stroke="#e0a370" stroke-width="4"/><path d="M345 90 Q400 20 455 90 Q400 55 345 90Z" fill="#5a3825"/><circle cx="380" cy="100" r="6" fill="#2b2d42"/><circle cx="420" cy="100" r="6" fill="#2b2d42"/><path d="M380 125 Q400 142 420 125" stroke="#c1121f" stroke-width="4" fill="none"/></g>
<rect x="365" y="150" width="70" height="170" rx="25" fill="#3a86ff"/>
<g id="arm"><rect x="285" y="160" width="28" height="140" rx="14" fill="#ffd8b1" stroke="#e0a370" stroke-width="3"/><rect x="487" y="160" width="28" height="140" rx="14" fill="#ffd8b1" stroke="#e0a370" stroke-width="3"/><circle cx="299" cy="310" r="18" fill="#ffd8b1" stroke="#e0a370" stroke-width="3"/><circle cx="501" cy="310" r="18" fill="#ffd8b1" stroke="#e0a370" stroke-width="3"/></g>
<rect x="313" y="165" width="55" height="22" fill="#3a86ff"/><rect x="432" y="165" width="55" height="22" fill="#3a86ff"/>
<g id="leg"><rect x="365" y="315" width="32" height="115" rx="14" fill="#ffd8b1" stroke="#e0a370" stroke-width="3"/><rect x="403" y="315" width="32" height="115" rx="14" fill="#ffd8b1" stroke="#e0a370" stroke-width="3"/><ellipse cx="372" cy="435" rx="28" ry="12" fill="#e63946"/><ellipse cx="428" cy="435" rx="28" ry="12" fill="#e63946"/></g>
<g data-step="1" class="float">${T(520,80,'Kepala 🧠',1)}${T(520,110,'untuk berpikir',1,18)}</g>
<g data-step="2" class="float">${T(40,230,'Tangan 🤲',2)}${T(40,260,'untuk memegang',2,18)}</g>
<g data-step="3" class="float">${T(560,400,'Kaki 🦶',3)}${T(560,430,'untuk berjalan',3,18)}</g>
<g data-step="4" class="float">${T(560,220,'Badan ❤️',4)}${T(560,250,'ada jantung',4,18)}</g>
</svg>`,
steps:[
{title:'Ini tubuhku',text:'Tubuhku punya banyak bagian. Setiap bagian punya tugas masing-masing.',fact:'Tubuh orang dewasa punya 206 tulang.',focus:['head']},
{title:'Kepala',text:'Di dalam kepala ada otak. Otak membuat kita bisa berpikir dan belajar. Di kepala ada mata, hidung, dan mulut.',fact:'Otak mengatur seluruh tubuh kita.',focus:['head']},
{title:'Tangan',text:'Tangan dipakai untuk memegang, menulis, dan makan. Jangan lupa cuci tangan ya!',fact:'Satu tangan punya lima jari.',focus:['arm']},
{title:'Kaki',text:'Kaki dipakai untuk berjalan, berlari, dan menendang bola.',fact:'Berolahraga membuat kaki kuat dan sehat.',focus:['leg']},
{title:'Badan',text:'Di dalam badan ada jantung dan paru-paru. Jantung memompa darah, paru-paru membantu bernapas.',fact:'Jantung berdetak terus, siang dan malam.',focus:['head']}],
quiz:{q:'Bagian tubuh apa yang dipakai untuk berjalan?',o:['Kaki','Tangan','Kepala'],a:0}};

// ===== MAKHLUK HIDUP =====
window.DIORAMAS['makhluk-hidup']={title:'Makhluk Hidup dan Benda Mati',grade:1,icon:'🌱',
svg:`<svg ${W}>
<rect width="800" height="500" fill="#d6f1ff"/><rect y="380" width="800" height="120" fill="#7ccf7c"/>
<g id="kucing"><text x="120" y="350" font-size="90">🐱</text></g>
<g id="tanaman"><text x="300" y="350" font-size="90">🌱</text></g>
<g id="batu"><text x="520" y="350" font-size="90">🪨</text></g>
<g id="mobil"><text x="660" y="350" font-size="90">🚗</text></g>
${T(100,410,'Kucing',0,22)}${T(285,410,'Tanaman',0,22)}${T(520,410,'Batu',0,22)}${T(665,410,'Mobil',0,22)}
<g data-step="1" class="float" id="napas"><text x="150" y="130" font-size="44">💨</text>${T(60,180,'Bernapas',1)}</g>
<g data-step="2" class="float" id="makan"><text x="130" y="280" font-size="40">🍖</text><text x="330" y="280" font-size="40">💧</text>${T(60,225,'Makan dan minum',2,18)}</g>
<g data-step="3" id="tumbuh"><text x="320" y="170" font-size="44" class="float">🌳</text>${T(290,120,'Tumbuh',3)}</g>
<g data-step="4" id="gerak" class="float"><text x="40" y="60" font-size="36">🏃</text>${T(90,60,'Bergerak',4)}</g>
<g data-step="4" id="mati"><text x="530" y="150" font-size="44">❌</text><text x="670" y="150" font-size="44">❌</text>${T(500,100,'Benda mati: tidak bernapas',4,18)}</g>
</svg>`,
steps:[
{title:'Ada yang hidup, ada yang mati',text:'Kucing dan tanaman adalah makhluk hidup. Batu dan mobil adalah benda mati.',fact:'Tumbuhan juga makhluk hidup, walau tidak berjalan.',focus:['kucing','tanaman']},
{title:'Makhluk hidup bernapas',text:'Hewan, manusia, dan tumbuhan bernapas. Kita butuh udara supaya hidup.',fact:'Ikan bernapas di dalam air dengan insang.',focus:['napas']},
{title:'Makhluk hidup makan dan minum',text:'Kucing makan dan minum supaya kuat. Tanaman butuh air dan sinar matahari.',fact:'Tanaman membuat makanannya sendiri.',focus:['makan']},
{title:'Makhluk hidup tumbuh',text:'Bayi menjadi besar. Biji kecil menjadi pohon tinggi. Itu namanya tumbuh.',fact:'Pohon bisa tumbuh sampai puluhan tahun.',focus:['tumbuh']},
{title:'Bergerak dan benda mati',text:'Makhluk hidup bisa bergerak sendiri. Batu dan mobil tidak bernapas, tidak makan, dan tidak tumbuh. Mobil jalan karena didorong mesin dan dikemudikan orang.',fact:'Tanaman juga bergerak pelan, daunnya menghadap matahari.',focus:['gerak','mati']}],
quiz:{q:'Mana yang merupakan makhluk hidup?',o:['Batu','Mobil','Kucing'],a:2}};

// ===== CUACA =====
const rain=(x0)=>[0,1,2,3,4,5].map(i=>{const x=x0+i*34;return `<line x1="${x}" y1="${200+i%2*25}" x2="${x-6}" y2="${222+i%2*25}"/><line x1="${x+15}" y1="${270+i%2*20}" x2="${x+9}" y2="${292+i%2*20}"/>`}).join('');
window.DIORAMAS['cuaca']={title:'Cuaca',grade:1,icon:'⛅',
svg:`<svg ${W}>
<rect width="800" height="500" fill="#bde6ff"/>
<g id="matahari" class="float"><circle cx="110" cy="90" r="45" fill="#ffd23f"/><circle cx="110" cy="90" r="58" fill="#ffd23f" opacity=".3"/></g>
<g id="berawan" data-step="1" class="drift"><g transform="translate(300,130) scale(1.4)"><ellipse rx="50" ry="22" fill="#e9ecef"/><ellipse cx="-25" cy="-14" rx="28" ry="22" fill="#e9ecef"/><ellipse cx="20" cy="-18" rx="32" ry="24" fill="#e9ecef"/></g><g transform="translate(520,190)"><ellipse rx="50" ry="22" fill="#e9ecef"/><ellipse cx="-25" cy="-14" rx="28" ry="22" fill="#e9ecef"/><ellipse cx="20" cy="-18" rx="32" ry="24" fill="#e9ecef"/></g></g>
<g id="awan-hujan" data-step="2"><g transform="translate(380,150) scale(1.8)"><ellipse rx="50" ry="22" fill="#7d8597"/><ellipse cx="-25" cy="-14" rx="28" ry="22" fill="#7d8597"/><ellipse cx="20" cy="-18" rx="32" ry="24" fill="#7d8597"/></g></g>
<g id="hujan" data-step="2" stroke="#2a9df4" stroke-width="5" stroke-linecap="round" class="rain">${rain(300)}</g>
<rect id="langit-malam" data-step="3" width="800" height="400" fill="#1b2a5c"/>
<g id="bulan" data-step="3" class="float"><circle cx="680" cy="90" r="40" fill="#fff6c9"/><circle cx="662" cy="80" r="36" fill="#1b2a5c"/><text x="520" y="70" font-size="26">⭐</text><text x="590" y="130" font-size="20">⭐</text><text x="450" y="120" font-size="20">⭐</text></g>
<rect y="380" width="800" height="120" fill="#5fbf6a"/>
<g id="anak"><text x="90" y="440" font-size="60">🧒</text></g>
<g id="payung" data-step="4"><text x="170" y="440" font-size="60">☂️</text></g>
<g>${T(180,50,'Cuaca cerah ☀️',0,24)}</g>
<g data-step="1">${T(380,50,'Berawan ☁️',1,24,'fill="#2b2d42"')}</g>
<g data-step="2">${T(560,300,'Hujan 🌧️',2,24)}</g>
<g data-step="3">${T(250,300,'Malam hari 🌙',3,24,'fill="#fff"')}</g>
</svg>`,
steps:[
{title:'Siang yang cerah',text:'Pada siang hari ada Matahari. Langit biru dan terang. Cuacanya cerah.',fact:'Matahari memberi kita cahaya dan panas.',focus:['matahari']},
{title:'Cuaca berawan',text:'Kadang langit tertutup awan putih. Cuacanya berawan.',fact:'Awan bergerak karena ditiup angin.',focus:['berawan']},
{title:'Cuaca hujan',text:'Awan gelap menurunkan hujan. Pakai payung supaya tidak basah.',fact:'Hujan membuat tanaman tumbuh subur.',focus:['awan-hujan','hujan']},
{title:'Malam hari',text:'Pada malam hari langit gelap. Kita bisa melihat Bulan dan bintang.',fact:'Malam terjadi karena tempat kita membelakangi Matahari.',focus:['bulan']},
{title:'Cuaca berubah-ubah',text:'Cuaca bisa cerah, berawan, atau hujan. Siapkan payung dan pakai baju yang sesuai ya!',fact:'Orang yang meramal cuaca disebut ahli cuaca.',focus:['payung','anak']}],
quiz:{q:'Cuaca apa ketika langit gelap dan turun air dari awan?',o:['Cerah','Hujan','Siang'],a:1}};
})();
