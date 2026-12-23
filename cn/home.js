portfolio({
  media:'../media/',
  captions:[['zh','中文'], ['en','English']],
  poster:{ studio:'studio.png', reel:'item2.jpg' },
  ui:{
    failed:'文件暂时无法加载。', retry:'重新加载', direct:'直接打开文件',
    captions:'字幕加载失败。', media:'项目演示',
    qr:'<h2 id="modtitle">脑子动了一下</h2><img src="douyin.svg" alt="抖音账号二维码"><p>用手机扫码，或直接打开主页。</p><a class="go" href="' + document.querySelector('.social a').href + '">打开抖音主页 ↗</a>'
  },
  labels:{
    'reel.mp4':'混剪', 'item1.mp4':'气泡水', 'item2.mp4':'香水', 'item6.mp4':'精华液',
    'studio.mp4':'工作台演示', 'studio.png':'编辑器', 'queue.png':'导出队列',
    'launch-en.mp4':'英语 · 40 秒', 'launch-zh.mp4':'普通话 · 43 秒',
    'orders.mp4':'订单教程', 'inventory.mp4':'库存教程', 'ocr-1440.png':'扫描识别',
    'mismatch.png':'金额核对', 'inbox-1440.png':'收件箱', 'report.png':'月报',
    'overview.png':'概览', 'review.png':'订单复核', 'inventory.png':'库存', 'posting-preview-1280.png':'过账预览'
  },
  projects:{
    studio:{
      name:'VideoFlow / 视频自动化', title:'从一份商品表到一组竖屏短片',
      files:['studio.mp4','item2.mp4','item1.mp4','studio.png','queue.png'],
      body:'我做了一个本地工作台，把商品表里的每一行和照片配对。编辑可以审核文案、预览画面，批量导出带配音和字幕的短片。遇到缺图，只需补齐那一行，再单独导出。',
      proof:'我用 Blender 制作了十款虚构商品，手写文案，再用本地 Kokoro 语音模型生成五条中文、五条英文短片，逐条解码验收。可选的 AI 文案接口仅用本地模拟服务测试。',
      tech:'Python · Kokoro · FFmpeg', repo:'VideoFlow'
    },
    film:{
      name:'Releaf / SaaS 双语宣传片', title:'跟着咖啡供应商，过一个忙碌的早晨',
      files:['launch-zh.mp4','launch-en.mp4','orders.mp4','inventory.mp4'],
      body:'新订单和入库申请同时摆在眼前，先处理哪一件？我从首页的待办数字切到订单和库存审批，让观众跟着操作，看清每个数字背后的决定。',
      proof:'我用 Releaf 演示库录制、执导并剪辑了两条发布片和两条教程。中英文发布片分别安排节奏与合成配音。四条片子都有双语字幕，订单提取环节使用已标注的离线样例。',
      tech:'导演 · 录屏 · 剪辑 · 声音'
    },
    invoice:{
      name:'InvoicePilot / 单据审核', title:'审批前发现了 80 美元的差额',
      files:['ocr-1440.png','mismatch.png','inbox-1440.png','report.png'],
      body:'扫描发票经本地 OCR 识别后，与可编辑记录并排展示。审核人可以核对重复单号，根据更正凭证修正差额。只有获批记录会进入按币种汇总的 Excel 月报。',
      proof:'八份虚构发票中有一份重复，另一份税前 1,240 美元、税额 62 美元，总额却写着 1,382 美元。两份审批都被拦下。本地 OCR 和报表导出已实测，Gmail 和 Google Sheets 接口仅用模拟响应验证。',
      tech:'Python · RapidOCR · SQLite'
    },
    erp:{
      name:'Releaf ERP / 企业应用', title:'从订单复核到库存过账',
      files:['overview.png','review.png','inventory.png','posting-preview-1280.png','orders.mp4'],
      body:'我在这个团队项目中担任技术负责人，主导架构设计，开发了订单和库存等核心流程。客户消息转成订单草稿，经人工确认地址和金额后保存。仓库独立审批入库单，过账前可以预览库存变化。',
      proof:'演示使用虚构的咖啡企业和已标明的离线订单样例。一笔 40 公斤的收货，只有过账后才会把对应库存从 47 公斤更新为 87 公斤。',
      tech:'Node.js · SQLite · Chart.js', repo:'Releaf'
    },
    reel:{
      name:'VideoFlow / 商品混剪', title:'三款商品，三段短片',
      files:['reel.mp4','item2.mp4','item1.mp4','item6.mp4'],
      body:'香水、气泡水和精华液。我用 Blender 为这三款商品建模，再用 VideoFlow 的成片剪出这段混剪。'
    }
  }
});

const board = document.querySelector('.board');
const lines = [
  document.querySelector('#story').textContent,
  '这一条刚看完，手指已经滑到了下一条。',
  '我把手机留在书桌上。这一回，真关灯了。'
];
document.querySelector('#advance').onclick = () => {
  const next = Number(board.dataset.frame) % lines.length;
  board.dataset.frame = next + 1;
  document.querySelector('#story').textContent = lines[next];
  document.querySelector('#storyNumber').textContent = '0' + (next + 1) + ' / 03';
};

const garden = document.querySelector('.garden');
const wheel = garden.querySelector('.wheel');
const smallWheel = garden.querySelector('.small-wheel');
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
const intro = document.querySelector('#intro');
let hovering = false, pulse = false, pulseEnd;
let frame, lastTime, angle = 0, speed = 0;

// Keep the last angle when the breeze subsides so the petals never snap back.
function spin(time) {
  const dt = Math.min((time - lastTime) / 1000, .05);
  lastTime = time;
  const windy = garden.classList.contains('windy');
  speed += ((windy ? 142 : 0) - speed) * (1 - Math.exp(-dt * (windy ? 4 : 5)));
  angle = (angle + speed * dt) % 720;
  wheel.setAttribute('transform', 'rotate(' + angle + ')');
  smallWheel.setAttribute('transform', 'rotate(' + (19 + angle * 1.5) + ')');
  frame = windy || speed > 1 ? requestAnimationFrame(spin) : null;
}
function updateWind() {
  const visible = intro.classList.contains('visible');
  const active = visible && (hovering || pulse);
  garden.classList.toggle('windy', active);
  if (!visible || reducedMotion.matches) {
    cancelAnimationFrame(frame);
    frame = null;
    speed = 0;
  } else if (active && !frame) {
    lastTime = performance.now();
    frame = requestAnimationFrame(spin);
  }
}
function hover(value) {
  hovering = value;
  updateWind();
}
garden.addEventListener('pointerenter', event => {
  if (event.pointerType !== 'touch') hover(true);
});
garden.addEventListener('pointerleave', () => hover(false));
garden.addEventListener('pointercancel', () => hover(false));
garden.addEventListener('click', event => {
  if (hovering && event.detail) return;
  clearTimeout(pulseEnd);
  pulse = true;
  updateWind();
  pulseEnd = setTimeout(() => { pulse = false; updateWind(); }, 3200);
});
window.addEventListener('blur', () => hover(false));
reducedMotion.addEventListener('change', updateWind);
new MutationObserver(updateWind).observe(intro, { attributeFilter:['class'] });
