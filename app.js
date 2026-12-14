const GAMES = [
  {
    id: 1,
    title: "Animal Crossing: New Horizons",
    genre: "Simulation",
    difficulty: "Relaxed",
    year: 2020,
    mainHours: 60,
    extraHours: 80,
    rating: "90/100",
    image: "images/animal-crossing-new-horizons.jpg",
    alt: "Animal Crossing: New Horizons island village cover art",
    description: "Build, decorate, and grow a peaceful island community in real time."
  },
  {
    id: 2,
    title: "Cyberpunk 2077",
    genre: "RPG",
    difficulty: "Balanced",
    year: 2020,
    mainHours: 26,
    extraHours: 34,
    rating: "86/100",
    image: "images/cyberpunk-2077.jpg",
    alt: "Cyberpunk 2077 key art featuring V, Johnny Silverhand, and Solomon Reed",
    description: "First-person open-world RPG set in the cyber-enhanced metropolis of Night City."
  },
  {
    id: 3,
    title: "Elden Ring",
    genre: "Action RPG",
    difficulty: "Challenging",
    year: 2022,
    mainHours: 52.5,
    extraHours: 47.5,
    rating: "96/100",
    image: "images/elden-ring.jpg",
    alt: "Elden Ring cover art with a knight kneeling beneath the golden Erdtree",
    description: "Vast dark-fantasy open world packed with legacy dungeons and iconic boss fights."
  },
  {
    id: 4,
    title: "Elden Ring: Nightreign",
    genre: "Action RPG",
    difficulty: "Challenging",
    year: 2025,
    mainHours: 30,
    extraHours: 12,
    rating: "77/100",
    image: "images/elden-ring-nightreign.jpg",
    alt: "Elden Ring: Nightreign cover art showing a warrior beneath a glowing spectral sky",
    description: "Standalone co-op action survival spin-off set across shifting nights in Limveld."
  },
  {
    id: 5,
    title: "Elden Ring: Shadow of the Erdtree",
    genre: "Action RPG",
    difficulty: "Challenging",
    year: 2024,
    mainHours: 22,
    extraHours: 11,
    rating: "94/100",
    image: "images/elden-ring-shadow-of-the-erdtree.jpg",
    alt: "Elden Ring: Shadow of the Erdtree key art featuring Messmer on his throne",
    description: "Massive expansion set in the Land of Shadow with new regions, weapons, and bosses."
  },
  {
    id: 6,
    title: "Forza Horizon 4",
    genre: "Racing",
    difficulty: "Relaxed",
    year: 2018,
    mainHours: 16,
    extraHours: 37,
    rating: "92/100",
    image: "images/forza-horizon-4.jpg",
    alt: "Forza Horizon 4 cover art with a McLaren Senna racing through autumn leaves",
    description: "Open-world racing across dynamic seasonal Britain with hundreds of cars."
  },
  {
    id: 7,
    title: "Forza Horizon 5",
    genre: "Racing",
    difficulty: "Relaxed",
    year: 2021,
    mainHours: 21.5,
    extraHours: 24.5,
    rating: "92/100",
    image: "images/forza-horizon-5.jpg",
    alt: "Forza Horizon 5 cover art featuring a red AMG One speeding along a coastal road",
    description: "Explore deserts, jungles, and coastal highways in a massive Mexican Horizon Festival."
  },
  {
    id: 8,
    title: "Forza Horizon 6",
    genre: "Racing",
    difficulty: "Relaxed",
    year: 2026,
    mainHours: 28.5,
    extraHours: 15.5,
    rating: "90/100",
    image: "images/forza-horizon-6.jpg",
    alt: "Forza Horizon 6 cover art with a red sports car beneath Mount Fuji and cherry blossoms",
    description: "High-speed open-world festival racing through mountain passes and neon city streets."
  },
  {
    id: 9,
    title: "God of War Ragnarök",
    genre: "Action-Adventure",
    difficulty: "Balanced",
    year: 2022,
    mainHours: 27,
    extraHours: 18,
    rating: "94/100",
    image: "images/god-of-war-ragnarok.jpg",
    alt: "God of War Ragnarök cover art featuring Kratos and Atreus on a frozen lake",
    description: "Kratos and Atreus journey across the Nine Realms as Fimbulwinter closes in."
  },
  {
    id: 10,
    title: "Grand Theft Auto VI",
    genre: "Action-Adventure",
    difficulty: "Balanced",
    year: 2026,
    mainHours: 52,
    extraHours: 25,
    rating: "98/100",
    image: "images/grand-theft-auto-vi.jpg",
    alt: "Grand Theft Auto VI Vice City collage key art",
    description: "Blockbuster open-world crime epic set across sun-soaked Vice City and Leonida."
  },
  {
    id: 11,
    title: "Hades",
    genre: "Action",
    difficulty: "Challenging",
    year: 2020,
    mainHours: 23,
    extraHours: 26,
    rating: "93/100",
    image: "images/hades.jpg",
    alt: "Hades key art showing Zagreus holding his spear against the Underworld",
    description: "Fast-paced rogue-like dungeon crawler where Zagreus fights out of the Underworld."
  },
  {
    id: 12,
    title: "Hades II",
    genre: "Action",
    difficulty: "Challenging",
    year: 2025,
    mainHours: 25,
    extraHours: 20,
    rating: "94/100",
    image: "images/hades-2.jpg",
    alt: "Hades II key art featuring Melinoe surrounded by green arcane sigils",
    description: "Wield dark sorcery as Melinoe in a mythic sequel to the acclaimed rogue-like."
  },
  {
    id: 13,
    title: "Helldivers 2",
    genre: "Shooter",
    difficulty: "Challenging",
    year: 2024,
    mainHours: 32,
    extraHours: 33,
    rating: "82/100",
    image: "images/helldivers-2.jpg",
    alt: "Helldivers 2 key art with a squad fighting beneath drop pods",
    description: "Squad-based third-person co-op shooter defending Super Earth on hostile worlds."
  },
  {
    id: 14,
    title: "Hollow Knight",
    genre: "Metroidvania",
    difficulty: "Challenging",
    year: 2017,
    mainHours: 27,
    extraHours: 31,
    rating: "87/100",
    image: "images/hollow-knight.jpg",
    alt: "Hollow Knight cover art featuring the Knight in deep blue caverns",
    description: "Hand-drawn interconnected bug kingdom filled with secrets and tough boss duels."
  },
  {
    id: 15,
    title: "Hollow Knight: Silksong",
    genre: "Metroidvania",
    difficulty: "Challenging",
    year: 2025,
    mainHours: 35,
    extraHours: 20,
    rating: "92/100",
    image: "images/hollow-knight-silksong.jpg",
    alt: "Hollow Knight: Silksong key art featuring Hornet with her needle",
    description: "Acrobatic sequel starring Hornet ascending a haunted kingdom of silk and song."
  },
  {
    id: 16,
    title: "It Takes Two",
    genre: "Adventure",
    difficulty: "Balanced",
    year: 2021,
    mainHours: 13,
    extraHours: 1.5,
    rating: "89/100",
    image: "images/it-takes-two.jpg",
    alt: "It Takes Two cover art showing Cody and May swinging from a dandelion",
    description: "Genre-bending co-op adventure built around creative two-player puzzles."
  },
  {
    id: 17,
    title: "Persona 4",
    genre: "RPG",
    difficulty: "Balanced",
    year: 2008,
    mainHours: 72,
    extraHours: 13,
    rating: "90/100",
    image: "images/persona-4.jpg",
    alt: "Persona 4 Golden yellow key art with the Investigation Team and Teddie",
    description: "Investigate a small-town mystery hidden inside a supernatural midnight TV world."
  },
  {
    id: 18,
    title: "Persona 5",
    genre: "RPG",
    difficulty: "Balanced",
    year: 2017,
    mainHours: 97,
    extraHours: 19,
    rating: "93/100",
    image: "images/persona-5.jpg",
    alt: "Persona 5 crimson key art featuring Joker, Morgana, Ann, Ryuji, and Futaba",
    description: "Lead the Phantom Thieves through stylish turn-based battles and social confidants."
  },
  {
    id: 19,
    title: "Persona 5 Royal",
    genre: "RPG",
    difficulty: "Balanced",
    year: 2020,
    mainHours: 101,
    extraHours: 24,
    rating: "95/100",
    image: "images/persona-5-royal.jpg",
    alt: "Persona 5 Royal key art showing the Phantom Thieves and Kasumi",
    description: "Expanded turn-based JRPG blending Tokyo student life with surreal Palace heists."
  },
  {
    id: 20,
    title: "The Last of Us Part I",
    genre: "Action-Adventure",
    difficulty: "Balanced",
    year: 2022,
    mainHours: 14.5,
    extraHours: 2.5,
    rating: "89/100",
    image: "images/the-last-of-us-part-1.jpg",
    alt: "The Last of Us Part I key art showing Ellie and Joel in golden ruins",
    description: "Rebuilt survival journey following Joel and Ellie across a devastated America."
  },
  {
    id: 21,
    title: "The Last of Us Part II",
    genre: "Action-Adventure",
    difficulty: "Balanced",
    year: 2020,
    mainHours: 24,
    extraHours: 5,
    rating: "93/100",
    image: "images/the-last-of-us-part-2.jpg",
    alt: "The Last of Us Part II black-and-white key art featuring Ellie",
    description: "Story-driven survival action across a fractured post-pandemic Pacific Northwest."
  }
];

GAMES.sort((a, b) => a.title.localeCompare(b.title));

let savedGameIds = [];

const catalogTotalCount = document.getElementById("catalogTotalCount");
const searchInput = document.getElementById("searchInput");
const genreFilter = document.getElementById("genreFilter");
const difficultyFilter = document.getElementById("difficultyFilter");
const resultCount = document.getElementById("resultCount");
const catalogGrid = document.getElementById("catalogGrid");

const backlogList = document.getElementById("backlogList");
const backlogSummary = document.getElementById("backlogSummary");
const clearBacklogBtn = document.getElementById("clearBacklogBtn");

const playtimeTable = document.getElementById("playtimeTable");
const playtimeTableBody = document.getElementById("playtimeTableBody");

const TEXT_SORT_KEYS = new Set(["title", "genre"]);
let tableSort = { key: "title", direction: "asc" };

const requestForm = document.getElementById("requestForm");
const releaseYearInput = document.getElementById("releaseYear");
const releaseYearLabel = document.getElementById("releaseYearLabel");
const formConfirmation = document.getElementById("formConfirmation");
const confirmationDetails = document.getElementById("confirmationDetails");
const submitAnotherBtn = document.getElementById("submitAnotherBtn");
const themeToggleBtn = document.getElementById("themeToggleBtn");

function applyTheme(isDark) {
  document.body.classList.toggle("dark-mode", isDark);
  themeToggleBtn.setAttribute("aria-checked", String(isDark));
}

function toggleTheme() {
  const isDark = !document.body.classList.contains("dark-mode");
  applyTheme(isDark);
  try {
    localStorage.setItem("pixelvault-theme", isDark ? "dark" : "light");
  } catch (error) {
  }
}

function initTheme() {
  let savedTheme = null;
  try {
    savedTheme = localStorage.getItem("pixelvault-theme");
  } catch (error) {
    savedTheme = null;
  }
  applyTheme(savedTheme === "dark");
}

function formatHours(hours) {
  return Number.isInteger(hours) ? String(hours) : hours.toFixed(1).replace(/\.0$/, "");
}

function populateFilters() {
  const genres = [...new Set(GAMES.map((game) => game.genre))].sort();
  const difficulties = [...new Set(GAMES.map((game) => game.difficulty))];

  genreFilter.innerHTML =
    '<option value="all">All Genres</option>' +
    genres.map((genre) => `<option value="${genre}">${genre}</option>`).join("");

  difficultyFilter.innerHTML =
    '<option value="all">Any Difficulty</option>' +
    difficulties
      .map((difficulty) => `<option value="${difficulty}">${difficulty}</option>`)
      .join("");

  if (catalogTotalCount) {
    catalogTotalCount.textContent = String(GAMES.length);
  }
}

function getFilteredGames() {
  const query = searchInput.value.trim().toLowerCase();
  const chosenGenre = genreFilter.value;
  const chosenDifficulty = difficultyFilter.value;

  return GAMES.filter((game) => {
    const matchesSearch =
      game.title.toLowerCase().includes(query) ||
      game.description.toLowerCase().includes(query) ||
      game.genre.toLowerCase().includes(query);

    const matchesGenre =
      chosenGenre === "all" || game.genre === chosenGenre;

    const matchesDifficulty =
      chosenDifficulty === "all" || game.difficulty === chosenDifficulty;

    return matchesSearch && matchesGenre && matchesDifficulty;
  });
}

function renderCatalog() {
  const filteredGames = getFilteredGames();
  resultCount.textContent = `Showing ${filteredGames.length} of ${GAMES.length} titles`;

  if (filteredGames.length === 0) {
    catalogGrid.innerHTML = `
      <div class="empty-state">
        <p>No games matched your current search and filters. Try clearing a filter.</p>
      </div>
    `;
    return;
  }

  catalogGrid.innerHTML = filteredGames
    .map((game) => {
      const isSaved = savedGameIds.includes(game.id);
      return `
        <article class="game-card">
          <img src="${game.image}" alt="${game.alt}">
          <div class="card-body">
            <div class="card-meta">
              <span class="genre-badge">${game.genre}</span>
              <span>${game.difficulty} &bull; <time datetime="${game.year}">${game.year}</time> &bull; ${game.rating}</span>
            </div>
            <h3>${game.title}</h3>
            <p class="card-desc">${game.description}</p>
            <div class="card-footer">
              <div class="card-hours">
                <span>${formatHours(game.mainHours)}h main</span>
                <small>${formatHours(game.mainHours + game.extraHours)}h total</small>
              </div>
              <button
                type="button"
                class="save-btn"
                data-game-id="${game.id}"
                aria-pressed="${isSaved}"
              >
                ${isSaved ? "Saved" : "Save"}
              </button>
            </div>
          </div>
        </article>
      `;
    })
    .join("");
}

function syncBacklogViews() {
  renderCatalog();
  renderBacklog();
}

function toggleSavedGame(gameId) {
  if (savedGameIds.includes(gameId)) {
    savedGameIds = savedGameIds.filter((id) => id !== gameId);
  } else {
    savedGameIds.push(gameId);
  }

  syncBacklogViews();
}

function removeSavedGame(gameId) {
  savedGameIds = savedGameIds.filter((id) => id !== gameId);
  syncBacklogViews();
}

function clearBacklog() {
  savedGameIds = [];
  syncBacklogViews();
}

function renderBacklog() {
  const savedGames = GAMES.filter((game) => savedGameIds.includes(game.id));

  if (savedGames.length === 0) {
    backlogList.innerHTML = `
      <li class="backlog-empty">No games saved yet. Click "Save" on any card.</li>
    `;
    backlogSummary.innerHTML = `
      <span>Total Queue: 0 games</span>
      <small>Main story: 0 hrs &bull; With side content: 0 hrs</small>
    `;
    return;
  }

  backlogList.innerHTML = savedGames
    .map(
      (game) => `
      <li class="backlog-item">
        <div class="backlog-item-info">
          <strong>${game.title}</strong>
          <small>${formatHours(game.mainHours)}h main &bull; ${formatHours(game.mainHours + game.extraHours)}h total</small>
        </div>
        <button
          type="button"
          class="remove-btn"
          data-remove-id="${game.id}"
          aria-label="Remove ${game.title} from backlog"
        >
          Remove
        </button>
      </li>
    `
    )
    .join("");

  const totalMainHours = savedGames.reduce((sum, game) => sum + game.mainHours, 0);
  const totalFullHours = savedGames.reduce(
    (sum, game) => sum + game.mainHours + game.extraHours,
    0
  );
  backlogSummary.innerHTML = `
    <span>Total Queue: ${savedGames.length} game(s)</span>
    <small>Main story: ${formatHours(totalMainHours)} hrs &bull; With side content: ${formatHours(totalFullHours)} hrs</small>
  `;
}

function getSortValue(game, key) {
  if (key === "totalHours") {
    return game.mainHours + game.extraHours;
  }
  return game[key];
}

function handleTableSort(sortKey) {
  const defaultDirection = TEXT_SORT_KEYS.has(sortKey) ? "asc" : "desc";

  if (tableSort.key === sortKey) {
    tableSort.direction = tableSort.direction === "desc" ? "asc" : "desc";
  } else {
    tableSort.key = sortKey;
    tableSort.direction = defaultDirection;
  }

  renderPlaytimeTable();
}

function updateTableSortHeaders() {
  if (!playtimeTable) return;

  const headers = playtimeTable.querySelectorAll("thead th");
  headers.forEach((th) => {
    const btn = th.querySelector(".sort-btn");
    const indicator = th.querySelector(".sort-indicator");
    if (!btn || !indicator) return;

    const isCurrent = btn.dataset.sortKey === tableSort.key;
    if (!isCurrent) {
      th.setAttribute("aria-sort", "none");
      indicator.textContent = "⇅";
    } else if (tableSort.direction === "asc") {
      th.setAttribute("aria-sort", "ascending");
      indicator.textContent = "▲";
    } else {
      th.setAttribute("aria-sort", "descending");
      indicator.textContent = "▼";
    }
  });
}

function renderPlaytimeTable() {
  if (!playtimeTableBody) return;

  const sortedGames = [...GAMES].sort((a, b) => {
    const valA = getSortValue(a, tableSort.key);
    const valB = getSortValue(b, tableSort.key);
    let comparison = 0;

    if (typeof valA === "string" && typeof valB === "string") {
      comparison = valA.localeCompare(valB);
    } else {
      comparison = valA - valB;
    }

    if (comparison === 0) {
      return a.title.localeCompare(b.title);
    }

    return tableSort.direction === "asc" ? comparison : -comparison;
  });

  playtimeTableBody.innerHTML = sortedGames
    .map(
      (game) => `
      <tr>
        <th scope="row">${game.title}</th>
        <td>${game.genre}</td>
        <td>${formatHours(game.mainHours)} hrs</td>
        <td>${formatHours(game.extraHours)} hrs</td>
        <td><strong>${formatHours(game.mainHours + game.extraHours)} hrs</strong></td>
      </tr>
    `
    )
    .join("");

  updateTableSortHeaders();
}

function syncConditionalFields() {
  const selectedType = requestForm.querySelector(
    'input[name="requestType"]:checked'
  ).value;
  const isSuggestion = selectedType === "suggest";

  releaseYearInput.required = isSuggestion;
  releaseYearLabel.textContent = isSuggestion
    ? "Release Year (required for new suggestions)"
    : "Release Year (optional for error reports)";
}

function handleFormSubmit(event) {
  event.preventDefault();

  if (!requestForm.reportValidity()) {
    return;
  }

  const name = document.getElementById("visitorName").value.trim();
  const title = document.getElementById("requestTitle").value.trim();
  const selectedType = requestForm.querySelector(
    'input[name="requestType"]:checked'
  ).value;
  const actionLabel =
    selectedType === "suggest" ? "new title suggestion" : "issue report";

  confirmationDetails.textContent = `${name}, we logged your ${actionLabel} for "${title}". (Demo mode: no backend server is connected.)`;

  requestForm.hidden = true;
  formConfirmation.hidden = false;
}

function resetFormView() {
  requestForm.reset();
  syncConditionalFields();
  formConfirmation.hidden = true;
  requestForm.hidden = false;
}

searchInput.addEventListener("input", renderCatalog);
genreFilter.addEventListener("change", renderCatalog);
difficultyFilter.addEventListener("change", renderCatalog);

catalogGrid.addEventListener("click", (event) => {
  const saveBtn = event.target.closest(".save-btn");
  if (!saveBtn) return;
  toggleSavedGame(Number(saveBtn.dataset.gameId));
});

backlogList.addEventListener("click", (event) => {
  const removeBtn = event.target.closest(".remove-btn");
  if (!removeBtn) return;
  removeSavedGame(Number(removeBtn.dataset.removeId));
});

clearBacklogBtn.addEventListener("click", clearBacklog);

requestForm.addEventListener("change", (event) => {
  if (event.target.name === "requestType") {
    syncConditionalFields();
  }
});
requestForm.addEventListener("submit", handleFormSubmit);
submitAnotherBtn.addEventListener("click", resetFormView);
themeToggleBtn.addEventListener("click", toggleTheme);

if (playtimeTable) {
  playtimeTable.querySelector("thead").addEventListener("click", (event) => {
    const sortBtn = event.target.closest(".sort-btn");
    if (!sortBtn) return;
    handleTableSort(sortBtn.dataset.sortKey);
  });
}

initTheme();
populateFilters();
renderCatalog();
renderBacklog();
renderPlaytimeTable();
syncConditionalFields();

