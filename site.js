portfolio({
  media:'media/',
  captions:[['en','English'], ['zh','Mandarin']],
  poster:{ studio:'studio.png', reel:'item2.jpg' },
  ui:{
    failed:'This file couldn’t load.', retry:'Try again', direct:'Open file',
    captions:'Subtitles couldn’t load.', media:'Project media'
  },
  labels:{
    'reel.mp4':'Showreel', 'item1.mp4':'Soda', 'item2.mp4':'Perfume', 'item6.mp4':'Serum',
    'studio.mp4':'Studio tour · Mandarin', 'studio.png':'Editor', 'queue.png':'Render queue',
    'launch-en.mp4':'English · 40s', 'launch-zh.mp4':'Mandarin · 43s',
    'orders.mp4':'Order tutorial', 'inventory.mp4':'Inventory tutorial',
    'ocr-1440.png':'Scanned PDF', 'mismatch.png':'Amount check',
    'inbox-1440.png':'Inbox', 'report.png':'Monthly report', 'overview.png':'Overview',
    'review.png':'Order review', 'inventory.png':'Stock', 'posting-preview-1280.png':'Posting preview'
  },
  projects:{
    studio:{
      name:'VideoFlow / Creative automation', title:'A spreadsheet becomes a video catalog',
      files:['studio.mp4','item2.mp4','item1.mp4','studio.png','queue.png'],
      body:'I built a local editor that matches each row of a product spreadsheet to its photos. A seller can review the script and render a narrated vertical video with captions. If a photo is missing, they can fix that row and retry it.',
      proof:'I modeled ten fictional products in Blender and wrote the scripts. With local Kokoro speech synthesis, I produced and checked five English and five Mandarin videos. I tested the optional AI copywriting endpoint with a local mock.',
      tech:'Python · Kokoro · FFmpeg', repo:'VideoFlow'
    },
    film:{
      name:'Releaf / SaaS launch film', title:'One morning, two languages',
      files:['launch-en.mp4','launch-zh.mp4','orders.mp4','inventory.mp4'],
      body:'What needs attention first? I followed a coffee supplier through a morning of incoming orders and stock approvals. The film starts on the dashboard and follows the decisions behind the numbers.',
      proof:'I directed, captured and edited two launch cuts and two tutorials using the Releaf demo workspace. The launch cuts have separate timing and synthetic narration. All four videos include English and Mandarin subtitles. The order extraction sequence uses a labeled offline sample.',
      tech:'Direction · Screen capture · Sound'
    },
    invoice:{
      name:'InvoicePilot / Document processing', title:'An extra $80 caught before approval',
      files:['ocr-1440.png','mismatch.png','inbox-1440.png','report.png'],
      body:'A reviewer can check each scanned invoice against an editable record, flag a repeated invoice number, correct an amount with supporting evidence and export approved invoices to an Excel ledger grouped by currency.',
      proof:'Of eight sample invoices, one was a duplicate. Another claimed $1,382 for a $1,240 subtotal plus $62 tax. Both approvals were blocked. I tested local OCR and export end to end, and used mock responses for the optional Gmail and Google Sheets adapters.',
      tech:'Python · RapidOCR · SQLite'
    },
    erp:{
      name:'Releaf ERP / Small business software', title:'Orders and stock, with a review step',
      files:['overview.png','review.png','inventory.png','posting-preview-1280.png','orders.mp4'],
      body:'As technical lead on this team project, I designed the architecture and built the core workflows. A customer message becomes a draft order for a reviewer to confirm the address and amount. Warehouse staff review incoming stock and see a preview before posting.',
      proof:'The bilingual demo uses a fictional coffee business and a labeled offline order sample. A 40 kg receipt changes the stock balance from 47 kg to 87 kg only when posted.',
      tech:'Node.js · SQLite · Chart.js', repo:'Releaf'
    },
    reel:{
      name:'VideoFlow / Product showreel', title:'Three products in motion',
      files:['reel.mp4','item2.mp4','item1.mp4','item6.mp4'],
      body:'Perfume, soda and serum. I modeled the products in Blender and cut this reel from VideoFlow exports.'
    }
  }
});

// Client coordinates keep the light under the pointer even when the page scrolls.
const light = document.querySelector('.spotlight');
let frame, touchTimeout, x, y;
function showLight(event) {
  x = event.clientX;
  y = event.clientY;
  clearTimeout(touchTimeout);
  if (event.pointerType === 'touch') touchTimeout = setTimeout(hideLight, 800);
  if (frame) return;
  frame = requestAnimationFrame(() => {
    frame = null;
    light.style.transform = 'translate3d(' + x + 'px,' + y + 'px,0) translate(-50%,-50%)';
    light.classList.add('lit');
  });
}
function hideLight() {
  cancelAnimationFrame(frame);
  frame = null;
  light.classList.remove('lit');
}
window.addEventListener('pointermove', showLight, { passive:true });
window.addEventListener('pointerdown', showLight, { passive:true });
document.documentElement.addEventListener('pointerleave', event => {
  if (event.pointerType !== 'touch') hideLight();
});
window.addEventListener('blur', hideLight);
document.addEventListener('visibilitychange', hideLight);

// Animate the image, keeping its pointer target stationary throughout the throw.
const motion = matchMedia('(prefers-reduced-motion: reduce)');
const props = document.querySelectorAll('.prop');
const lead = document.querySelector('.lead');
const throws = new Map();
function toss(prop, entering) {
  if (motion.matches || throws.has(prop)) return;
  const { width, top, left, bottom } = prop.getBoundingClientRect();
  if (!width) return;
  const side = left < innerWidth / 2 ? -1 : 1;
  const copy = lead.getBoundingClientRect();
  const ceiling = Math.max(document.querySelector('header').offsetHeight,
    top >= copy.bottom ? copy.bottom + 6 : 0);
  const rise = Math.min(width * .48, Math.max(0, top - ceiling) * .67, 75);
  const start = bottom < copy.top ? Math.min(width, (copy.top - bottom) * .72) : width;
  const frames = [];
  for (let i = 0; i <= 24; i++) {
    const t = i / 24;
    const arc = 4 * t * (1 - t);
    const x = side * width * (entering ? -.12 * (1 - t) : .07 * arc);
    const y = entering ? start * (1 - t) ** 2 - rise * .63 * arc : -rise * arc;
    const tilt = side * (entering ? -34 * (1 - t) : 18 * Math.sin(2 * Math.PI * t) * arc);
    frames.push({ translate:x+'px '+y+'px', rotate:tilt+'deg', opacity:entering ? Math.min(1,t*4) : 1 });
  }
  const flight = prop.firstElementChild.animate(frames, {
    duration:entering ? 750 + width * 1.7 : 620, easing:'cubic-bezier(.2,.45,.54,.95)'
  });
  throws.set(prop,flight);
  flight.onfinish = flight.oncancel = () => throws.delete(prop);
}
for (const prop of props) {
  if (scrollY === 0) toss(prop,true);
  prop.addEventListener('pointerenter', e => {
    if (e.pointerType !== 'touch') toss(prop,false);
  });
  prop.addEventListener('pointerdown', e => {
    if (e.pointerType === 'touch') toss(prop,false);
  });
}
motion.addEventListener('change', () => {
  if (motion.matches) for (const flight of throws.values()) flight.cancel();
});
