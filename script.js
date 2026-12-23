const toggle = document.querySelector('.menu');
const bar = document.querySelector('.bar');
const nav = document.querySelector('#navigation');
const cvPicker = document.querySelector('.cv-picker');
const cvToggle = cvPicker.querySelector('summary');
const narrow = matchMedia('(max-width: 52rem)');

function setMenu(open) {
  toggle.setAttribute('aria-expanded', String(open));
  toggle.querySelector('span').textContent = open ? 'Close' : 'Menu';
  toggle.querySelector('path').setAttribute('d', open ? 'M5 5l14 14M5 19 19 5' : 'M3 8h18M3 16h18');
}

toggle.hidden = false;
toggle.addEventListener('click', () => setMenu(toggle.getAttribute('aria-expanded') === 'false'));
cvToggle.addEventListener('click', () => setMenu(false));
document.addEventListener('click', event => {
  const link = event.target.closest('a');
  if (!bar.contains(event.target) || link) setMenu(false);
  if (link && cvPicker.contains(link)) cvToggle.focus({ preventScroll: true });
  if (!cvPicker.contains(event.target) || link) cvPicker.open = false;
});
cvPicker.addEventListener('focusout', event => {
  if (event.relatedTarget && !cvPicker.contains(event.relatedTarget)) cvPicker.open = false;
});
bar.addEventListener('focusout', event => {
  if (event.relatedTarget && !bar.contains(event.relatedTarget)) setMenu(false);
});
document.addEventListener('keydown', event => {
  if (event.key !== 'Escape') return;
  if (cvPicker.open) {
    cvPicker.open = false;
    cvToggle.focus();
  } else if (toggle.getAttribute('aria-expanded') === 'true') {
    setMenu(false);
    toggle.focus();
  }
});
narrow.addEventListener('change', () => {
  setMenu(false);
  cvPicker.open = false;
});

const links = Array.from(nav.querySelectorAll('a'));
const targets = links.map(link => document.getElementById(link.hash.slice(1)));
let current;
function markSection() {
  const atEnd = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 3;
  const line = Math.min(window.innerHeight * .38, 260);
  const index = atEnd ? links.length - 1 : targets.findLastIndex(target => target.getBoundingClientRect().top <= line);
  if (index === current) return;
  current = index;
  links.forEach((link, i) => {
    if (i === index) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  });
}
window.addEventListener('scroll', markSection, { passive: true });
window.addEventListener('resize', markSection);
markSection();

const copyButton = document.querySelector('.copy');
const statusText = document.querySelector('.copy-status');
if (navigator.clipboard?.writeText) {
  copyButton.hidden = false;
  let timer;
  copyButton.addEventListener('click', async () => {
    const address = document.querySelector('#address');
    try {
      await navigator.clipboard.writeText(address.textContent);
      statusText.textContent = 'Email address copied';
    } catch {
      window.getSelection().selectAllChildren(address);
      statusText.textContent = 'Address selected. Copy it manually.';
    }
    clearTimeout(timer);
    timer = setTimeout(() => { statusText.textContent = ''; }, 3200);
  });
}

// Decorative line studies. These are illustrations, independent of the research data.
function draw(svg, d, weight = 1, opacity = 1) {
  const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
  path.setAttribute('d', d);
  path.setAttribute('stroke-width', weight);
  path.setAttribute('opacity', opacity);
  svg.appendChild(path);
}
const waves = document.querySelector('.waves');
for (let i = 0; i < 32; i++) {
  const t = i / 31;
  draw(waves, `M0 222 C65 ${222 - 23*t} 88 ${47 + 245*t} 161 ${162 + t*94}
    S259 ${420 - 130*t} 329 ${252 - 45*t}
    S479 ${-98 + 275*t} 578 ${117 + 132*t}
    S734 ${405 - 210*t} 820 ${203 - 42*t} S923 214 1000 197`, .93, .38 + .24*t);
}

const speech = document.querySelector('.speech');
for (let i = 0; i <= 104; i++) {
  const x = 30 + i*2.5;
  const envelope = Math.sin(i*.097)**2 * Math.sin(i*.03)**.5;
  const h = 1.3 + envelope * (18 + 26*Math.cos(i*3.9)**2);
  draw(speech, `M${x} ${68-h}v${2*h}`, 1.35, .94);
}
const hills = document.querySelector('.hills');
const bridge = document.querySelector('.bridge');
for (let i = 0; i < 17; i++) {
  const y = i * 2.8;
  draw(hills, `M-10 ${88 + y} Q24 ${96 + y} 70 ${60 + y} T141 ${61 + y}
    Q160 ${76 + y} 199 ${44 + y} T269 ${46 + y} T335 ${78 + y}`, 1.1, .85);
  draw(bridge, `M-8 ${116 - y/2} Q78 ${-45 + y*3} 160 ${116 - y}
    Q242 ${-45 + y*3} 328 ${116 - y/2}`, 1, .9);
}
