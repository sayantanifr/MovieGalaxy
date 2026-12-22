(function () {
  const form  = document.querySelector('form[role="search"]');
  const input = form && form.querySelector('input[name="q"]');
  if (!form || !input) return;

  const norm = s => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").trim();

  function search(query) {
    const terms = norm(query).split(/\s+/).filter(Boolean);
    if (!terms.length) return [];
    const phrase = terms.join(" ");

    return TITLES
      .map(t => {
        const title = norm(t.title);
        const haystack = norm(t.title + " " + t.type + " " + t.genre);
        if (!terms.every(w => haystack.includes(w))) return null;
        let score = 0;
        if (title === phrase)            score += 100;
        if (title.startsWith(terms[0]))  score += 50;
        if (title.includes(phrase))      score += 25;
        return { t, score };
      })
      .filter(Boolean)
      .sort((a, b) => b.score - a.score || b.t.rating - a.t.rating)
      .map(x => x.t);
  }

  const box = document.createElement("ul");
  box.className = "search-suggest";
  box.hidden = true;
  form.appendChild(box);
  input.setAttribute("autocomplete", "off");

  function showSuggestions() {
    const matches = search(input.value).slice(0, 6);
    box.innerHTML = "";

    if (!input.value.trim()) { box.hidden = true; return; }

    if (!matches.length) {
      const li = document.createElement("li");
      li.className = "search-empty";
      li.textContent = "No matches found";
      box.appendChild(li);
    }

    matches.forEach(t => {
      const li = document.createElement("li");
      const a  = document.createElement("a");
      a.href = "search.html?q=" + encodeURIComponent(t.title);
      a.innerHTML = '<img alt=""><span><strong></strong><br><small></small></span>';
      a.querySelector("img").src = t.img;
      a.querySelector("strong").textContent = t.title;
      a.querySelector("small").textContent = t.type + " · " + t.genre.split(" ")[0];
      li.appendChild(a);
      box.appendChild(li);
    });
    box.hidden = false;
  }

  input.addEventListener("input", showSuggestions);
  input.addEventListener("focus", showSuggestions);
  document.addEventListener("click", e => { if (!form.contains(e.target)) box.hidden = true; });
  input.addEventListener("keydown", e => { if (e.key === "Escape") box.hidden = true; });

  // Empty search: don't leave the page
  form.addEventListener("submit", e => {
    if (!input.value.trim()) e.preventDefault();
  });

  // ---------- 2. RESULTS PAGE (search.html only) ----------
  const results = document.getElementById("results");
  if (!results) return;

  const q = new URLSearchParams(location.search).get("q") || "";
  input.value = q;
  box.hidden = true;

  const info = document.getElementById("resultInfo");
  const found = search(q);

  document.title = q ? 'Search: "' + q + '" | MovieGalaxy' : "Search | MovieGalaxy";

  if (!q.trim()) {
    info.textContent = "Type a title, genre, or words like “anime” or “action”.";
    return;
  }

  info.textContent = found.length
    ? found.length + (found.length === 1 ? " result" : " results") + ' for "' + q + '"'
    : 'No results for "' + q + '". Try a different spelling or a genre.';

  results.innerHTML = found.map(t => `
    <div class="col-6 col-md-4 col-lg-3">
      <div class="card movie-card h-100">
        <img src="${t.img}" class="card-img-top" alt="${t.title} poster" loading="lazy">
        <div class="card-body d-flex flex-column">
          <h5 class="card-title">${t.title}</h5>
          <p class="card-text">⭐ ${t.rating} · ${t.type}</p>
          <a href="${t.link || "#"}" class="btn btn-warning btn-sm mt-auto">View Details</a>
        </div>
      </div>
    </div>`).join("");
})();