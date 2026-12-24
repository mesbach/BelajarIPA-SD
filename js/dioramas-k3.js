// Diorama Kelas 3: gaya-gerak, energi, habitat, lingkungan
(function(){
window.DIORAMAS=window.DIORAMAS||{};
const W='viewBox="0 0 800 500"';
const T=(x,y,s,t,step,extra='')=>`<text x="${x}" y="${y}" font-size="${s}" font-weight="700" fill="#2b2d42" ${step?`data-step="${step}"`:''} ${extra}>${t}</text>`;
const kid=(x,y,id,step)=>`<g ${id?`id="${id}"`:''} ${step?`data-step="${step}"`:''} transform="translate(${x},${y})"><circle cx="0" cy="-70" r="16" fill="#ffcc99"/><rect x="-14" y="-52" width="28" height="40" rx="8" fill="#ef476f"/><rect x="-12" y="-12" width="10" height="26" fill="#3a86ff"/><rect x="2" y="-12" width="10" height="26" fill="#3a86ff"/></g>`;
const magnet=(x,y,l,r,id,step)=>`<g ${id?`id="${id}"`:''} ${step?`data-step="${step}"`:''} transform="translate(${x},${y})"><rect x="0" y="0" width="60" height="30" rx="4" fill="#ef233c"/><rect x="60" y="0" width="60" height="30" rx="4" fill="#3a86ff"/><text x="22" y="22" font-size="18" font-weight="700" fill="#fff">${l}</text><text x="82" y="22" font-size="18" font-weight="700" fill="#fff">${r}</text></g>`;
const arrow=(x1,y,x2,c,id,step)=>`<g ${id?`id="${id}"`:''} ${step?`data-step="${step}"`:''} stroke="${c}" stroke-width="8" stroke-linecap="round" fill="none"><line x1="${x1}" y1="${y}" x2="${x2}" y2="${y}"/><path d="M${x2} ${y} l${x2>x1?-16:16} -12 M${x2} ${y} l${x2>x1?-16:16} 12"/></g>`;

// 1. GAYA & GERAK
window.DIORAMAS['gaya-gerak']={title:'Gaya: Tarik, Dorong, Magnet',grade:3,icon:'🧲',
svg:`<svg ${W}>
<rect width="800" height="500" fill="#d6f1ff"/>
<rect y="320" width="800" height="180" fill="#8bc34a"/>
<rect y="320" width="800" height="10" fill="#5fa332"/>
<rect id="box" x="150" y="250" width="80" height="70" fill="#c68b4e" stroke="#8d5524" stroke-width="4"/>
${kid(100,320,'kid1')}
<g data-step="1" id="push">${arrow(105,285,145,'#ef476f')}${T(40,200,22,'Dorong ➡️')}</g>
<g data-step="2" id="pull"><rect x="520" y="270" width="90" height="45" fill="#ffb703" stroke="#fb8500" stroke-width="4"/><circle cx="540" cy="320" r="14" fill="#333"/><circle cx="590" cy="320" r="14" fill="#333"/><line x1="520" y1="295" x2="470" y2="285" stroke="#8d5524" stroke-width="5"/>${arrow(450,240,380,'#3a86ff')}${T(400,200,22,'Tarik ⬅️')}</g>
<g data-step="2" id="kid2">${kid(440,320)}</g>
<g data-step="3"><rect x="30" y="380" width="360" height="100" rx="14" fill="#fff" opacity=".7"/></g>
${magnet(60,410,'U','S','mag1',3)}
<g data-step="3" id="clips" font-size="28"><text x="250" y="425" class="float">📎</text><text x="290" y="445" class="float">🔩</text><text x="330" y="425" class="float">📎</text></g>
${arrow(250,470,190,'#2a9d8f','pullarrow',3)}
${T(60,400,18,'Magnet menarik besi',3)}
<g data-step="4"><rect x="410" y="380" width="360" height="100" rx="14" fill="#fff" opacity=".7"/></g>
${magnet(420,420,'U','S','mag2',4)}
${magnet(650,420,'S','U','mag3',4)}
<g data-step="4" id="repel"><text x="548" y="445" font-size="30">💥</text></g>
${T(440,405,18,'Kutub sama saling menolak',4)}
${T(30,60,26,'Gaya membuat benda bergerak')}
<g data-step="5" id="all"><rect x="230" y="70" width="340" height="60" rx="14" fill="#ffd23f"/>${T(260,108,22,'Gaya = tarikan atau dorongan')}</g>
</svg>`,
steps:[
{title:'Apa itu gaya?',text:'Gaya adalah tarikan atau dorongan. Gaya dapat membuat benda diam menjadi bergerak.',fact:'Satuan gaya dinamakan Newton.',focus:['box']},
{title:'1. Gaya dorong',text:'Anak ini mendorong kotak. Kotak bergerak menjauhi anak itu.',fact:'Semakin besar dorongan, semakin cepat kotak bergerak.',focus:['push','box']},
{title:'2. Gaya tarik',text:'Anak ini menarik gerobak dengan tali. Gerobak bergerak mendekati anak itu.',fact:'Menimba air di sumur memakai gaya tarik.',focus:['pull','kid2']},
{title:'3. Magnet menarik besi',text:'Magnet dapat menarik benda dari besi, seperti paku dan klip kertas. Magnet menarik tanpa menyentuh benda.',fact:'Kayu, plastik, dan kertas tidak ditarik magnet.',focus:['mag1','clips']},
{title:'4. Kutub sama menolak',text:'Magnet punya kutub utara (U) dan selatan (S). Kutub yang sama saling menolak, kutub berbeda saling menarik.',fact:'Kereta Maglev melayang karena tolakan magnet.',focus:['mag2','mag3','repel']},
{title:'Ringkasan',text:'Gaya ada dua macam: tarik dan dorong. Magnet juga memakai gaya tarik dan tolak.',fact:'Gaya tidak bisa kita lihat, tetapi kita bisa melihat akibatnya.',focus:['all']}],
quiz:{q:'Dua magnet didekatkan dengan kutub yang sama (U dan U). Apa yang terjadi?',o:['Saling menolak','Saling menarik','Tidak terjadi apa-apa'],a:0}};

// 2. ENERGI
window.DIORAMAS['energi']={title:'Energi & Perubahannya',grade:3,icon:'💡',
svg:`<svg ${W}>
<rect width="800" height="500" fill="#fff3d6"/>
<rect y="400" width="800" height="100" fill="#c9a66b"/>
<g id="plug"><rect x="30" y="300" width="70" height="100" rx="8" fill="#8d99ae"/><text x="38" y="360" font-size="34">🔌</text></g>
<g data-step="1" id="wire"><path d="M100 350 Q200 350 250 250 T330 140" stroke="#ffb703" stroke-width="6" fill="none" stroke-dasharray="14 8" class="float"/>${T(30,280,20,'Energi listrik ⚡',1)}</g>
<g data-step="2" id="lamp"><circle cx="360" cy="110" r="70" fill="#ffee58" opacity=".5"/><text x="320" y="130" font-size="70">💡</text>${T(290,215,20,'Cahaya',2)}</g>
<g data-step="3" id="heat"><rect x="470" y="300" width="160" height="70" rx="10" fill="#555"/><circle cx="520" cy="300" r="22" fill="#ef233c"/><circle cx="580" cy="300" r="22" fill="#ef233c"/><text x="500" y="240" font-size="50" class="float">♨️</text>${T(470,395,20,'Kompor: Panas 🔥',3)}</g>
<g data-step="4" id="sound"><text x="660" y="150" font-size="70">📻</text><text x="650" y="100" font-size="30" class="float">🎵🎶</text>${T(650,200,20,'Bunyi',4)}</g>
<g data-step="5" id="chain"><rect x="140" y="440" width="520" height="50" rx="14" fill="#fff"/>${T(160,473,20,'Listrik → cahaya, panas, bunyi',5)}</g>
<g id="sun2"><circle cx="740" cy="50" r="30" fill="#ffd23f" class="float"/></g>
</svg>`,
steps:[
{title:'Apa itu energi?',text:'Energi membuat benda bisa bergerak dan bekerja. Matahari, makanan, dan listrik adalah sumber energi.',fact:'Kita mendapat energi dari makanan.',focus:['sun2']},
{title:'1. Energi listrik',text:'Listrik mengalir lewat kabel dari colokan. Listrik dipakai untuk menyalakan alat-alat.',fact:'Jangan sentuh kabel listrik yang terbuka, ya!',focus:['plug','wire']},
{title:'2. Listrik jadi cahaya',text:'Lampu mengubah energi listrik menjadi energi cahaya, sehingga ruangan terang.',fact:'Lampu juga menjadi sedikit panas.',focus:['lamp']},
{title:'3. Listrik jadi panas',text:'Kompor listrik mengubah energi listrik menjadi energi panas untuk memasak. Kompor gas mengubah api menjadi panas.',fact:'Setrika dan penanak nasi juga menghasilkan panas.',focus:['heat']},
{title:'4. Listrik jadi bunyi',text:'Radio mengubah energi listrik menjadi energi bunyi. Kita bisa mendengar lagu.',fact:'Bunyi berasal dari benda yang bergetar.',focus:['sound']},
{title:'Energi bisa berubah',text:'Energi tidak hilang, tetapi berubah bentuk menjadi energi lain.',fact:'Hemat listrik dengan mematikan lampu yang tidak dipakai.',focus:['chain']}],
quiz:{q:'Lampu menyala mengubah energi listrik menjadi...',o:['Energi cahaya','Energi angin','Energi makanan'],a:0}};

// 3. HABITAT
window.DIORAMAS['habitat']={title:'Habitat Hewan',grade:3,icon:'🦁',
svg:`<svg ${W}>
<rect width="800" height="500" fill="#e8f7ff"/>
<g id="forest"><rect x="0" y="0" width="400" height="250" fill="#a5d6a7"/><rect x="60" y="130" width="22" height="120" fill="#8d5524"/><circle cx="71" cy="110" r="55" fill="#2d9d4f"/><rect x="250" y="140" width="22" height="110" fill="#8d5524"/><circle cx="261" cy="120" r="50" fill="#3fb865"/><text x="140" y="230" font-size="50">🐒</text><text x="20" y="30" font-size="22" font-weight="700" fill="#1b4332">Hutan</text></g>
<g data-step="1" id="forestA"><text x="300" y="60" font-size="44">🦜</text><text x="160" y="110" font-size="44">🐅</text>${T(120,170,16,'Memanjat & bersembunyi',1)}</g>
<g id="sea"><rect x="400" y="0" width="400" height="250" fill="#2a9df4"/><text x="420" y="30" font-size="22" font-weight="700" fill="#fff">Laut</text></g>
<g data-step="2" id="seaA"><text x="480" y="120" font-size="54" class="float">🐟</text><text x="640" y="190" font-size="54" class="float">🐬</text><text x="560" y="230" font-size="40">🐙</text>${T(560,60,16,'Bernapas dengan insang',2,'fill="#fff"')}</g>
<g id="desert"><rect x="0" y="250" width="400" height="250" fill="#f6d28b"/><text x="20" y="280" font-size="22" font-weight="700" fill="#7a4e00">Gurun</text></g>
<g data-step="3" id="desertA"><text x="60" y="400" font-size="60">🐪</text><text x="260" y="440" font-size="46">🌵</text><text x="170" y="460" font-size="36">🦎</text>${T(110,320,16,'Punuk simpan lemak',3)}</g>
<g id="polar"><rect x="400" y="250" width="400" height="250" fill="#f4fbff"/><text x="420" y="280" font-size="22" font-weight="700" fill="#245">Kutub</text></g>
<g data-step="4" id="polarA"><text x="480" y="400" font-size="60">🐧</text><text x="620" y="420" font-size="60">🐻‍❄️</text>${T(520,320,16,'Bulu tebal & lemak',4)}</g>
<g data-step="5" id="adapt"><rect x="250" y="225" width="300" height="50" rx="14" fill="#ffd23f"/>${T(268,258,20,'Hewan menyesuaikan diri',5)}</g>
</svg>`,
steps:[
{title:'Apa itu habitat?',text:'Habitat adalah tempat hidup makhluk hidup. Tiap hewan punya habitat yang cocok untuknya.',fact:'Ada habitat hutan, laut, gurun, dan kutub.',focus:['forest','sea','desert','polar']},
{title:'1. Hutan',text:'Hutan banyak pohon. Burung, harimau, dan monyet hidup di sana. Monyet punya tangan dan ekor untuk memanjat.',fact:'Hutan adalah rumah bagi sangat banyak jenis hewan.',focus:['forestA']},
{title:'2. Laut',text:'Ikan hidup di laut. Ikan bernapas dengan insang dan berenang dengan sirip.',fact:'Lumba-lumba bukan ikan, ia bernapas dengan paru-paru.',focus:['seaA']},
{title:'3. Gurun',text:'Gurun panas dan kering. Unta punya punuk berisi lemak dan tahan lama tanpa minum.',fact:'Punuk unta berisi lemak, bukan air.',focus:['desertA']},
{title:'4. Kutub',text:'Kutub sangat dingin. Penguin dan beruang kutub punya lemak dan bulu tebal agar hangat.',fact:'Penguin hidup di kutub selatan, beruang kutub di kutub utara.',focus:['polarA']},
{title:'Adaptasi',text:'Cara hewan menyesuaikan diri dengan habitatnya disebut adaptasi.',fact:'Hewan akan sulit hidup jika habitatnya rusak.',focus:['adapt']}],
quiz:{q:'Hewan apa yang punya punuk dan hidup di gurun?',o:['Penguin','Unta','Ikan'],a:1}};

// 4. LINGKUNGAN
window.DIORAMAS['lingkungan']={title:'Menjaga Lingkungan: Sampah & 3R',grade:3,icon:'♻️',
svg:`<svg ${W}>
<rect width="800" height="500" fill="#e3f6e0"/>
<rect y="420" width="800" height="80" fill="#8bc34a"/>
<g id="trash"><text x="40" y="100" font-size="44">🍎</text><text x="110" y="100" font-size="44">🍂</text><text x="180" y="100" font-size="44">🥫</text><text x="250" y="100" font-size="44">🧴</text>${T(40,40,22,'Sampah di sekitar kita')}</g>
<g data-step="1" id="bin1"><rect x="60" y="250" width="130" height="150" rx="10" fill="#4caf50"/><text x="85" y="340" font-size="44">🍃</text>${T(70,240,20,'Organik',1)}${T(60,425,15,'sisa makanan, daun',1)}</g>
<g data-step="2" id="bin2"><rect x="230" y="250" width="130" height="150" rx="10" fill="#ffb703"/><text x="255" y="340" font-size="44">🥫</text>${T(235,240,20,'Anorganik',2)}${T(230,425,15,'plastik, kaleng',2)}</g>
<g data-step="3" id="reduce"><circle cx="460" cy="320" r="48" fill="#ffd166"/><text x="430" y="335" font-size="40">👜</text>${T(410,395,20,'Reduce',3)}${T(395,260,15,'kurangi sampah',3)}</g>
<g data-step="4" id="reuse"><circle cx="590" cy="320" r="48" fill="#90e0ef"/><text x="560" y="335" font-size="40">🫙</text>${T(550,395,20,'Reuse',4)}${T(540,260,15,'pakai ulang',4)}</g>
<g data-step="5" id="recycle"><circle cx="720" cy="320" r="48" fill="#b7e4c7"/><text x="690" y="335" font-size="40">♻️</text>${T(670,395,20,'Recycle',5)}${T(665,260,15,'daur ulang',5)}</g>
<g data-step="5" id="clean"><rect x="230" y="150" width="340" height="50" rx="14" fill="#ffd23f"/>${T(255,184,20,'Bumi bersih, kita sehat!',5)}</g>
</svg>`,
steps:[
{title:'Sampah di sekitar kita',text:'Ada sisa buah, daun, kaleng, dan botol plastik. Kita perlu membuang sampah pada tempatnya.',fact:'Sampah yang dibuang sembarangan bisa menyumbat selokan.',focus:['trash']},
{title:'1. Sampah organik',text:'Sampah organik berasal dari makhluk hidup, seperti sisa makanan dan daun. Sampah ini bisa membusuk dan menjadi pupuk kompos.',fact:'Kompos menyuburkan tanaman.',focus:['bin1']},
{title:'2. Sampah anorganik',text:'Sampah anorganik sulit membusuk, seperti plastik, kaleng, dan kaca. Pisahkan dari sampah organik.',fact:'Plastik bisa bertahan ratusan tahun.',focus:['bin2']},
{title:'3. Reduce',text:'Reduce artinya mengurangi sampah. Contohnya membawa tas belanja sendiri.',fact:'Membawa botol minum sendiri mengurangi sampah plastik.',focus:['reduce']},
{title:'4. Reuse',text:'Reuse artinya memakai ulang. Contohnya memakai toples bekas untuk tempat alat tulis.',fact:'Kertas bekas bisa dipakai untuk mencoret-coret.',focus:['reuse']},
{title:'5. Recycle',text:'Recycle artinya mendaur ulang sampah menjadi barang baru, misalnya kertas bekas menjadi kertas baru.',fact:'Botol plastik bisa didaur ulang menjadi tas.',focus:['recycle']}],
quiz:{q:'Sisa sayur dan daun termasuk sampah...',o:['Organik','Anorganik','Kaca'],a:0}};
})();
