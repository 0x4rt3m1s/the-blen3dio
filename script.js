  const items = [
    { cat:'fan',      type:'video', title:'Untitled 01', size:'tall',   src:'animations/drop_practice.mp4' },
    { cat:'fan',      type:'video', title:'Untitled 03', size:'square', src:'animations/food_panda_practice.mp4' },
    { cat:'fan',      type:'video', title:'Untitled 04', size:'wide', src:'animations/supermario_blocks.mp4' },
    { cat:'fan',      type:'video', title:'Untitled 05', size:'wide',   src:'animations/flon_station.mp4' },
    { cat:'fan',      type:'video', title:'Untitled 06', size:'square', src:'animations/happy_new_year.mp4' },
    { cat:'fan',      type:'video', title:'Untitled 07', size:'wide',   src:'animations/mosh_bounce.mp4' },
    { cat:'fan',      type:'video', title:'Untitled 08', size:'wide', src:'animations/Valorant_TV_bear.mp4' },
    { cat:'original', type:'video', title:'Untitled 01', size:'wide',   src:'animations/Blue_Valentine.mp4' },
    { cat:'original', type:'video', title:'The TV', size:'square',   src:'animations/the_TV.mp4' },
    { cat:'original', type:'image', title:'The Big Mouth', size:'tall',   src:'renders/big_mouth.jpeg' },
    { cat:'original', type:'video', title:'Untitled 03', size:'square', src:'animations/the_valentine_rain.mp4' },
    { cat:'original', type:'video', title:'Untitled 02', size:'wide', src:'animations/faces_drop.mp4' },
    { cat:'original', type:'video', title:'The FIFA 2026', size:'wide', src:'animations/the_FIFA_Finale.mp4' },
    { cat:'original', type:'image', title:'The Cozy Room', size:'square', src:'renders/cozy_room.jpeg' },
  ];

  const grid = document.getElementById('grid');
  const workTitle = document.getElementById('workTitle');
  const workCount = document.getElementById('workCount');
  const tabs = document.querySelectorAll('.tab');
  const catNames = { fan:'Fan Works', original:'Originals' };

  function render(cat){
    grid.innerHTML = '';
    const list = items.filter(i => i.cat === cat);
    workTitle.textContent = catNames[cat];
    workCount.textContent = '— ' + String(list.length).padStart(2,'0') + ' pieces';

    list.forEach(item => {
      const card = document.createElement('div');
      card.className = 'card ' + item.size;

      const mediaWrap = document.createElement('div');
      mediaWrap.className = 'media-wrap';

      let mediaEl;
      if(item.type === 'video'){
        mediaEl = document.createElement('video');
        mediaEl.src = item.src;
        mediaEl.muted = true; mediaEl.loop = true; mediaEl.playsInline = true; mediaEl.autoplay = true;
      } else {
        mediaEl = document.createElement('img');
        mediaEl.src = item.src;
        mediaEl.loading = 'lazy';
        mediaEl.alt = item.title;
      }

      mediaEl.addEventListener('error', () => {
        mediaWrap.innerHTML = '';
        const ph = document.createElement('div');
        ph.className = 'placeholder';
        ph.innerHTML = '<span class="ph-title">' + (item.type === 'video' ? 'Add video' : 'Add image') + '</span><span class="ph-label">' + item.src + '</span>';
        mediaWrap.appendChild(ph);
      });

      mediaWrap.appendChild(mediaEl);

      const badge = document.createElement('span');
      badge.className = 'kind-badge';
      badge.textContent = item.type === 'video' ? 'Reel' : 'Still';

      const overlay = document.createElement('div');
      overlay.className = 'overlay';
      overlay.innerHTML = '<div class="meta"><span class="tag">' + catNames[item.cat] + '</span><h3>' + item.title + '</h3></div>';

      card.appendChild(mediaWrap);
      card.appendChild(badge);
      card.appendChild(overlay);

      card.addEventListener('click', () => openLightbox(item));
      grid.appendChild(card);
    });
  }

  tabs.forEach(tab => {
    tab.addEventListener('click', (e) => {
      e.preventDefault();
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      render(tab.dataset.cat);
      document.getElementById('work').scrollIntoView({ behavior:'smooth' });
    });
  });

  render('fan');

  const nav = document.getElementById('siteNav');
  window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 40);
  });

  const cubeStage = document.getElementById('cubeStage');
  const coordX = document.querySelector('#coordReadout span:nth-child(1) b');
  const coordY = document.querySelector('#coordReadout span:nth-child(2) b');
  const coordZ = document.querySelector('#coordReadout span:nth-child(3) b');
  let rotZ = 0;
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  document.querySelector('.hero').addEventListener('mousemove', (e) => {
    const { innerWidth:w, innerHeight:h } = window;
    const nx = (e.clientX / w - 0.5);
    const ny = (e.clientY / h - 0.5);
    if(!reduceMotion){
      cubeStage.style.transform = 'translateY(-50%) rotateY(' + (nx*22) + 'deg) rotateX(' + (-ny*22) + 'deg)';
    }
    coordX.textContent = (nx*38).toFixed(1);
    coordY.textContent = (ny*-38).toFixed(1);
  });

  setInterval(() => {
    rotZ = (rotZ + 1.2) % 360;
    coordZ.textContent = rotZ.toFixed(1);
  }, 90);

  document.getElementById('year').textContent = new Date().getFullYear();

  /* lightbox */
  const lightbox = document.getElementById('lightbox');
  const lbMedia = document.getElementById('lbMedia');
  const lbCaption = document.getElementById('lbCaption');
  const lbClose = document.getElementById('lbClose');

  function openLightbox(item){
    lbMedia.innerHTML = '';
    let el;
    if(item.type === 'video'){
      el = document.createElement('video');
      el.src = item.src; el.controls = true; el.autoplay = true; el.loop = true;
    } else {
      el = document.createElement('img');
      el.src = item.src; el.alt = item.title;
    }
    el.addEventListener('error', () => {
      lbMedia.innerHTML = '<div class="placeholder" style="position:relative;width:480px;height:320px;"><span class="ph-title">' + (item.type==='video' ? 'Add video' : 'Add image') + '</span><span class="ph-label">' + item.src + '</span></div>';
    });
    lbMedia.appendChild(el);
    lbCaption.textContent = catNames[item.cat] + ' — ' + item.title;
    lightbox.classList.add('open');
  }
  function closeLightbox(){
    lightbox.classList.remove('open');
    lbMedia.innerHTML = '';
  }
  lbClose.addEventListener('click', closeLightbox);
  lightbox.addEventListener('click', (e) => { if(e.target === lightbox) closeLightbox(); });
  document.addEventListener('keydown', (e) => { if(e.key === 'Escape') closeLightbox(); });
