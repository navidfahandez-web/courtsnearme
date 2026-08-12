// Shared chrome (nav/footer), rendering helpers, and utilities used across all pages.

const NAV_HTML = `
<header class="sticky top-0 z-40 bg-paper/95 backdrop-blur border-b border-border">
  <div class="max-w-7xl mx-auto px-5 md:px-8 h-16 flex items-center justify-between">
    <a href="index.html" class="flex items-center gap-2 font-heading font-extrabold text-lg tracking-tight text-ink">
      ${icon("tennisBall", "text-lg")}
      <span>CourtsNear<span class="text-padel">Me</span></span>
    </a>
    <nav class="hidden md:flex items-center gap-8 text-sm font-medium text-ink-soft">
      <a href="clubs.html?sport=tennis" class="hover:text-ink transition-colors">Tennis</a>
      <a href="clubs.html?sport=padel" class="hover:text-ink transition-colors">Padel</a>
      <a href="clubs.html?sport=basketball" class="hover:text-ink transition-colors">Basketball</a>
      <a href="clubs.html?sport=pickleball" class="hover:text-ink transition-colors">Pickleball</a>
      <a href="clubs.html" class="hover:text-ink transition-colors">All clubs</a>
    </nav>
    <div class="hidden md:flex items-center gap-3">
      <a href="list-your-club.html" class="btn btn-secondary btn-sm">List your club</a>
      <a href="clubs.html" class="btn btn-primary btn-sm">${icon("search")}<span>Find a court</span></a>
    </div>
    <button id="mobileMenuBtn" class="md:hidden p-2 -mr-2 text-ink" aria-label="Open menu" aria-expanded="false">
      ${icon("menu", "text-2xl")}
    </button>
  </div>
  <div id="mobileMenu" class="md:hidden hidden border-t border-border bg-paper px-5 py-4 space-y-3">
    <a href="clubs.html?sport=tennis" class="block py-1.5 font-medium">Tennis</a>
    <a href="clubs.html?sport=padel" class="block py-1.5 font-medium">Padel</a>
    <a href="clubs.html?sport=basketball" class="block py-1.5 font-medium">Basketball</a>
    <a href="clubs.html?sport=pickleball" class="block py-1.5 font-medium">Pickleball</a>
    <a href="clubs.html" class="block py-1.5 font-medium">All clubs</a>
    <a href="list-your-club.html" class="block py-1.5 font-medium">List your club</a>
  </div>
</header>`;

const FOOTER_HTML = `
<footer class="bg-ink text-paper mt-24">
  <div class="max-w-7xl mx-auto px-5 md:px-8 py-14 grid grid-cols-2 md:grid-cols-4 gap-10">
    <div class="col-span-2 md:col-span-1">
      <div class="flex items-center gap-2 font-heading font-extrabold text-lg mb-3">
        ${icon("tennisBall")}<span>CourtsNearMe</span>
      </div>
      <p class="text-sm text-white/60 max-w-xs">Find tennis, padel, basketball and pickleball clubs anywhere in the world — ratings, photos, events and direct contact.</p>
    </div>
    <div>
      <div class="font-semibold text-sm mb-3 text-white/90">Sports</div>
      <ul class="space-y-2 text-sm text-white/60">
        <li><a href="clubs.html?sport=tennis" class="hover:text-white transition-colors">Tennis clubs</a></li>
        <li><a href="clubs.html?sport=padel" class="hover:text-white transition-colors">Padel clubs</a></li>
        <li><a href="clubs.html?sport=basketball" class="hover:text-white transition-colors">Basketball clubs</a></li>
        <li><a href="clubs.html?sport=pickleball" class="hover:text-white transition-colors">Pickleball clubs</a></li>
      </ul>
    </div>
    <div>
      <div class="font-semibold text-sm mb-3 text-white/90">CourtsNearMe</div>
      <ul class="space-y-2 text-sm text-white/60">
        <li><a href="clubs.html" class="hover:text-white transition-colors">Browse all clubs</a></li>
        <li><a href="list-your-club.html" class="hover:text-white transition-colors">List your club</a></li>
      </ul>
    </div>
    <div>
      <div class="font-semibold text-sm mb-3 text-white/90">Popular cities</div>
      <ul class="space-y-2 text-sm text-white/60" id="footerCities"></ul>
    </div>
  </div>
  <div class="border-t border-white/10">
    <div class="max-w-7xl mx-auto px-5 md:px-8 py-5 flex flex-col sm:flex-row justify-between items-center gap-2 text-xs text-white/40">
      <span>&copy; 2026 CourtsNearMe. Prototype build — club data for demonstration.</span>
      <span>Court photography via Unsplash &amp; Pexels.</span>
    </div>
  </div>
</footer>`;

function mountChrome() {
  const navMount = document.getElementById("nav-mount");
  const footerMount = document.getElementById("footer-mount");
  if (navMount) navMount.innerHTML = NAV_HTML;
  if (footerMount) footerMount.innerHTML = FOOTER_HTML;

  const btn = document.getElementById("mobileMenuBtn");
  const menu = document.getElementById("mobileMenu");
  if (btn && menu) {
    btn.addEventListener("click", () => {
      const isOpen = !menu.classList.contains("hidden");
      menu.classList.toggle("hidden");
      btn.setAttribute("aria-expanded", String(!isOpen));
    });
  }

  const footerCities = document.getElementById("footerCities");
  if (footerCities) {
    const cities = [...new Set(CLUBS.map((c) => c.city))].slice(0, 5);
    footerCities.innerHTML = cities
      .map((city) => `<li><a href="clubs.html?city=${encodeURIComponent(city)}" class="hover:text-white transition-colors">${city}</a></li>`)
      .join("");
  }
}

function starRating(rating, reviewCount) {
  if (!rating) {
    return `<span class="text-sm text-muted">Rating not yet available</span>`;
  }
  const full = Math.floor(rating);
  const half = rating - full >= 0.5;
  let stars = "";
  for (let i = 0; i < 5; i++) {
    if (i < full) stars += icon("star");
    else if (i === full && half) stars += icon("star"); // simplified half->full for icon-set simplicity
    else stars += `<span class="icon empty">${ICONS.starOutline}</span>`;
  }
  return `<span class="stars" title="${rating.toFixed(1)} out of 5">
    ${stars}
    <span class="text-sm font-semibold text-ink ml-1">${rating.toFixed(1)}</span>
    ${reviewCount ? `<span class="text-sm text-muted">(${reviewCount.toLocaleString()})</span>` : ""}
    <span class="text-xs text-muted ml-1">via Google Maps</span>
  </span>`;
}

function formatEventDate(iso) {
  const d = new Date(iso + "T00:00:00");
  return d.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
}

function clubCardHTML(club) {
  const meta = SPORT_META[club.sport];
  const img = clubImages(club)[0];
  return `
  <a href="club.html?id=${club.id}" class="club-card reveal group block">
    <div class="relative aspect-[4/3] overflow-hidden bg-paper-alt">
      <img src="${img}" alt="${club.name} court" loading="lazy" class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
      <span class="badge-sport absolute top-3 left-3" style="--sport-color:${meta.color};--sport-bg:${meta.bg}">
        <span class="sport-dot"></span>${meta.label}
      </span>
      ${club.featured ? `<span class="absolute top-3 right-3 bg-ink text-paper text-xs font-semibold px-2.5 py-1 rounded-full">Featured</span>` : ""}
    </div>
    <div class="p-4">
      <h3 class="font-heading font-semibold text-base text-ink truncate">${club.name}</h3>
      <p class="text-sm text-muted flex items-center gap-1 mt-0.5">${icon("mapPin")} ${club.city}, ${club.country}</p>
      <div class="mt-2.5">${starRating(club.rating, club.reviewCount)}</div>
    </div>
  </a>`;
}

function setupRevealObserver(root = document) {
  const els = root.querySelectorAll(".reveal:not(.is-visible)");
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((e, i) => {
        if (e.isIntersecting) {
          e.target.style.transitionDelay = `${(i % 8) * 40}ms`;
          e.target.classList.add("is-visible");
          io.unobserve(e.target);
        }
      });
    },
    { threshold: 0.08 }
  );
  els.forEach((el) => io.observe(el));
}

function getParam(name) {
  return new URLSearchParams(window.location.search).get(name);
}
