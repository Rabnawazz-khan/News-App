const API_KEY = "8b1dcb26f84c4f1d8d0cb5bddec6b085"; // get from https://newsapi.org/
const container = document.getElementById("news-container");
const searchInput = document.getElementById("search");
const searchBtn = document.getElementById("search-btn");
const categoryButtons = document.querySelectorAll(".categories button");

// Fetch and display news
async function fetchNews(query = "general") {
  container.innerHTML = `<p style="text-align:center;">⏳ Loading news...</p>`;
  try {
    const res = await fetch(
      `https://newsapi.org/v2/top-headlines?country=us&category=${query}&apiKey=${API_KEY}`
    );
    const data = await res.json();
    displayNews(data.articles);
  } catch (error) {
    container.innerHTML = "<h2>⚠️ Error fetching news</h2>";
  }
}

// Display news cards
function displayNews(articles) {
  container.innerHTML = "";
  if (!articles || articles.length === 0) {
    container.innerHTML = "<h2>No news found 😕</h2>";
    return;
  }

  articles.forEach((news) => {
    const card = document.createElement("div");
    card.classList.add("news-card");
    card.innerHTML = `
      <img src="${news.urlToImage || "https://via.placeholder.com/350x200"}" alt="news">
      <div class="news-content">
        <h2>${news.title.slice(0, 80)}</h2>
        <p>${news.description ? news.description.slice(0, 100) + "..." : "No description."}</p>
        <a href="${news.url}" target="_blank">Read more →</a>
      </div>
    `;
    container.appendChild(card);
  });
}

// Handle category change
categoryButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    categoryButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    fetchNews(btn.dataset.category);
  });
});

// Search news
searchBtn.addEventListener("click", () => {
  const query = searchInput.value.trim();
  if (query) searchNews(query);
});

searchInput.addEventListener("keyup", (e) => {
  if (e.key === "Enter" && searchInput.value.trim()) {
    searchNews(searchInput.value.trim());
  }
});

async function searchNews(keyword) {
  container.innerHTML = `<p style="text-align:center;">🔍 Searching...</p>`;
  try {
    const res = await fetch(
      `https://newsapi.org/v2/everything?q=${keyword}&language=en&apiKey=${API_KEY}`
    );
    const data = await res.json();
    displayNews(data.articles);
  } catch {
    container.innerHTML = "<h2>⚠️ Error loading search results</h2>";
  }
}

// Initial load
fetchNews();
