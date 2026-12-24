// ON PAGE LOAD
window.addEventListener('load',() => {

  // LOADING SCREEN
  const loading = document.querySelector('.loading');
  loading.classList.add('fadeaway');
  setTimeout(() => {
    loading.style.display = 'none';
  }, 500);

  // VIDEO 0.5
  const video = [document.querySelector('.bgvid'),document.querySelector('.bgfvid')];
  video.forEach(video => {
    video.play();
    video.playbackRate = 0.5;
  })

  // INITIAL PARALLAX SCROLL UPDATE
  updateScroll();
})


// BACKGROUND CHANGE
const divider = document.querySelector('.montages');
const bg = document.querySelector('.vidbox');
function bgChange() {
  const dividerHeight = divider.offsetHeight;
  const crop1 = bg.offsetHeight;
  const crop2 = divider.getBoundingClientRect().top;
  const crop = crop1 - crop2 - (dividerHeight/2);
  bg.style.clipPath = `inset(0 0 ${crop}px 0)`;
}
bgChange();
document.addEventListener('scroll', () => {
  window.requestAnimationFrame(bgChange());
});


// MONTAGE BANNER PARALLAX
const banner = document.querySelector('.banner');
const bannerBox = document.querySelector('.bannerbox');
function updateScroll() {
  const bannerBoxRect = bannerBox.getBoundingClientRect();
  const mapHeight = bannerBoxRect.top + window.scrollY;
  const bannerHeight = bannerBoxRect.height;
  const X1 = mapHeight + bannerHeight - window.innerHeight;
  const X2 = mapHeight - 10;
  const M = 30 / (X2 - X1);
  const B = -(M*X1);
  const X = window.scrollY;
  const translator = M*X + B - 15;
  banner.style.transform = `translateY(calc(${translator}%))`;
}
window.addEventListener('resize', () => {
  requestAnimationFrame(updateScroll);
});
window.addEventListener('scroll', () => {
  requestAnimationFrame(updateScroll);
});


// COUNTRIES
// world
const world = document.querySelector('#world');
const worldBs = Array.from(document.querySelectorAll('.worldb'));
// country maps
const usa = document.querySelector('#usa');
const arabia = document.querySelector('#arabia');
// animated countries
const usA = document.querySelector('#usa48');
const arabA = document.querySelector('#araba');
const nothing = document.querySelector('title');
const allMaps = [
  {map: world, animate: nothing},
  {map: usa, animate: usA},
  {map: arabia, animate: arabA}
];
// country buttons
const usaB = document.querySelector('#usab');
const araB = document.querySelector('#arab');
const ctryB = [
  {button: usaB, map: usa, animate: usA},
  {button: araB, map: arabia, animate: arabA}
]
// toggle World/USA
function openMap(mapOn) {
  allMaps.forEach(({map, animate}) => {
    if(map.classList.contains('active')){
      map.classList.remove('active');
      animate.classList.remove('active');
    };
  })
  mapOn.classList.add('active');
}
// country button listener
ctryB.forEach(({button, map, animate}) => {
  button.addEventListener('click', () => {
    animate.classList.add('active');
    openMap(map);
  })
})
// globe button listener
worldBs.forEach(button => {
  button.addEventListener('click', () => {
    openMap(world);
  })
});


// MONTAGE FULLSCREEN VIDEO
const positions = ['tl','tr','bl','br','l','r'];
function positionToggle(ytVid, toggle, onoff) {
  positions.forEach(position => {
    if(ytVid.classList.contains(position)) {
      ytVid.classList[toggle](`${position}${onoff}`);
    }
  })
}
let vidOn = false;
function videoOnAnimation(video, vidtype, ytvid, ytvidclass, playbtn, monVidOn) {
  vidtype.forEach(video => {
    if(video.classList.contains(monVidOn)){}
    else videoOff(video, vidtype);
  });
  video.style.zIndex = 3;
  ytvid.classList.add(ytvidclass);
  playbtn.style.opacity = 0;
  playbtn.style.pointerEvents = 'none';
  positionToggle(ytvid,'add','on');
}
function videoOn(video, vidtype) {
  vidOn = true;
  const player = video.querySelector('.btncircle');
  const playBtn = video.querySelector('.playbtn');
  const ytVid = video.querySelector('.ytvid');
  if (!playBtn || !ytVid) return;
  let ytvidClass = "mytvidon";
  if(vidtype === filmVideos) {
    ytvidClass = "fytvidon";
  }
  player.addEventListener('click', () => {
    videoOnAnimation(video, vidtype, ytVid, ytvidClass, playBtn)
  })
}
function videoOff(video, vidtype) {
  vidOn = false;
  const playBtn = video.querySelector('.playbtn');
  const ytVid = video.querySelector('.ytvid');
  if (!playBtn || !ytVid) return;
  let ytvidClass = "mytvidon";
  if(vidtype === filmVideos) {
    ytvidClass = "fytvidon";
  }
  if(ytVid.classList.contains(ytvidClass)){
    positionToggle(ytVid,'add','off');
    video.style.zIndex = 2;
    setTimeout(() => {
      video.style.zIndex = 1;
      ytVid.classList.remove(ytvidClass);
      playBtn.style.opacity = 1;
      playBtn.style.pointerEvents = 'all';
      positionToggle(ytVid,'remove','on');
      positionToggle(ytVid,'remove','off');
    }, 300);
  }
}
const montVideos = Array.from(document.querySelectorAll('.montbox'));
const filmVideos = Array.from(document.querySelectorAll('.shortbox'));
montVideos.forEach(video => videoOn(video, montVideos));
filmVideos.forEach(video => videoOn(video, filmVideos));
document.addEventListener('click', (e) =>{
  if(e.target.classList.contains('btncircle')) return;
  else {
    filmVideos.forEach(video => videoOff(video, filmVideos));
    if(e.target.parentElement.classList.contains('montb')) {
      return;
    }
    else {
      montVideos.forEach(video => videoOff(video, montVideos));
    }
  }
})


// CLICKED COUNTRY 2 MONTAGE
const countries = Array.from(document.querySelectorAll('.ctry'));
const countryMap = [
  {country: 'safricab', target:'mon5'},
  {country: 'cyprusb', target:'mon4'},
  {country: 'hungaryb', target:'mon5'},
  {country: 'thaib', target:'mon5'},
  {country: 'nepalb', target:'mon5'},
  {country: 'qatarb', target:'mon5'},
  {country: 'lankab', target:'mon5'},
  {country: 'japanb', target:'mon5'},
  {country: 'uaeb', target:'mon5'}
]
function scroll2Montage(target) {
  const viewBottom = window.innerHeight + window.scrollY;
  const bannerRect = bannerBox.getBoundingClientRect();
  const montageMid = bannerRect.bottom + window.scrollY - (bannerRect.height / 2);
  const scrollDistance = montageMid - viewBottom + (window.innerHeight / 2);
  window.scrollBy({
    top: scrollDistance,
    behavior: 'smooth'
  });
  if(arabia.classList.contains('active')) openMap(world);
  montVideos.forEach(video => {
    if(video.classList.contains(target)) {
      const playBtn = video.querySelector('.playbtn');
      const ytVid = video.querySelector('.ytvid');
      let ytvidClass = "mytvidon";
      videoOnAnimation(video, montVideos, ytVid, ytvidClass, playBtn, target);
    }
  })
}
countryMap.forEach(({country, target}) => {
  const countryB = document.getElementById(country);
  countryB.addEventListener('click', () => {
    scroll2Montage(target);
  })
})


// STATES
const tx = document.querySelector('#tx');
const ca = document.querySelector('#ca');
const ak = document.querySelector('#ak');
const texas = document.querySelector('#texasbox');
const cali = document.querySelector('#calibox');
const alaska = document.querySelector('#alaskabox');
const stateKey = {
  t: texas,
  c: cali,
  a: alaska
}
const states = [texas, cali, alaska];
const stateButtons = [
  {button: tx, state: texas},
  {button: ca, state: cali},
  {button: ak, state: alaska}
]
const sx = document.querySelectorAll('.sx');

// open states
function openState(state) {
  let stateOpen = state;
  state.classList.add('active');
  sx.forEach(x => x.classList.add('active'));
}
stateButtons.forEach(({button, state}) => {
  button.addEventListener('click', () => {
    openState(state);
  })
});

// close states
function closeState() {
  states.forEach(state => state.classList.remove('active'));
};
sx.forEach(ex => ex.addEventListener('click',closeState));


// CITIES
const cx = document.querySelectorAll('.cx');
// city buttons
// TX
const au = document.getElementById('au');
const cs = document.getElementById('cs');
const df = document.getElementById('df');
const ho = document.getElementById('ho');
const sa = document.getElementById('sa');
const tp = document.getElementById('tp');
const wa = document.getElementById('wa');
// CA
const an = document.getElementById('an');
const la = document.getElementById('la');
const sf = document.getElementById('sf');
// Arabia
const ks = document.getElementById('ks');
// city lightboxes
// TX
const aus = document.getElementById('austin');
const cst = document.getElementById('college');
const dfw = document.getElementById('dfw');
const hou = document.getElementById('houston');
const ant = document.getElementById('antonio');
const tem = document.getElementById('temple');
const wac = document.getElementById('waco');
// CA
const ana = document.getElementById('anaheim');
const los = document.getElementById('losangeles');
const saf = document.getElementById('sanfran');
// Arabia
const ksa = document.getElementById('saudi');
const araBox = document.getElementById('araBox');
// city key maps
const TXcityMap = [
  {button: au, city: aus},
  {button: cs, city: cst},
  {button: df, city: dfw},
  {button: ho, city: hou},
  {button: sa, city: ant},
  {button: tp, city: tem},
  {button: wa, city: wac}
]
const CAcityMap = [
  {button: an, city: ana},
  {button: la, city: los},
  {button: sf, city: saf}
]
const ArabiaMap = [
  {button: ks, city: ksa}
]
const cityMaps = [
  {map: TXcityMap, state: texas},
  {map: CAcityMap, state: cali},
  {map: ArabiaMap, state: arabia}
]
const txCities = TXcityMap.map(({city}) => city);
const caCities = CAcityMap.map(({city}) => city);
const arCities = ArabiaMap.map(({city}) => city);
const cities = [... txCities, ... caCities, ... arCities];
// key shortcuts
let cityOpen = false;
const texasKey = {
  a: aus,
  c: cst,
  d: dfw,
  h: hou,
  s: ant,
  t: tem,
  w: wac
}
const caliKey = {
  a: ana,
  l: los,
  s: saf
}
const arabiaKey = {
  s: ksa
}

// open cities
function openCity (city, state) {
  state.style.backgroundColor = 'rgba(0, 0, 0, 0)';
  if (state instanceof SVGElement === false) {
    stateImage = state.querySelector('svg')
    stateImage.style.opacity = 0
  }
  const title = city.querySelector('.citytitle')
  title.classList.add('titleflip')
  city.classList.add('active')
  cityOpen = true;
  loopOn = true;
  slideShow(city);
}
cityMaps.forEach(({map, state}) => {
  map.forEach(({button, city}) => {
    button.addEventListener('click', () => {
      openCity(city, state);
    });
  })
})
// close cities
function closeCity(stateOn) {
  stateImage = stateOn.querySelector('svg')
  if(stateOn.classList.contains('active')){
    stateOn.style.backdropFilter = 'blur(5px)';
    stateOn.style.backgroundColor = 'rgba(0, 0, 0, 0.5)';
    stateImage.style.opacity = 1
  }
  cities.forEach(city => {
    const title = city.querySelector('.citytitle')
    title.classList.remove('titleflip')
    city.classList.remove('active');
    loopOn = false;
    slideOff(city);
  });
  sx.forEach(x => x.classList.add('active'));
  cityOpen = false;
};
cx.forEach(ex => ex.addEventListener('click', () => {
  let stateBox = ex.parentElement.parentElement.parentElement.parentElement;
  closeCity(stateBox);
  closeFilm();
}));


// SHORT FILMS
const milk = document.querySelector('#milk');
const quest = document.querySelector('#quest');
const milkB = document.querySelector('#milkb');
const questB = document.querySelector('#questb');
let filmOpen = false;
const filmKey = [
  {button: milkB, film: milk},
  {button: questB, film: quest}
]
function openFilm(film) {
  film.classList.add('active');
  filmOpen = true;
  const title = film.querySelector('.citytitle');
  title.classList.add('titleflip');
}
function closeFilm() {
  filmKey.forEach(({button, film}) => {
    film.classList.remove('active');
    filmOpen = false;
    const title = film.querySelector('.citytitle');
    title.classList.remove('titleflip');
  })
}
filmKey.forEach(({button, film}) => {
  button.addEventListener('click', () => {
    openFilm(film);
  })
})


// TN ANIMATION
// animation on
let loopOn = false;
const animateTime = 4000;
function slideShow(city) {
  // loop animation
  function slideLoop(tns, tnCount, circle) {
    let endedAt = performance.now();
    const duration = animateTime * tnCount;
    function loop(timestamp){
      if (!loopOn) return;
      if (timestamp - endedAt >= duration){
        endedAt = timestamp;
        slides(tns, tnCount, circle);
      }
      requestAnimationFrame(loop);
    }
    requestAnimationFrame(loop);
  }
  // add cycle animation to each tn
  function slides(tns, tnCount, circle){
    circle.forEach(circle => circle.classList.remove('circleon'));
    tns.slice().reverse().forEach((tn, index) => {
      // slideshow animation
      tn.classList.remove('tncycle');
      void tn.offsetWidth;
      tn.classList.add('tncycle');
      tn.style.animationDelay = `${index * animateTime}ms`;
      // circle animation
      circle[index].classList.add('circleon');
      circle[index].style.animationDelay = `${index * animateTime}ms`;      
    });
  }
  // apply animation to each slideshow
  const tnBoxes = city.querySelectorAll('.slideshow');
  tnBoxes.forEach(box => {
    const circle = Array.from(box.querySelectorAll('.circles>svg'));
    circle[0].classList.add('fcircleon');
    const tns = Array.from(box.querySelectorAll('img'));
    const tnCount = tns.length;
      circle[0].classList.remove('fcircleon');
      slides(tns, tnCount, circle);
      slideLoop(tns, tnCount, circle);
  });
}
// animation off
function slideOff(city) {
  const tnBoxes = city.querySelectorAll('.slideshow');
  tnBoxes.forEach(box => {
    const circle = Array.from(box.querySelectorAll('.circles>svg'));
    circle.forEach(circle => circle.classList.remove('circleon'));
    circle[0].classList.remove('fcircleon');
    circle[0].style.animationDelay = `0ms`;
    const tns = Array.from(box.querySelectorAll('img'));
    tns.slice().reverse().forEach((tn) => {
      void tn.offsetWidth;
      tn.classList.remove('tncycle');
    });
  });
}


// MENU
let menuOn = false;
let subOpen = false;
const menuKey = document.querySelectorAll('#menukey');
const mmenu = document.querySelector('#m')
const story = document.querySelector('#s')
const directsMap = {
  m: mmenu,
  o: story
}
// menu items
const hvlogs = document.querySelector('.hmenu');
const cvlogs = document.querySelector('.cmenu');
const tvlogs = document.querySelector('.tmenu');
const menuMap = {
  h: hvlogs,
  c: cvlogs,
  t: tvlogs
};
const menuItems = Object.values(menuMap);
// home items
const avlogs = document.querySelector('#a')
const fvlogs = document.querySelector('#ff')
const fhvlogs = document.querySelector('#fh')
const homeMap = {
  a: avlogs,
  f: fvlogs,
  s: fhvlogs
}
// college items
const b1vlogs = document.querySelector('#b1')
const fcvlogs = document.querySelector('#fc')
const b2vlogs = document.querySelector('#b2')
const collegeMap = {
  b: b1vlogs,
  f: fcvlogs,
  a: b2vlogs
}
// travel items
const wvlogs = document.querySelector('#w')
const pvlogs = document.querySelector('#p')
const travelMap = {
  w: wvlogs,
  p: pvlogs
}
// close submenus
function closeSubmenu(menu) {
  menu.classList.remove('menuactive')
  subMenu = false;
}
document.addEventListener('click', (e) =>{
  if(e.target.classList.contains('menubutton')) {
    return
  }
  else menuItems.forEach(item => closeSubmenu(item))
})
// open submenu
function openSubmenu(menu) {
  if(menuOn === true) {
    menuItems.forEach(item => {
      closeSubmenu(item);
    })
    menu.classList.add('menuactive')
    subMenu = true;
  }
}
menuItems.forEach(item => {
  item.addEventListener('click', () => {
    menuOn = true;
    openSubmenu(item);
  })
})


// KEY SHORTCUTS
document.addEventListener('keydown', (e) => {
  if(vidOn = false && e.key === 'Escape') {
    montVideos.forEach(video => videoOff(video, montVideos));
    filmVideos.forEach(video => videoOff(video, filmVideos));
    return;
  }
  // city open
  if(cityOpen === true) {
    if(e.key === 'Escape') {
      states.forEach(state => closeCity(state));
      return;
    }
  }
  // film open
  if(filmOpen === true) {
    if(e.key === 'Escape') return closeFilm();
  }
  // Arabia open
  else if(arabia.classList.contains('active')){
    if(e.key === 'Escape') return openMap(world);
    else if(arabiaKey[e.key]) return openCity(arabiaKey[e.key], arabia);
  }
  // TX open
  else if(texas.classList.contains('active')){
    if(e.key === 'Escape') return closeState();
    else if(texasKey[e.key]) return openCity(texasKey[e.key], texas);
  }
  // CA open
  else if(cali.classList.contains('active')){
    if(e.key === 'Escape') return closeState();
    else if(caliKey[e.key]) return openCity(caliKey[e.key], cali);
  }
  // AK open
  else if(alaska.classList.contains('active')){
    if(e.key === 'Escape') return closeState();;
  }
  // menu shortcuts
  else if(e.key === 'Control' && menuOn === false) {
    menuOn = true;
    menuKey.forEach(key => key.classList.add('menukey'));
    return;
  }
  else if((e.key === 'Control' || (e.key === 'Escape' && subMenu === false)) && menuOn === true) {
    menuOn = false;
    menuKey.forEach(key => key.classList.remove('menukey'));
    return;
  }
  // open menu items
  else if(menuOn === true){
    // go to Main/Story
    if(directsMap[e.key]){
      return directsMap[e.key].click();
    }
    // open submenus
    if(menuMap[e.key]){
      Object.values(menuMap).forEach(closeSubmenu);
      return openSubmenu(menuMap[e.key]);
    }
    // go to subpage
    else if(hvlogs.classList.contains('menuactive') && homeMap[e.key]){
      return homeMap[e.key].click();
    }
    else if(cvlogs.classList.contains('menuactive') && collegeMap[e.key]){
      return collegeMap[e.key].click();
    }
    else if(tvlogs.classList.contains('menuactive') && travelMap[e.key]){
      return travelMap[e.key].click();
    }
    // close submenu items
    else if(e.key === 'Escape') return menuItems.forEach(item => closeSubmenu(item))
  }
  // toggle world/USA
  else if(usa.classList.contains('active')) {
    if(stateKey[e.key]) return openState(stateKey[e.key]);
    if(e.key === 'Escape') return openMap(world);
  }
  else if(world.classList.contains('active')) {
    if(e.key === 'u') {
      openMap(usa);
      usA.classList.add('active');
    }
    if(e.key === 'a') {
      openMap(arabia);
      arabA.classList.add('active');
    }
  }
});