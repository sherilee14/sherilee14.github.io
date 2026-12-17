// Role filters on category pages, and a simple image viewer.
(() => {
  // Filters
  const chips = document.querySelectorAll(".chip");
  const projects = document.querySelectorAll(".project");
  chips.forEach((chip) => chip.addEventListener("click", () => {
    const f = chip.dataset.filter;
    chips.forEach((c) => c.setAttribute("aria-pressed", String(c === chip)));
    projects.forEach((p) => { p.hidden = f !== "all" && !p.dataset.roles.split(" ").includes(f); });
  }));

  // Lightbox
  const box = document.querySelector(".lightbox");
  if (!box || !box.showModal) return;
  const big = box.querySelector("img");
  const count = box.querySelector(".lb-count");
  let set = [], i = 0;
  const show = () => {
    const img = set[i];
    big.src = img.currentSrc || img.src;
    big.alt = img.alt;
    count.textContent = set.length > 1 ? `${i + 1} / ${set.length}` : "";
    box.querySelector(".lb-prev").hidden = box.querySelector(".lb-next").hidden = set.length < 2;
  };
  document.querySelectorAll(".gallery .mat").forEach((fig) => {
    fig.tabIndex = 0;
    fig.setAttribute("role", "button");
    const open = () => {
      set = [...fig.closest(".gallery").querySelectorAll("img")];
      i = set.indexOf(fig.querySelector("img"));
      show(); box.showModal();
    };
    fig.addEventListener("click", open);
    fig.addEventListener("keydown", (ev) => { if (ev.key === "Enter" || ev.key === " ") { ev.preventDefault(); open(); } });
  });
  const step = (d) => { i = (i + d + set.length) % set.length; show(); };
  box.querySelector(".lb-close").addEventListener("click", () => box.close());
  box.querySelector(".lb-prev").addEventListener("click", () => step(-1));
  box.querySelector(".lb-next").addEventListener("click", () => step(1));
  box.addEventListener("click", (ev) => { if (ev.target === box) box.close(); });
  box.addEventListener("keydown", (ev) => {
    if (ev.key === "ArrowLeft") step(-1);
    if (ev.key === "ArrowRight") step(1);
  });
})();

// Play one reel at a time
document.addEventListener("play", (ev) => {
  document.querySelectorAll("video").forEach((v) => { if (v !== ev.target) v.pause(); });
}, true);
