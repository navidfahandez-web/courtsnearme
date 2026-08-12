document.addEventListener("DOMContentLoaded", () => {
  mountChrome();

  const state = {
    sport: getParam("sport") || "",
    city: getParam("city") || "",
    country: getParam("country") || "",
    q: getParam("q") || "",
    sort: "rating",
  };

  // Populate city/country selects
  const cities = [...new Set(CLUBS.map((c) => c.city))].sort();
  const countries = [...new Set(CLUBS.map((c) => c.country))].sort();
  const citySelect = document.getElementById("citySelect");
  const countrySelect = document.getElementById("countrySelect");
  citySelect.innerHTML = `<option value="">All cities</option>` + cities.map((c) => `<option value="${c}">${c}</option>`).join("");
  countrySelect.innerHTML = `<option value="">All countries</option>` + countries.map((c) => `<option value="${c}">${c}</option>`).join("");
  citySelect.value = state.city;
  countrySelect.value = state.country;
  document.getElementById("searchInput").value = state.q;

  // Sport tabs
  const sportTabsEl = document.getElementById("sportTabs");
  const sportsList = [{ key: "", label: "All sports", color: "var(--color-ink)" }, ...Object.entries(SPORT_META).map(([key, m]) => ({ key, label: m.label, color: m.color }))];
  function renderSportTabs() {
    sportTabsEl.innerHTML = sportsList
      .map(
        (s) => `
      <button type="button" data-sport-tab="${s.key}" class="sport-tab ${state.sport === s.key ? "active" : ""}" style="--sport-color:${s.color}">
        ${s.label}
        <span class="underline"></span>
      </button>`
      )
      .join("");
    sportTabsEl.querySelectorAll("[data-sport-tab]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.sport = btn.dataset.sportTab;
        renderSportTabs();
        applyFilters();
      });
    });
  }
  renderSportTabs();

  citySelect.addEventListener("change", () => { state.city = citySelect.value; applyFilters(); });
  countrySelect.addEventListener("change", () => { state.country = countrySelect.value; applyFilters(); });
  document.getElementById("sortSelect").addEventListener("change", (e) => { state.sort = e.target.value; applyFilters(); });

  const searchInput = document.getElementById("searchInput");
  let searchDebounce;
  searchInput.addEventListener("input", () => {
    clearTimeout(searchDebounce);
    searchDebounce = setTimeout(() => { state.q = searchInput.value.trim(); applyFilters(); }, 200);
  });

  document.getElementById("clearFiltersBtn").addEventListener("click", () => {
    state.sport = ""; state.city = ""; state.country = ""; state.q = "";
    citySelect.value = ""; countrySelect.value = ""; searchInput.value = "";
    renderSportTabs();
    applyFilters();
  });

  function applyFilters() {
    let results = CLUBS.filter((c) => {
      if (state.sport && c.sport !== state.sport) return false;
      if (state.city && c.city !== state.city) return false;
      if (state.country && c.country !== state.country) return false;
      if (state.q) {
        const hay = `${c.name} ${c.city} ${c.country}`.toLowerCase();
        if (!hay.includes(state.q.toLowerCase())) return false;
      }
      return true;
    });

    if (state.sort === "rating") {
      results = results.sort((a, b) => (b.rating || 0) - (a.rating || 0));
    } else if (state.sort === "name") {
      results = results.sort((a, b) => a.name.localeCompare(b.name));
    }

    // Reflect in URL (shareable/bookmarkable) without adding history entries
    const params = new URLSearchParams();
    if (state.sport) params.set("sport", state.sport);
    if (state.city) params.set("city", state.city);
    if (state.country) params.set("country", state.country);
    if (state.q) params.set("q", state.q);
    const newUrl = `${window.location.pathname}${params.toString() ? "?" + params.toString() : ""}`;
    window.history.replaceState({}, "", newUrl);

    const grid = document.getElementById("resultsGrid");
    const emptyState = document.getElementById("emptyState");
    document.getElementById("resultsCount").textContent = `${results.length} club${results.length === 1 ? "" : "s"}`;

    if (results.length === 0) {
      grid.innerHTML = "";
      emptyState.classList.remove("hidden");
    } else {
      emptyState.classList.add("hidden");
      grid.innerHTML = results.map(clubCardHTML).join("");
      setupRevealObserver(grid);
    }
  }

  applyFilters();
});
