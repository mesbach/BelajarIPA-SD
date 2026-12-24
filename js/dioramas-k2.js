// Diorama kelas 2: daur-hidup, bagian-tumbuhan, wujud-benda, bunyi
(function(){
window.DIORAMAS=window.DIORAMAS||{};
const H=window.DH||{};
const W=H.W||'viewBox="0 0 800 500"';
const sun=H.sun||((x,y,r=40)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="#ffd23f"/>`);
const T=(x,y,t,s=22,extra='')=>`<text x="${x}" y="${y}" font-size="${s}" font-weight="700" fill="#2b2d42" text-anchor="middle" ${extra}>${t}</text>`;

/* 1. DAUR HIDUP KUPU-KUPU */
window.DIORAMAS['daur-hidup']={title:'Daur Hidup Kupu-kupu',grade:2,icon:'🦋',
svg:`<svg ${W}>
<rect width="800" height="500" fill="#d6f0ff"/>
<rect y="400" width="800" height="100" fill="#6cc070"/>
${sun(730,70,35)}
<g id="daun-besar"><path d="M60 330 Q200 250 340 330 Q200 410 60 330Z" fill="#3fb865"/><path d="M60 330 L340 330" stroke="#2d9d4f" stroke-width="4"/></g>
<g data-step="1" id="telur">${[130,160,190].map(x=>`<ellipse cx="${x}" cy="318" rx="9" ry="11" fill="#fff6c9" stroke="#e0c56b" stroke-width="2"/>`).join('')}</g>
<g data-step="2" id="ulat"><g class="float">${[0,1,2,3,4].map(i=>`<circle cx="${250+i*30}" cy="${350-(i%2)*6}" r="17" fill="${i%2?'#9be564':'#6cc644'}" stroke="#3a8a2f" stroke-width="2"/>`).join('')}<circle cx="${250+4*30+6}" cy="342" r="3" fill="#222"/></g></g>
<g data-step="3" id="kepompong"><line x1="490" y1="0" x2="490" y2="170" stroke="#8d5524" stroke-width="4"/><ellipse cx="490" cy="230" rx="30" ry="62" fill="#b08968" stroke="#7f5539" stroke-width="3" class="sway"/><path d="M470 210 q20 10 40 0 M468 235 q22 10 44 0" stroke="#7f5539" stroke-width="3" fill="none"/></g>
<g data-step="4" id="kupu" class="float"><g transform="translate(640,200)"><ellipse cx="-38" cy="-20" rx="42" ry="48" fill="#ff9f1c" stroke="#e36414" stroke-width="3"/><ellipse cx="38" cy="-20" rx="42" ry="48" fill="#ff9f1c" stroke="#e36414" stroke-width="3"/><ellipse cx="-30" cy="38" rx="28" ry="32" fill="#ffd166"/><ellipse cx="30" cy="38" rx="28" ry="32" fill="#ffd166"/><circle cx="-38" cy="-20" r="10" fill="#fff"/><circle cx="38" cy="-20" r="10" fill="#fff"/><rect x="-6" y="-35" width="12" height="90" rx="6" fill="#3d2c1e"/><path d="M-3 -35 q-18 -30 -28 -35 M3 -35 q18 -30 28 -35" stroke="#3d2c1e" stroke-width="3" fill="none"/></g></g>
<g data-step="5" id="ulang"><path d="M600 420 Q400 480 170 420" fill="none" stroke="#e63946" stroke-width="6" stroke-dasharray="12 8"/><polygon points="170,408 150,422 176,432" fill="#e63946"/>${T(390,470,'Kupu-kupu bertelur lagi! 🔁',20)}</g>
<g>${T(160,300,'Telur 🥚',20,'data-step="1"')}${T(300,320,'Ulat 🐛',20,'data-step="2"')}${T(490,320,'Kepompong',20,'data-step="3"')}${T(640,300,'Kupu-kupu 🦋',20,'data-step="4"')}</g>
</svg>`,
steps:[
{title:'Kupu-kupu tumbuh berubah',text:'Kupu-kupu tidak lahir langsung cantik. Tubuhnya berubah bentuk beberapa kali.',fact:'Perubahan ini disebut metamorfosis.',focus:['daun-besar']},
{title:'1. Telur',text:'Kupu-kupu dewasa bertelur di atas daun. Telurnya sangat kecil.',fact:'Telur ditaruh di daun supaya nanti ulat langsung punya makanan.',focus:['telur']},
{title:'2. Ulat',text:'Telur menetas menjadi ulat. Ulat makan daun banyak sekali dan badannya membesar.',fact:'Ulat bisa makan daun seharian.',focus:['ulat']},
{title:'3. Kepompong',text:'Ulat berhenti makan dan menjadi kepompong. Di dalamnya, tubuh ulat berubah pelan-pelan.',fact:'Kepompong terlihat diam, tetapi di dalamnya sedang berubah.',focus:['kepompong']},
{title:'4. Kupu-kupu',text:'Kepompong pecah. Keluarlah kupu-kupu bersayap indah. Ia minum madu bunga dan bisa terbang.',fact:'Katak dan ayam juga berubah: kecebong jadi katak, telur jadi anak ayam.',focus:['kupu']},
{title:'Berputar lagi',text:'Kupu-kupu dewasa bertelur lagi. Daur hidup pun mulai dari awal.',fact:'Urutannya: telur, ulat, kepompong, kupu-kupu.',focus:['ulang']}],
quiz:{q:'Setelah ulat, kupu-kupu menjadi apa?',o:['Telur','Kepompong','Kupu-kupu langsung terbang'],a:1}};

/* 2. BAGIAN TUMBUHAN */
window.DIORAMAS['bagian-tumbuhan']={title:'Bagian-bagian Tumbuhan',grade:2,icon:'🌻',
svg:`<svg ${W}>
<rect width="800" height="500" fill="#c9ecff"/>
${sun(90,70,38)}
<rect y="300" width="800" height="200" fill="#8d5524"/>
<rect y="290" width="800" height="22" fill="#5fbf6a"/>
<g id="akar" data-step="1" stroke="#f1d9a8" stroke-width="7" fill="none" stroke-linecap="round"><path d="M400 312 L400 450"/><path d="M400 340 Q350 370 320 440"/><path d="M400 340 Q450 370 490 440"/><path d="M400 380 Q370 410 350 470"/><path d="M400 380 Q440 410 460 470"/></g>
<g id="batang" data-step="2"><rect x="390" y="130" width="20" height="182" fill="#2d9d4f"/></g>
<g id="daun" data-step="3"><path d="M390 250 Q310 200 280 260 Q330 290 390 270Z" fill="#3fb865" stroke="#2d9d4f" stroke-width="3"/><path d="M410 220 Q490 170 520 230 Q470 260 410 240Z" fill="#3fb865" stroke="#2d9d4f" stroke-width="3"/></g>
<g id="bunga" data-step="4" class="sway">${[0,60,120,180,240,300].map(a=>`<ellipse cx="400" cy="85" rx="16" ry="30" fill="#ff6b9d" transform="rotate(${a} 400 115)"/>`).join('')}<circle cx="400" cy="115" r="20" fill="#ffd23f"/></g>
<g id="buah" data-step="5"><circle cx="620" cy="400" r="30" fill="#e63946"/><path d="M620 372 q4 -16 14 -18" stroke="#3a8a2f" stroke-width="5" fill="none"/><ellipse cx="640" cy="360" rx="12" ry="6" fill="#3fb865"/><circle cx="635" cy="405" r="3" fill="#ffd23f"/><circle cx="610" cy="395" r="3" fill="#ffd23f"/></g>
<g>${T(250,420,'Akar 🌱',22,'data-step="1"')}<text x="425" y="200" font-size="22" font-weight="700" fill="#2b2d42" data-step="2">Batang</text>${T(250,230,'Daun 🍃',22,'data-step="3"')}${T(560,85,'Bunga 🌸',22,'data-step="4"')}${T(620,455,'Buah 🍎',22,'data-step="5"')}</g>
</svg>`,
steps:[
{title:'Tumbuhan punya bagian',text:'Tumbuhan punya banyak bagian. Setiap bagian punya tugas masing-masing.',fact:'Tumbuhan adalah makhluk hidup. Ia tumbuh dan berkembang biak.',focus:['batang']},
{title:'Akar',text:'Akar masuk ke dalam tanah. Akar menyerap air dan menjaga tumbuhan agar tidak roboh.',fact:'Wortel dan singkong adalah akar yang bisa kita makan.',focus:['akar']},
{title:'Batang',text:'Batang menopang tumbuhan agar tegak. Batang juga mengalirkan air dari akar ke daun.',fact:'Air naik dari akar ke seluruh bagian lewat batang.',focus:['batang']},
{title:'Daun',text:'Daun membuat makanan untuk tumbuhan. Daun memakai cahaya Matahari.',fact:'Daun biasanya berwarna hijau.',focus:['daun']},
{title:'Bunga',text:'Bunga akan menjadi buah. Bunga yang indah mengundang lebah dan kupu-kupu.',fact:'Lebah membantu bunga menjadi buah.',focus:['bunga']},
{title:'Buah',text:'Buah melindungi biji. Dari biji, tumbuh tumbuhan baru.',fact:'Biji ada di dalam banyak buah, misalnya apel dan jeruk.',focus:['buah']}],
quiz:{q:'Bagian tumbuhan yang menyerap air dari tanah adalah...',o:['Daun','Akar','Bunga'],a:1}};

/* 3. WUJUD BENDA */
window.DIORAMAS['wujud-benda']={title:'Wujud Benda',grade:2,icon:'🧊',
svg:`<svg ${W}>
<rect width="800" height="500" fill="#e8f6ff"/>
${sun(720,70,38)}
<rect y="420" width="800" height="80" fill="#cfd8dc"/>
<g id="padat"><rect x="60" y="300" width="140" height="120" rx="10" fill="#bfe9ff" stroke="#5aaee0" stroke-width="4"/><path d="M80 320 L120 320 M80 340 L100 340" stroke="#fff" stroke-width="6" stroke-linecap="round"/>${T(130,455,'Padat: es batu 🧊',20)}</g>
<g id="cair" data-step="2"><path d="M300 330 Q350 310 400 330 Q450 350 500 330 L500 420 L300 420Z" fill="#2a9df4"/><rect x="300" y="290" width="200" height="130" rx="12" fill="none" stroke="#5aaee0" stroke-width="5"/>${T(400,455,'Cair: air 💧',20)}</g>
<g id="tetes" data-step="3" class="rain" fill="#2a9df4"><path d="M130 430 q8 -16 16 0 a8 8 0 1 1 -16 0Z"/><path d="M170 435 q8 -16 16 0 a8 8 0 1 1 -16 0Z"/></g>
<g id="gas" data-step="4" fill="none" stroke="#9aa5b1" stroke-width="5" stroke-linecap="round" class="float"><path d="M580 400 q-14 -28 0 -56 t0 -56 t0 -56"/><path d="M630 400 q-14 -28 0 -56 t0 -56 t0 -56"/><path d="M680 400 q-14 -28 0 -56 t0 -56 t0 -56"/></g>
${T(630,455,'Gas: uap air ☁️',20,'data-step="4"')}
<g data-step="3">${T(250,250,'Es mencair ➡️',20)}</g>
<g data-step="4" id="panah">${T(480,250,'Air menguap ➡️',20)}</g>
<g data-step="5" id="balon"><ellipse cx="680" cy="150" rx="45" ry="55" fill="#ff6b9d"/><path d="M680 205 l-6 14 h12Z" fill="#ff6b9d"/><path d="M680 219 q-10 30 0 60" stroke="#555" stroke-width="3" fill="none"/>${T(680,90,'Udara di balon 🎈',18)}</g>
</svg>`,
steps:[
{title:'Padat',text:'Benda padat punya bentuk tetap. Contohnya batu, kayu, dan es batu.',fact:'Benda padat tidak berubah bentuk sendiri.',focus:['padat']},
{title:'Cair',text:'Benda cair mengalir dan mengikuti bentuk wadahnya. Contohnya air dan susu.',fact:'Air dalam gelas dan botol bentuknya berbeda.',focus:['cair']},
{title:'Es mencair',text:'Es batu yang kena panas berubah menjadi air. Padat berubah menjadi cair.',fact:'Es mencair karena menjadi hangat.',focus:['tetes','padat']},
{title:'Air menguap',text:'Air yang dipanaskan berubah menjadi uap. Cair berubah menjadi gas.',fact:'Baju basah kering karena airnya menguap.',focus:['gas']},
{title:'Gas',text:'Gas ada di sekeliling kita. Gas mengisi seluruh tempat. Udara di dalam balon adalah gas.',fact:'Udara tidak terlihat, tetapi bisa mengembangkan balon.',focus:['balon']}],
quiz:{q:'Benda yang bentuknya tetap disebut...',o:['Padat','Cair','Gas'],a:0}};

/* 4. BUNYI */
window.DIORAMAS['bunyi']={title:'Bunyi',grade:2,icon:'🔔',
svg:`<svg ${W}>
<rect width="800" height="500" fill="#fff4d6"/>
<rect y="420" width="800" height="80" fill="#e9c46a"/>
<g id="sumber"><rect x="80" y="260" width="110" height="160" rx="12" fill="#8d5524"/><circle cx="135" cy="340" r="42" fill="#5a3a1a"/><circle cx="135" cy="340" r="14" fill="#2b2d42"/><rect x="125" y="160" width="20" height="110" fill="#c68642"/>${T(135,455,'Gitar 🎸',20)}</g>
<g id="getar" data-step="2"><g stroke="#e8e8e8" stroke-width="3"><line x1="128" y1="170" x2="128" y2="320"/><line x1="135" y1="170" x2="135" y2="320"/><line x1="142" y1="170" x2="142" y2="320"/></g><path d="M122 245 q6 -12 12 0 t12 0 t12 0" stroke="#e63946" stroke-width="3" fill="none"><animate attributeName="d" dur=".25s" repeatCount="indefinite" values="M118 245 q6 -12 12 0 t12 0 t12 0;M118 245 q6 12 12 0 t12 0 t12 0;M118 245 q6 -12 12 0 t12 0 t12 0"/></path>${T(220,230,'Getar!',20)}</g>
<g id="gelombang" data-step="3" fill="none" stroke="#2a9df4" stroke-width="5" stroke-linecap="round">${[1,2,3].map(i=>`<path d="M${200+i*70} ${340-i*35} Q${225+i*70} 340 ${200+i*70} ${340+i*35}"><animate attributeName="opacity" values="0;1;0" dur="1.5s" begin="${i*.3}s" repeatCount="indefinite"/></path>`).join('')}</g>
<g id="telinga" data-step="3"><path d="M600 320 q-20 -80 40 -90 q60 -5 50 60 q-5 40 -30 40 q-20 0 -20 20 q0 25 -30 25" fill="#ffd8b5" stroke="#d99a6c" stroke-width="4"/><circle cx="650" cy="270" r="14" fill="#d99a6c" opacity=".5"/>${T(650,455,'Telinga 👂',20)}</g>
<g id="keras" data-step="4"><g fill="none" stroke="#e63946" stroke-width="6" stroke-linecap="round"><path d="M290 140 Q330 190 290 240"/><path d="M330 120 Q385 190 330 260"/><path d="M370 100 Q440 190 370 280"/></g>${T(420,70,'Keras 📢',22)}</g>
<g id="pelan" data-step="5"><path d="M300 380 Q315 400 300 420" fill="none" stroke="#2a9df4" stroke-width="4"/>${T(380,405,'Pelan 🤫',20)}</g>
</svg>`,
steps:[
{title:'Sumber bunyi',text:'Benda yang menghasilkan bunyi disebut sumber bunyi. Gitar, bel, dan suara kita adalah sumber bunyi.',fact:'Kita bisa mendengar bunyi dari banyak tempat.',focus:['sumber']},
{title:'Bunyi berasal dari getaran',text:'Petik senar gitar. Senarnya bergetar bergerak cepat, lalu terdengar bunyi.',fact:'Pegang lehermu saat bicara. Kamu merasakan getaran!',focus:['getar']},
{title:'Bunyi sampai ke telinga',text:'Getaran bunyi merambat lewat udara. Sampai ke telinga, kita pun mendengar.',fact:'Di ruang hampa udara, bunyi tidak terdengar.',focus:['gelombang','telinga']},
{title:'Bunyi keras',text:'Getaran yang kuat membuat bunyi keras. Petikan senar kuat menghasilkan bunyi keras.',fact:'Bunyi yang terlalu keras bisa merusak telinga.',focus:['keras']},
{title:'Bunyi pelan',text:'Getaran yang lemah membuat bunyi pelan. Petikan lembut menghasilkan bunyi pelan.',fact:'Di perpustakaan kita bicara pelan.',focus:['pelan']}],
quiz:{q:'Bunyi dihasilkan oleh...',o:['Getaran','Cahaya','Warna'],a:0}};
})();
