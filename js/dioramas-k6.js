// Diorama kelas 6: fase-bulan, pewarisan-sifat, listrik
(function(){
window.DIORAMAS=window.DIORAMAS||{};
const DH=window.DH||{W:'viewBox="0 0 800 500"'};
const W=DH.W;

/* ============ FASE BULAN ============ */
// Matahari di kiri; sisi Bulan yang menghadap Matahari (kiri) selalu terang.
const moon=(id,cx,cy,step,extra='')=>`<g id="${id}" ${step?`data-step="${step}"`:''}><circle cx="${cx}" cy="${cy}" r="22" fill="#4a4e69"/><path d="M${cx} ${cy-22} A22 22 0 0 0 ${cx} ${cy+22} Z" fill="#ffe9a8"/>${extra}</g>`;
const phase=(id,cx,type)=>{
  const c=`<circle cx="${cx}" cy="440" r="26" fill="#ffe9a8"/>`;
  if(type==='baru')return `<g id="${id}" data-step="2"><circle cx="${cx}" cy="440" r="26" fill="#2b2f4a" stroke="#8d99ae" stroke-width="2"/></g>`;
  if(type==='sabit')return `<g id="${id}" data-step="3">${c}<circle cx="${cx-14}" cy="440" r="24" fill="#1b1f3b"/></g>`;
  return `<g id="${id}" data-step="3">${c}</g>`;
};
const fase=`<svg ${W}>
<rect width="800" height="500" fill="#1b1f3b"/>
<g fill="#fff" opacity=".7"><circle cx="150" cy="40" r="2"/><circle cx="330" cy="30" r="2"/><circle cx="560" cy="45" r="2"/><circle cx="740" cy="90" r="2"/><circle cx="700" cy="330" r="2"/><circle cx="200" cy="360" r="2"/></g>
<g id="matahari" class="float"><circle cx="50" cy="250" r="60" fill="#ffd23f"/><circle cx="50" cy="250" r="76" fill="#ffd23f" opacity=".3"/></g>
<g stroke="#ffd23f" stroke-width="3" opacity=".5"><line x1="115" y1="200" x2="260" y2="200"/><line x1="125" y1="250" x2="250" y2="250"/><line x1="115" y1="300" x2="260" y2="300"/></g>
<ellipse id="orbit" cx="400" cy="250" rx="130" ry="130" fill="none" stroke="#8d99ae" stroke-width="2" stroke-dasharray="8 8"/>
<g id="bumi"><circle cx="400" cy="250" r="42" fill="#2a9df4"/><path d="M380 235 q15 -15 30 0 q5 20 -15 22 q-18 -4 -15 -22Z" fill="#5fbf6a"/><path d="M405 270 q12 -2 14 10 q-8 8 -16 0Z" fill="#5fbf6a"/></g>
<g id="bulan-orbit" class="float">${moon('bulan-a',308,158,0)}</g>
<g data-step="2" id="bulan-baru">${moon('bulan-b',270,250,0)}<text x="215" y="215" font-size="18" font-weight="700" fill="#fff">Bulan baru 🌑</text></g>
<g data-step="3" id="bulan-purnama">${moon('bulan-c',530,250,0)}<text x="500" y="215" font-size="18" font-weight="700" fill="#fff">Purnama 🌕</text></g>
<g data-step="3" id="bulan-sabit-pos">${moon('bulan-d',400,120,0)}<text x="430" y="115" font-size="18" font-weight="700" fill="#fff">Separuh 🌓</text></g>
<g font-size="16" font-weight="700" fill="#fff"><text x="10" y="345" >Matahari ☀️</text><text x="365" y="315">Bumi 🌍</text></g>
<g data-step="1" id="label-orbit"><text x="470" y="400" font-size="18" font-weight="700" fill="#ffe9a8">Bulan mengitari Bumi ±27 hari ↻</text></g>
<text x="40" y="490" font-size="15" font-weight="700" fill="#fff" data-step="2">Tampak dari Bumi:</text>
${phase('tampak-baru',330,'baru')}${phase('tampak-sabit',420,'sabit')}${phase('tampak-purnama',510,'purnama')}
<g data-step="5" id="gerhana-bulan"><polygon points="440,215 740,170 740,330 440,285" fill="#000" opacity=".55"/><circle cx="530" cy="250" r="22" fill="#b5483a"/><text x="560" y="365" font-size="18" font-weight="700" fill="#ff9a8b">Gerhana bulan 🔴</text></g>
<g data-step="6" id="gerhana-matahari"><polygon points="270,250 360,230 360,270" fill="#000" opacity=".7"/><circle cx="270" cy="250" r="22" fill="#1a1a2e" stroke="#ffd23f" stroke-width="2"/><text x="190" y="305" font-size="18" font-weight="700" fill="#ffd23f">Gerhana matahari 🌘</text></g>
</svg>`;
window.DIORAMAS['fase-bulan']={title:'Fase Bulan & Gerhana',grade:6,icon:'🌙',svg:fase,
steps:[
{title:'Bulan mengitari Bumi',text:'Bulan bergerak mengelilingi Bumi dalam satu lingkaran besar yang disebut orbit. Satu putaran memakan waktu sekitar 27 hari.',fact:'Bulan tidak punya cahaya sendiri. Ia hanya memantulkan cahaya Matahari.',focus:['bulan-orbit','orbit']},
{title:'Bulan baru',text:'Saat Bulan ada di antara Bumi dan Matahari, sisi yang terang menghadap Matahari. Sisi yang menghadap Bumi gelap, jadi Bulan tidak terlihat.',fact:'Separuh Bulan selalu terang, tetapi dari Bumi kita tidak selalu melihatnya.',focus:['bulan-baru','tampak-baru']},
{title:'Sabit sampai purnama',text:'Saat Bulan terus bergerak, kita melihat semakin banyak sisi yang terang: sabit, separuh, lalu purnama saat Bumi ada di tengah.',fact:'Dari bulan baru ke purnama butuh sekitar 15 hari.',focus:['bulan-purnama','tampak-sabit','tampak-purnama']},
{title:'Mengapa bentuknya berubah?',text:'Bentuk Bulan tidak berubah. Yang berubah adalah bagian terang yang kita lihat dari Bumi, karena posisi Bulan terhadap Matahari berubah.',fact:'Satu siklus fase Bulan lamanya sekitar 29,5 hari.',focus:['bulan-sabit-pos','bulan-orbit']},
{title:'Gerhana bulan',text:'Kalau Matahari, Bumi, dan Bulan segaris dan Bumi ada di tengah, bayangan Bumi menutupi Bulan. Terjadi gerhana bulan saat purnama.',fact:'Saat gerhana bulan total, Bulan tampak kemerahan.',focus:['gerhana-bulan','bumi']},
{title:'Gerhana matahari',text:'Kalau Bulan ada di tengah antara Matahari dan Bumi, bayangan Bulan menutupi Matahari. Terjadi gerhana matahari saat bulan baru.',fact:'Jangan menatap gerhana matahari langsung. Mata bisa rusak!',focus:['gerhana-matahari','matahari']}],
quiz:{q:'Kapan terjadi gerhana bulan?',o:['Bumi berada di antara Matahari dan Bulan','Bulan berada di antara Matahari dan Bumi','Matahari berada di antara Bumi dan Bulan'],a:0}};

/* ============ PEWARISAN SIFAT ============ */
const person=(id,x,y,hair,shirt,s,step,label)=>`<g id="${id}" ${step?`data-step="${step}"`:''} transform="translate(${x},${y}) scale(${s})"><rect x="-26" y="30" width="52" height="60" rx="16" fill="${shirt}"/><circle cx="0" cy="0" r="30" fill="#f5cba7"/><path d="M-32 -2 A32 32 0 0 1 32 -2 Q10 -18 -32 -2Z" fill="${hair}"/><circle cx="-10" cy="4" r="3" fill="#222"/><circle cx="10" cy="4" r="3" fill="#222"/><path d="M-8 16 q8 7 16 0" stroke="#a0522d" stroke-width="2" fill="none"/><text y="112" text-anchor="middle" font-size="16" font-weight="700" fill="#2b2d42">${label}</text></g>`;
const cat=(id,x,y,c,s,step,label)=>`<g id="${id}" ${step?`data-step="${step}"`:''} transform="translate(${x},${y}) scale(${s})"><ellipse cx="0" cy="22" rx="34" ry="24" fill="${c}"/><polygon points="-28,-14 -26,-40 -10,-20" fill="${c}"/><polygon points="28,-14 26,-40 10,-20" fill="${c}"/><circle cx="0" cy="-4" r="28" fill="${c}"/><circle cx="-10" cy="-8" r="4" fill="#9be564"/><circle cx="10" cy="-8" r="4" fill="#9be564"/><path d="M-6 4 l6 5 l6 -5Z" fill="#ff8fab"/><text y="66" text-anchor="middle" font-size="14" font-weight="700" fill="#2b2d42">${label}</text></g>`;
const flower=(id,x,y,c,h,step,label)=>`<g id="${id}" ${step?`data-step="${step}"`:''}><rect x="${x-4}" y="${y-h}" width="8" height="${h}" fill="#4caf50"/><ellipse cx="${x-16}" cy="${y-h/2}" rx="14" ry="7" fill="#2d9d4f"/><circle cx="${x}" cy="${y-h-6}" r="18" fill="${c}"/><circle cx="${x}" cy="${y-h-6}" r="7" fill="#ffd23f"/><text x="${x}" y="${y+22}" text-anchor="middle" font-size="14" font-weight="700" fill="#2b2d42">${label}</text></g>`;
const waris=`<svg ${W}>
<rect width="800" height="500" fill="#e8f7ff"/>
<rect y="400" width="800" height="100" fill="#8fd694"/>
<line x1="400" y1="20" x2="400" y2="480" stroke="#b8d8e8" stroke-width="3" stroke-dasharray="6 8"/>
<line x1="20" y1="270" x2="780" y2="270" stroke="#b8d8e8" stroke-width="3" stroke-dasharray="6 8"/>
<text x="30" y="36" font-size="20" font-weight="700" fill="#2b2d42">👨‍👩‍👧 Manusia</text>
<text x="420" y="36" font-size="20" font-weight="700" fill="#2b2d42" data-step="3">🐱 Kucing</text>
<text x="30" y="296" font-size="20" font-weight="700" fill="#2b2d42" data-step="4">🌺 Tanaman</text>
<text x="420" y="296" font-size="20" font-weight="700" fill="#2b2d42" data-step="5">🩹 Tidak diwariskan</text>
${person('ayah',90,100,'#1a1a1a','#2a9df4',1,1,'Ayah')}
${person('ibu',230,100,'#3b2314','#ff8fab',1,1,'Ibu')}
<g data-step="1" id="tanda-plus"><text x="150" y="110" font-size="40" font-weight="700" fill="#ef476f">+</text></g>
<g data-step="2" id="panah-anak"><path d="M165 200 q-5 45 0 55" stroke="#2b2d42" stroke-width="4" fill="none"/></g>
${person('anak',320,100,'#1a1a1a','#ffd23f',.85,2,'Anak')}
<g data-step="2" id="teks-anak"><text x="30" y="250" font-size="15" font-weight="700" fill="#ef476f">Rambut hitam Ayah turun ke Anak ➜</text></g>
${cat('kucing-ayah',480,100,'#222',.9,3,'Induk hitam')}
${cat('kucing-ibu',590,100,'#f4a259',.9,3,'Induk oranye')}
${cat('anak-kucing1',700,115,'#222',.7,3,'Anak hitam')}
${cat('anak-kucing2',700,205,'#f4a259',.55,3,'Anak oranye')}
${flower('bunga-induk',70,400,'#e63946',90,4,'Induk merah')}
${flower('bunga-anak1',190,400,'#e63946',90,4,'Anak merah')}
${flower('bunga-anak2',300,400,'#e63946',90,4,'Anak merah')}
<g data-step="5" id="bukan-sifat"><rect x="420" y="320" width="350" height="140" rx="16" fill="#fff" stroke="#ef476f" stroke-width="3"/><text x="440" y="355" font-size="18" font-weight="700" fill="#2b2d42">🩹 Bekas luka</text><text x="440" y="385" font-size="18" font-weight="700" fill="#2b2d42">🚲 Bisa naik sepeda</text><text x="440" y="415" font-size="18" font-weight="700" fill="#2b2d42">✂️ Rambut dipotong</text><text x="440" y="445" font-size="15" fill="#ef476f" font-weight="700">tidak diturunkan ke anak</text></g>
</svg>`;
window.DIORAMAS['pewarisan-sifat']={title:'Pewarisan Sifat',grade:6,icon:'🧬',svg:waris,
steps:[
{title:'Orang tua punya ciri',text:'Ayah dan Ibu punya ciri tubuh, seperti warna rambut, bentuk wajah, dan warna kulit. Ciri ini disebut sifat.',fact:'Sifat dibawa oleh bahan penyimpan keterangan di dalam tubuh yang bernama gen.',focus:['ayah','ibu']},
{title:'Anak mirip orang tua',text:'Sifat orang tua bisa diturunkan kepada anaknya. Anak ini berambut hitam seperti Ayahnya. Ini disebut pewarisan sifat.',fact:'Anak mendapat gen dari Ayah dan dari Ibu, jadi bisa mirip keduanya.',focus:['anak','teks-anak']},
{title:'Pada kucing',text:'Kucing juga mewariskan sifat. Induk hitam dan induk oranye bisa punya anak hitam atau oranye.',fact:'Anak tidak selalu persis sama dengan salah satu induknya.',focus:['anak-kucing1','anak-kucing2']},
{title:'Pada tanaman',text:'Bunga merah menghasilkan biji. Biji itu tumbuh menjadi bunga yang juga berwarna merah dan batangnya setinggi induknya.',fact:'Petani memilih biji dari tanaman terbaik agar sifat bagus diturunkan.',focus:['bunga-induk','bunga-anak1','bunga-anak2']},
{title:'Yang tidak diwariskan',text:'Tidak semua hal diturunkan. Bekas luka, kepandaian naik sepeda, atau rambut yang dipotong hanya didapat dari kejadian dalam hidup.',fact:'Sifat yang diwariskan sudah ada sejak lahir.',focus:['bukan-sifat']}],
quiz:{q:'Manakah sifat yang diwariskan dari orang tua?',o:['Warna rambut','Bisa naik sepeda','Bekas luka di lutut'],a:0}};

/* ============ LISTRIK ============ */
const bulb=(id,x,y,glowStep,offStep)=>`<g id="${id}"><circle cx="${x}" cy="${y}" r="44" fill="#ffd23f" opacity=".45" data-step="${glowStep}" class="glow-${id}"/><circle cx="${x}" cy="${y}" r="26" fill="#d9dde3" stroke="#555" stroke-width="3"/><circle cx="${x}" cy="${y}" r="26" fill="#ffe14d" stroke="#555" stroke-width="3" data-step="${glowStep}"/>${offStep?`<circle cx="${x}" cy="${y}" r="26" fill="#d9dde3" stroke="#555" stroke-width="3" data-step="${offStep}"/><text x="${x-12}" y="${y+10}" font-size="28" data-step="${offStep}">❌</text>`:''}<path d="M${x-8} ${y+6} l5 -8 l3 8 l3 -8 l5 8" stroke="#555" stroke-width="2" fill="none"/></g>`;
const batt=(id,x,y)=>`<g id="${id}"><rect x="${x-24}" y="${y-30}" width="48" height="60" rx="6" fill="#444"/><rect x="${x-24}" y="${y-30}" width="48" height="22" rx="6" fill="#ef476f"/><rect x="${x-10}" y="${y-38}" width="20" height="8" fill="#888"/><text x="${x-9}" y="${y+22}" font-size="20" font-weight="700" fill="#fff">🔋</text></g>`;
const sw=(id,x,y,closedStep)=>`<g id="${id}"><circle cx="${x}" cy="${y}" r="6" fill="#222"/><circle cx="${x+80}" cy="${y}" r="6" fill="#222"/><line x1="${x}" y1="${y}" x2="${x+70}" y2="${y-34}" stroke="#222" stroke-width="7" stroke-linecap="round"/><g data-step="${closedStep}"><rect x="${x-12}" y="${y-44}" width="105" height="40" fill="#fff7e6"/><line x1="${x}" y1="${y}" x2="${x+80}" y2="${y}" stroke="#2f9e44" stroke-width="7" stroke-linecap="round"/><circle cx="${x}" cy="${y}" r="6" fill="#222"/><circle cx="${x+80}" cy="${y}" r="6" fill="#222"/></g></g>`;
const lis=`<svg ${W}>
<rect width="800" height="500" fill="#fff7e6"/>
<line x1="20" y1="245" x2="780" y2="245" stroke="#e8d5b0" stroke-width="3" stroke-dasharray="6 8"/>
<text x="300" y="30" font-size="20" font-weight="700" fill="#2b2d42">Rangkaian SERI</text>
<text x="300" y="262" font-size="20" font-weight="700" fill="#2b2d42">Rangkaian PARALEL</text>
<g stroke="#b5651d" stroke-width="5" fill="none" stroke-linecap="round" id="kabel">
<path d="M80 110 V60 H190 M270 60 H404 M456 60 H574 M626 60 H720 V220 H80 V170"/>
<path d="M80 340 V300 H190 M270 300 H720 M80 400 V470 H720 M450 300 V349 M450 401 V470 M620 300 V349 M620 401 V470"/></g>
${batt('baterai-seri',80,140)}${batt('baterai-paralel',80,370)}
${sw('saklar-seri',190,60,2)}
${sw('saklar-paralel',190,300,4)}
${bulb('lampu-a',430,60,2,3)}${bulb('lampu-b',600,60,2,3)}
${bulb('lampu-c',450,375,4,0)}
${bulb('lampu-d',620,375,4,5)}
<text x="320" y="120" font-size="16" font-weight="700" fill="#2b2d42" data-step="2">satu jalur untuk arus ➜</text>
<text x="480" y="470" font-size="0"></text>
<g data-step="4" id="label-cabang"><text x="660" y="360" font-size="15" font-weight="700" fill="#2f9e44">2 jalur</text><text x="660" y="380" font-size="15" font-weight="700" fill="#2f9e44">cabang</text></g>
<g data-step="3" id="label-putus"><text x="300" y="150" font-size="17" font-weight="700" fill="#ef476f">Satu lampu putus, semua mati!</text></g>
<g data-step="5" id="label-tetap"><text x="260" y="450" font-size="17" font-weight="700" fill="#2f9e44">Lampu lain tetap menyala</text></g>
</svg>`;
window.DIORAMAS['listrik']={title:'Rangkaian Listrik Seri & Paralel',grade:6,icon:'💡',svg:lis,
steps:[
{title:'Komponen listrik',text:'Rangkaian listrik punya baterai (sumber listrik), kabel, saklar, dan lampu. Saklar masih terbuka, jadi lampu belum menyala.',fact:'Listrik hanya mengalir kalau jalurnya tertutup, tanpa celah.',focus:['baterai-seri','saklar-seri','lampu-a']},
{title:'Rangkaian seri menyala',text:'Saklar ditutup, jalurnya tersambung, dan arus mengalir. Pada rangkaian seri, lampu dipasang berderet dalam satu jalur.',fact:'Semakin banyak lampu seri, cahaya tiap lampu makin redup.',focus:['saklar-seri','lampu-a','lampu-b']},
{title:'Seri: satu putus, semua mati',text:'Kalau satu lampu seri putus, jalurnya terputus. Arus berhenti dan lampu lainnya ikut mati.',fact:'Lampu hias pohon Natal zaman dulu begini: satu rusak, semua padam.',focus:['lampu-a','lampu-b','label-putus']},
{title:'Rangkaian paralel',text:'Pada rangkaian paralel, lampu dipasang pada jalur cabang yang berbeda. Saklar ditutup dan kedua lampu menyala terang.',fact:'Listrik di rumah kita memakai rangkaian paralel.',focus:['saklar-paralel','lampu-c','lampu-d','label-cabang']},
{title:'Paralel: lampu lain tetap nyala',text:'Kalau satu lampu paralel putus, arus tetap mengalir lewat cabang yang lain. Lampu yang satunya tetap menyala.',fact:'Karena itulah rumah kita aman: satu lampu rusak, lampu lain tetap hidup.',focus:['lampu-d','lampu-c','label-tetap']}],
quiz:{q:'Pada rangkaian paralel, satu lampu putus. Apa yang terjadi pada lampu lain?',o:['Tetap menyala','Ikut mati','Menjadi lebih redup lalu mati'],a:0}};
})();
