document.addEventListener("DOMContentLoaded", () => {
  mountChrome();

  const form = document.getElementById("listClubForm");
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(form).entries());

    const subject = `New club listing request: ${data.clubName || "Untitled"}`;
    const bodyLines = [
      `Club name: ${data.clubName || "-"}`,
      `Sport: ${data.sport || "-"}`,
      `City: ${data.city || "-"}`,
      `Country: ${data.country || "-"}`,
      `Address: ${data.address || "-"}`,
      `Contact email: ${data.email || "-"}`,
      `Phone / WhatsApp: ${data.phone || "-"}`,
      `Instagram: ${data.instagram || "-"}`,
      `Website: ${data.website || "-"}`,
      ``,
      `Message:`,
      data.message || "-",
    ];
    const mailto = `mailto:hello@courtsnearme.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(bodyLines.join("\n"))}`;
    window.location.href = mailto;

    document.getElementById("formNote").classList.remove("hidden");
  });
});
