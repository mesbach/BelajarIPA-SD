const app=document.getElementById('app');
let stars=+localStorage.getItem('stars')||0;
const starEl=document.getElementById('stars');
const addStar=()=>{stars++;localStorage.setItem('stars',stars);renderStars()};
const renderStars=()=>starEl.textContent='⭐ '+stars;
renderStars();
document.getElementById('homeBtn').onclick=home;

function home(){
  app.innerHTML=`<h1>Pilih Kelasmu 🎒</h1><p>Belajar IPA lewat diorama yang bisa kamu jelajahi!</p>
  <div class="grades">${CURRICULUM.map(g=>`<button class="grade" style="background:${g.color}" data-g="${g.grade}"><span>${g.emoji}</span>Kelas ${g.grade}<small>${g.tagline}</small></button>`).join('')}</div>`;
  app.querySelectorAll('.grade').forEach(b=>b.onclick=()=>grade(+b.dataset.g));
}

function grade(n){
  const g=CURRICULUM.find(x=>x.grade===n);
  app.innerHTML=`<button class="btn alt back">← Kembali</button><h1>Kelas ${n} ${g.emoji}</h1>
  <div class="chapters">${g.chapters.map((c,i)=>`<div class="chapter" style="border-color:${g.color}"><div class="ico">${c.icon}</div><h3>${c.title}</h3><p>${c.desc}</p>
  ${c.diorama?`<button class="btn" data-d="${c.diorama}">Mulai Diorama ▶</button>`:`<button class="btn soon" disabled>Segera hadir</button>`}</div>`).join('')}</div>`;
  app.querySelector('.back').onclick=home;
  app.querySelectorAll('[data-d]').forEach(b=>b.onclick=()=>diorama(b.dataset.d,n));
}

// Diorama yang menomori data-step mulai 1 untuk langkah pertama (bukan 0).
const ONE_BASED=['wujud-benda','bunyi','cahaya-bayangan','pencernaan','gunung-api','pernapasan-darah','kalor','fase-bulan','pewarisan-sifat','listrik'];

function diorama(id,backGrade){
  const d=DIORAMAS[id];const base=ONE_BASED.includes(id)?1:0;let i=0,inQuiz=false,done=false;
  app.innerHTML=`<button class="btn alt back">← Kelas ${backGrade}</button><h1>${d.icon} ${d.title}</h1>
  <div class="stage"><div class="scene">${d.svg}</div><div class="panel" id="panel"></div></div>`;
  app.querySelector('.back').onclick=()=>grade(backGrade);
  const svg=app.querySelector('svg'),panel=document.getElementById('panel');
  function draw(){
    svg.querySelectorAll('[data-step]').forEach(e=>e.classList.toggle('hide',+e.dataset.step>i+base));
    svg.querySelectorAll('.pulse-focus').forEach(e=>e.classList.remove('pulse-focus','pulse'));
    if(!inQuiz){const s=d.steps[i];
      s.focus.forEach(f=>{const e=svg.querySelector('#'+f);if(e)e.classList.add('pulse','pulse-focus')});
      panel.innerHTML=`<div class="step">Langkah ${i+1} dari ${d.steps.length}</div><h2>${s.title}</h2><div class="text">${s.text}</div><div class="fact">💡 <b>Tahukah kamu?</b> ${s.fact}</div>
      <div class="dots">${d.steps.map((_,k)=>`<i class="${k<=i?'on':''}"></i>`).join('')}</div>
      <div class="nav"><button class="btn alt" id="prev" ${i?'':'disabled'}>◀ Mundur</button><button class="btn" id="next">${i<d.steps.length-1?'Lanjut ▶':'Kuis! 🎯'}</button></div>`;
      document.getElementById('prev').onclick=()=>{i--;draw()};
      document.getElementById('next').onclick=()=>{if(i<d.steps.length-1){i++;draw()}else{inQuiz=true;draw()}};
    }else{
      const q=d.quiz;
      panel.innerHTML=`<div class="quiz"><h2>🎯 Kuis</h2><p class="text">${q.q}</p>${q.o.map((o,k)=>`<button class="opt" data-k="${k}">${o}</button>`).join('')}<p id="fb"></p></div>
      <div class="nav"><button class="btn alt" id="again">↺ Ulangi</button></div>`;
      document.getElementById('again').onclick=()=>{inQuiz=false;i=0;draw()};
      panel.querySelectorAll('.opt').forEach(b=>b.onclick=()=>{
        const ok=+b.dataset.k===q.a;b.classList.add(ok?'ok':'no');
        document.getElementById('fb').textContent=ok?(done?'Benar! 🎉':'Benar! Kamu dapat ⭐'):'Coba lagi ya 💪';
        if(ok&&!done){done=true;addStar()}});
    }
  }
  draw();
}
home();
