
// ---- Active nav link ----
function setActiveLinks(){
  const path = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav a, .mobile-nav a').forEach(a=>{
    const href = a.getAttribute('href');
    if ((path === '' && href.endsWith('index.html')) || href.endsWith(path)) {
      a.classList.add('active');
    }
  });
}

// ---- Mobile menu ----
function setupHamburger(){
  const btn = document.querySelector('.hamburger');
  const mobile = document.querySelector('.mobile-nav');
  if(!btn || !mobile) return;
  btn.addEventListener('click', ()=> mobile.classList.toggle('open'));
}

// ---- Simple slideshow (on pages that have .slide) ----
function setupSlideshow(){
  const slides = document.querySelectorAll('.slide');
  if(!slides.length) return;
  let i = 0;
  slides[0].classList.add('show');
  setInterval(()=>{
    slides[i].classList.remove('show');
    i = (i+1) % slides.length;
    slides[i].classList.add('show');
  }, 4000);
}

// ---- News data (edit here to update news) ----
const NEWS_ITEMS = [
  { title: "School Reopens September 5th", date: "Aug 20, 2025", content: "Springfield School reopens for the new term on Sep 5. Welcome back!" },
  { title: "Sports Festival", date: "Jul 30, 2025", content: "Join our annual Sports Festival. Parents are warmly invited." },
  { title: "New ICT Lab", date: "Jun 10, 2025", content: "We opened a state-of-the-art ICT Lab with 30 modern computers." }
];

// ---- Render news to any page with #news-list ----
function renderNews(){
  const list = document.getElementById('news-list');
  if(!list) return;
  list.innerHTML = "";
  NEWS_ITEMS.forEach(item=>{
    const div = document.createElement('div');
    div.className = 'news-item';
    div.innerHTML = `<h3>${item.title}</h3><small>${item.date}</small><p>${item.content}</p>`;
    list.appendChild(div);
  });
}

// ---- Events data ----
const EVENTS = [
  { title:"PTA Meeting", date:"Sep 10, 2025", time:"4:00 PM", location:"Assembly Hall" },
  { title:"Inter-House Sports", date:"Oct 2, 2025", time:"8:00 AM", location:"School Field" },
  { title:"Science Fair", date:"Nov 15, 2025", time:"10:00 AM", location:"ICT Lab" },
];

function renderEvents(){
  const wrap = document.getElementById('events-list');
  if(!wrap) return;
  wrap.innerHTML = "";
  EVENTS.forEach(ev=>{
    const item = document.createElement('div');
    item.className = 'news-item';
    item.innerHTML = `<h3>${ev.title}</h3><small>${ev.date} • ${ev.time} • ${ev.location}</small>`;
    wrap.appendChild(item);
  });
}

// ---- Footer year ----
function setYear(){
  const y = document.getElementById('year');
  if(y) y.textContent = new Date().getFullYear();
}

// ---- Forms (front-end only; Netlify handles backend when deployed) ----
function setupForms(){
  document.querySelectorAll('form:not([data-real])').forEach(form=>{
    form.addEventListener('submit', e=>{
      if(!form.hasAttribute('data-netlify')) { // let Netlify forms submit normally
        e.preventDefault();
      }
      const required = form.querySelectorAll('[required]');
      for(const field of required){
        if(!field.value.trim()){
          alert('Please complete all required fields.');
          field.focus();
          return;
        }
      }
      if(!form.hasAttribute('data-netlify')){
        alert('Thanks! Your submission was received.');
        form.reset();
      }
    });
  });
}




// ---- Dark mode ----
function setupTheme(){
  const root = document.documentElement;
  const toggle = document.getElementById('theme-toggle');
  const stored = localStorage.getItem('theme');
  if(stored){ root.setAttribute('data-theme', stored); }
  if(toggle){
    toggle.textContent = root.getAttribute('data-theme') === 'dark' ? '☀️ Light' : '🌙 Dark';
    toggle.addEventListener('click', ()=>{
      const current = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      root.setAttribute('data-theme', current);
      localStorage.setItem('theme', current);
      toggle.textContent = current === 'dark' ? '☀️ Light' : '🌙 Dark';
    });
  }
}

// ---- Gallery modal ----
function setupGalleryModal(){
  const modal = document.getElementById('modal');
  const modalImg = document.getElementById('modal-img');
  if(!modal || !modalImg) return;
  document.querySelectorAll('.gallery-grid img').forEach(img=>{
    img.addEventListener('click', ()=>{
      modalImg.src = img.src;
      modal.classList.add('open');
    });
  });
  modal.addEventListener('click', ()=> modal.classList.remove('open'));
}

document.addEventListener('DOMContentLoaded', ()=>{
  setActiveLinks();
  setupHamburger();
  setupSlideshow();
  renderNews();
  renderEvents();
  setYear();
  setupForms();
  setupTheme();
  setupGalleryModal();
});


