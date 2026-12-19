const $ = (s)=>document.querySelector(s);
const read=(key,fallback)=>{try{return JSON.parse(localStorage.getItem(key)) ?? fallback}catch{return fallback}};
const players=read("lr_players",[]);
const announcements=read("lr_announcements",[]);
let activeTier="ALL";
const results=$("#playerResults");
function tierClass(t){return (t||"").toLowerCase().replace("+","plus").replaceAll(" ","")}
function renderPlayers(){
 const q=$("#playerSearch").value.trim().toLowerCase();
 const found=players.filter(p=>(activeTier==="ALL"||p.tier===activeTier)&&p.name.toLowerCase().includes(q));
 results.innerHTML="";
 if(!found.length){results.innerHTML='<div class="empty">Tidak ada data player yang cocok. Data dapat ditambahkan melalui halaman admin.</div>';return}
 found.forEach(p=>{
  const card=document.createElement("article");card.className="player-card";
  const name=document.createElement("strong");name.textContent=p.name;
  const note=document.createElement("small");note.textContent=p.note||"Player LAGA ROWZY";
  const rank=document.createElement("span");rank.className="rank";rank.textContent=p.tier;
  card.append(name,note,document.createElement("br"),rank);results.append(card);
 });
}
$("#playerSearch").addEventListener("input",renderPlayers);
$("#clearSearch").addEventListener("click",()=>{$("#playerSearch").value="";activeTier="ALL";document.querySelectorAll(".chip").forEach(c=>c.classList.toggle("active",c.dataset.tier==="ALL"));renderPlayers()});
$("#tierFilters").addEventListener("click",e=>{const b=e.target.closest("[data-tier]");if(!b)return;activeTier=b.dataset.tier;document.querySelectorAll(".chip").forEach(c=>c.classList.toggle("active",c===b));renderPlayers()});
function renderAnnouncements(){
 const box=$("#announcementList");box.innerHTML="";
 if(!announcements.length){box.innerHTML='<div class="empty">Belum ada pengumuman. Update akan ditampilkan di sini.</div>';return}
 [...announcements].reverse().forEach(a=>{
  const item=document.createElement("article");item.className="announcement";
  const tag=document.createElement("span");tag.className="tag";tag.textContent=a.category||"INFO";
  const h=document.createElement("h3");h.textContent=a.title;
  const p=document.createElement("p");p.textContent=a.body;
  const date=document.createElement("small");date.style.color="var(--muted)";date.textContent=a.date||"";
  item.append(tag,h,p,date);box.append(item);
 });
}
const menu=$("#menuBtn"),nav=$("#nav");
menu.addEventListener("click",()=>nav.classList.toggle("open"));
nav.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>nav.classList.remove("open")));
renderPlayers();renderAnnouncements();
