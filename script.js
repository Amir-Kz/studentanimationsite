const MOVIES=[
{id:"bad1",title:"بچه‌های بد ۱",en:"The Bad Guys 1 • 2022",year:2022,age:"+10",dur:"100 دقیقه",rate:"⭐ 7.6",cat:["comedy","adventure","new"],g:"کمدی • ماجراجویی",img:"posters/badguys1.jpg",story:"آقای گرگ، آقای مار، آقای کوسه، آقای پیرانا و خانم تارانتولا، بدنام‌ترین خلافکارهای شهرن! بعد از یک سرقت ناموفق، مجبور می‌شن وانمود کنن که «خوب» شدن و توی کلاس آموزشی شرکت کنن. ولی کم‌کم می‌فهمن خوب بودن هم می‌تونه هیجانی و باحال باشه... مخصوص عاشق‌های اکشن و خنده!"},
{id:"bad2",title:"بچه‌های بد ۲",en:"The Bad Guys 2 • 2025",year:2025,age:"+10",dur:"104 دقیقه",rate:"⭐ 7.8",cat:["comedy","adventure","new"],g:"کمدی • اکشن",img:"posters/badguys2.jpg",story:"دارودسته بدها برگشتن! این بار بعد از اینکه سعی کردن آدم‌های خوبی باشن، یک گروه خلافکار جدید و high-tech ازشون اخاذی می‌کنه و مجبورشون می‌کنه آخرین سرقت قرن رو انجام بدن. تعقیب با ماشین، هواپیما و کلی نقشه خفن در انتظاره."},
{id:"bad3",title:"بچه‌های بد ۳",en:"The Bad Guys 3 • به‌زودی",year:2026,age:"+10",dur:"به‌زودی",rate:"🆕 جدید",cat:["comedy","adventure","new"],g:"به‌زودی در دیزنی‌لند",img:"posters/badguys3.jpg",story:"قسمت سوم ماجراهای آقای گرگ و دارودسته‌اش به‌زودی به دیزنی‌لند میاد! طبق خبرها این بار پای یک جزیره گمشده و گنج وسطه. فعلاً قسمت ۱ و ۲ رو ببین و آماده باش برای بزرگ‌ترین ماجراجویی!"},
{id:"shrek1",title:"شرک ۱",en:"Shrek 1 • 2001",year:2001,age:"+10",dur:"90 دقیقه",rate:"⭐ 8.0",cat:["comedy","fantasy"],g:"کمدی • فانتزی",img:"posters/shrek1.jpg",story:"شرک یه غول سبز بداخلاقه که عاشق تنهاییه، ولی وقتی لرد فارکواد همه موجودات افسانه‌ای رو به مردابش تبعید می‌کنه، مجبور میشه با یه الاغ پرحرف به اسم دانکی راهی قصر بشه تا پرنسس فیونا رو نجات بده. یه کمدی کلاسیک که هر نوجوونی باید ببینه!"},
{id:"shrek2",title:"شرک ۲",en:"Shrek 2 • 2004",year:2004,age:"+10",dur:"93 دقیقه",rate:"⭐ 8.1",cat:["comedy","fantasy"],g:"کمدی • خانوادگی",img:"posters/shrek2.jpg",story:"شرک و فیونا حالا ازدواج کردن و باید به سرزمین «خیلی خیلی دور» برن تا پدر و مادر فیونا رو ببینن. ولی پدرخوانده خبیث و پسرش شاهزاده جذاب نقشه دارن شرک رو حذف کنن! گربه چکمه‌پوش هم همین‌جا وارد قصه میشه؛ خنده‌دارترین قسمت شرک!"},
{id:"moana1",title:"موانا ۱",en:"Moana 1 • 2016",year:2016,age:"+7",dur:"107 دقیقه",rate:"⭐ 7.9",cat:["adventure","fantasy"],g:"ماجراجویی • اقیانوسی",img:"posters/moana1.jpg",story:"موانا دختر شجاع رئیس قبیله‌ست که اقیانوس اون رو انتخاب می‌کنه تا قلب گمشده الهه تفتی رو برگردونه. با نیمه‌خدای بامزه و مغرور «مائویی» راهی سفری خطرناک میشه؛ پر از آهنگ، موج و هیولا. عالی برای ۱۰ تا ۱۴ ساله‌ها!"},
{id:"moana2",title:"موانا ۲",en:"Moana 2 • 2024",year:2024,age:"+7",dur:"100 دقیقه",rate:"⭐ 7.7",cat:["adventure","fantasy","new"],g:"ماجراجویی • جدید",img:"posters/moana2.jpg",story:"سه سال بعد، موانا یه پیام از اجدادش می‌گیره: جزایر گمشده اقیانوس رو پیدا کن! این بار با یه تیم جدید ملوان‌ها و مائویی راهی طوفان‌های بزرگ میشه. انیمیشنی سرشار از رنگ، موسیقی و پیام شجاعت و دوستی."},
{id:"coco",title:"کوکو",en:"Coco • 2017",year:2017,age:"+10",dur:"105 دقیقه",rate:"⭐ 8.4",cat:["fantasy","adventure"],g:"فانتزی • موزیکال",img:"posters/coco.jpg",story:"میگل عاشق گیتاره ولی خانوادش موسیقی رو ممنوع کردن! شب مردگان، تصادفی وارد سرزمین مردگان میشه و راز بزرگ خانوادش رو کشف می‌کنه. یکی از احساسی‌ترین و خوش‌رنگ‌ترین انیمیشن‌های پیکسار؛ گریه و خنده با هم!"},
{id:"inside2",title:"درون و بیرون ۲",en:"Inside Out 2 • 2024",year:2024,age:"+10",dur:"96 دقیقه",rate:"⭐ 8.2",cat:["comedy","adventure","new"],g:"پیکسار • جدید",img:"posters/insideout2.jpg",story:"رایلی حالا ۱۳ سالشه و وارد نوجوونی شده! احساس‌های جدیدی مثل اضطراب، خجالت و بی‌حوصلگی وارد مغزش میشن و شادی و غم رو به حاشیه می‌برن. اگه ۱۰ تا ۱۴ سالته، این انیمیشن دقیقاً درباره خودته!"},
{id:"zootopia",title:"زوتوپیا",en:"Zootopia • 2016",year:2016,age:"+10",dur:"108 دقیقه",rate:"⭐ 8.0",cat:["adventure","comedy"],g:"ماجراجویی • معمایی",img:"posters/zootopia.jpg",story:"جودی هاپس اولین خرگوش پلیسه که آرزو داره پرونده واقعی حل کنه. با یه روباه حقه‌باز به اسم نیک همکار میشه تا راز گم شدن حیوان‌ها رو کشف کنن. شهری پر از حیوانات بامزه، تعقیب و گریز و پیام مهم درباره دوستی."},
{id:"encanto",title:"انکانتو",en:"Encanto • 2021",year:2021,age:"+7",dur:"102 دقیقه",rate:"⭐ 7.8",cat:["fantasy","comedy"],g:"فانتزی • موزیکال",img:"posters/encanto.jpg",story:"خانواده مادریگال توی یه خونه جادویی زندگی می‌کنن و هرکس یه قدرت خاص داره، به‌جز میرابل! وقتی جادوی خونه در خطره، فقط میرابل می‌تونه نجاتش بده. پر از رنگ، آهنگ‌های شاد و حس خانواده."},
{id:"toy",title:"داستان اسباب‌بازی‌ها",en:"Toy Story • 1995",year:1995,age:"+7",dur:"81 دقیقه",rate:"⭐ 8.3",cat:["comedy","adventure"],g:"کلاسیک • خانوادگی",img:"posters/toystory.jpg",story:"وودی و باز لایتیر معروف‌ترین اسباب‌بازی‌های دنیا! وقتی اندی یه اسباب‌بازی فضایی جدید می‌گیره، وودی حسودیش میشه ولی کم‌کم بهترین دوست هم میشن. شروعی نوستالژیک برای دنیای پیکسار."}
];
const HERO=["moana2","bad2","shrek2","inside2"];
let cur=0,timer=null,curFilter="all",query="";

function el(h){const d=document.createElement("div");d.innerHTML=h.trim();return d.firstChild}
function byId(id){return MOVIES.find(m=>m.id===id)}

function renderSlides(){
  const box=document.getElementById("slides"),dots=document.getElementById("dots");
  box.innerHTML="";dots.innerHTML="";
  HERO.forEach((id,i)=>{
    const m=byId(id);
    const s=document.createElement("div");s.className="slide"+(i===0?" active":"");
    s.innerHTML=`<img class="bg" src="${m.img}" alt="${m.title}"><div class="shade"></div>
    <div class="inner"><div class="poster-mini"><img src="${m.img}" alt="${m.title}"></div>
    <div class="hero-copy"><span class="badge"><i></i> پیشنهاد ویژه نوجوانان • ${m.g}</span>
    <h1>${m.title} <span>${m.year}</span></h1>
    <div class="meta-row"><span class="age">${m.age}</span><span>${m.dur}</span><span class="star">${m.rate}</span><span>${m.en}</span></div>
    <p class="story-short">${m.story.slice(0,150)}...</p>
    <div class="hero-btns"><button class="btn-dl" onclick="openModal('${m.id}')">⬇ دانلود + خلاصه کامل</button><button class="btn-ghost" onclick="openModal('${m.id}')">📖 خلاصه داستان</button></div>
    </div></div>`;
    box.appendChild(s);
    const b=document.createElement("button");if(i===0)b.className="on";b.setAttribute("aria-label","اسلاید "+(i+1));
    b.onclick=()=>go(i);dots.appendChild(b);
  });
  restart();
}
function go(i){
  cur=(i+HERO.length)%HERO.length;
  document.querySelectorAll(".slide").forEach((s,k)=>s.classList.toggle("active",k===cur));
  document.querySelectorAll(".dots button").forEach((d,k)=>d.classList.toggle("on",k===cur));
  restart();
}
function restart(){clearInterval(timer);timer=setInterval(()=>go(cur+1),5500)}

function match(m){
  const f=curFilter==="all"?true:m.cat.includes(curFilter);
  const q=query.trim()===""?true:(m.title+m.en+m.g).includes(query.trim());
  return f&&q;
}
function cardHTML(m){
  const isNew=m.cat.includes("new")?"<span class='new'>🆕 جدید</span>":"";
  return `<article class="card" onclick="openModal('${m.id}')">
  <img loading="lazy" src="${m.img}" alt="پوستر ${m.title}"><span class="tag">${m.age}</span>${isNew}
  <div class="card-body"><b>${m.title}</b><small>${m.year} • ${m.rate}</small>
  <div class="card-foot"><button class="mini-dl" onclick="event.stopPropagation();openModal('${m.id}')">📖 خلاصه</button><button class="mini-dl go" onclick="event.stopPropagation();openModal('${m.id}',true)">⬇ دانلود</button></div>
  </div></article>`;
}
function renderRows(){
  const wrap=document.getElementById("rows");wrap.innerHTML="";
  const groups=[
    {t:"🔥 پیشنهاد داغ برای ۱۰ تا ۱۴ سال",s:"پربازدیدترین‌های دیزنی‌لند",list:MOVIES.filter(m=>["bad1","bad2","shrek1","moana2","inside2","shrek2","moana1"].includes(m.id))},
    {t:"🗺️ ماجراجویی و فانتزی",s:"اقیانوس، جادو و سفرهای بزرگ",list:MOVIES.filter(m=>m.cat.includes("adventure")||m.cat.includes("fantasy"))},
    {t:"😂 کمدی و خانوادگی",s:"بخند، دانلود کن، دوباره ببین",list:MOVIES.filter(m=>m.cat.includes("comedy"))}
  ];
  let any=false;
  groups.forEach((g,gi)=>{
    const list=g.list.filter(match);
    if(!list.length)return;any=true;
    const sec=document.createElement("section");sec.className="row";
    sec.innerHTML=`<div class="row-head"><h3>${g.t}<small>${g.s}</small></h3><div class="ctl"><button onclick="scrollRail(${gi},-1)">›</button><button onclick="scrollRail(${gi},1)">‹</button></div></div><div class="rail" id="rail${gi}">${list.map(cardHTML).join("")}</div>`;
    wrap.appendChild(sec);
  });
  if(!any)wrap.innerHTML=`<div class="empty">😕 انیمیشنی پیدا نشد! یه اسم دیگه رو امتحان کن؛ مثلاً «شرک» یا «موانا».</div>`;
}
function scrollRail(i,dir){const r=document.getElementById("rail"+i);if(r)r.scrollBy({left:dir*-360,behavior:"smooth"})}

let selQ="1080p دوبله";
function openModal(id,autoDl=false){
  const m=byId(id);if(!m)return;
  document.getElementById("mImg").src=m.img;
  document.getElementById("mImg").alt="پوستر "+m.title;
  document.getElementById("mAge").textContent="رده سنی "+m.age;
  document.getElementById("mGenre").textContent=m.g;
  document.getElementById("mTitle").textContent=m.title;
  document.getElementById("mMeta").innerHTML=`<span>${m.year}</span><span>${m.dur}</span><span>${m.rate}</span><span>${m.en}</span>`;
  document.getElementById("mStory").textContent="خلاصه داستان: "+m.story;
  const qs=["480p دوبله","720p دوبله","1080p دوبله"];
  selQ="1080p دوبله";
  const qbox=document.getElementById("mQuals");qbox.innerHTML="";
  qs.forEach(q=>{const b=document.createElement("button");b.textContent=q;if(q===selQ)b.className="sel";b.onclick=()=>{selQ=q;[...qbox.children].forEach(x=>x.classList.remove("sel"));b.classList.add("sel")};qbox.appendChild(b)});
  document.getElementById("mDl").onclick=()=>toast(`⬇ دانلود «${m.title}» با کیفیت ${selQ} شروع شد! (دمو) 🎬`);
  document.getElementById("modalBg").classList.add("open");
  document.body.style.overflow="hidden";
  if(autoDl)setTimeout(()=>document.getElementById("mDl").click(),450);
}
function closeModal(){document.getElementById("modalBg").classList.remove("open");document.body.style.overflow=""}
let toastT=null;
function toast(t){const e=document.getElementById("toast");e.textContent=t;e.classList.add("show");clearTimeout(toastT);toastT=setTimeout(()=>e.classList.remove("show"),3200)}

document.getElementById("mClose").onclick=closeModal;
document.getElementById("modalBg").addEventListener("click",e=>{if(e.target.id==="modalBg")closeModal()});
document.addEventListener("keydown",e=>{if(e.key==="Escape")closeModal()});
document.getElementById("prevBtn").onclick=()=>go(cur-1);
document.getElementById("nextBtn").onclick=()=>go(cur+1);
document.getElementById("filters").addEventListener("click",e=>{if(e.target.classList.contains("f")){document.querySelectorAll(".f").forEach(x=>x.classList.remove("active"));e.target.classList.add("active");curFilter=e.target.dataset.f;renderRows()}});
document.getElementById("searchInput").addEventListener("input",e=>{query=e.target.value;renderRows()});
document.getElementById("burger").onclick=()=>document.getElementById("mobileNav").classList.toggle("open");
document.querySelectorAll(".mobile-nav a").forEach(a=>a.onclick=()=>document.getElementById("mobileNav").classList.remove("open"));
window.addEventListener("scroll",()=>{document.getElementById("topbar").style.boxShadow=window.scrollY>10?"0 8px 30px #0006":"none"});

renderSlides();renderRows();
