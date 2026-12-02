const translations = {
  en:{home:"Home",explore:"Explore",messages:"Messages",notifications:"Notifications",profile:"Profile",createPost:"＋ Create post",tagline:"Connect the World.",community:"YOUR GLOBAL COMMUNITY",feedTitle:"Discover what’s happening",live:"Community feed",whatsOn:"What would you like to share?",photo:"Photo",video:"Video",post:"Post",latest:"Latest posts",forYou:"For you",trending:"Trending topics",people:"People to follow",seeAll:"See all",follow:"Follow",like:"Like",comment:"Comment",share:"Share",comments:"comments",likes:"likes",writeComment:"Write a comment...",empty:"No matching posts found.",posted:"Your post was added to this preview.",demo:"This is a design preview. Backend features will be connected in a later phase."},
  ps:{home:"کور",explore:"پلټنه",messages:"پیغامونه",notifications:"خبرتیاوې",profile:"پروفایل",createPost:"＋ پوسټ جوړ کړه",tagline:"له نړۍ سره اړیکه.",community:"ستاسې نړیواله ټولنه",feedTitle:"نوي مطالب ومومئ",live:"د ټولنې پوسټونه",whatsOn:"څه شی شریکول غواړئ؟",photo:"انځور",video:"ویډیو",post:"پوسټ",latest:"وروستي پوسټونه",forYou:"ستاسې لپاره",trending:"مشهور موضوعات",people:"د تعقیب لپاره خلک",seeAll:"ټول وګورئ",follow:"تعقیب",like:"خوښول",comment:"تبصره",share:"شریکول",comments:"تبصرې",likes:"خوښونې",writeComment:"تبصره ولیکئ...",empty:"مناسب پوسټ ونه موندل شو.",posted:"ستاسې پوسټ په دې مخکتنه کې اضافه شو.",demo:"دا د ډیزاین مخکتنه ده. Backend به په راتلونکي پړاو کې ورسره وصل شي."},
  fa:{home:"خانه",explore:"کاوش",messages:"پیام‌ها",notifications:"اعلان‌ها",profile:"پروفایل",createPost:"＋ ایجاد پست",tagline:"با جهان ارتباط بگیر.",community:"جامعه جهانی شما",feedTitle:"از تازه‌ها باخبر شوید",live:"پست‌های جامعه",whatsOn:"چه چیزی را می‌خواهید به اشتراک بگذارید؟",photo:"عکس",video:"ویدیو",post:"پست",latest:"آخرین پست‌ها",forYou:"برای شما",trending:"موضوعات پرطرفدار",people:"افراد پیشنهادی",seeAll:"مشاهده همه",follow:"دنبال کردن",like:"پسندیدن",comment:"نظر",share:"اشتراک",comments:"نظرها",likes:"پسندها",writeComment:"نظر خود را بنویسید...",empty:"پست مرتبط پیدا نشد.",posted:"پست شما به این پیش‌نمایش اضافه شد.",demo:"این پیش‌نمایش طراحی است. در مرحله بعد، Backend وصل خواهد شد."}
};
let currentLang = "en";
let selectedFile = null;
let posts = [
 {id:1,name:"Amira Khan",handle:"@amira_world",time:"12 min",avatar:"A",color:"peach",text:"Small steps every day can take you to amazing places. Keep learning, keep building, and keep connecting. 🌍✨",likes:128,comments:12,shares:8,liked:false,items:["#GoodPeople","#LearnTogether"]},
 {id:2,name:"Ryan Lee",handle:"@ryancreates",time:"35 min",avatar:"R",color:"blue",text:"A new idea becomes powerful when we share it with others. What are you creating this week?",likes:86,comments:7,shares:4,liked:false}
];
const $ = id => document.getElementById(id);
function t(key){return translations[currentLang][key] || key}
function toast(message){const el=$("toast");el.textContent=message;el.classList.add("show");setTimeout(()=>el.classList.remove("show"),2400)}
function applyLanguage(lang){
 currentLang=lang;document.documentElement.lang=lang;document.documentElement.dir=lang==="en"?"ltr":"rtl";
 document.querySelectorAll("[data-i18n]").forEach(el=>{const key=el.dataset.i18n;el.textContent=t(key)});
 $("postText").placeholder=lang==="ps"?"نړۍ ته یو څه ولیکئ...":lang==="fa"?"چیزی برای جهان بنویسید...":"Write something to the world...";
 $("searchInput").placeholder=lang==="ps"?"خلک او پوسټونه ولټوئ...":lang==="fa"?"جستجوی افراد و پست‌ها...":"Search people and posts...";
 renderPosts($("searchInput").value);
}
function renderPosts(filter=""){
 const container=$("postsContainer");container.innerHTML="";
 const matching=posts.filter(p=>(p.name+" "+p.text).toLowerCase().includes(filter.toLowerCase()));
 if(!matching.length){container.innerHTML=`<div class="post-card">${t("empty")}</div>`;return}
 matching.forEach(p=>{
  const article=document.createElement("article");article.className="post-card";
  article.innerHTML=`<div class="post-head"><div class="avatar ${p.color||""}">${p.avatar}</div><div class="post-meta"><strong>${escapeHtml(p.name)}</strong><small>${escapeHtml(p.handle)} · ${p.time}</small></div><button class="more" aria-label="More">•••</button></div><p class="post-copy">${escapeHtml(p.text)}</p>${p.image?`<img class="post-art" src="${p.image}" alt="Post media">`:""}<div class="post-stats"><span>${p.likes} ${t("likes")}</span><span>${p.comments} ${t("comments")} · ${p.shares} ${t("share").toLowerCase()}</span></div><div class="post-actions"><button class="${p.liked?"liked":""}" data-action="like" data-id="${p.id}">♥ ${t("like")}</button><button data-action="comment" data-id="${p.id}">▢ ${t("comment")}</button><button data-action="share" data-id="${p.id}">↗ ${t("share")}</button></div><div class="comment-box" id="comment-${p.id}"><input id="comment-input-${p.id}" placeholder="${t("writeComment")}"><button data-action="send-comment" data-id="${p.id}">➤</button></div><div class="comments-list" id="comments-${p.id}"></div>`;
  container.appendChild(article);
 });
}
function escapeHtml(str){return String(str).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
$("postsContainer").addEventListener("click",e=>{
 const btn=e.target.closest("button[data-action]");if(!btn)return;
 const id=Number(btn.dataset.id),p=posts.find(x=>x.id===id);if(!p)return;
 const action=btn.dataset.action;
 if(action==="like"){p.liked=!p.liked;p.likes+=p.liked?1:-1;renderPosts($("searchInput").value)}
 if(action==="comment"){$(`comment-${id}`).classList.toggle("open")}
 if(action==="send-comment"){const input=$(`comment-input-${id}`);if(input.value.trim()){const row=document.createElement("div");row.className="comment-item";row.textContent="You: "+input.value.trim();$(`comments-${id}`).appendChild(row);p.comments++;input.value="";toast(currentLang==="ps"?"تبصره اضافه شوه":currentLang==="fa"?"نظر اضافه شد":"Comment added")}}
 if(action==="share"){p.shares++;if(navigator.share){navigator.share({title:"Nexa",text:p.text}).catch(()=>{})}else if(navigator.clipboard){navigator.clipboard.writeText(p.text).then(()=>toast("Post text copied"))}else toast(t("demo"))}
});
function openComposer(){$("postText").classList.add("open");$("postText").focus()}
$("openComposer").addEventListener("click",openComposer);$("sidebarPost").addEventListener("click",openComposer);
$("addPhoto").addEventListener("click",()=>$("mediaInput").click());$("addVideo").addEventListener("click",()=>$("mediaInput").click());
$("mediaInput").addEventListener("change",e=>{selectedFile=e.target.files[0]||null;$("mediaName").textContent=selectedFile?selectedFile.name:""});
$("publishButton").addEventListener("click",()=>{
 const text=$("postText").value.trim();if(!text&&!selectedFile){toast(currentLang==="ps"?"مهرباني وکړئ متن یا فایل وټاکئ": "Please write something or select a file");return}
 const post={id:Date.now(),name:"Nexa Member",handle:"@nexa_member",time:"just now",avatar:"N",text:text||selectedFile.name,likes:0,comments:0,shares:0,liked:false};
 if(selectedFile&&selectedFile.type.startsWith("image/"))post.image=URL.createObjectURL(selectedFile);
 posts.unshift(post);$("postText").value="";$("postText").classList.remove("open");$("mediaName").textContent="";selectedFile=null;$("mediaInput").value="";renderPosts();toast(t("posted"));
});
$("languageSelect").addEventListener("change",e=>applyLanguage(e.target.value));
$("searchInput").addEventListener("input",e=>renderPosts(e.target.value));
document.querySelectorAll(".follow-button").forEach(btn=>btn.addEventListener("click",()=>{const followed=btn.dataset.followed==="true";btn.dataset.followed=String(!followed);btn.innerHTML=followed?`＋ <span>${t("follow")}</span>`:"✓ Following";}));
$("notificationsButton").addEventListener("click",()=>toast(t("demo")));
$("sortButton").addEventListener("click",()=>toast(t("demo")));
applyLanguage("en");
