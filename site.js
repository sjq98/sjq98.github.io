const $=s=>document.querySelector(s);
const projects=[
 {id:'studio',name:'VideoFlow',kind:1,tag:['Creative automation','视频自动化'],title:['A spreadsheet becomes a video catalog','从一份表格到一组商品短片'],art:'studio.png',bg:'#cdc3ef',tech:'Python · Kokoro · FFmpeg',repo:'VideoFlow',media:[['studio.mp4','Studio tour · 中文','工作台演示'],['item2.mp4','Perfume','香水'],['item1.mp4','Soda','气泡水'],['studio.png','Editor','编辑器'],['queue.png','Queue','导出队列']],
 body:['A seller has a spreadsheet of products, photos and prices. I built a local editor that matches each row to its images, lets an editor review the script and renders a narrated vertical video with captions. If a photo is missing, the editor can fix just that row and retry it.','把商品表格、照片和价格导进本地工作台，按行匹配图片，审核文案和预览效果，然后批量导出带配音和字幕的竖屏短片。缺图时可以单独补图重试。'],
 proof:['I created ten fictional products in Blender, wrote the scripts and produced five videos in English and five in Mandarin. All ten were decoded and checked. The optional AI copywriting endpoint was tested with a local mock.','用 Blender 制作十款虚构商品，人工撰写文案，用本地语音模型生成五条中文和五条英文视频，逐条解码验收。可选 AI 文案接口只做了本地模拟测试。']},
 {id:'film',name:'Releaf',kind:2,tag:['SaaS launch film','SaaS 发布片'],title:['One launch, two languages','同一款产品，两种语言的发布片'],art:'launch-en.jpg',bg:'#a4c8a6',tech:'Direction · Screen capture · Sound',media:[['launch-en.mp4','English · 40s','英语 · 40 秒'],['launch-zh.mp4','Mandarin · 43s','普通话 · 43 秒'],['orders.mp4','Order tutorial','订单教程'],['inventory.mp4','Inventory tutorial','库存教程']],
 body:['What needs attention first? I followed a coffee supplier through a morning of incoming orders and stock approvals. The launch film starts on the dashboard and takes viewers inside the decisions behind each number.','咖啡供应商早上开工，先处理哪件事？从首页待办切进真实订单和库存审批，用一段工作流程解释界面上的数字。'],
 proof:['I directed, captured and edited two launch cuts and two tutorials using the Releaf demo workspace. Each language has its own timing, synthetic narration and subtitle files. The order extraction sequence uses a labelled offline sample.','用 Releaf 演示库录制、执导并剪辑两条发布片及两条教程。分别调整中英文的节奏、合成配音与字幕。订单提取片段使用已标注的离线样例。']},
 {id:'invoice',name:'InvoicePilot',kind:1,tag:['AI document processing','AI 单据自动化'],title:['An extra $80 caught before approval','审批前拦下 80 美元差额'],art:'inbox-1440.png',bg:'#aec8ea',tech:'Python · RapidOCR · SQLite',media:[['ocr-1440.png','Scanned PDF','扫描识别'],['mismatch.png','Amount check','金额核对'],['inbox-1440.png','Inbox','收件箱'],['report.png','Report','月报']],
 body:['A scanned invoice becomes an editable record next to the original. The reviewer can inspect a repeated invoice number, correct a discrepancy with supporting evidence and export approved invoices to an Excel ledger grouped by currency.','把扫描发票转成可编辑记录，与原件并排核对。检查重复单号，根据更正凭证修正差额，只导出获批记录，Excel 月报按币种汇总。'],
 proof:['In the eight-invoice demo, one document duplicates a previous entry. Another lists a subtotal of $1,240 and $62 tax but claims $1,382. Both approvals are blocked. Local OCR and export were tested end to end. The optional Gmail and Sheets adapters were tested with mock responses.','八份虚构发票中有一份重复，另一份税前 1,240 美元、税额 62 美元，总额却写着 1,382 美元。两份都被拦截。本地 OCR 和报表已实测，Gmail 与 Sheets 连接只用模拟响应验证。']},
 {id:'erp',name:'Releaf ERP',kind:1,tag:['Small business software','中小企业软件'],title:['Orders and stock, with a review step','从订单复核到库存过账'],art:'overview.png',bg:'#e6ceaa',tech:'Node.js · SQLite · Chart.js',repo:'Releaf',media:[['overview.png','Overview','概览'],['review.png','Order review','订单复核'],['inventory.png','Stock','库存'],['posting-preview-1280.png','Posting','过账'],['orders.mp4','Watch flow','观看流程']],
 body:['I led technical direction and built the core workflows for this team project. A customer message can become a draft order. A reviewer confirms the address and amount. Warehouse staff review incoming stock separately, with a preview before posting.','我在这个团队项目中担任技术负责人，主导架构并开发核心业务流程。客户消息转为订单草稿，经人工确认地址和金额后保存。仓库独立审批入库单，并在过账前预览库存变化。'],
 proof:['The bilingual demo uses a fictional coffee business and a labelled offline order example. A 40 kg receipt changes the selected stock balance from 47 kg to 87 kg only when posted.','中英文演示使用虚构咖啡企业和标明来源的离线订单样例。一笔 40 公斤的收货只有过账后才会把对应库存从 47 公斤更新为 87 公斤。']}
];
const reel={id:'reel',name:'VideoFlow',tag:['Product showreel','商品混剪'],title:['Three products in motion','三款商品，三段短片'],body:['Perfume, soda and serum. I modelled each product in Blender and assembled these examples from VideoFlow exports.','香水、气泡水和精华液。商品由我用 Blender 建模，短片来自 VideoFlow 的实际输出。'],media:[['reel.mp4','Reel','混剪'],['item2.mp4','Perfume','香水'],['item1.mp4','Soda','气泡水'],['item6.mp4','Serum','精华液']]};
let lang=0,kind=0;
const choose=v=>v[lang];
function render(){
 document.documentElement.lang=lang?'zh':'en';
 document.querySelectorAll('[data-en]').forEach(el=>el.innerHTML=el.dataset[lang?'zh':'en']);
 $('#language').textContent=lang?'EN':'中文';
 $('#filter').innerHTML=[['All work','全部'],['Software','软件'],['Films','宣传片']].map((v,i)=>`<button aria-pressed="${kind===i}" class="${kind===i?'active':''}" data-type="${i}">${choose(v)}</button>`).join('');
 $('#grid').innerHTML=projects.filter(x=>kind===0||x.kind===kind).map(x=>`<button class="card ${x.id}" data-open="${x.id}"><div class="art" style="--bg:${x.bg}"><img loading="lazy" src="media/${x.art}" alt="${x.name}"><span class="pill">${x.kind===2?'▶  00:40':x.name+' ↗'}</span></div><div class="meta">${x.name} &nbsp; / &nbsp; ${choose(x.tag)}<b>↗</b></div><h3>${choose(x.title)}</h3></button>`).join('');
}
function openProject(id){
 const x=[...projects,reel].find(p=>p.id===id);if(!x)return;
 $('#content').innerHTML=`<div class="kicker">${x.name} / ${choose(x.tag)}</div><h2>${choose(x.title)}</h2><div id="player"></div><div class="switch"></div><p>${choose(x.body)}</p>${x.proof?`<p class="evidence">${choose(x.proof)}</p>`:''}<div class="meta">${x.tech||''}${x.repo?`<a class="repo" href="https://github.com/sjq98/${x.repo}">GitHub ↗</a>`:''}</div>`;
 function show(i,play){
  const file=x.media[i][0],name=file.split('.')[0],vid=file.endsWith('.mp4');
  const hasSubs=['launch-en','launch-zh','orders','inventory'].includes(name);
  const tracks=hasSubs?['en','zh'].map(l=>`<track kind="subtitles" src="media/${name}.${l}.vtt" srclang="${l}" label="${l==='en'?'English':'中文'}" ${l===(lang?'zh':'en')?'default':''}>`).join(''):'';
  const poster=hasSubs||name.startsWith('item')?name+'.jpg':name==='studio'?'studio.png':'item2.jpg';
  $('#player').innerHTML=vid?`<video playsinline controls preload="metadata" poster="media/${poster}" aria-label="${x.media[i][lang+1]}"><source src="media/${file}" type="video/mp4">${location.protocol==='file:'?'':tracks}</video>`:`<img src="media/${file}" alt="${x.media[i][lang+1]}">`;
  if(vid&&play)$('#player video').play().catch(()=>{});
  $('.switch').innerHTML=x.media.map((m,j)=>`<button data-index="${j}" aria-pressed="${i===j}" class="${i===j?'active':''}">${m[lang+1]}</button>`).join('');
 }
 $('.switch').onclick=e=>{if(e.target.dataset.index!==undefined)show(+e.target.dataset.index,true)};
 $('#case').showModal();$('#case').scrollTop=0;show(lang&&id==='film'?1:0,true);
}
document.addEventListener('click',e=>{
 const b=e.target.closest('button');if(!b)return;
 if(b.id==='language'){lang=1-lang;render()}
 if(b.dataset.open)openProject(b.dataset.open);
 if(b.dataset.type!==undefined){kind=+b.dataset.type;render()}
 if(b.id==='close')$('#case').close();
});
$('#case').addEventListener('close',()=>$('#content').replaceChildren());
$('#case').onclick=e=>{if(e.target===$('#case'))$('#case').close()};
render();
