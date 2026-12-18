  const items = [
    { cat:'fan',      type:'video', title:'The Dropping Kurby', size:'tall',   src:'animations/drop_practice.mp4',
      date:'08.2023', description:'This is my first Blender work. The character is inspired by the Kurby. The work is to practice how to make object fall within a specific place and to be familiar with the render camera' },
    { cat:'fan',      type:'video', title:'The Foodpanda', size:'square', src:'animations/food_panda_practice.mp4',
      date:'02.2024', description:'This work is inspired by the food delivery brand called Foodpanda.' },
    { cat:'fan',      type:'video', title:'Happy New Year - Hello Kitty ver.', size:'square', src:'animations/happy_new_year.mp4',
      date:'02.2024', description:'This work is inspired by Hello Kitty and its combination with Japainese Daruma doll.' },
    { cat:'fan',      type:'video', title:'The Valorant Bear TV', size:'sqaure', src:'animations/Valorant_TV_bear.mp4',
      date:'02.2026', description:'The Tactibear is one of the character from Tactifriends of Valorant designed by Riot Games. I was inspired by its charming design and recreated it as a 3D model for practice.' },
    { cat:'fan',      type:'video', title:'The Lausanne-Flon Station', size:'wide',   src:'animations/flon_station.mp4',
      date:'04.2026', description:'This work is inspired by the Lausanne-Flon station.' },
    { cat:'fan',      type:'video', title:'The Mosh Bounce', size:'square',   src:'animations/mosh_bounce.mp4',
      date:'04.2026', description:'This work is inspired by one of the character from Tactifriends of Valorant designed by Riot Games.' },
    { cat:'fan',      type:'video', title:'The Supermario Blocks', size:'wide', src:'animations/supermario_blocks.mp4',
      date:'06.2026', description:'This work is inspired by the Supermario Question block.' },
    { cat:'fan',      type:'video', title:'By the riverbank with Chiikawa', size:'wide', src:'animations/riverbank_with_chiikawa.mp4',
      date:'08.2026', description:'This work is inspired by the famous character from Japan called Chiikawa. The background is the Lac Léman in Veyvey.' },
    { cat:'fan',      type:'video', title:'The HARIBO Gummy Bears', size:'wide', src:'animations/Gummy_Bears.mp4',
      date:'12.2026', description:'This work is inspired by the HARIBO gummy bears from Germany..' },
    { cat:'original', type:'image', title:'The Big Mouth', size:'tall',   src:'renders/big_mouth.jpeg',
      date:'01.2024', description:'This work is to practice to convert 2D art work to 3D object.' },
    { cat:'original', type:'image', title:'The Cozy Room', size:'square', src:'renders/cozy_room.jpeg',
      date:'01.2026', description:'This work is a scene depicting a cozy interior designed to create a warm and relaxing atmosphere. It focuses on environment modeling.' },
    { cat:'original', type:'video', title:'The Drop on Face', size:'wide', src:'animations/faces_drop.mp4',
      date:'01.2026', description:'This work is inspired by one of the trending challenges in the Blender community.' },
    { cat:'original', type:'video', title:'The Blue Valentine', size:'wide',   src:'animations/Blue_Valentine.mp4',
      date:'02.2026', description:'This work is inspired by NMIXX\'s song "Blue Valentine," the animation interprets the song title and the heartbreaking atmosphere.' },
    { cat:'original', type:'video', title:'The Valentine Rain', size:'square', src:'animations/the_valentine_rain.mp4',
      date:'02.2026', description:'This work is an animation featuring a romantic atmosphere with heart-shaped rain. The project explores simple visual storytelling through motion, lighting, and color.' },
    { cat:'original', type:'video', title:'The TV', size:'square',   src:'animations/the_TV.mp4',
      date:'06.2026', description:'This work is inspired by the old-fashioned TV with its combination with e-sports video.' },
    { cat:'original', type:'video', title:'The FIFA WORLD CUP 2026', size:'wide', src:'animations/the_FIFA_Finale.mp4',
      date:'07.2026', description:'This work is inspired by the 2026 FIFA World Cup Final, the animation recreates the celebration of the championship through stylized 3D animation and motion graphics.' },
    { cat:'original', type:'video', title: 'The Taipei City Series — Sky Lantern', size:'tall', src:'animations/tian_dong.mp4',
      date:'22.08.2026', description:'This work is inspired by the traditional sky lantern festival in Pingxi, New Taipei City, where people release sky lanterns into the night sky, carrying their wishes and hopes for the future.' },
    { cat:'original', type:'video', title: 'The Taipei City Series — Transformer Box', size:'wide', src:'animations/transformer_box.mp4',
      date:'11.08.2026', description:'This work is inspired by the distinctive transformer boxes found throughout the Taipei city. The work reimagines these overlooked objects through animation, highlighting their colors, forms, and presence in everyday life.' },
    { cat:'original', type:'video', title: 'The Taipei City Series — Traffic Light', size:'square', src:'animations/traffic_light.mp4',
      date:'13.08.2026', description:'This work is inspired by the traffic lights in Taipei City.' },
  ];

  const grid = document.getElementById('grid');
  const workTitle = document.getElementById('workTitle');
  const workCount = document.getElementById('workCount');
  const tabs = document.querySelectorAll('.tab[data-cat]');
  const catNames = { fan:'Fan Art', original:'Originals' };

  /* Pages inside /website-files/ are one folder deeper than the media
     folders (animations/, renders/), which live at the site root next to
     index.html. This prefixes every item.src so paths resolve correctly
     no matter which page is loading them. */
  const mediaBase = window.location.pathname.includes('/website-files/') ? '../' : '';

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
        mediaEl.src = mediaBase + item.src;
        mediaEl.muted = true; mediaEl.loop = true; mediaEl.playsInline = true; mediaEl.autoplay = true;
      } else {
        mediaEl = document.createElement('img');
        mediaEl.src = mediaBase + item.src;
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

  /* pages with a hero (the homepage) default to Originals;
     standalone gallery pages like fan-art.html default to Fan Art */
  const heroEl = document.querySelector('.hero');
  if(grid){ render(heroEl ? 'original' : 'fan'); }

  const nav = document.getElementById('siteNav');
  window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 40);
  });

  if(heroEl){
    const cubeStage = document.getElementById('cubeStage');
    const coordX = document.querySelector('#coordReadout span:nth-child(1) b');
    const coordY = document.querySelector('#coordReadout span:nth-child(2) b');
    const coordZ = document.querySelector('#coordReadout span:nth-child(3) b');
    let rotZ = 0;
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    heroEl.addEventListener('mousemove', (e) => {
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
  }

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
      el.src = mediaBase + item.src; el.controls = true; el.autoplay = true; el.loop = true;
    } else {
      el = document.createElement('img');
      el.src = mediaBase + item.src; el.alt = item.title;
    }
    el.addEventListener('error', () => {
      lbMedia.innerHTML = '<div class="placeholder" style="position:relative;width:480px;height:320px;"><span class="ph-title">' + (item.type==='video' ? 'Add video' : 'Add image') + '</span><span class="ph-label">' + item.src + '</span></div>';
    });
    lbMedia.appendChild(el);
    lbCaption.textContent = (catNames[item.cat] || item.seriesName || '') + ' — ' + item.title;
    lightbox.classList.add('open');
  }
  function closeLightbox(){
    lightbox.classList.remove('open');
    lbMedia.innerHTML = '';
  }
  lbClose.addEventListener('click', closeLightbox);
  lightbox.addEventListener('click', (e) => { if(e.target === lightbox) closeLightbox(); });
  document.addEventListener('keydown', (e) => { if(e.key === 'Escape') closeLightbox(); });


  const archiveList = document.getElementById('archiveList');
  const archiveCount = document.getElementById('archiveCount');

  if(archiveList){
    archiveCount.textContent = '— ' + String(items.length).padStart(2, '0') + ' pieces';

    items.forEach((item, i) => {
      const row = document.createElement('article');
      row.className = 'row';

      const mediaWrap = document.createElement('div');
      mediaWrap.className = 'row-media';

      let mediaEl;
      if(item.type === 'video'){
        mediaEl = document.createElement('video');
        mediaEl.src = mediaBase + item.src;
        mediaEl.muted = true; mediaEl.loop = true; mediaEl.playsInline = true; mediaEl.autoplay = true;
      } else {
        mediaEl = document.createElement('img');
        mediaEl.src = mediaBase + item.src;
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
      mediaWrap.addEventListener('click', () => openLightbox(item));

      const info = document.createElement('div');
      info.className = 'row-info';
      info.innerHTML =
        '<span class="row-index">' + String(i + 1).padStart(2, '0') + ' / ' + String(items.length).padStart(2, '0') + '</span>' +
        '<span class="tag">' + catNames[item.cat] + ' · ' + (item.type === 'video' ? 'Reel' : 'Still') + '</span>' +
        '<h2>' + item.title + '</h2>' +
        '<span class="row-date">' + item.date + '</span>' +
        '<p class="row-desc">' + item.description + '</p>';

      row.appendChild(mediaWrap);
      row.appendChild(info);
      archiveList.appendChild(row);
    });
  }


  const seriesData = [
  {
    name: 'The Taipei City Series',
    description: 'This series focuses on the Taipei City.',
    items: [
      { title:'The Taipei City Series — Transformer Box', type:'video', src:'animations/transformer_box.mp4', date:'11.08.2026', description:'Add a short description of this piece.' },
      { title:'The Taipei City Series — Traffic Light', type:'video', src:'animations/traffic_light.mp4', date:'13.08.2026', description:'Add a short description of this piece.' },
      { title:'The Taipei City Series — Sky Lantern', type:'video', src:'animations/tian_dong.mp4',   date:'22.08.2026', description:'Add a short description of this piece.' },
      // { title:'Taipei City Series — 04', type:'video', src:'animations/series_a_04.mp4', date:'YYYY.MM', description:'Add a short description of this piece.' },
    ],
  },
  // {
  //   name: 'Series B',
  //   description: 'Add a short description of what ties this series together.',
  //   items: [
  //     { title:'Series B — 01', type:'image', src:'renders/series_b_01.jpeg',   date:'YYYY.MM', description:'Add a short description of this piece.' },
  //     { title:'Series B — 02', type:'video', src:'animations/series_b_02.mp4', date:'YYYY.MM', description:'Add a short description of this piece.' },
  //     { title:'Series B — 03', type:'video', src:'animations/series_b_03.mp4', date:'YYYY.MM', description:'Add a short description of this piece.' },
  //   ],
  // },
];

const seriesListEl = document.getElementById('seriesList');

if(seriesListEl){
  seriesData.forEach(series => {
    series.items.forEach(item => { item.seriesName = series.name; });

    const block = document.createElement('div');
    block.className = 'series-block';

    const head = document.createElement('div');
    head.className = 'series-head';
    head.innerHTML =
      '<h2>' + series.name + '</h2>' +
      '<p>' + series.description + '</p>';
    block.appendChild(head);

    const sliderWrap = document.createElement('div');
    sliderWrap.className = 'slider';

    const track = document.createElement('div');
    track.className = 'slider-track';

    series.items.forEach(item => {
      const slide = document.createElement('div');
      slide.className = 'slide';

      const mediaWrap = document.createElement('div');
      mediaWrap.className = 'media-wrap';

      let mediaEl;
      if(item.type === 'video'){
        mediaEl = document.createElement('video');
        mediaEl.src = mediaBase + item.src;
        mediaEl.muted = true; mediaEl.loop = true; mediaEl.playsInline = true; mediaEl.autoplay = true;
      } else {
        mediaEl = document.createElement('img');
        mediaEl.src = mediaBase + item.src;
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
      overlay.innerHTML = '<div class="meta"><span class="tag">' + series.name + '</span><h3>' + item.title + '</h3></div>';

      slide.appendChild(mediaWrap);
      slide.appendChild(badge);
      slide.appendChild(overlay);
      slide.addEventListener('click', () => openLightbox(item));
      track.appendChild(slide);
    });

    sliderWrap.appendChild(track);

    const prevBtn = document.createElement('button');
    prevBtn.className = 'slider-arrow prev';
    prevBtn.setAttribute('aria-label', 'Scroll left');
    prevBtn.innerHTML = '‹';
    const nextBtn = document.createElement('button');
    nextBtn.className = 'slider-arrow next';
    nextBtn.setAttribute('aria-label', 'Scroll right');
    nextBtn.innerHTML = '›';

    function scrollByOne(dir){
      const slideEl = track.querySelector('.slide');
      const step = slideEl ? slideEl.getBoundingClientRect().width + 16 : track.clientWidth * 0.8;
      track.scrollBy({ left: dir * step, behavior:'smooth' });
    }
    prevBtn.addEventListener('click', () => scrollByOne(-1));
    nextBtn.addEventListener('click', () => scrollByOne(1));

    sliderWrap.appendChild(prevBtn);
    sliderWrap.appendChild(nextBtn);
    block.appendChild(sliderWrap);
    seriesListEl.appendChild(block);
  });
}