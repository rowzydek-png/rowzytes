const toggle=document.getElementById("menuToggle"),nav=document.getElementById("nav");
if(toggle&&nav){toggle.addEventListener("click",()=>{const open=nav.classList.toggle("open");toggle.setAttribute("aria-expanded",String(open));});nav.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>{nav.classList.remove("open");toggle.setAttribute("aria-expanded","false");}));}
document.querySelectorAll(".year").forEach(el=>el.textContent=new Date().getFullYear());
const money=n=>new Intl.NumberFormat("id-ID",{style:"currency",currency:"IDR",maximumFractionDigits:0}).format(Math.max(0,n||0));
function calc(){const amount=Math.max(0,Number(document.getElementById("amount")?.value)||0);const rate=Math.min(100,Math.max(0,Number(document.getElementById("rate")?.value)||0));const fee=amount*rate/100;const f=document.getElementById("feeResult"),t=document.getElementById("totalResult");if(f&&t){f.textContent=money(fee);t.textContent=money(amount-fee);}}
["amount","rate"].forEach(id=>document.getElementById(id)?.addEventListener("input",calc));calc();
const search=document.getElementById("playerSearch");if(search){search.addEventListener("input",()=>{const q=search.value.trim().toLowerCase();document.querySelectorAll("#tierList .tier").forEach(el=>el.style.display=el.dataset.search.includes(q)?"flex":"none");});}
