const tg=window.Telegram?.WebApp;
tg?.ready(); tg?.expand();
const $=id=>document.getElementById(id);
const caseData=[
  {name:"Ежедневный кейс",dept:"free",icon:"🎁",desc:"Бесплатная награда каждый день"},
  {name:"Стартовый кейс",dept:"normal",icon:"📦",desc:"Первое знакомство с HUB"},
  {name:"Мем-кейс",dept:"normal",icon:"😂",desc:"Знакомые мем-персонажи"},
  {name:"Редкий кейс",dept:"rare",icon:"💎",desc:"Редкие находки"},
  {name:"Космический кейс",dept:"rare",icon:"🌌",desc:"Особая подборка"},
  {name:"Тайный кейс",dept:"rare",icon:"❔",desc:"Скоро появится"}
];
const brainrots=["Tralalero Tralala","Bombardiro Crocodilo","Brr Brr Patapim","Cappuccino Assassino"];
const version="2";
if(localStorage.getItem("bh_ui_version")!==version){
  localStorage.setItem("bh_vex","0");
  localStorage.setItem("bh_ui_version",version);
}
let balance=0,items=[],opened=Number(localStorage.getItem("bh_opened")||0);
try{balance=Number(localStorage.getItem("bh_vex")||0);items=JSON.parse(localStorage.getItem("bh_items")||"[]");if(!Array.isArray(items))items=[];}catch(e){balance=0;items=[];}
function save(){localStorage.setItem("bh_vex",String(balance));localStorage.setItem("bh_items",JSON.stringify(items));localStorage.setItem("bh_opened",String(opened));renderProfile();}
function toast(msg){$("toast").textContent=msg;$("toast").classList.add("show");clearTimeout(toast.timer);toast.timer=setTimeout(()=>$("toast").classList.remove("show"),2300);}
function pageTitle(id){return ({home:"Главная",cases:"Кейсы",upgrade:"Апгрейд",giveaways:"Розыгрыши",profile:"Профиль"})[id]||"BRAINROT HUB";}
function go(page){
  const target=$(page);if(!target)return;
  document.querySelectorAll(".page").forEach(p=>p.classList.toggle("active",p.id===page));
  document.querySelectorAll(".side-link").forEach(b=>b.classList.toggle("active",b.dataset.page===page));
  $("topTitle").textContent=pageTitle(page);
  closeMenu();
  window.scrollTo({top:0,behavior:"smooth"});
}
function openMenu(){$("drawer").classList.add("open");$("overlay").classList.add("show");}
function closeMenu(){$("drawer").classList.remove("open");$("overlay").classList.remove("show");}
function renderCases(){
  const makeCard=c=>`<article class="case-card"><div class="case-art">${c.icon}</div><strong>${c.name}</strong><small>${c.desc}</small><span class="case-tag">${c.dept==="free"?"БЕСПЛАТНО":"СКОРО"}</span></article>`;
  $("freeCaseGrid").innerHTML=caseData.filter(c=>c.dept==="free").map(makeCard).join("");
  $("normalCaseGrid").innerHTML=caseData.filter(c=>c.dept==="normal").map(makeCard).join("");
  $("rareCaseGrid").innerHTML=caseData.filter(c=>c.dept==="rare").map(makeCard).join("");
  $("homeCaseGrid").innerHTML=caseData.filter(c=>c.dept!=="free").slice(0,2).map(c=>`<article class="mini-case"><div class="case-art">${c.icon}</div><strong>${c.name}</strong><small>Скоро</small></article>`).join("");
}
function renderProfile(){
  $("balance").textContent=String(balance);
  $("profileBalance").textContent=String(balance);
  $("itemCount").textContent=String(items.length);
  $("openedCount").textContent=String(opened);
  $("inventory").innerHTML=items.length?items.map(name=>`<div class="inventory-item">🧠 ${escapeHtml(name)}</div>`).join(""):'<div class="empty-state">Пока здесь пусто.<br>Открой бесплатный кейс!</div>';
}
function escapeHtml(s){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
function openFreeCase(){
  const last=Number(localStorage.getItem("bh_free")||0),wait=86400000-(Date.now()-last);
  if(wait>0){const h=Math.floor(wait/3600000),m=Math.ceil((wait%3600000)/60000);const msg=`Следующий бесплатный кейс через ${h} ч. ${m} мин.`;$("homeFreeStatus").textContent=msg;toast(msg);return;}
  const got=brainrots[Math.floor(Math.random()*brainrots.length)];
  items.unshift(got);opened++;localStorage.setItem("bh_free",String(Date.now()));
  $("homeFreeStatus").textContent="Получено: "+got;
  save();toast("Твоя демо-награда: "+got);
}
function updateSearch(){
  const q=$("globalSearch").value.trim().toLowerCase(),box=$("searchResults");
  $("clearSearch").style.display=q?"block":"none";
  if(!q){box.hidden=true;box.innerHTML="";return;}
  const matches=[
    ...caseData.filter(c=>c.name.toLowerCase().includes(q)).map(c=>({name:c.name,kind:"Кейс"})),
    ...brainrots.filter(n=>n.toLowerCase().includes(q)).map(n=>({name:n,kind:"Брейнрот"}))
  ];
  box.hidden=false;
  box.innerHTML=matches.length?matches.map(x=>`<div class="result-row"><strong>${escapeHtml(x.name)}</strong><small>${x.kind}</small></div>`).join(""):'<div class="result-row">Ничего не найдено</div>';
}
document.querySelectorAll("[data-page]").forEach(b=>b.addEventListener("click",()=>go(b.dataset.page)));
document.querySelectorAll("[data-goto]").forEach(b=>b.addEventListener("click",()=>go(b.dataset.goto)));
$("menuOpen").addEventListener("click",openMenu);$("menuClose").addEventListener("click",closeMenu);$("overlay").addEventListener("click",closeMenu);
$("brandHome").addEventListener("click",()=>go("home"));
$("balanceButton").addEventListener("click",()=>{go("profile");toast("Твой баланс: "+balance+" VEX");});
$("homeFreeOpen").addEventListener("click",openFreeCase);
$("globalSearch").addEventListener("input",updateSearch);
$("clearSearch").addEventListener("click",()=>{$("globalSearch").value="";updateSearch();});
const player=tg?.initDataUnsafe?.user?.first_name||"Игрок";
$("profileName").textContent=player;$("drawerName").textContent=player;
renderCases();renderProfile();
const last=Number(localStorage.getItem("bh_free")||0);
if(Date.now()-last<86400000){const left=86400000-(Date.now()-last),h=Math.floor(left/3600000),m=Math.ceil((left%3600000)/60000);$("homeFreeStatus").textContent=`Следующий кейс через ${h} ч. ${m} мин.`;}
