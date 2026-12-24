// Diorama kelas 4: cahaya & bayangan, pencernaan, gunung api.
(function(){
const W='viewBox="0 0 800 500"';
const D={};

D['cahaya-bayangan']={title:'Cahaya dan Bayangan',grade:4,icon:'🔦',
svg:`<svg ${W}>
<rect width="800" height="500" fill="#2b2d42"/>
<rect x="620" y="0" width="180" height="300" fill="#e9ecef" id="wall"/>
<rect y="300" width="800" height="200" fill="#8d5524"/>
<g id="lamp"><rect x="60" y="150" width="30" height="40" rx="6" fill="#555"/><circle cx="110" cy="160" r="30" fill="#ffd23f" class="float"/><circle cx="110" cy="160" r="46" fill="#ffd23f" opacity=".3"/><text x="40" y="225" font-size="20" font-weight="700" fill="#fff">Lampu 💡</text></g>
<g data-step="2" id="rays" stroke="#ffe680" stroke-width="4" stroke-linecap="round"><line x1="140" y1="130" x2="620" y2="110"/><line x1="140" y1="150" x2="330" y2="140"/><line x1="140" y1="175" x2="330" y2="180"/><line x1="140" y1="185" x2="620" y2="235"/><text x="200" y="100" font-size="20" font-weight="700" fill="#ffe680" stroke="none">Cahaya lurus ➡️</text></g>
<g data-step="3" id="shadowBox"><rect x="330" y="110" width="70" height="90" rx="8" fill="#e76f51"/><text x="325" y="225" font-size="20" font-weight="700" fill="#fff">Kardus</text></g>
<g data-step="3" id="shadow"><rect x="650" y="125" width="70" height="115" rx="10" fill="#1d1e33" opacity=".75"/><text x="630" y="270" font-size="20" font-weight="700" fill="#2b2d42">Bayangan 🌑</text></g>
<g data-step="4" id="materials" font-size="18" font-weight="700" fill="#fff">
<g id="glass"><rect x="60" y="350" width="80" height="90" rx="8" fill="#bde6ff" opacity=".55" stroke="#fff" stroke-width="3"/><text x="40" y="465">Bening</text></g>
<g id="paper"><rect x="200" y="350" width="80" height="90" rx="8" fill="#fff" opacity=".6" stroke="#fff" stroke-width="3"/><text x="170" y="465">Tembus cahaya</text></g>
<g id="wood"><rect x="340" y="350" width="80" height="90" rx="8" fill="#5a3418"/><text x="335" y="465">Gelap</text></g>
<text x="40" y="335" fill="#ffe680">Cahaya lewat 🔆</text><text x="200" y="335" fill="#ffe680">Sebagian lewat</text><text x="340" y="335" fill="#ffe680">Tidak lewat ⛔</text></g>
<g data-step="5" id="mirror"><rect x="440" y="298" width="90" height="10" fill="#cfd8dc" stroke="#fff" stroke-width="2"/><line x1="110" y1="160" x2="485" y2="298" stroke="#ffe680" stroke-width="4"/><line x1="485" y1="298" x2="620" y2="245" stroke="#ff9f1c" stroke-width="4" stroke-dasharray="10 6"/><text x="520" y="335" font-size="20" font-weight="700" fill="#fff">Cermin 🪞</text></g>
</svg>`,
steps:[
{title:'Sumber cahaya',text:'Lampu, Matahari, dan api menghasilkan cahaya sendiri. Kita menyebutnya sumber cahaya.',fact:'Bulan bukan sumber cahaya. Ia hanya memantulkan cahaya Matahari.',focus:['lamp']},
{title:'Cahaya merambat lurus',text:'Cahaya dari lampu bergerak lurus ke segala arah. Cahaya tidak berbelok-belok.',fact:'Cahaya Matahari sampai ke Bumi dalam sekitar 8 menit.',focus:['rays']},
{title:'Terjadinya bayangan',text:'Kardus menghalangi cahaya. Di belakangnya muncul bayangan gelap di dinding.',fact:'Makin dekat benda ke lampu, bayangan makin besar.',focus:['shadowBox','shadow']},
{title:'Bening, tembus, dan gelap',text:'Benda bening seperti kaca meneruskan semua cahaya. Kertas minyak meneruskan sebagian. Kayu menghalangi cahaya.',fact:'Benda gelap membuat bayangan paling jelas.',focus:['glass','paper','wood']},
{title:'Pemantulan cahaya',text:'Cahaya yang mengenai cermin akan dipantulkan. Arahnya berubah, tetapi tetap lurus.',fact:'Kita bisa melihat benda karena cahaya memantul dari benda itu ke mata kita.',focus:['mirror']}],
quiz:{q:'Benda apa yang membuat bayangan paling jelas?',o:['Kaca bening','Papan kayu','Plastik bening'],a:1}};

D['pencernaan']={title:'Sistem Pencernaan',grade:4,icon:'🍎',
svg:`<svg ${W}>
<rect width="800" height="500" fill="#fff3e0"/>
<g id="body"><circle cx="400" cy="60" r="45" fill="#ffd8b5"/></g>
<g id="mouth"><ellipse cx="400" cy="75" rx="18" ry="9" fill="#e63946"/><text x="450" y="70" font-size="20" font-weight="700" fill="#2b2d42" data-step="1">1. Mulut 🍎</text></g>
<g data-step="2" id="esoph"><rect x="392" y="105" width="16" height="80" rx="8" fill="#f4a261"/><text x="425" y="150" font-size="20" font-weight="700" fill="#2b2d42">2. Kerongkongan</text></g>
<g data-step="3" id="stomach"><path d="M370 185 Q440 170 460 215 Q470 270 400 280 Q360 270 375 230Z" fill="#ef8354"/><text x="480" y="235" font-size="20" font-weight="700" fill="#2b2d42">3. Lambung</text></g>
<g data-step="4" id="small"><path d="M400 280 Q300 290 320 320 Q480 330 330 355 Q290 370 470 385 Q520 400 400 410" stroke="#ff8fab" stroke-width="18" fill="none" stroke-linecap="round"/><text x="60" y="340" font-size="20" font-weight="700" fill="#2b2d42">4. Usus halus</text><text x="60" y="365" font-size="16" fill="#2b2d42">Zat gizi diserap 🥦</text></g>
<g data-step="5" id="large"><path d="M300 270 L300 430 L540 430 L540 270 L500 270 L500 400 L340 400 L340 270Z" fill="#b5838d" opacity=".9"/><text x="560" y="340" font-size="20" font-weight="700" fill="#2b2d42">5. Usus besar</text><text x="560" y="365" font-size="16" fill="#2b2d42">Menyerap air 💧</text></g>
<g data-step="6" id="anus"><circle cx="400" cy="440" r="14" fill="#8d5524"/><text x="425" y="470" font-size="20" font-weight="700" fill="#2b2d42">6. Anus 🚽</text></g>
</svg>`,
steps:[
{title:'Mulut',text:'Makanan dikunyah oleh gigi dan dibasahi air liur. Makanan menjadi lunak dan halus.',fact:'Pencernaan dimulai dari mulut.',focus:['mouth']},
{title:'Kerongkongan',text:'Makanan yang ditelan masuk ke kerongkongan. Otot di sini mendorong makanan ke bawah.',fact:'Makanan tetap turun walau kamu makan sambil berdiri terbalik!',focus:['esoph']},
{title:'Lambung',text:'Lambung meremas makanan dan mencampurnya dengan cairan asam. Makanan menjadi bubur.',fact:'Makanan bisa tinggal di lambung beberapa jam.',focus:['stomach']},
{title:'Usus halus',text:'Di usus halus, sari makanan diserap tubuh dan dibawa darah ke seluruh badan.',fact:'Usus halus panjangnya sekitar 6 meter, lebih panjang dari mobil!',focus:['small']},
{title:'Usus besar',text:'Sisa makanan masuk ke usus besar. Air diserap lagi dan sisanya menjadi tinja.',fact:'Makan sayur dan buah membuat usus besar sehat.',focus:['large']},
{title:'Anus',text:'Sisa makanan yang tidak dibutuhkan dibuang lewat anus saat buang air besar.',fact:'Minum air putih membantu pencernaan lancar.',focus:['anus']}],
quiz:{q:'Di bagian mana sari makanan diserap tubuh?',o:['Kerongkongan','Usus halus','Anus'],a:1}};

D['gunung-api']={title:'Gunung Api',grade:4,icon:'🌋',
svg:`<svg ${W}>
<rect width="800" height="500" fill="#bde6ff"/>
<rect y="440" width="800" height="60" fill="#5a3418"/>
<polygon points="100,440 330,130 470,130 700,440" fill="#8d6e63" id="mountain"/>
<path d="M340 150 Q400 190 460 150 L470 130 L330 130Z" fill="#6d4c41"/>
<g id="chamber"><ellipse cx="400" cy="440" rx="110" ry="50" fill="#e63946"/><text x="350" y="446" font-size="20" font-weight="700" fill="#fff">Magma</text><text x="560" y="470" font-size="20" font-weight="700" fill="#2b2d42">Dapur magma 🔥</text></g>
<g data-step="2" id="pipe"><rect x="385" y="140" width="30" height="300" fill="#ff7b00"/><text x="425" y="300" font-size="18" font-weight="700" fill="#fff">Pipa</text></g>
<g data-step="3" id="crater"><ellipse cx="400" cy="130" rx="70" ry="14" fill="#ff7b00"/><text x="500" y="110" font-size="20" font-weight="700" fill="#2b2d42">Kawah</text></g>
<g data-step="4" id="lava" class="float"><path d="M345 135 Q330 200 300 260 Q290 300 270 330" stroke="#ff7b00" stroke-width="16" fill="none" stroke-linecap="round"/><path d="M455 135 Q480 200 500 250 Q520 290 540 320" stroke="#ff7b00" stroke-width="16" fill="none" stroke-linecap="round"/><circle cx="380" cy="70" r="12" fill="#ff7b00"/><circle cx="430" cy="55" r="10" fill="#ff7b00"/><circle cx="405" cy="90" r="9" fill="#e63946"/><text x="130" y="300" font-size="20" font-weight="700" fill="#2b2d42">Lava 🌋</text></g>
<g data-step="5" id="quake"><path d="M20 470 L180 470 M620 470 L780 470" stroke="#2b2d42" stroke-width="6" stroke-dasharray="14 8"/><path d="M60 450 l20 -10 l20 20 l20 -20 l20 10" stroke="#e63946" stroke-width="5" fill="none"/><path d="M660 450 l20 -10 l20 20 l20 -20 l20 10" stroke="#e63946" stroke-width="5" fill="none"/><text x="30" y="420" font-size="18" font-weight="700" fill="#2b2d42">Lempeng bergeser</text><text x="610" y="420" font-size="18" font-weight="700" fill="#2b2d42">Gempa bumi 📳</text></g>
</svg>`,
steps:[
{title:'Dapur magma',text:'Jauh di dalam bumi ada batuan yang meleleh dan sangat panas. Namanya magma. Tempatnya disebut dapur magma.',fact:'Suhu magma bisa lebih dari 1.000 derajat Celsius.',focus:['chamber']},
{title:'Pipa magma',text:'Magma bergerak naik lewat saluran seperti pipa menuju puncak gunung.',fact:'Magma naik karena lebih ringan dan didorong gas.',focus:['pipe']},
{title:'Kawah',text:'Di puncak gunung api ada lubang besar yang disebut kawah. Magma keluar dari sini.',fact:'Gunung api yang aktif perlu kita awasi dan jauhi saat berstatus awas.',focus:['crater']},
{title:'Letusan dan lava',text:'Saat meletus, magma keluar. Magma yang sudah di luar bumi disebut lava. Lava mengalir dan lama-lama membeku menjadi batu.',fact:'Abu gunung api membuat tanah di sekitarnya subur.',focus:['lava']},
{title:'Gempa karena lempeng',text:'Kulit bumi terdiri dari lempeng yang bergerak pelan. Saat bergeser atau bertabrakan, tanah bergetar. Itulah gempa bumi.',fact:'Indonesia banyak gunung api karena berada di pertemuan lempeng.',focus:['quake']}],
quiz:{q:'Magma yang sudah keluar dari gunung disebut apa?',o:['Lava','Kawah','Lempeng'],a:0}};

window.DIORAMAS=window.DIORAMAS||{};
Object.assign(window.DIORAMAS,D);
})();
