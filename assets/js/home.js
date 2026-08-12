document.addEventListener("DOMContentLoaded", () => {
  mountChrome();

  // Stats
  const cities = [...new Set(CLUBS.map((c) => c.city))];
  const countries = [...new Set(CLUBS.map((c) => c.country))];
  document.getElementById("statClubs").textContent = CLUBS.length;
  document.getElementById("statCities").textContent = cities.length;
  document.getElementById("statCountries").textContent = countries.length;

  document.getElementById("heroSearchIcon").innerHTML = ICONS.search;

  // Hero sport picker
  const sportPickerMount = document.getElementById("sportPickerMount");
  sportPickerMount.innerHTML = `
    <div class="flex flex-wrap gap-2.5" id="sportPickerRow">
      ${Object.entries(SPORT_META)
        .map(
          ([key, meta]) => `
        <button type="button" data-sport-pick="${key}"
          class="sport-pill inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-sm font-semibold border transition-all"
          style="--sc:${meta.color}">
          ${icon(key === "tennis" ? "tennisBall" : key === "padel" ? "mapPin" : key === "pickleball" ? "paddle" : "users")}
          <span>${meta.label}</span>
        </button>`
        )
        .join("")}
    </div>`;

  const style = document.createElement("style");
  style.textContent = `
    .sport-pill { background: rgba(255,255,255,0.1); color: #fff; border-color: rgba(255,255,255,0.3); }
    .sport-pill:hover { background: rgba(255,255,255,0.18); }
    .sport-pill.is-active { background: var(--sc); border-color: var(--sc); color: #fff; }
  `;
  document.head.appendChild(style);

  let activeSport = "";
  const sportButtons = document.querySelectorAll("[data-sport-pick]");
  sportButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      activeSport = btn.dataset.sportPick === activeSport ? "" : btn.dataset.sportPick;
      sportButtons.forEach((b) => b.classList.toggle("is-active", b.dataset.sportPick === activeSport));
    });
  });

  const heroSearchForm = document.getElementById("heroSearchForm");
  heroSearchForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    const q = document.getElementById("heroSearchInput").value.trim();
    const params = new URLSearchParams();
    if (activeSport) params.set("sport", activeSport);
    if (q) params.set("q", q);
    window.location.href = `clubs.html${params.toString() ? "?" + params.toString() : ""}`;
  });

  // Featured clubs
  const featured = CLUBS.filter((c) => c.featured).slice(0, 8);
  document.getElementById("featuredGrid").innerHTML = featured.map(clubCardHTML).join("");

  // Browse by city
  const cityCounts = cities
    .map((city) => ({ city, count: CLUBS.filter((c) => c.city === city).length, country: CLUBS.find((c) => c.city === city).country }))
    .sort((a, b) => b.count - a.count);

  document.getElementById("cityGrid").innerHTML = cityCounts
    .map(
      ({ city, count, country }) => `
    <a href="clubs.html?city=${encodeURIComponent(city)}" class="city-card reveal relative aspect-[4/5] block group">
      <img src="${CITY_IMAGES[city] || SPORT_IMAGES.tennis[0]}" alt="${city} skyline" loading="lazy" class="absolute inset-0 w-full h-full object-cover" />
      <div class="absolute inset-0 flex flex-col justify-end p-4 text-white">
        <div class="font-heading font-semibold text-lg leading-tight">${city}</div>
        <div class="text-xs text-white/75">${country} &middot; ${count} club${count === 1 ? "" : "s"}</div>
      </div>
    </a>`
    )
    .join("");

  setupRevealObserver();
});
