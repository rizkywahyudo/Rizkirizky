/* ==========================================================
   KONFIGURASI UNDANGAN — ubah bagian ini sesuai data acara
   ========================================================== */
const CONFIG = {
  couple: "Rizki & Rizky",
  guest: "Tamu Undangan", // dapat diganti lewat URL: ?to=Nama%20Tamu
  dateISO: "2026-12-12T08:00:00+07:00",
  dateText: "12 DESEMBER 2026",
  akadDate: "12 Desember 2026",
  resepsiDate: "12 Desember 2026",
  akadMap: "https://maps.google.com/?q=Lokasi+Akad",
  resepsiMap: "https://maps.google.com/?q=Lokasi+Resepsi",
  whatsappNumber: "6281234567890", // format internasional tanpa +
  accountNumber: "0000000000"
};

const $ = (id) => document.getElementById(id);
const params = new URLSearchParams(location.search);
const guest = params.get("to");
$("guestName").textContent = guest ? decodeURIComponent(guest.replace(/\+/g, " ")) : CONFIG.guest;
$("coverDate").textContent = CONFIG.dateText;
$("letterDate").textContent = CONFIG.dateText;
$("akadDate").textContent = CONFIG.akadDate;
$("resepsiDate").textContent = CONFIG.resepsiDate;
$("akadMap").href = CONFIG.akadMap;
$("resepsiMap").href = CONFIG.resepsiMap;
$("accountNumber").textContent = CONFIG.accountNumber;
$("closingDate").textContent = CONFIG.dateText.replaceAll(" ", " · ");

let opened = false;
$("openInvitation").addEventListener("click", () => {
  if (opened) return;
  opened = true;
  $("envelope").classList.add("open");
  $("openInvitation").textContent = "UNDANGAN TERBUKA";
  setTimeout(() => {
    $("invitationContent").classList.add("visible");
    requestAnimationFrame(() => $("invitationContent").classList.add("revealed"));
    $("invitationContent").scrollIntoView({behavior:"smooth", block:"start"});
    launchConfetti();
  }, 950);
});

function updateCountdown(){
  const target = new Date(CONFIG.dateISO).getTime();
  const diff = Math.max(0, target - Date.now());
  const units = [
    ["days", Math.floor(diff / 86400000)],
    ["hours", Math.floor(diff / 3600000) % 24],
    ["minutes", Math.floor(diff / 60000) % 60],
    ["seconds", Math.floor(diff / 1000) % 60]
  ];
  units.forEach(([id, value]) => $(id).textContent = String(value).padStart(2,"0"));
}
updateCountdown(); setInterval(updateCountdown,1000);

$("rsvpForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const name = $("rsvpName").value.trim();
  if (!name) return;
  const message = [
    "Assalamu'alaikum, Rizki & Rizky.",
    "",
    "Konfirmasi Kehadiran",
    "Nama: " + name,
    "Jumlah: " + $("rsvpCount").value,
    "Status: " + $("rsvpStatus").value,
    "Ucapan: " + ($("rsvpMessage").value.trim() || "-")
  ].join("\n");
  window.open("https://wa.me/" + CONFIG.whatsappNumber + "?text=" + encodeURIComponent(message), "_blank");
});

$("copyAccount").addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(CONFIG.accountNumber);
    $("copyAccount").textContent = "TERSALIN ✓";
  } catch {
    $("copyAccount").textContent = CONFIG.accountNumber;
  }
});

window.addEventListener("scroll", () => {
  const max = document.documentElement.scrollHeight - innerHeight;
  $("progress").style.width = (max > 0 ? scrollY / max * 100 : 0) + "%";
});

// Reveal animation saat section masuk viewport.
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if(entry.isIntersecting){
      entry.target.classList.add("in-view");
      observer.unobserve(entry.target);
    }
  });
},{threshold:.14});
document.querySelectorAll(".section-heading,.person,.event-card,.timeline article,.gallery-photo,.bank-card").forEach(el => {
  el.style.opacity = "0"; el.style.transform = "translateY(22px)";
  el.style.transition = "opacity .8s ease, transform .8s ease";
  observer.observe(el);
});
const revealStyle = document.createElement("style");
revealStyle.textContent = ".in-view{opacity:1!important;transform:translateY(0)!important}";
document.head.appendChild(revealStyle);

// Partikel konfeti ringan saat undangan dibuka.
function launchConfetti(){
  const colors = ["#e4c98f","#f6e8d5","#a94d5b","#fff2d9"];
  for(let i=0;i<42;i++){
    const p=document.createElement("span");
    p.style.cssText=`position:fixed;z-index:30;top:-12px;left:${Math.random()*100}vw;width:${4+Math.random()*5}px;height:${7+Math.random()*7}px;background:${colors[i%colors.length]};opacity:.9;pointer-events:none;border-radius:2px;`;
    document.body.appendChild(p);
    const x=(Math.random()-.5)*260, duration=1800+Math.random()*1800;
    p.animate([{transform:"translate3d(0,0,0) rotate(0)",opacity:1},{transform:`translate3d(${x}px,105vh,0) rotate(${Math.random()*900}deg)`,opacity:0}],{duration,easing:"cubic-bezier(.2,.7,.3,1)"});
    setTimeout(()=>p.remove(),duration);
  }
}

// Tombol musik disiapkan untuk file audio milik Anda.
// Simpan musik legal/berizin sebagai assets/music.mp3 lalu aktifkan audio di bawah.
let audio = null;
$("musicToggle").addEventListener("click", () => {
  if(!audio){
    audio = new Audio("assets/music.mp3");
    audio.loop = true;
  }
  if(audio.paused){
    audio.play().then(()=>{$("musicToggle").innerHTML="♫ <span>Musik ON</span>";})
      .catch(()=>{$("musicToggle").innerHTML="♫ <span>Tambahkan musik</span>";});
  } else {
    audio.pause(); $("musicToggle").innerHTML="♫ <span>Musik</span>";
  }
});
