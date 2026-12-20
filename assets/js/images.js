// Curated free-license stock photography (Unsplash / Pexels), used as representative
// court imagery since we don't have licensed per-club photos for every listing yet.
// Cycled deterministically per club (see data.js) so the same club always shows the same shot.
const SPORT_IMAGES = {
  tennis: [
    "https://images.unsplash.com/photo-1678734491865-d4dc8a5f5399?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1747647455910-6356d52f45da?auto=format&fit=crop&w=1200&q=80",
    "https://images.pexels.com/photos/13425628/pexels-photo-13425628.jpeg?auto=compress&cs=tinysrgb&w=1200",
    "https://images.pexels.com/photos/17945162/pexels-photo-17945162.jpeg?auto=compress&cs=tinysrgb&w=1200",
  ],
  padel: [
    "https://images.unsplash.com/photo-1742804905397-5273b6fa3faa?auto=format&fit=crop&w=1200&q=80",
    "https://images.pexels.com/photos/32474981/pexels-photo-32474981.jpeg?auto=compress&cs=tinysrgb&w=1200",
    "https://images.pexels.com/photos/32897040/pexels-photo-32897040.jpeg?auto=compress&cs=tinysrgb&w=1200",
    "https://images.pexels.com/photos/33641987/pexels-photo-33641987.jpeg?auto=compress&cs=tinysrgb&w=1200",
  ],
  basketball: [
    "https://images.unsplash.com/photo-1716822117132-3955c818d2b6?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1719521178357-64ac2316f0ea?auto=format&fit=crop&w=1200&q=80",
    "https://images.pexels.com/photos/5407033/pexels-photo-5407033.jpeg?auto=compress&cs=tinysrgb&w=1200",
    "https://images.pexels.com/photos/4946389/pexels-photo-4946389.jpeg?auto=compress&cs=tinysrgb&w=1200",
  ],
  pickleball: [
    "https://images.unsplash.com/photo-1778180883807-19962eda4d99?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1747027694225-cbf12dd20826?auto=format&fit=crop&w=1200&q=80",
    "https://images.pexels.com/photos/17299528/pexels-photo-17299528.jpeg?auto=compress&cs=tinysrgb&w=1200",
    "https://images.pexels.com/photos/32975182/pexels-photo-32975182.jpeg?auto=compress&cs=tinysrgb&w=1200",
  ],
};

function imagesForClub(sport, seed) {
  const pool = SPORT_IMAGES[sport] || SPORT_IMAGES.tennis;
  const start = seed % pool.length;
  return [pool[start], pool[(start + 1) % pool.length], pool[(start + 2) % pool.length]];
}

// Real skyline photography for the "Browse by city" section.
const CITY_IMAGES = {
  Madrid: "https://images.pexels.com/photos/32469373/pexels-photo-32469373.jpeg?auto=compress&cs=tinysrgb&w=1200",
  Barcelona: "https://images.unsplash.com/photo-1507619579562-f2e10da1ec86?auto=format&fit=crop&w=1200&q=80",
  Dubai: "https://images.pexels.com/photos/33687795/pexels-photo-33687795.jpeg?auto=compress&cs=tinysrgb&w=1200",
  Miami: "https://images.pexels.com/photos/15312055/pexels-photo-15312055.jpeg?auto=compress&cs=tinysrgb&w=1200",
  London: "https://images.pexels.com/photos/34967250/pexels-photo-34967250.jpeg?auto=compress&cs=tinysrgb&w=1200",
  "Buenos Aires": "https://images.pexels.com/photos/20985696/pexels-photo-20985696.jpeg?auto=compress&cs=tinysrgb&w=1200",
  Malaga: "https://images.unsplash.com/photo-1550152428-4fbab75a3b0e?auto=format&fit=crop&w=1200&q=80",
  Mallorca: "https://images.pexels.com/photos/25489922/pexels-photo-25489922.jpeg?auto=compress&cs=tinysrgb&w=1200",
  Vilnius: "https://images.pexels.com/photos/32607690/pexels-photo-32607690.jpeg?auto=compress&cs=tinysrgb&w=1200",
  Palanga: "https://images.pexels.com/photos/37823710/pexels-photo-37823710.jpeg?auto=compress&cs=tinysrgb&w=1200",
  Klaipeda: "https://images.pexels.com/photos/37418638/pexels-photo-37418638.jpeg?auto=compress&cs=tinysrgb&w=1200",
  "Abu Dhabi": "https://images.pexels.com/photos/19965889/pexels-photo-19965889.jpeg?auto=compress&cs=tinysrgb&w=1200",
  Sharjah: "https://images.pexels.com/photos/33810939/pexels-photo-33810939.jpeg?auto=compress&cs=tinysrgb&w=1200",
  Ajman: "https://images.pexels.com/photos/34442253/pexels-photo-34442253.jpeg?auto=compress&cs=tinysrgb&w=1200",
  "Ras Al Khaimah": "https://images.pexels.com/photos/18250400/pexels-photo-18250400.jpeg?auto=compress&cs=tinysrgb&w=1200",
  Fujairah: "https://images.pexels.com/photos/33021019/pexels-photo-33021019.jpeg?auto=compress&cs=tinysrgb&w=1200",
  Sevilla: "https://images.pexels.com/photos/17986630/pexels-photo-17986630.jpeg?auto=compress&cs=tinysrgb&w=1200",
};
