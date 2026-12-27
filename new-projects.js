/* Website list: yahan add/remove karo */
const SITES = /*LIST*/[["getmohar.com","Shopify"],["getmohar.in","Shopify"],["peeperly.in","Shopify"],["millioncases.com","Shopify"],["millioncases.in","Shopify"],["boldacc.co","Shopify"],["alphacases.in","Shopify"],["millionscases.store","Shopify"],["boldacc.in","Shopify"],["peeperly.io","Shopify"],["aulumu.in","Shopify"],["galvarino.in","Shopify"],["rockroyce.in","Shopify"],["jacobsparrow.com","Shopify"],["heyamigos.in","Shopify"],["thegadgetsmink.com","Shopify"],["outt.in","Shopify"],["noov.in","Shopify"],["gadgetsmink.com","Shopify"],["lekeindia.com","Shopify"],["www.casedekho.com","Shopify"],["korrelseeds.com","Shopify"],["saloniq.ca","Shopify"],["tfusionsupply.com","Shopify"],["mfusionsupply.com","Shopify"],["yoski.in","Shopify"],["urbanezy.com","Shopify"],["charactr.co.in","Shopify"],["softlenses.in","Shopify"],["clothwik.shop","Shopify"],["prettyplz.in","Shopify"],["bhaiyataxiserviceindore.com","WordPress"],["thegfp.com","WordPress"],["www.studyhkila.edu.hk","WordPress"],["ctngroup.com","WordPress"],["pgs-log.com","WordPress"],["tmisrlspecialnetwork.biz","WordPress"],["techsimba.in","WordPress"],["www.bellurbis.com","WordPress"],["n1m.5f5.myftpupload.com","WordPress"]]/*END*/;

const $ = (s, el = document) => el.querySelector(s);
const label = host => host.replace("www.", "");

// projects.css apne aap load hogi
document.head.insertAdjacentHTML("beforeend", '<link rel="stylesheet" href="projects.css">');

// ===== Mobile menu =====
const toggle = $(".menu-toggle"), nav = $(".nav-links");
if (toggle) toggle.onclick = () => nav.classList.toggle("open");
nav?.addEventListener("click", e => e.target.tagName === "A" && nav.classList.remove("open"));

// Wix hatane ke baad count 42 se 41
document.querySelectorAll(".stat-item h2").forEach(h => {
  if (h.firstChild.textContent.trim() === "42") h.firstChild.textContent = "41";
});

// ===== Projects: list + live preview window =====
$("#projects").innerHTML = `
  <p class="section-label">04 — SELECTED PROJECTS</p>
  <h2>Things I've <span>built.</span></h2>
  <div class="pj-filters"></div>
  <div class="pj">
    <div class="pj-stage">
      <div class="pj-bar"><i></i><i></i><i></i><span class="pj-url"></span><a class="pj-visit" target="_blank" rel="noopener">Visit live ↗</a></div>
      <div class="pj-screen" tabindex="0"><img alt=""></div>
    </div>
    <ul class="pj-list"></ul>
  </div>`;

const screen = $(".pj-screen"), img = $("img", screen), list = $(".pj-list");
let frame, pos = 0;

const stop = () => cancelAnimationFrame(frame);
function play(speed) {          // speed = pixels per second
  stop();
  pos = screen.scrollTop;
  let last = performance.now();
  const step = now => {
    pos += speed * Math.max(now - last, 0) / 1000;
    last = now;
    screen.scrollTop = pos;
    if (pos < screen.scrollHeight - screen.clientHeight) frame = requestAnimationFrame(step);
  };
  frame = requestAnimationFrame(step);
}

screen.addEventListener("mouseenter", () => play(450)); // cursor laate hi tez scroll
screen.addEventListener("mouseleave", () => play(70));
screen.addEventListener("wheel", stop, { passive: true }); // khud scroll karne do
screen.addEventListener("touchstart", stop, { passive: true });

function show(host, button) {
  stop();
  list.querySelectorAll("button").forEach(b => b.classList.toggle("on", b === button));
  $(".pj-url").textContent = label(host);
  $(".pj-visit").href = "https://" + host;
  screen.scrollTop = 0;
  img.classList.remove("ready");
  img.alt = label(host) + " website";
  const auto = `https://s0.wp.com/mshots/v1/${encodeURIComponent("https://" + host)}?w=1200&h=2400`;
  let useAuto = false, tries = 0;
  clearTimeout(img.retry);
  $(".pj-url").textContent = label(host) + " · loading...";
  img.onload = () => {
    // mShots pehle chhoti "loading" image deta hai, isliye dobara try
    if (useAuto && img.naturalWidth <= 400 && tries < 6) {
      img.retry = setTimeout(() => (img.src = `${auto}&r=${++tries}`), 4000);
      return;
    }
    $(".pj-url").textContent = label(host);
    img.classList.add("ready");
    play(screen.matches(":hover") ? 450 : 70);
  };
  img.onerror = () => {
    if (!useAuto) { useAuto = true; img.src = auto; }
    else $(".pj-url").textContent = label(host) + " · preview nahi mila, Visit live dabao";
  };
  img.src = `images/projects/${host}.jpg`;
}

function render(type) {
  list.innerHTML = "";
  SITES.filter(s => type === "All" || s[1] === type).forEach(([host, platform], i) => {
    const li = document.createElement("li");
    li.style.animationDelay = Math.min(i, 12) * 40 + "ms";
    li.innerHTML = `<button><b>${label(host)}</b><small>${platform}</small></button>`;
    const button = li.firstChild;
    button.onclick = () => show(host, button);
    list.appendChild(li);
    if (i === 0) show(host, button);
  });
}

["All", "Shopify", "WordPress"].forEach(type => {
  const b = document.createElement("button");
  b.textContent = type;
  if (type === "All") b.className = "on";
  b.onclick = () => {
    document.querySelectorAll(".pj-filters button").forEach(x => x.classList.toggle("on", x === b));
    render(type);
  };
  $(".pj-filters").appendChild(b);
});
render("All");
console.log("NEW PROJECT SECTION LOADED");

// ===== Scroll animation =====
const io = new IntersectionObserver(entries => entries.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add("rise"); io.unobserve(e.target); }
}), { threshold: .1 });
document.querySelectorAll(".section h2, .skill-card, .timeline-item, .education-card, .pj").forEach(el => io.observe(el));