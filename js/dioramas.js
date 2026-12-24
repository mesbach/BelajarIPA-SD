// Diorama interaktif berbasis SVG. Elemen dengan data-step="n" muncul mulai langkah ke-n.
// Setiap step: {title, text, fact, focus:[id elemen yang berdenyut]}
(function(){
const W='viewBox="0 0 800 500"';
const sun=(x,y,r=40)=>`<g id="sun" class="float"><circle cx="${x}" cy="${y}" r="${r}" fill="#ffd23f"/><circle cx="${x}" cy="${y}" r="${r+12}" fill="#ffd23f" opacity=".3"/></g>`;
const cloud=(x,y,s=1,id='')=>`<g ${id?`id="${id}"`:''} transform="translate(${x},${y}) scale(${s})"><ellipse cx="0" cy="0" rx="50" ry="22" fill="#fff"/><ellipse cx="-25" cy="-14" rx="28" ry="22" fill="#fff"/><ellipse cx="20" cy="-18" rx="32" ry="24" fill="#fff"/></g>`;
const tree=(x,y,s=1)=>`<g transform="translate(${x},${y}) scale(${s})" class="sway"><rect x="-6" y="-40" width="12" height="40" fill="#8d5524"/><circle cx="0" cy="-60" r="32" fill="#2d9d4f"/><circle cx="-20" cy="-45" r="22" fill="#3fb865"/><circle cx="20" cy="-45" r="22" fill="#3fb865"/></g>`;

const D={};

D['siklus-air']={title:'Siklus Air',grade:5,icon:'💧',
svg:`<svg ${W}>
<rect width="800" height="500" fill="#bde6ff"/>
${sun(90,80)}
<polygon points="430,330 560,120 690,330" fill="#8d99ae"/><polygon points="540,150 560,120 580,150 570,160 550,160" fill="#fff"/>
<rect y="320" width="800" height="180" fill="#5fbf6a"/>
<path d="M0 400 Q200 370 330 420 L330 500 L0 500Z" fill="#2a9df4" id="sea"/>
<path d="M560 330 Q600 400 520 420 Q430 440 340 430" stroke="#2a9df4" stroke-width="14" fill="none" data-step="4" id="river"/>
${tree(480,340,.8)}${tree(660,350,.9)}${tree(740,345,.7)}
<g data-step="1" id="vapor" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" class="float"><path d="M80 380 q-12 -25 0 -50 t0 -50"/><path d="M150 385 q-12 -25 0 -50 t0 -50"/><path d="M220 385 q-12 -25 0 -50 t0 -50"/></g>
<g data-step="2" id="cloud" class="drift">${cloud(330,140,1.5)}${cloud(450,100,1.1)}</g>
<g data-step="3" id="rain" stroke="#2a9df4" stroke-width="4" stroke-linecap="round" class="rain">${[330,360,390,420,450].map((x,i)=>`<line x1="${x}" y1="${190+i%2*20}" x2="${x-6}" y2="${210+i%2*20}"/><line x1="${x+15}" y1="${240+i%2*15}" x2="${x+9}" y2="${260+i%2*15}"/>`).join('')}</g>
<g font-size="20" font-weight="700" fill="#2b2d42"><text x="40" y="440" data-step="1">Penguapan ☀️</text><text x="560" y="90" data-step="2">Pengembunan ☁️</text><text x="270" y="300" data-step="3">Hujan 🌧️</text><text x="480" y="470" data-step="4">Aliran air 🏞️</text></g>
</svg>`,
steps:[
{title:'Air selalu berputar',text:'Air di laut, sungai, dan danau tidak habis. Ia berputar terus dari bumi ke langit lalu kembali lagi.',fact:'Air yang kamu minum mungkin sudah berputar jutaan tahun!',focus:['sea']},
{title:'1. Penguapan',text:'Matahari memanaskan air laut. Air berubah menjadi uap air yang naik ke udara.',fact:'Uap air tidak bisa kita lihat, lho.',focus:['sun','vapor']},
{title:'2. Pengembunan',text:'Di udara yang dingin, uap air berubah menjadi titik-titik air kecil. Titik air berkumpul menjadi awan.',fact:'Awan terbuat dari miliaran tetes air kecil.',focus:['cloud']},
{title:'3. Hujan',text:'Awan yang sudah berat menjatuhkan air ke bumi sebagai hujan (presipitasi).',fact:'Di pegunungan yang sangat dingin, hujan bisa menjadi salju.',focus:['rain']},
{title:'4. Kembali ke laut',text:'Air hujan mengalir lewat sungai dan tanah menuju laut. Lalu siklus mulai lagi!',fact:'Hutan membantu menyimpan air hujan di dalam tanah.',focus:['river']}],
quiz:{q:'Apa yang membuat air laut menguap?',o:['Panas Matahari','Angin malam','Cahaya Bulan'],a:0}};

D['fotosintesis']={title:'Fotosintesis',grade:4,icon:'🌿',
svg:`<svg ${W}>
<rect width="800" height="500" fill="#d6f1ff"/>${sun(90,80)}
<rect y="360" width="800" height="140" fill="#8d5524"/><rect y="360" width="800" height="14" fill="#5fbf6a"/>
<g id="plant"><rect x="390" y="190" width="22" height="175" fill="#4caf50"/>
<ellipse cx="340" cy="230" rx="62" ry="28" fill="#2d9d4f" transform="rotate(-20 340 230)" id="leafL"/><ellipse cx="465" cy="250" rx="62" ry="28" fill="#2d9d4f" transform="rotate(20 465 250)" id="leafR"/>
<circle cx="400" cy="170" r="22" fill="#ff8fab"/><circle cx="400" cy="170" r="9" fill="#ffd23f"/>
<g stroke="#a0522d" stroke-width="7" fill="none" stroke-linecap="round" id="roots"><path d="M400 365 q-30 40 -80 60"/><path d="M400 365 q0 50 10 100"/><path d="M400 365 q40 40 90 60"/></g></g>
<g data-step="1" id="light" stroke="#ffd23f" stroke-width="6" stroke-linecap="round" class="float"><line x1="150" y1="130" x2="300" y2="210"/><line x1="140" y1="160" x2="290" y2="250"/></g>
<g data-step="2" id="water" fill="#2a9df4" class="float"><circle cx="250" cy="440" r="9"/><circle cx="300" cy="420" r="9"/><path d="M335 425 l0 -40" stroke="#2a9df4" stroke-width="5"/><text x="150" y="470" font-size="20" font-weight="700" fill="#fff">Air 💧</text></g>
<g data-step="3" id="co2" class="float"><circle cx="560" cy="200" r="16" fill="#8d99ae"/><circle cx="590" cy="180" r="16" fill="#8d99ae"/><text x="535" y="165" font-size="20" font-weight="700" fill="#2b2d42">CO₂ dari udara</text></g>
<g data-step="4" id="o2" class="float"><circle cx="650" cy="300" r="20" fill="#ff6b6b"/><text x="636" y="306" font-size="16" font-weight="700" fill="#fff">O₂</text><text x="590" y="350" font-size="19" font-weight="700" fill="#2b2d42">Oksigen untuk kita 😮‍💨</text></g>
<g data-step="5" id="sugar"><text x="405" y="310" font-size="34">🍬</text><text x="440" y="320" font-size="19" font-weight="700" fill="#2b2d42">Gula = makanan</text></g>
</svg>`,
steps:[
{title:'Tumbuhan membuat makanan sendiri',text:'Hewan mencari makan. Tumbuhan tidak perlu — daun hijaunya adalah "dapur" tempat membuat makanan.',fact:'Warna hijau daun berasal dari zat klorofil.',focus:['plant']},
{title:'Bahan 1: Cahaya Matahari',text:'Daun menangkap cahaya Matahari. Cahaya ini adalah tenaga untuk memasak.',fact:'Tanaman di tempat gelap menjadi pucat dan layu.',focus:['light']},
{title:'Bahan 2: Air',text:'Akar menyerap air dari tanah, lalu air naik lewat batang menuju daun.',fact:'Akar juga membuat tumbuhan berdiri kuat.',focus:['roots','water']},
{title:'Bahan 3: Karbon dioksida',text:'Daun menghirup gas karbon dioksida (CO₂) dari udara melalui lubang kecil bernama stomata.',fact:'Stomata sangat kecil, hanya terlihat dengan mikroskop.',focus:['co2']},
{title:'Hasil 1: Oksigen',text:'Daun melepaskan oksigen (O₂). Gas inilah yang kita hirup untuk bernapas!',fact:'Itulah mengapa menanam pohon membuat udara segar.',focus:['o2']},
{title:'Hasil 2: Gula',text:'Daun mengubah air, CO₂, dan cahaya menjadi gula sebagai makanan, lalu mengalirkannya ke seluruh tubuh tumbuhan.',fact:'Buah yang manis berisi gula dari fotosintesis.',focus:['sugar']}],
quiz:{q:'Gas apa yang dilepaskan tumbuhan saat fotosintesis?',o:['Karbon dioksida','Oksigen','Asap'],a:1}};

D['rantai-makanan']={title:'Rantai Makanan',grade:5,icon:'🦊',
svg:`<svg ${W}>
<rect width="800" height="500" fill="#cdeffd"/><rect y="330" width="800" height="170" fill="#6cc070"/><rect y="440" width="800" height="60" fill="#8d5524"/>
<g font-size="64" text-anchor="middle">
<text x="90" y="400" id="grass">🌱</text>
<text x="240" y="400" data-step="1" id="hopper">🦗</text>
<text x="390" y="400" data-step="2" id="frog">🐸</text>
<text x="540" y="400" data-step="3" id="snake">🐍</text>
<text x="690" y="250" data-step="4" id="eagle" class="float">🦅</text>
<text x="400" y="490" data-step="5" id="fungi" font-size="48">🍄🪱</text></g>
<g font-size="34" fill="#2b2d42" text-anchor="middle" font-weight="700">
<text x="165" y="385" data-step="1">➡</text><text x="315" y="385" data-step="2">➡</text><text x="465" y="385" data-step="3">➡</text><text x="615" y="330" data-step="4">↗</text></g>
<g font-size="17" font-weight="700" fill="#2b2d42" text-anchor="middle">
<text x="90" y="425">Produsen</text><text x="240" y="425" data-step="1">Konsumen I</text><text x="390" y="425" data-step="2">Konsumen II</text><text x="540" y="425" data-step="3">Konsumen III</text><text x="690" y="285" data-step="4">Konsumen puncak</text><text x="400" y="430" data-step="5">Pengurai</text></g>
</svg>`,
steps:[
{title:'Produsen: pembuat makanan',text:'Rumput adalah produsen. Ia membuat makanan sendiri dari cahaya Matahari. Semua makhluk lain bergantung padanya.',fact:'Tanda panah ➡ artinya "dimakan oleh".',focus:['grass']},
{title:'Belalang makan rumput',text:'Belalang memakan rumput. Hewan pemakan tumbuhan disebut herbivora.',fact:'Satu belalang bisa makan daun seberat tubuhnya setiap hari.',focus:['hopper']},
{title:'Katak makan belalang',text:'Katak memakan belalang. Hewan pemakan hewan disebut karnivora.',fact:'Katak menangkap mangsa dengan lidah yang lengket.',focus:['frog']},
{title:'Ular makan katak',text:'Ular memangsa katak. Jumlah ular lebih sedikit daripada katak.',fact:'Makin ke atas rantai, jumlah hewannya makin sedikit.',focus:['snake']},
{title:'Elang memangsa ular',text:'Elang adalah konsumen puncak, tidak ada pemangsa alami di atasnya.',fact:'Jika semua ular hilang, jumlah katak akan melonjak dan rantai makanan terganggu.',focus:['eagle']},
{title:'Pengurai: tukang daur ulang',text:'Jamur dan cacing menguraikan hewan dan daun yang mati menjadi tanah subur. Tanah itu dipakai rumput untuk tumbuh lagi.',fact:'Tanpa pengurai, bumi penuh bangkai dan daun mati.',focus:['fungi']}],
quiz:{q:'Rumput di dalam rantai makanan disebut…',o:['Konsumen','Produsen','Pengurai'],a:1}};

const planets=[['Merkurius',50,5,'#b0a8a0',3],['Venus',75,8,'#e8b96b',4.5],['Bumi',100,9,'#2a9df4',6],['Mars',125,7,'#e5533d',8],['Jupiter',160,20,'#d9a066',14],['Saturnus',200,17,'#ead59a',20],['Uranus',230,12,'#8fe3e8',28],['Neptunus',255,12,'#3f6fe0',36]];
D['tata-surya']={title:'Tata Surya',grade:6,icon:'🪐',
svg:`<svg ${W}>
<rect width="800" height="500" fill="#0b1026"/>
${Array.from({length:50},(_, i)=>`<circle cx="${(i*137)%800}" cy="${(i*89)%500}" r="${i%3?1:1.8}" fill="#fff" opacity=".7"/>`).join('')}
<g id="sun"><circle cx="400" cy="250" r="30" fill="#ffd23f" class="pulse"/><circle cx="400" cy="250" r="42" fill="#ffd23f" opacity=".25"/></g>
${planets.map((p,i)=>`<g data-step="${i<4?1:2}" id="p${i}"><circle cx="400" cy="250" r="${p[1]}" fill="none" stroke="#fff" stroke-opacity=".15"/><g class="orbit" style="animation-duration:${p[4]*2}s"><circle cx="${400+p[1]}" cy="250" r="${p[2]}" fill="${p[3]}"/>${p[0]==='Saturnus'?`<ellipse cx="${400+p[1]}" cy="250" rx="26" ry="5" fill="none" stroke="#c9b27a" stroke-width="3"/>`:''}</g></g>`).join('')}
<g data-step="3" id="earthlab" font-size="17" font-weight="700" fill="#fff"><text x="470" y="225">🌍 Bumi: tempat kita tinggal</text></g>
<g data-step="4" id="belt"><circle cx="400" cy="250" r="142" fill="none" stroke="#9aa5b1" stroke-width="5" stroke-dasharray="2 7"/><text x="520" y="120" font-size="16" font-weight="700" fill="#cbd5e1">Sabuk asteroid</text></g>
</svg>`,
steps:[
{title:'Matahari: pusat tata surya',text:'Matahari adalah bintang yang sangat besar dan panas. Semua planet mengelilinginya.',fact:'Bumi bisa muat sekitar 1,3 juta kali di dalam Matahari!',focus:['sun']},
{title:'Planet dalam (berbatu)',text:'Merkurius, Venus, Bumi, dan Mars paling dekat dengan Matahari. Permukaannya berbatu.',fact:'Merkurius paling dekat sehingga satu tahunnya hanya 88 hari.',focus:['p0','p1','p2','p3']},
{title:'Planet luar (raksasa)',text:'Jupiter, Saturnus, Uranus, dan Neptunus sangat besar. Sebagian besar tersusun dari gas dan es.',fact:'Jupiter cukup besar untuk memuat 1.300 Bumi.',focus:['p4','p5','p6','p7']},
{title:'Bumi, rumah kita',text:'Bumi berjarak pas dari Matahari: tidak terlalu panas dan tidak terlalu dingin, sehingga ada air cair dan kehidupan.',fact:'Bumi berevolusi mengelilingi Matahari satu kali dalam 365 hari = 1 tahun.',focus:['p2','earthlab']},
{title:'Sabuk asteroid',text:'Di antara Mars dan Jupiter ada banyak batu angkasa kecil yang disebut asteroid.',fact:'Urutan planet: Merkurius, Venus, Bumi, Mars, Jupiter, Saturnus, Uranus, Neptunus.',focus:['belt']}],
quiz:{q:'Planet manakah yang kita tinggali?',o:['Mars','Bumi','Venus'],a:1}};

window.DIORAMAS=Object.assign(window.DIORAMAS||{},D);
window.DH={W,sun,cloud,tree};
})();
