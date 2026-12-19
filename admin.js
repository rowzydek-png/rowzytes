const $=s=>document.querySelector(s);
const load=(k)=>{try{return JSON.parse(localStorage.getItem(k))||[]}catch{return[]}};
const save=(k,v)=>localStorage.setItem(k,JSON.stringify(v));
let players=load("lr_players"),announcements=load("lr_announcements");
function toast(msg){const t=$("#toast");t.textContent=msg;t.classList.add("show");setTimeout(()=>t.classList.remove("show"),2200)}
function safe(text){return String(text).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
function render(){
 const pl=$("#playerAdminList");pl.innerHTML="<h3>Data Player ("+players.length+")</h3>";
 if(!players.length)pl.innerHTML+='<p class="notice">Belum ada player.</p>';
 players.forEach((p,i)=>{pl.innerHTML+=`<div class="announcement"><b>${safe(p.name)}</b> <span class="rank">${safe(p.tier)}</span><button class="btn secondary small" data-del-player="${i}" style="float:right">HAPUS</button><div><small>${safe(p.note||"")}</small></div></div>`});
 const an=$("#announcementAdminList");an.innerHTML="<h3>Pengumuman ("+announcements.length+")</h3>";
 if(!announcements.length)an.innerHTML+='<p class="notice">Belum ada pengumuman.</p>';
 announcements.forEach((a,i)=>{an.innerHTML+=`<div class="announcement"><b>${safe(a.title)}</b> <span class="tag">${safe(a.category)}</span><button class="btn secondary small" data-del-ann="${i}" style="float:right">HAPUS</button><p>${safe(a.body)}</p></div>`});
}
$("#playerForm").addEventListener("submit",e=>{e.preventDefault();const name=$("#pName").value.trim();if(!name)return;if(players.some(p=>p.name.toLowerCase()===name.toLowerCase())){toast("Nama player sudah ada.");return}players.push({name,tier:$("#pTier").value,note:$("#pNote").value.trim()});save("lr_players",players);e.target.reset();render();toast("Player tersimpan di browser ini.")});
$("#announcementForm").addEventListener("submit",e=>{e.preventDefault();announcements.push({title:$("#aTitle").value.trim(),category:$("#aCategory").value,body:$("#aBody").value.trim(),date:new Date().toLocaleDateString("id-ID")});save("lr_announcements",announcements);e.target.reset();render();toast("Pengumuman tersimpan di browser ini.")});
document.addEventListener("click",e=>{const p=e.target.closest("[data-del-player]");const a=e.target.closest("[data-del-ann]");if(p){players.splice(+p.dataset.delPlayer,1);save("lr_players",players);render();toast("Player dihapus.")}if(a){announcements.splice(+a.dataset.delAnn,1);save("lr_announcements",announcements);render();toast("Pengumuman dihapus.")}});
$("#exportBtn").addEventListener("click",()=>{const data={players,announcements};const blob=new Blob([JSON.stringify(data,null,2)],{type:"application/json"});const url=URL.createObjectURL(blob);const a=document.createElement("a");a.href=url;a.download="laga-rowzy-backup.json";a.click();URL.revokeObjectURL(url)});
$("#importFile").addEventListener("change",async e=>{const file=e.target.files[0];if(!file)return;try{const d=JSON.parse(await file.text());if(!Array.isArray(d.players)||!Array.isArray(d.announcements))throw Error();players=d.players;announcements=d.announcements;save("lr_players",players);save("lr_announcements",announcements);render();toast("Backup berhasil diimpor.")}catch{toast("File backup tidak valid.")}e.target.value=""});
render();
