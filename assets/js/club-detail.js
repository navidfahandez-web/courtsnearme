document.addEventListener("DOMContentLoaded", () => {
  mountChrome();

  const id = getParam("id");
  const club = CLUBS.find((c) => c.id === id);
  const wrap = document.getElementById("clubDetailWrap");
  const notFound = document.getElementById("notFoundState");

  if (!club) {
    wrap.classList.add("hidden");
    notFound.classList.remove("hidden");
    return;
  }

  document.title = `${club.name} — CourtsNearMe`;
  const meta = SPORT_META[club.sport];
  const images = clubImages(club);

  // Breadcrumb
  document.getElementById("breadcrumb").innerHTML = `
    <a href="clubs.html" class="hover:text-ink transition-colors">All clubs</a>
    <span class="mx-1.5">/</span>
    <a href="clubs.html?sport=${club.sport}" class="hover:text-ink transition-colors">${meta.label}</a>
    <span class="mx-1.5">/</span>
    <a href="clubs.html?city=${encodeURIComponent(club.city)}" class="hover:text-ink transition-colors">${club.city}</a>
    <span class="mx-1.5">/</span>
    <span class="text-ink font-medium">${club.name}</span>`;

  // Gallery
  const mainImg = document.getElementById("galleryMain");
  mainImg.src = images[0];
  mainImg.alt = `${club.name} — photo 1`;
  document.getElementById("galleryThumbs").innerHTML = images
    .map(
      (src, i) => `<button type="button" data-idx="${i}" class="gallery-thumb ${i === 0 ? "active" : ""} aspect-[4/3] overflow-hidden">
        <img src="${src}" alt="${club.name} thumbnail ${i + 1}" class="w-full h-full object-cover" />
      </button>`
    )
    .join("");
  document.querySelectorAll(".gallery-thumb").forEach((btn) => {
    btn.addEventListener("click", () => {
      mainImg.src = images[+btn.dataset.idx];
      document.querySelectorAll(".gallery-thumb").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
    });
  });

  // Header
  document.getElementById("sportBadge").innerHTML = `<span class="badge-sport" style="--sport-color:${meta.color};--sport-bg:${meta.bg}"><span class="sport-dot"></span>${meta.label}</span>`;
  if (club.indoor !== null && club.indoor !== undefined) {
    const label = club.indoor === true ? "Indoor" : club.indoor === false ? "Outdoor" : "Indoor & outdoor";
    document.getElementById("indoorBadge").innerHTML = `<span class="badge-sport" style="--sport-color:var(--color-ink-soft);--sport-bg:var(--color-paper-alt)">${label}</span>`;
  }
  document.getElementById("clubName").textContent = club.name;
  document.getElementById("clubRating").innerHTML = starRating(club.rating, club.reviewCount);
  const addressEl = document.getElementById("clubAddress");
  addressEl.innerHTML = `${icon("mapPin")} <span>${club.address || `${club.city}, ${club.country}`}</span>`;
  addressEl.href = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(club.address || `${club.name} ${club.city}`)}`;

  // Contact bar
  const contactMount = document.getElementById("contactBar");
  const wa = whatsappLink(club);
  const buttons = [];
  if (wa) buttons.push(`<a href="${wa}" target="_blank" rel="noopener" class="btn btn-whatsapp">${icon("whatsapp")}<span>WhatsApp</span></a>`);
  if (club.phone) buttons.push(`<a href="tel:${club.phone.replace(/[^\d+]/g, "")}" class="btn btn-secondary">${icon("phone")}<span>Call</span></a>`);
  if (club.instagram) buttons.push(`<a href="${club.instagram}" target="_blank" rel="noopener" class="btn btn-secondary">${icon("instagram")}<span>Instagram</span></a>`);
  if (club.facebook) buttons.push(`<a href="${club.facebook}" target="_blank" rel="noopener" class="btn btn-secondary">${icon("facebook")}<span>Facebook</span></a>`);
  if (club.website) buttons.push(`<a href="${club.website}" target="_blank" rel="noopener" class="btn btn-secondary">${icon("globe")}<span>Website</span></a>`);
  contactMount.innerHTML = buttons.length
    ? buttons.join("")
    : `<p class="text-sm text-muted">No public contact details on file yet for this club.</p>`;

  // Description
  document.getElementById("clubDescription").textContent = club.description;

  // Amenities
  const amenitiesSection = document.getElementById("amenitiesSection");
  if (club.amenities && club.amenities.length) {
    document.getElementById("amenitiesList").innerHTML = club.amenities
      .map((a) => `<li class="flex items-center gap-2 text-sm text-ink-soft">${icon("checkCircle", "text-ink")} ${a}</li>`)
      .join("");
  } else {
    amenitiesSection.classList.add("hidden");
  }

  // Events
  const eventsMount = document.getElementById("eventsList");
  if (club.events && club.events.length) {
    eventsMount.innerHTML = club.events
      .map(
        (e) => `
      <div class="flex items-start gap-4 py-4 hairline">
        <div class="w-11 h-11 rounded-lg bg-paper-alt flex items-center justify-center flex-shrink-0 text-ink">${icon("calendar")}</div>
        <div>
          <div class="text-xs text-muted mb-0.5">${formatEventDate(e.date)}</div>
          <div class="font-semibold text-sm">${e.title}</div>
          <p class="text-sm text-ink-soft mt-0.5">${e.description}</p>
        </div>
      </div>`
      )
      .join("");
  } else {
    eventsMount.innerHTML = `<p class="text-sm text-muted py-4">No upcoming events listed — message the club directly to ask what's on.</p>`;
  }

  // Related clubs (same city, different club)
  const related = CLUBS.filter((c) => c.city === club.city && c.id !== club.id).slice(0, 3);
  const relatedSection = document.getElementById("relatedSection");
  if (related.length) {
    document.getElementById("relatedGrid").innerHTML = related.map(clubCardHTML).join("");
  } else {
    relatedSection.classList.add("hidden");
  }

  setupRevealObserver();
});
