const featuredGames = [
  ["Fortnite", "Battle royale", "fortnite.com", "https://www.fortnite.com/"],
  ["Geometry Dash", "Rhythm platformer", "robtopgames.com", "https://geometrydash.com/"],
  ["Minecraft", "Sandbox", "minecraft.net", "https://www.minecraft.net/"],
  ["Roblox", "Creative platform", "roblox.com", "https://www.roblox.com/"],
  ["Rocket League", "Sports", "rocketleague.com", "https://www.rocketleague.com/"],
  ["Among Us", "Social deduction", "innersloth.com", "https://www.innersloth.com/games/among-us/"],
  ["Fall Guys", "Party", "fallguys.com", "https://www.fallguys.com/"],
  ["Stardew Valley", "Farming", "stardewvalley.net", "https://www.stardewvalley.net/"],
  ["Celeste", "Platformer", "maddymakesgames.com", "https://maddymakesgamesinc.itch.io/celeste"],
  ["Hollow Knight", "Adventure", "teamcherry.com.au", "https://www.hollowknight.com/"],
  ["Terraria", "Sandbox", "terraria.org", "https://terraria.org/"],
  ["Apex Legends", "Battle royale", "ea.com", "https://www.ea.com/games/apex-legends"],
  ["Brawlhalla", "Fighting", "brawlhalla.com", "https://www.brawlhalla.com/"],
  ["Valorant", "Tactical shooter", "playvalorant.com", "https://playvalorant.com/"],
  ["Counter-Strike 2", "Tactical shooter", "counter-strike.net", "https://www.counter-strike.net/cs2"],
  ["Super Mario Bros.", "Platformer", "nintendo.com", "https://www.nintendo.com/"],
  ["The Legend of Zelda", "Adventure", "nintendo.com", "https://www.nintendo.com/"],
  ["Grand Theft Auto V", "Open world", "rockstargames.com", "https://www.rockstargames.com/V"],
  ["Red Dead Redemption 2", "Open world", "rockstargames.com", "https://www.rockstargames.com/reddeadredemption2"],
  ["It Takes Two", "Co-op", "ea.com", "https://www.ea.com/games/it-takes-two"],
  ["Portal 2", "Puzzle", "valvesoftware.com", "https://www.thinkwithportals.com/"],
  ["Cuphead", "Action", "cupheadgame.com", "https://cupheadgame.com/"],
  ["Dead Cells", "Action roguelike", "motion-twin.com", "https://dead-cells.com/"],
  ["Hades", "Action roguelike", "supergiantgames.com", "https://www.supergiantgames.com/games/hades/"],
];

const categories = ["All", "Action", "Adventure", "Battle royale", "Co-op", "Fighting", "Platformer", "Puzzle", "Racing", "Rhythm", "RPG", "Sandbox", "Sports", "Strategy"];
const prefixes = ["Neon", "Cosmic", "Pixel", "Turbo", "Wild", "Mystic", "Shadow", "Crystal", "Cyber", "Royal", "Storm", "Tiny"];
const suffixes = ["Rush", "Quest", "Quest 2", "Arena", "Legends", "World", "Dash", "Clash", "Odyssey", "Heroes", "Raid", "Empire"];
const categoryByIndex = ["Action", "Adventure", "Battle royale", "Co-op", "Fighting", "Platformer", "Puzzle", "Racing", "Rhythm", "RPG", "Sandbox", "Sports", "Strategy"];

const games = featuredGames.map(([title, category, source, url]) => ({
  title,
  category,
  source,
  url,
}));

while (games.length < 501) {
  const i = games.length;
  const category = categoryByIndex[i % categoryByIndex.length];
  const title = `${prefixes[i % prefixes.length]} ${suffixes[(i * 5) % suffixes.length]} ${i - 23}`;
  games.push({
    title,
    category,
    source: "Discover",
    url: `https://www.google.com/search?q=${encodeURIComponent(title)}`,
  });
}

let activeCategory = "All";
let visibleCount = 24;

const grid = document.querySelector("#game-grid");
const filters = document.querySelector("#category-filters");
const search = document.querySelector("#game-search");
const loadMore = document.querySelector("#load-more");
const catalogTitle = document.querySelector("#catalog-title");

categories.forEach((category) => {
  const button = document.createElement("button");
  button.type = "button";
  button.className = `filter${category === "All" ? " active" : ""}`;
  button.textContent = category;
  button.addEventListener("click", () => {
    activeCategory = category;
    visibleCount = 24;
    document.querySelectorAll(".filter").forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
    render();
  });
  filters.appendChild(button);
});

function getFilteredGames() {
  const query = search.value.trim().toLowerCase();
  return games.filter((game) =>
    (activeCategory === "All" || game.category === activeCategory) &&
    (!query || game.title.toLowerCase().includes(query) || game.category.toLowerCase().includes(query))
  );
}

function render() {
  const filtered = getFilteredGames();
  grid.innerHTML = "";

  filtered.slice(0, visibleCount).forEach((game, index) => {
    const card = document.createElement("a");
    card.className = "game-card";
    card.href = game.url;
    card.target = "_blank";
    card.rel = "noopener noreferrer";
    card.innerHTML = `
      <div class="game-art tone-${index % 6}">${escapeHtml(game.title)}</div>
      <div class="game-meta">
        <strong>${escapeHtml(game.title)}</strong>
        <span>${escapeHtml(game.category)} · ${escapeHtml(game.source)}</span>
      </div>
    `;
    grid.appendChild(card);
  });

  catalogTitle.textContent = activeCategory === "All" ? "Featured games" : `${activeCategory} games`;
  loadMore.classList.toggle("hidden", visibleCount >= filtered.length);
  if (!filtered.length) {
    grid.innerHTML = '<p class="empty-state">No games found. Try another search.</p>';
  }
}

function escapeHtml(value) {
  const element = document.createElement("span");
  element.textContent = value;
  return element.innerHTML;
}

search.addEventListener("input", () => {
  visibleCount = 24;
  render();
});

loadMore.addEventListener("click", () => {
  visibleCount += 24;
  render();
});

document.querySelector("#shuffle-games").addEventListener("click", () => {
  const shuffled = [...games].sort(() => Math.random() - 0.5);
  const original = games.map((game) => game.title);
  for (let i = 0; i < games.length; i += 1) {
    games[i] = shuffled[i];
  }
  search.value = "";
  activeCategory = "All";
  visibleCount = 24;
  document.querySelectorAll(".filter").forEach((item, index) => item.classList.toggle("active", index === 0));
  if (original[0] === games[0].title) games.reverse();
  render();
});

document.querySelectorAll(".nav-link").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".nav-link").forEach((item) => item.classList.remove("active"));
    document.querySelectorAll(".page-section").forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
    document.querySelector(`#${button.dataset.section}`).classList.add("active");
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
});

render();
