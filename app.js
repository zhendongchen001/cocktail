// ============================================================
// BarMate 应用逻辑 — 页面路由 + 渲染
// ============================================================

// ---------- Tab 路由 ----------
function showPage(name){
  document.querySelectorAll('.page').forEach(p=>p.classList.remove('active'));
  document.querySelectorAll('.tab-item').forEach(t=>t.classList.remove('active'));
  document.getElementById(`page-${name}`).classList.add('active');
  document.querySelector(`.tab-item[data-page="${name}"]`).classList.add('active');
  // 渲染
  if(name==='home')renderHome();
  else if(name==='inventory')renderInventory();
  else if(name==='recipes')renderRecipes();
  else if(name==='draw')renderDraw();
  window.scrollTo(0,0);
}

// ---------- 首页 ----------
function renderHome(){
  const results=getMixResults(COCKTAILS);
  const mixable=results.filter(r=>r.canMake);
  document.getElementById('home-content').innerHTML=`
    <div class="page-hd">
      <div class="page-title">🍸 BarMate</div>
      <div class="page-desc">你的智能调酒助手</div>
    </div>
    <div class="stats-row">
      <div class="stat-card"><span class="stat-num">${inventory.length}</span><span class="stat-label">库存总量</span></div>
      <div class="stat-card"><span class="stat-num">${mixable.length}</span><span class="stat-label">可调酒款</span></div>
      <div class="stat-card"><span class="stat-num">${COCKTAILS.length}</span><span class="stat-label">配方总数</span></div>
    </div>
    <div class="quick-strip">
      <button class="qi" onclick="showPage('inventory')"><div class="qi-bar" style="background:var(--accent)"></div><span class="qi-label">库存</span></button>
      <button class="qi" onclick="showPage('scan')"><div class="qi-bar" style="background:var(--blue)"></div><span class="qi-label">拍照</span></button>
      <button class="qi" onclick="showPage('manual')"><div class="qi-bar" style="background:var(--orange)"></div><span class="qi-label">手动</span></button>
      <button class="qi" onclick="showPage('mixer')"><div class="qi-bar" style="background:var(--blue)"></div><span class="qi-label">辅料</span></button>
    </div>
    <div class="section-hd">🎯 今日可调</div>
    ${mixable.length===0?`<div class="empty"><span class="empty-icon">🍸</span><span class="empty-t">暂无库存</span><span class="empty-d">去酒柜添加酒品吧</span></div>`
      :mixable.slice(0,8).map(r=>renderCocktailCard(r)).join('')}
    <div class="card" style="cursor:pointer;display:flex;justify-content:space-between;align-items:center" onclick="showPage('recipes')">
      <span style="font-size:15px;font-weight:500">查看全部 ${COCKTAILS.length} 款配方 →</span>
    </div>
    <div class="section-hd" style="margin-top:24px">📋 酒吧酒单</div>
    <div class="card" style="cursor:pointer;display:flex;justify-content:space-between;align-items:center" onclick="showPage('menus')">
      <div><span class="card-body t">酒单管理</span><span class="card-body d">拍照保存酒吧菜单</span></div>
      <span class="card-arrow">›</span>
    </div>
  `;
}

function renderCocktailCard(r,showDisabled=true){
  const c=r.cocktail;
  if(!r.canMake&&!showDisabled)return'';
  return`<div class="c-card ${!r.canMake?'disabled':''}" onclick="showDetail(${c.id})">
    <div class="c-ph">🍸</div>
    <div class="c-body">
      <span class="c-n">${c.name}</span>
      <span class="c-e">${c.nameEn}</span>
      <div class="c-t">${c.tags.slice(0,3).map(t=>`<span class="c-tag ${r.canMake?'serve':''}">${t}</span>`).join('')}</div>
    </div>
    <span class="c-arrow">›</span>
  </div>`;
}

// ---------- 配方库 ----------
let recipeSearch='',recipeFilter='all',recipeMode='all';

function renderRecipes(){
  let results=getMixResults(COCKTAILS);
  if(recipeFilter!=='all')results=results.filter(r=>r.cocktail.category===recipeFilter);
  if(recipeMode==='mixable')results=results.filter(r=>r.canMake);
  if(recipeSearch)results=results.filter(r=>r.cocktail.name.includes(recipeSearch)||r.cocktail.nameEn.toLowerCase().includes(recipeSearch.toLowerCase()));

  const cats=[...new Set(COCKTAILS.map(c=>c.category))];
  document.getElementById('recipes-content').innerHTML=`
    <div class="page-hd"><div class="page-title">📖 配方库</div><div class="page-desc">${COCKTAILS.length} 款经典鸡尾酒配方</div></div>
    <div class="search-bar"><input placeholder="搜索鸡尾酒..." value="${recipeSearch}" oninput="recipeSearch=this.value;renderRecipes()" /></div>
    <div class="filter-row">
      <span class="filter ${recipeFilter==='all'?'active':''}" onclick="recipeFilter='all';renderRecipes()">全部</span>
      ${cats.map(c=>`<span class="filter ${recipeFilter===c?'active':''}" onclick="recipeFilter='${c}';renderRecipes()">${c}</span>`).join('')}
    </div>
    <div class="mode-switch">
      <span class="mode-item ${recipeMode==='all'?'active':''}" onclick="recipeMode='all';renderRecipes()">全部</span>
      <span class="mode-item ${recipeMode==='mixable'?'active':''}" onclick="recipeMode='mixable';renderRecipes()">可制作</span>
    </div>
    ${results.length===0?`<div class="empty"><span class="empty-icon">🔍</span><span class="empty-t">没有匹配的配方</span></div>`
      :results.map(r=>renderCocktailCard(r)).join('')}
  `;
}

// ---------- 配方详情 ----------
function showDetail(id){
  const c=COCKTAILS.find(x=>x.id===id);
  if(!c)return;
  const results=getMixResults([c]);
  const mi=results[0];
  const shortName=c.nameEn?c.nameEn:'';
  document.querySelectorAll('.page').forEach(p=>p.classList.remove('active'));
  const pg=document.getElementById('page-detail');
  pg.classList.add('active');

  const canMake=mi.canMake;
  const missingNames=mi.missing.map(x=>x.name).join('、');
  const statusCls=canMake?'ok':'no';
  const statusTxt=canMake?`✅ 库存充足，可制作 ${mi.maxServings} 杯`:missingNames?`❌ 缺少 ${missingNames}`:'⏳ 库存不足';

  pg.innerHTML=`
    <div style="padding:16px 20px 20px">
      <span style="font-size:24px;color:var(--accent);cursor:pointer" onclick="showPage('recipes')">‹ 返回</span>
      <div class="detail-hdr">
        <div class="detail-ph">🍸</div>
        <div class="detail-n">${c.name}</div>
        <div class="detail-e">${shortName}</div>
        <div class="detail-meta">
          <span>🍸 ${c.glass}</span>
          <span>🎯 ${c.difficulty}/5 难度</span>
          <span>📂 ${c.category}</span>
        </div>
      </div>
      <div class="detail-status ${statusCls}">${statusTxt}</div>
      <div class="section-hd">📋 用料清单</div>
      <div class="ing-list">${c.ingredients.map(ig=>{
        const ok=isPantry(ig.name)||ig.type==='bitters'||!mi.missing.some(m=>m.name===ig.name);
        return`<div class="ing-row"><span class="ing-n">${ig.name}</span><span class="ing-v ${ok?'ok':'miss'}">${ig.amount?ig.amount:''}${ig.unit}</span></div>`;
      }).join('')}</div>
      <div class="section-hd">👨‍🍳 制作步骤</div>
      <div class="steps-list">${c.steps.map((s,i)=>`<div class="step"><div class="step-n">${i+1}</div><div class="step-t">${s}</div></div>`).join('')}</div>
      ${c.history?`<div class="section-hd">📖 背景故事</div><div class="detail-hist">${c.history}</div>`:''}
      <div class="detail-tags" style="margin-top:16px">${c.tags.map(t=>`<span class="detail-tag">${t}</span>`).join('')}</div>
      ${canMake?`<div class="bottom-bar"><button class="btn-primary" onclick="makeCocktail(${c.id})">🍸 制作一杯 ${c.name}</button></div>`:''}
    </div>
  `;
}

function makeCocktail(id){
  const c=COCKTAILS.find(x=>x.id===id);
  if(!c)return;
  deductIngredients(c.ingredients);
  recordDraw(c);
  alert('🎉 干杯！制作完成！');
  renderInventory();renderHome();
  showPage('inventory');
}

// ---------- 库存 ----------
function renderInventory(){
  loadInv();
  const spirits=getSpirits(),mixers=getMixers();
  document.getElementById('inventory-content').innerHTML=`
    <div class="page-hd"><div class="page-title">我的酒柜</div></div>
    <div class="actions">
      <button class="act-btn act-scan" onclick="showPage('scan')">📷 拍酒瓶</button>
      <button class="act-btn act-manual" onclick="showPage('manual')">✏️ 手动添加</button>
    </div>
    <div class="section-hd">🍸 烈酒库存</div>
    <div style="font-size:13px;color:var(--secondary);margin-bottom:10px">共 ${spirits.length} 件烈酒，${spirits.filter(i=>i.currentMl>0).length} 件有余量</div>
    ${spirits.length===0?`<div class="empty"><span class="empty-icon">🍸</span><span class="empty-t">还没有烈酒</span></div>`
      :spirits.map(i=>renderInvRow(i)).join('')}
    <div class="section-hd" style="margin-top:28px">🧪 辅料库存</div>
    <div class="actions"><button class="act-btn act-mixer" onclick="showPage('mixer')">➕ 添加辅料</button></div>
    <div style="font-size:13px;color:var(--secondary);margin-bottom:10px">共 ${mixers.length} 件辅料，${mixers.filter(i=>i.currentMl>0).length} 件有余量</div>
    ${mixers.length===0?`<div class="empty"><span class="empty-icon">🧪</span><span class="empty-t">还没有辅料</span></div>`
     :mixers.map(i=>renderInvRow(i,true)).join('')}
  `;
}

function renderInvRow(item,isMixer=false){
  const pct=Math.max(0,Math.min(100,item.currentMl/item.totalMl*100));
  const barColor=pct<20?'var(--orange)':isMixer?'var(--blue)':'var(--accent)';
  return`<div class="inv-row" onclick="showInvEdit('${item.id}')">
    <div class="inv-dot" style="background:${isMixer?'var(--blue)':'var(--accent)'}"></div>
    <div class="inv-info">
      <span class="inv-n">${item.name}</span>
      <span class="inv-c">${item.category}</span>
    </div>
    <div class="inv-right">
      <div class="vol-bar"><div class="vol-fill" style="width:${pct}%;background:${barColor}"></div></div>
      <div class="vol-t">${Math.round(item.currentMl)}/${Math.round(item.totalMl)}ml</div>
    </div>
    <button class="btn-xs btn-minus" onclick="event.stopPropagation();quickMinus('${item.id}')">-30</button>
    <button class="btn-xs btn-del" onclick="event.stopPropagation();if(confirm('删除「${item.name}」？')){deleteItem('${item.id}');renderInventory()}">✕</button>
  </div>`;
}

function quickMinus(id){
  const item=inventory.find(i=>i.id===id);
  if(item){updateItem(id,{currentMl:Math.max(0,item.currentMl-30)});renderInventory()}
}

// ---------- 库存编辑弹窗 ----------
let editingItemId=null;
function showInvEdit(id){
  editingItemId=id;
  const item=inventory.find(i=>i.id===id);
  if(!item)return;
  document.getElementById('modal-bg').style.display='flex';
  document.getElementById('modal-body').innerHTML=`
    <div class="modal-h">编辑库存</div>
    <div class="modal-sub">${item.name}</div>
    <div class="modal-l">当前余量: ${Math.round(item.currentMl)}ml / ${Math.round(item.totalMl)}ml</div>
    <div class="ml-ctrl">
      <button class="ml-b" onclick="adjMl(-30)">-30</button>
      <button class="ml-b" onclick="adjMl(-10)">-10</button>
      <input id="adj-input" type="number" value="0" />
      <button class="ml-b" onclick="adjMl(10)">+10</button>
      <button class="ml-b" onclick="adjMl(30)">+30</button>
    </div>
    <div id="adj-preview" class="modal-l" style="text-align:center;color:var(--accent)">调整后: ${Math.round(item.currentMl)}ml</div>
  `;
}

function adjMl(delta){
  const input=document.getElementById('adj-input');
  input.value=parseInt(input.value||'0')+delta;
  const item=inventory.find(i=>i.id===editingItemId);
  if(!item)return;
  const newV=Math.max(0,Math.min(item.totalMl,item.currentMl+parseInt(input.value||'0')));
  document.getElementById('adj-preview').textContent=`调整后: ${Math.round(newV)}ml`;
}

document.getElementById('modal-confirm').onclick=function(){
  const input=document.getElementById('adj-input');
  if(!input||!editingItemId)return;
  const item=inventory.find(i=>i.id===editingItemId);
  if(!item)return;
  const newV=Math.max(0,Math.min(item.totalMl,item.currentMl+parseInt(input.value||'0')));
  updateItem(editingItemId,{currentMl:newV});
  document.getElementById('modal-bg').style.display='none';
  editingItemId=null;
  renderInventory();
};
document.getElementById('modal-cancel').onclick=function(){
  document.getElementById('modal-bg').style.display='none';
  editingItemId=null;
};

// ---------- 拍摄酒瓶 ----------
function renderScan(){
  document.getElementById('scan-content').innerHTML=`
    <div class="page-hd">
      <div class="page-title">📷 拍酒瓶</div>
      <div class="page-desc">对准酒标，露出液面</div>
    </div>
    <div id="scan-photo-area"></div>
    <div id="scan-categories"></div>
    <div id="scan-result"></div>
    <div id="scan-name"></div>
    <button id="scan-btn" class="btn-primary" disabled>加入库存</button>
  `;
  // 状态变量
  window.scanState={photoPath:'',selectedCategory:'',selectedName:'',fillLevel:100,totalVolume:750,bottleName:''};
  renderScanPhoto();
  renderScanCats();
  renderScanCalc();
  renderScanName();
}

function renderScanPhoto(){
  const s=window.scanState;
  document.getElementById('scan-photo-area').innerHTML=s.photoPath
    ?`<div class="photo-wrap"><img src="${s.photoPath}" /><div class="level-mask" style="height:${100-s.fillLevel}%"><div class="level-line"></div></div><span class="level-label">${s.fillLevel}%</span></div>
      <div style="text-align:center;margin-top:6px"><span style="font-size:13px;color:var(--accent);cursor:pointer" onclick="scanRetake()">重拍</span></div>
      <div class="slider-row" style="margin-top:12px"><span class="sl-l">空</span><input type="range" min="0" max="100" step="5" value="${s.fillLevel}" oninput="scanFillChange(this.value)" /><span class="sl-l">满</span></div>
      <div class="presets">${[100,75,50,25,10,0].map(v=>`<button class="preset ${s.fillLevel===v?'active':''}" onclick="scanFillSet(${v})">${v==100?'满瓶':v==0?'空了':v+'%'}</button>`).join('')}</div>`
    :`<div class="photo-ph" onclick="scanTakePhoto()"><div class="photo-ph-t">拍摄酒瓶</div></div>`;
}

function scanTakePhoto(){
  const input=document.createElement('input');
  input.type='file';input.accept='image/*';input.capture='environment';
  input.onchange=e=>{
    const file=e.target.files[0];
    if(!file)return;
    const reader=new FileReader();
    reader.onload=ev=>{window.scanState.photoPath=ev.target.result;renderScanPhoto();renderScanCalc()};
    reader.readAsDataURL(file);
  };
  input.click();
}

function scanRetake(){window.scanState.photoPath='';renderScanPhoto();}

function scanFillChange(v){window.scanState.fillLevel=parseInt(v);renderScanPhoto();renderScanCalc()}
function scanFillSet(v){window.scanState.fillLevel=v;renderScanPhoto();renderScanCalc()}

function renderScanCats(){
  const s=window.scanState;
  const cats=[{k:'vodka',n:'伏特加',v:750},{k:'gin',n:'金酒',v:750},{k:'rum',n:'朗姆酒',v:750},{k:'tequila',n:'龙舌兰',v:750},
    {k:'whiskey',n:'威士忌',v:700},{k:'brandy',n:'白兰地',v:700},{k:'liqueur',n:'利口酒',v:500},{k:'vermouth',n:'味美思',v:750},
    {k:'wine',n:'葡萄酒',v:750},{k:'sparkling',n:'起泡酒',v:750},{k:'beer',n:'啤酒',v:330},{k:'other',n:'其他',v:500}];
  document.getElementById('scan-categories').innerHTML=`
    <div class="section-hd" style="margin-top:20px">这是什么酒？</div>
    <div class="grid-4">${cats.map(c=>`<button class="grid-btn ${s.selectedCategory===c.k?'active':''}" onclick="scanSelectCat('${c.k}','${c.n}',${c.v})">${c.n}</button>`).join('')}</div>`;
}

function scanSelectCat(key,name,vol){
  Object.assign(window.scanState,{selectedCategory:key,selectedName:name,totalVolume:vol});
  renderScanCats();renderScanCalc();renderScanBtn();
}

function renderScanCalc(){
  const s=window.scanState;
  const vol=Math.round(s.totalVolume*s.fillLevel/100);
  document.getElementById('scan-result').innerHTML=`<div class="card" style="text-align:center;margin-top:16px;display:${s.selectedCategory?'block':'none'}">
    <div style="font-size:15px;color:var(--secondary)">瓶内容量 <b style="color:var(--accent)">${s.totalVolume}ml</b> × ${s.fillLevel}%</div>
    <div style="font-size:22px;font-weight:700;margin-top:4px">≈ <b style="color:var(--accent)">${vol}</b> ml</div>
  </div>`;
}

function renderScanName(){
  document.getElementById('scan-name').innerHTML=`
    <div class="section-hd" style="margin-top:20px">酒名（可选）</div>
    <input class="field" placeholder="不填则用品类名" oninput="window.scanState.bottleName=this.value" />`;
}

function renderScanBtn(){
  const s=window.scanState;
  const btn=document.getElementById('scan-btn');
  btn.disabled=!s.selectedCategory;
  if(!s.selectedCategory)return;
  const vol=Math.round(s.totalVolume*s.fillLevel/100);
  btn.textContent=`加入库存（${vol}ml）`;
  btn.onclick=function(){
    const name=s.bottleName||s.selectedName;
    addItem(name,s.selectedName,'spirit',s.totalVolume,vol);
    // 重置
    Object.assign(s,{selectedCategory:'',selectedName:'',photoPath:'',fillLevel:100,totalVolume:750,bottleName:''});
    renderScan();renderInventory();
    showPage('inventory');
  };
}

// ---------- 手动添加 ----------
function renderManual(){
  const cats=[{k:'vodka',n:'伏特加',v:750},{k:'gin',n:'金酒',v:750},{k:'rum',n:'朗姆酒',v:750},{k:'tequila',n:'龙舌兰',v:750},
    {k:'whiskey',n:'威士忌',v:700},{k:'brandy',n:'白兰地',v:700},{k:'liqueur',n:'利口酒',v:500},{k:'vermouth',n:'味美思',v:750},
    {k:'wine',n:'葡萄酒',v:750},{k:'sparkling',n:'起泡酒',v:750},{k:'beer',n:'啤酒',v:330},{k:'other',n:'其他',v:500}];
  window.manualState={selectedCategory:'',selectedName:'',fillLevel:100,totalVolume:750,customName:''};
  document.getElementById('manual-content').innerHTML=`
    <div class="page-hd"><div class="page-title">📝 手动添加</div></div>
    <div class="section-hd" style="color:var(--accent)">① 这瓶是什么酒？</div>
    <div class="grid-4">${cats.map(c=>`<button class="grid-btn ${window.manualState.selectedCategory===c.k?'active':''}" onclick="manualSelectCat('${c.k}','${c.n}',${c.v})">${c.n}</button>`).join('')}</div>
    <div class="section-hd" style="color:var(--accent)">② 瓶里还剩多少？</div>
    <div style="display:flex;gap:16px;align-items:center;background:var(--card);border-radius:16px;padding:20px;margin-bottom:16px;box-shadow:var(--shadow)">
      <div id="manual-bottle"></div>
      <div style="flex:1">
        <div class="presets">${[100,75,50,25,10,0].map(v=>`<button class="preset" onclick="manualFillSet(${v})">${v==100?'满瓶':v==0?'空了':v+'%'}</button>`).join('')}</div>
        <div class="slider-row"><span class="sl-l">空</span><input type="range" min="0" max="100" step="5" value="100" oninput="manualFillChange(this.value)" /><span class="sl-l">满</span></div>
        <div id="manual-calc" style="text-align:center"></div>
      </div>
    </div>
    <div class="section-hd" style="color:var(--accent)">③ 给它起个名（可选）</div>
    <input class="field" style="margin-bottom:20px" placeholder="不填就用品类名" oninput="window.manualState.customName=this.value" />
    <button id="manual-btn" class="btn-primary" disabled>加入库存</button>
  `;
  manualRenderBottle();
  manualRenderCalc();
}

function manualSelectCat(key,name,vol){
  Object.assign(window.manualState,{selectedCategory:key,selectedName:name,totalVolume:vol});
  document.querySelectorAll('#manual-content .grid-btn').forEach(b=>b.classList.toggle('active',b.textContent===name));
  manualRenderCalc();manualRenderBtn();
}

function manualFillChange(v){window.manualState.fillLevel=parseInt(v);manualRenderBottle();manualRenderCalc()}
function manualFillSet(v){window.manualState.fillLevel=v;manualRenderBottle();manualRenderCalc()}

function manualRenderBottle(){
  const fl=window.manualState.fillLevel;
  document.getElementById('manual-bottle').innerHTML=`<div style="width:50px;height:130px;background:#f2f2f7;border-radius:10px;position:relative;overflow:hidden;border:1px solid #e5e5ea">
    <div style="position:absolute;bottom:0;left:0;right:0;height:${fl}%;background:linear-gradient(180deg,rgba(233,69,96,.2),rgba(233,69,96,.5));transition:height .3s;border-radius:0 0 8px 8px"></div>
    <span style="position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);font-size:14px;font-weight:700;color:rgba(0,0,0,.15)">${fl}%</span>
  </div>`;
}

function manualRenderCalc(){
  const s=window.manualState;
  const vol=Math.round(s.totalVolume*s.fillLevel/100);
  document.getElementById('manual-calc').innerHTML=`<div style="font-size:13px;color:var(--secondary)">瓶内容量 <b style="color:var(--accent)">${s.totalVolume}ml</b> × ${s.fillLevel}%</div>
    <div style="font-size:20px;font-weight:700">≈ <b style="color:var(--accent)">${vol}</b> ml</div>`;
}

function manualRenderBtn(){
  const s=window.manualState;
  const btn=document.getElementById('manual-btn');
  if(!s.selectedCategory){btn.disabled=true;return}
  btn.disabled=false;
  const vol=Math.round(s.totalVolume*s.fillLevel/100);
  btn.textContent=`加入库存（约 ${vol}ml）`;
  btn.onclick=()=>{
    const name=s.customName||s.selectedName;
    addItem(name,s.selectedName,'spirit',s.totalVolume,vol);
    Object.assign(s,{selectedCategory:'',selectedName:'',fillLevel:100,totalVolume:750,customName:''});
    renderManual();renderInventory();
    showPage('inventory');
  };
}

// ---------- 辅料 ----------
function renderMixer(){
  const map={};getMixers().forEach(m=>{map[m.name]={currentMl:m.currentMl,id:m.id,totalMl:m.totalMl}});
  document.getElementById('mixer-content').innerHTML=`
    <div class="page-hd"><div class="page-title">🧪 辅料管理</div><div class="page-desc">点名称添加一瓶，点 −30 用掉</div></div>
    ${MIXER_GROUPS.map(g=>`
      <div class="section-hd">${g.label}</div>
      <div class="mixer-grid">${g.keys.map(k=>{
        const cat=MIXER_CATEGORIES.find(m=>m.key===k);
        if(!cat)return'';
        const st=map[cat.name];
        return`<div class="mixer-item">
          <div class="mixer-top" onclick="mixerAdd('${cat.name}')"><div class="mixer-dot"></div><span class="mixer-name">${cat.name}</span></div>
          <div class="mixer-stock ${st?'':'empty'}">${st?st.currentMl+'<span style="font-size:12px;color:var(--tertiary);margin-left:1px">'+cat.unit+'</span>':'—'}</div>
          <button class="mixer-use" onclick="mixerUse('${cat.name}')">−30</button>
        </div>`;
      }).join('')}</div>
    `).join('')}
  `;
}

function mixerAdd(name){addMixer(name);renderMixer()}
function mixerUse(name){useMixer(name);renderMixer()}

// ---------- 抽卡 ----------
function renderDraw(){
  const mixResults=getMixResults(COCKTAILS);
  const mixable=mixResults.filter(r=>r.canMake);
  document.getElementById('draw-content').innerHTML=`
    <div class="page-hd" style="text-align:center"><div class="page-title">🎴 今日抽卡</div>
    <div class="badge ${mixable.length>0?'has':'empty'}">${mixable.length>0?`库存可调 ${mixable.length} 款`:'暂无库存，先去加酒'}</div></div>
    <div class="draw-zone" id="draw-card-area"></div>
    <div id="draw-actions-area"></div>
    <div id="draw-history-area"></div>
  `;
  window.drawState={currentDraw:null,showResult:false,isFlipped:false,isShuffling:false,mixable};
  renderCardBack();
  renderHistory();
}

function renderCardBack(){
  document.getElementById('draw-card-area').innerHTML=`
    <div class="draw-card back" id="draw-card" onclick="performDraw()">
      <div style="position:absolute;width:100px;height:100px;border-radius:50%;background:radial-gradient(circle,rgba(233,69,96,.1),transparent 70%);animation:pulse 3s ease-in-out infinite"></div>
      <div class="draw-q">?</div>
      <div class="draw-hint">点这里抽卡</div>
    </div>
    <style>@keyframes pulse{0%,100%{transform:scale(1);opacity:.4}50%{transform:scale(1.15);opacity:.8}}</style>
  `;
  document.getElementById('draw-actions-area').innerHTML='';
}

function performDraw(){
  const ds=window.drawState;
  if(ds.isShuffling||ds.mixable.length===0)return;
  ds.isShuffling=true;
  // shuffle animation
  const card=document.getElementById('draw-card');
  card.style.animation='shuffle 0.6s ease-in-out';
  setTimeout(()=>{card.style.animation='';card.classList.remove('back');card.classList.add('revealed');ds.isShuffling=false;
    const picked=ds.mixable[Math.floor(Math.random()*ds.mixable.length)].cocktail;
    ds.currentDraw=picked;
    ds.showResult=true;
    recordDraw(picked);
    renderCardFront(picked);
    renderHistory();
  },700);
}

function renderCardFront(cocktail){
  document.getElementById('draw-card-area').innerHTML=`
    <div class="draw-card draw-front revealed" style="cursor:default" id="draw-card">
      <div class="draw-result">
        <div class="emoji">🍸</div>
        <div class="n">${cocktail.name}</div>
        <div class="e">${cocktail.nameEn||''}</div>
      </div>
    </div>
  `;
  const mi=getMixResults([cocktail])[0];
  document.getElementById('draw-actions-area').innerHTML=`
    <div class="draw-actions">
      <button class="draw-btn sec" onclick="showDetail(${cocktail.id})">查看配方</button>
      ${mi.canMake?`<button class="draw-btn pri" onclick="makeDrawCocktail(${cocktail.id})">做一杯</button>`:''}
      <button class="draw-btn sec" onclick="renderDraw()">再抽一次</button>
    </div>
  `;
}

function makeDrawCocktail(id){
  const c=COCKTAILS.find(x=>x.id===id);
  if(!c)return;
  deductIngredients(c.ingredients);
  if(drawHistory.length>0)markDrawMade(drawHistory[0].id);
  alert('🎉 干杯！制作完成！');
  renderDraw();renderInventory();renderHome();
}

function renderHistory(){
  loadDraws();
  if(drawHistory.length===0){document.getElementById('draw-history-area').innerHTML='';return}
  document.getElementById('draw-history-area').innerHTML=`
    <div class="hist-section">
      <div class="section-hd">📜 抽卡记录</div>
      <div class="hist-scroll">${drawHistory.slice(0,15).map(d=>`<div class="hist-row" onclick="showDetail(${d.cocktailId})">
        <div class="hist-ph">🍸</div>
        <div class="hist-info"><span class="hist-n">${d.cocktailName}</span><span class="hist-date">${new Date(d.date).toLocaleDateString()}</span></div>
        <span class="hist-status ${d.made?'done':'pending'}">${d.made?'已做':'待做'}</span>
      </div>`).join('')}</div>
    </div>
  `;
}

// ---------- 酒吧酒单 ----------
function renderMenus(){
  loadMenus();
  document.getElementById('menus-content').innerHTML=`
    <div class="page-hd">
      <div class="page-title">📋 酒吧酒单</div>
      <div class="page-desc">拍照保存酒吧菜单</div>
    </div>
    <div class="card" style="border:2px dashed var(--accent);text-align:center;cursor:pointer" onclick="showMenuEditor()">
      <span style="font-size:16px;color:var(--accent);font-weight:600">+ 新建酒单</span>
    </div>
    ${signatureMenus.length===0?`<div class="empty"><span class="empty-icon">📋</span><span class="empty-t">还没有保存的酒单</span></div>`
      :signatureMenus.map(m=>`<div class="card" style="cursor:pointer" onclick="showMenuEditor('${m.id}')">
        <div class="card-row"><div style="width:48px;height:48px;border-radius:12px;background:#f2f2f7;display:flex;align-items:center;justify-content:center;font-size:20px;flex-shrink:0">📋</div>
        <div class="card-body"><span class="t">${m.name}</span><span class="d">${(m.drinks||[]).length} 款饮品</span></div>
        <span style="font-size:20px;color:var(--tertiary)">›</span></div>
      </div>`).join('')}
  `;
}

let editingMenuId=null;

function showMenuEditor(id){
  editingMenuId=id||null;
  const menu=id?signatureMenus.find(m=>m.id===id):null;
  window.menuState={name:menu?menu.name:'',drinks:menu?[...menu.drinks]:[],drinkInput:'',photoData:null};
  renderMenuEditor();
}

function renderMenuEditor(){
  const s=window.menuState;
  const allC=COCKTAILS;
  const suggestions=s.drinkInput.trim()?allC.filter(c=>{
    const q=s.drinkInput.toLowerCase();
    return (c.name.toLowerCase().includes(q)||c.nameEn.toLowerCase().includes(q))&&!s.drinks.some(d=>d.name===c.name);
  }).slice(0,6):[];
  const vol=100;
  document.getElementById('menus-content').innerHTML=`
    <div class="page-hd">
      <div style="display:flex;justify-content:space-between;align-items:center">
        <span style="font-size:20px;color:var(--accent);cursor:pointer" onclick="renderMenus()">‹ 返回</span>
        <span style="font-size:18px;font-weight:600">${editingMenuId?'编辑酒单':'新建酒单'}</span>
        <span style="font-size:15px;color:var(--accent);font-weight:600;cursor:pointer" onclick="saveMenuNow()">保存</span>
      </div>
    </div>
    <div class="section-hd">酒单名称</div>
    <input class="field" style="margin-bottom:20px" value="${s.name}" placeholder="例如：The Bar 春季酒单" oninput="window.menuState.name=this.value" />
    <div class="section-hd">添加饮品</div>
    <div class="add-drink-row">
      <input class="field" value="${s.drinkInput}" placeholder="输入饮品名称" oninput="window.menuState.drinkInput=this.value;renderMenuEditor()" />
      <button class="btn-xs" style="background:var(--accent);color:#fff;padding:10px 16px;border-radius:10px;font-size:14px;flex-shrink:0" onclick="menuAddDrink()">添加</button>
    </div>
    ${suggestions.length>0?`<div class="suggestions">${suggestions.map(c=>`<div class="sug-row" onclick="menuSelectSug(${c.id})">
      <div class="sug-ph">🍸</div><div class="sug-b"><span class="sug-n">${c.name}</span><span class="sug-e">${c.nameEn||''}</span></div>
    </div>`).join('')}</div>`:''}
    <div class="section-hd">已添加 (${s.drinks.length})</div>
    ${s.drinks.length===0?`<div style="color:var(--tertiary);font-size:14px;padding:20px 0;text-align:center">还没有添加饮品</div>`
      :s.drinks.map((d,i)=>`<div class="drink-item2">
        <div class="ph">🍸</div>
        <div class="b"><span class="n">${d.name}</span>${d.cocktailId?`<span class="m">已匹配配方</span>`:`<span class="nm">未匹配配方</span>`}</div>
        ${d.cocktailId?`<span style="font-size:13px;color:var(--accent);cursor:pointer" onclick="showDetail(${d.cocktailId})">查看</span>`:''}
        <span style="font-size:14px;color:var(--tertiary);cursor:pointer" onclick="menuRemoveDrink(${i})">✕</span>
      </div>`).join('')}
  `;
}

function menuAddDrink(){
  const input=window.menuState.drinkInput.trim();
  if(!input)return;
  const match=COCKTAILS.find(c=>c.name.toLowerCase()===input.toLowerCase()||c.nameEn.toLowerCase()===input.toLowerCase());
  window.menuState.drinks.push(match?{name:match.name,nameEn:match.nameEn,cocktailId:match.id}:{name:input,nameEn:''});
  window.menuState.drinkInput='';
  renderMenuEditor();
}

function menuSelectSug(id){
  const c=COCKTAILS.find(x=>x.id===id);
  if(!c||window.menuState.drinks.some(d=>d.name===c.name))return;
  window.menuState.drinks.push({name:c.name,nameEn:c.nameEn,cocktailId:c.id});
  window.menuState.drinkInput='';
  renderMenuEditor();
}

function menuRemoveDrink(i){
  window.menuState.drinks.splice(i,1);
  renderMenuEditor();
}

function saveMenuNow(){
  const s=window.menuState;
  if(s.drinks.length===0){alert('至少添加一款饮品');return}
  const menu={
    id:editingMenuId||'',
    name:s.name||'未命名酒单',
    drinks:s.drinks.map(d=>({name:d.name,nameEn:d.nameEn||'',cocktailId:d.cocktailId||null})),
    createdDate:editingMenuId?null:new Date().toISOString(),
    updatedDate:new Date().toISOString()
  };
  saveMenu(menu);
  alert('酒单已保存');
  renderMenus();
}

// ---------- 初始化 ----------
document.addEventListener('DOMContentLoaded',()=>{
  document.querySelectorAll('.tab-item').forEach(t=>{
    t.addEventListener('click',()=>showPage(t.dataset.page));
  });
  showPage('home');
});
