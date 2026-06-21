const defaultMovies = [
  ["Avengers: Endgame", "Action, Sci-Fi", "English", 2019, 8.4, "https://image.tmdb.org/t/p/w500/or06FN3Dka5tukK1e9sl16pB3iy.jpg"],
  ["Iron Man", "Action, Sci-Fi", "English", 2008, 7.9, "https://image.tmdb.org/t/p/w500/78lPtwv72eTNqFW9COBYI0dWDJa.jpg"],
  ["Thor: Ragnarok", "Action, Fantasy", "English", 2017, 7.9, "https://image.tmdb.org/t/p/w500/rzRwTcFvttcN1ZpX2xv4j3tSdJu.jpg"],
  ["Doctor Strange", "Action, Fantasy", "English", 2016, 7.5, "https://image.tmdb.org/t/p/w500/uGBVj3bEbCoZbDjjl9wTxcygko1.jpg"],
  ["The Dark Knight", "Action, Crime", "English", 2008, 9.0, "https://image.tmdb.org/t/p/w500/qJ2tW6WMUDux911r6m7haRef0WH.jpg"],
  ["Interstellar", "Sci-Fi, Drama", "English", 2014, 8.7, "https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg"],
  ["Inception", "Sci-Fi, Thriller", "English", 2010, 8.8, "https://image.tmdb.org/t/p/w500/oYuLEt3zVCKq57qu2F8dT7NIa6f.jpg"],
  ["3 Idiots", "Comedy, Drama", "Hindi", 2009, 8.4, "https://image.tmdb.org/t/p/w500/66A9MqXOyVFCssoloscw79z8Tew.jpg"],
  ["Baahubali: The Beginning", "Action, Fantasy", "Telugu", 2015, 8.2, poster("Baahubali")],
  ["RRR", "Action, Drama", "Telugu", 2022, 9.2, poster("RRR")],
  ["Arjun Reddy", "Romance, Drama", "Telugu", 2017, 7.6, poster("Arjun Reddy")],
  ["Pushpa: The Rise", "Action, Thriller", "Telugu", 2021, 6.5, poster("Pushpa")],
  ["Radhe Shyam", "Romance, Drama", "Telugu", 2022, 5.2, poster("Radhe Shyam")],
  ["Ala Vaikunthapurramuloo", "Action, Comedy", "Telugu", 2020, 8.0, poster("Ala Vaikunthapurramuloo")],
  ["Mahanati", "Drama, Biography", "Telugu", 2018, 8.5, poster("Mahanati")],
  ["Jersey", "Sports, Drama", "Telugu", 2019, 8.6, poster("Jersey Telugu")],
  ["Eega", "Fantasy, Action", "Telugu", 2012, 7.7, poster("Eega")],
  ["Magadheera", "Action, Fantasy", "Telugu", 2009, 7.8, poster("Magadheera")],
  ["Sita Ramam", "Romance, Drama", "Telugu", 2022, 8.1, poster("Sita Ramam")],
  ["Goodachari", "Action, Thriller", "Telugu", 2018, 7.8, poster("Goodachari")],
  ["Agent Sai Srinivasa Athreya", "Comedy, Thriller", "Telugu", 2019, 8.0, poster("Agent Sai Srinivasa Athreya")],
  ["Uppena", "Romance, Drama", "Telugu", 2021, 6.4, poster("Uppena")],
  ["Liger", "Action, Sports", "Telugu", 2022, 3.2, poster("Liger")],
  ["Kantara", "Action, Thriller", "Kannada", 2022, 8.9, poster("Kantara")],
  ["KGF Chapter 1", "Action, Drama", "Kannada", 2018, 8.3, poster("KGF")],
  ["777 Charlie", "Drama, Comedy", "Kannada", 2022, 7.1, poster("777 Charlie")],
  ["Yuvarathnaa", "Action, Drama", "Kannada", 2021, 6.0, poster("Yuvarathnaa")],
  ["Kabzaa", "Action, Crime", "Kannada", 2023, 4.8, poster("Kabzaa")],
  ["KGF Chapter 2", "Action, Drama", "Kannada", 2022, 8.7, poster("KGF Chapter 2")],
  ["Kirik Party", "Comedy, Romance", "Kannada", 2016, 8.2, poster("Kirik Party")],
  ["Lucia", "Thriller, Drama", "Kannada", 2013, 8.3, poster("Lucia")],
  ["U Turn", "Thriller, Mystery", "Kannada", 2016, 7.4, poster("U Turn Kannada")],
  ["Avane Srimannarayana", "Fantasy, Comedy", "Kannada", 2019, 7.7, poster("Avane Srimannarayana")],
  ["Garuda Gamana Vrishabha Vahana", "Crime, Drama", "Kannada", 2021, 8.4, poster("Garuda Gamana Vrishabha Vahana")],
  ["Rajakumara", "Drama, Action", "Kannada", 2017, 7.8, poster("Rajakumara")],
  ["Dia", "Romance, Drama", "Kannada", 2020, 8.0, poster("Dia")],
  ["RangiTaranga", "Mystery, Thriller", "Kannada", 2015, 8.2, poster("RangiTaranga")],
  ["Pogaru", "Action, Drama", "Kannada", 2021, 4.5, poster("Pogaru")],
  ["Dangal", "Sports, Drama", "Hindi", 2016, 8.4, poster("Dangal")],
  ["Gully Boy", "Drama, Musical", "Hindi", 2019, 7.8, poster("Gully Boy")],
  ["Brahmastra", "Fantasy, Action", "Hindi", 2022, 6.9, poster("Brahmastra")],
  ["Heropanti 2", "Action, Romance", "Hindi", 2022, 5.5, poster("Heropanti 2")],
  ["Race 3", "Action, Thriller", "Hindi", 2018, 3.9, poster("Race 3")],
  ["Lagaan", "Sports, Drama", "Hindi", 2001, 8.1, poster("Lagaan")],
  ["Taare Zameen Par", "Drama, Family", "Hindi", 2007, 8.5, poster("Taare Zameen Par")],
  ["Zindagi Na Milegi Dobara", "Comedy, Drama", "Hindi", 2011, 8.2, poster("Zindagi Na Milegi Dobara")],
  ["Queen", "Comedy, Drama", "Hindi", 2014, 8.1, poster("Queen")],
  ["Andhadhun", "Thriller, Comedy", "Hindi", 2018, 8.2, poster("Andhadhun")],
  ["PK", "Comedy, Drama", "Hindi", 2014, 8.1, poster("PK")],
  ["War", "Action, Thriller", "Hindi", 2019, 6.5, poster("War")],
  ["Pathaan", "Action, Thriller", "Hindi", 2023, 6.8, poster("Pathaan")],
  ["Laal Singh Chaddha", "Drama, Romance", "Hindi", 2022, 5.6, poster("Laal Singh Chaddha")]
];

const posterPages = {
  "Baahubali: The Beginning": "Baahubali:_The_Beginning",
  "RRR": "RRR",
  "Arjun Reddy": "Arjun_Reddy",
  "Pushpa: The Rise": "Pushpa:_The_Rise",
  "Radhe Shyam": "Radhe_Shyam",
  "Ala Vaikunthapurramuloo": "Ala_Vaikunthapurramuloo",
  "Mahanati": "Mahanati",
  "Jersey": "Jersey_(2019_film)",
  "Eega": "Eega",
  "Magadheera": "Magadheera",
  "Sita Ramam": "Sita_Ramam",
  "Goodachari": "Goodachari",
  "Agent Sai Srinivasa Athreya": "Agent_Sai_Srinivasa_Athreya",
  "Uppena": "Uppena",
  "Liger": "Liger_(2022_film)",
  "Kantara": "Kantara",
  "KGF Chapter 1": "K.G.F:_Chapter_1",
  "777 Charlie": "777_Charlie",
  "Yuvarathnaa": "Yuvarathnaa",
  "Kabzaa": "Kabzaa",
  "KGF Chapter 2": "K.G.F:_Chapter_2",
  "Kirik Party": "Kirik_Party",
  "Lucia": "Lucia_(2013_film)",
  "U Turn": "U_Turn_(2016_film)",
  "Avane Srimannarayana": "Avane_Srimannarayana",
  "Garuda Gamana Vrishabha Vahana": "Garuda_Gamana_Vrishabha_Vahana",
  "Rajakumara": "Raajakumara",
  "Dia": "Dia_(film)",
  "RangiTaranga": "Rangitaranga",
  "Pogaru": "Pogaru",
  "Dangal": "Dangal_(film)",
  "Gully Boy": "Gully_Boy",
  "Brahmastra": "Brahmastra:_Part_One_-_Shiva",
  "Heropanti 2": "Heropanti_2",
  "Race 3": "Race_3",
  "Lagaan": "Lagaan",
  "Taare Zameen Par": "Taare_Zameen_Par",
  "Zindagi Na Milegi Dobara": "Zindagi_Na_Milegi_Dobara",
  "Queen": "Queen_(2014_film)",
  "Andhadhun": "Andhadhun",
  "PK": "PK_(film)",
  "War": "War_(2019_film)",
  "Pathaan": "Pathaan_(film)",
  "Laal Singh Chaddha": "Laal_Singh_Chaddha"
};

const supplementalMovieTitles = {
  English: [
    "The Matrix", "The Matrix Reloaded", "The Lord of the Rings: The Fellowship of the Ring",
    "The Lord of the Rings: The Two Towers", "The Lord of the Rings: The Return of the King",
    "Harry Potter and the Sorcerer's Stone", "Harry Potter and the Chamber of Secrets",
    "Harry Potter and the Prisoner of Azkaban", "Harry Potter and the Goblet of Fire",
    "Harry Potter and the Order of the Phoenix", "Harry Potter and the Half-Blood Prince",
    "Harry Potter and the Deathly Hallows Part 1", "Harry Potter and the Deathly Hallows Part 2",
    "Avatar", "Avatar: The Way of Water", "Titanic", "Jurassic Park", "Jurassic World",
    "The Lion King", "Finding Nemo", "Toy Story", "Toy Story 3", "Up", "WALL-E",
    "Inside Out", "Coco", "Frozen", "Moana", "Black Panther", "Spider-Man: No Way Home",
    "Guardians of the Galaxy", "Dune", "Dune: Part Two", "Oppenheimer", "Barbie",
    "Top Gun: Maverick", "Mission: Impossible - Fallout"
  ],
  Telugu: [
    "Saaho", "Salaar", "Kalki 2898 AD", "Devara", "Hanu-Man", "Geetha Govindam",
    "Rangasthalam", "Srimanthudu", "Bharat Ane Nenu", "Janatha Garage", "Temper",
    "Businessman", "Pokiri", "Athadu", "Okkadu", "Khaleja", "Julayi", "Arya",
    "Arya 2", "Orange", "Manam", "Ye Maaya Chesave", "Fidaa", "Love Story",
    "Kushi", "Tholi Prema", "Nuvvu Naaku Nachav", "Bommarillu", "Happy Days",
    "Leader", "Vakeel Saab", "Gabbar Singh", "Attarintiki Daredi", "Bimbisara",
    "Karthikeya 2", "Major", "Virupaksha"
  ],
  Kannada: [
    "Mungaru Male", "Gaalipata", "Milana", "Maanikya", "Roberrt", "James",
    "Vikrant Rona", "Bell Bottom", "Love Mocktail", "Love Mocktail 2",
    "Simple Agi Ondh Love Story", "Godhi Banna Sadharana Mykattu", "Thithi",
    "Ondu Motteya Kathe", "Sarkari Hi Pra Shaale", "Tagaru", "Mufti", "Ugramm",
    "Jackie", "Paramathma", "Googly", "Mr and Mrs Ramachari", "Ranna",
    "Kotigobba 2", "Kotigobba 3", "Bhajarangi", "Bhajarangi 2", "The Villain",
    "Kurukshetra", "Chowka", "Operation Alamelamma", "Kavaludaari", "Birbal",
    "Shivaji Surathkal", "Mayabazar 2016", "Kousalya Supraja Rama",
    "Sapta Sagaradaache Ello"
  ],
  Hindi: [
    "Sholay", "Dilwale Dulhania Le Jayenge", "Kabhi Khushi Kabhie Gham",
    "Kuch Kuch Hota Hai", "Kal Ho Naa Ho", "Swades", "Chak De India",
    "My Name Is Khan", "Bajrangi Bhaijaan", "Sultan", "Tiger Zinda Hai",
    "Ek Tha Tiger", "Drishyam", "Drishyam 2", "Tumbbad", "Article 15",
    "Badhaai Ho", "Stree", "Barfi", "Rockstar", "Tamasha",
    "Yeh Jawaani Hai Deewani", "Wake Up Sid", "Dil Chahta Hai", "Rang De Basanti",
    "Munna Bhai MBBS", "Lage Raho Munna Bhai", "Special 26", "Baby", "Airlift",
    "Raazi", "Uri: The Surgical Strike", "Shershaah", "Gangubai Kathiawadi",
    "Jawan", "Animal", "12th Fail"
  ]
};

const supplementalMovies = Object.entries(supplementalMovieTitles).flatMap(([language, titles]) =>
  titles.map((title, index) => makeMovie(title, language, index))
);

const fullMovieCatalog = mergeMovies(defaultMovies, supplementalMovies);

const storage = {
  movies: "movieai.movies",
  users: "movieai.users",
  currentUser: "movieai.currentUser",
  watchlist: "movieai.watchlist"
};

let movies = mergeMovies(read(storage.movies, fullMovieCatalog), fullMovieCatalog);
let users = read(storage.users, [
  {
    name: "Demo User",
    email: "user@example.com",
    password: "123456",
    genre: "Action, Sci-Fi",
    role: "user"
  },
  {
    name: "Admin",
    email: "admin@movieai.com",
    password: "admin123",
    genre: "Action, Sci-Fi",
    role: "admin"
  }
]);
let currentUser = null;
let watchlist = read(storage.watchlist, []);
localStorage.removeItem(storage.currentUser);

users = users.map(user => ({ ...user, role: user.role || "user" }));
if (!users.some(user => user.email === "admin@movieai.com")) {
  users.push({
    name: "Admin",
    email: "admin@movieai.com",
    password: "admin123",
    genre: "Action, Sci-Fi",
    role: "admin"
  });
}
write(storage.users, users);

const movieGrid = document.querySelector("#movieGrid");
const recommendGrid = document.querySelector("#recommendGrid");
const watchlistGrid = document.querySelector("#watchlistGrid");
const emptyWatchlist = document.querySelector("#emptyWatchlist");
const adminRows = document.querySelector("#adminRows");
const searchInput = document.querySelector("#searchInput");
const languageSelect = document.querySelector("#languageSelect");
const genreSelect = document.querySelector("#genreSelect");
const ratingSelect = document.querySelector("#ratingSelect");
const watchCount = document.querySelector("#watchCount");
const accountStatus = document.querySelector("#accountStatus");
const logoutBtn = document.querySelector("#logoutBtn");
const loginForm = document.querySelector("#loginForm");
const registerForm = document.querySelector("#registerForm");
const loginMessage = document.querySelector("#loginMessage");
const registerMessage = document.querySelector("#registerMessage");
const clearWatchlist = document.querySelector("#clearWatchlist");
const editMovieForm = document.querySelector("#editMovieForm");
const editMovieModalElement = document.querySelector("#editMovieModal");
const editMovieModal = new bootstrap.Modal(editMovieModalElement);
const reviewsModalElement = document.querySelector("#reviewsModal");
const reviewsModal = new bootstrap.Modal(reviewsModalElement);
const reviewsTitle = document.querySelector("#reviewsTitle");
const reviewsSubtitle = document.querySelector("#reviewsSubtitle");
const reviewsList = document.querySelector("#reviewsList");
const toast = document.querySelector("#toast");

function read(key, fallback) {
  try {
    return JSON.parse(localStorage.getItem(key)) ?? fallback;
  } catch {
    return fallback;
  }
}

function write(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

function makeMovie(title, language, index) {
  const genres = [
    "Action, Drama", "Comedy, Drama", "Romance, Drama", "Action, Thriller",
    "Sports, Drama", "Fantasy, Action", "Crime, Drama", "Adventure, Drama",
    "Family, Drama", "Mystery, Thriller"
  ];
  const baseYear = language === "English" ? 1999 : 2001;
  const rating = Number((5.2 + ((index * 7) % 45) / 10).toFixed(1));
  return [
    title,
    genres[index % genres.length],
    language,
    baseYear + (index % 24),
    Math.min(rating, 9.8),
    poster(title),
    trailerUrl(title, language)
  ];
}

function poster(title) {
  return `https://placehold.co/400x600/191b21/f7f7fb?text=${encodeURIComponent(title)}`;
}

function fallbackPoster(title) {
  return poster(title);
}

function trailerUrl(title, language = "") {
  return `https://www.youtube.com/results?search_query=${encodeURIComponent(`${title} ${language} official trailer`)}`;
}

function movieReview(movie) {
  return generateMovieReviews(movie)[0].text;
}

function generateMovieReviews(movie) {
  const [title, genreText, language, year, rating] = movie;
  const primaryGenre = genreText.split(",")[0].trim().toLowerCase();
  const secondaryGenre = (genreText.split(",")[1] || genreText.split(",")[0]).trim().toLowerCase();
  const score = Number(rating);
  const tone = score >= 8 ? "excellent" : score >= 7 ? "strong" : score >= 6 ? "decent" : score >= 5 ? "mixed" : "weak";
  const stars = [rating, Math.min(10, score + 0.4).toFixed(1), Math.max(1, score - 0.5).toFixed(1), rating, Math.min(10, score + 0.2).toFixed(1), Math.max(1, score - 0.8).toFixed(1), rating, Math.min(10, score + 0.1).toFixed(1), Math.max(1, score - 0.3).toFixed(1), rating];
  const names = ["Aarav", "Meera", "Kiran", "Sneha", "Rahul", "Ananya", "Vikram", "Pooja", "Arjun", "Nisha"];
  const templates = [
    `${title} has an ${tone} impact because the ${primaryGenre} portions feel connected to the story instead of being added only for style.`,
    `The biggest plus in ${title} is the way it balances ${primaryGenre} moments with ${secondaryGenre} scenes. The pacing worked well for me.`,
    `I liked the performances in this ${language} film. Even when a few scenes slow down, ${title} keeps enough emotion to stay interesting.`,
    `${title} feels like a good ${year} release to include in a recommendation project because viewers can clearly compare story, rating, and genre taste.`,
    `The music, visuals, and key scenes make ${title} memorable. I would recommend it to people who usually enjoy ${primaryGenre} movies.`,
    `Some portions of ${title} could have been tighter, but the main idea is engaging and the cast gives the film a watchable quality.`,
    `For me, ${title} works because it understands its audience. The ${language} presentation and genre treatment make it easy to recommend.`,
    `The first half builds interest nicely, and the later scenes give enough payoff. ${title} deserves attention from fans of ${genreText}.`,
    `${title} is not perfect, but it has genuine entertainment value. The rating feels fair based on the story, acting, and overall experience.`,
    `A useful movie for this system: ${title} shows how user preference for ${primaryGenre} and ratings can affect personalized recommendations.`
  ];

  return templates.map((text, index) => ({
    author: names[index],
    score: stars[index],
    text
  }));
}

function mergeMovies(savedMovies, requiredMovies) {
  const merged = Array.isArray(savedMovies) ? [...savedMovies] : [];
  requiredMovies.forEach(movie => {
    const savedMovie = merged.find(saved => saved[0] === movie[0]);
    if (!savedMovie) {
      merged.push(movie);
    } else if (!savedMovie[5] || savedMovie[5].includes("placehold.co")) {
      savedMovie[5] = movie[5];
    }
  });

  merged.forEach(movie => {
    movie[6] = movie[6] || trailerUrl(movie[0], movie[2]);
    movie[7] = movieReview(movie);
  });

  return merged;
}

async function loadOriginalPosters() {
  const targets = movies.filter(movie => posterPages[movie[0]] && (!movie[5] || movie[5].includes("placehold.co")));
  if (!targets.length) {
    return;
  }

  for (const movie of targets) {
    try {
      const page = encodeURIComponent(posterPages[movie[0]]);
      const response = await fetch(`https://en.wikipedia.org/w/api.php?action=query&origin=*&prop=pageimages&format=json&pithumbsize=500&titles=${page}`);
      if (!response.ok) {
        continue;
      }

      const data = await response.json();
      const pages = data.query?.pages || {};
      const posterUrl = Object.values(pages)[0]?.thumbnail?.source;
      if (posterUrl) {
        movie[5] = posterUrl;
        renderAll();
      }
    } catch {
      movie[5] = fallbackPoster(movie[0]);
    }
  }

  write(storage.movies, movies);
  renderAll();
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 2200);
}

function setMessage(element, message, ok = true) {
  element.textContent = message;
  element.className = `small mt-3 ${ok ? "status-good" : "status-bad"}`;
}

function movieCard(movie, index, mode = "library") {
  const isSaved = watchlist.includes(movie[0]);
  const buttonText = mode === "watchlist" ? "Remove" : isSaved ? "Saved" : "Add to Watchlist";
  const buttonClass = mode === "watchlist" ? "btn-outline-light" : isSaved ? "btn-outline-light" : "btn-danger";
  const trailer = movie[6] || trailerUrl(movie[0], movie[2]);

  return `
    <div class="col-6 col-md-4 col-lg-3">
      <div class="movie-card">
        <img class="poster" src="${movie[5]}" alt="${movie[0]}" onerror="this.src='${fallbackPoster(movie[0])}'">
        <div class="p-3">
          <div class="d-flex justify-content-between gap-2">
            <h3 class="h6">${movie[0]}</h3>
            <span class="rating">${movie[4]}</span>
          </div>
          <p class="small muted mb-2">${movie[2]} | ${movie[3]}</p>
          <span class="badge badge-genre">${movie[1]}</span>
          <button class="btn btn-sm btn-light w-100 mt-3 reviews-btn" data-index="${index}" type="button">Reviews</button>
          <a class="btn btn-sm btn-outline-light w-100 mt-3" href="${trailer}" target="_blank" rel="noopener">Watch Trailer</a>
          <button class="btn btn-sm ${buttonClass} w-100 mt-2 watch-btn" data-index="${index}" data-mode="${mode}" type="button">${buttonText}</button>
        </div>
      </div>
    </div>`;
}

function renderMovies() {
  const search = searchInput.value.toLowerCase();
  const language = languageSelect.value.toLowerCase();
  const genre = genreSelect.value.toLowerCase();
  const minimumRating = Number(ratingSelect.value);
  const filtered = movies
    .map((movie, index) => ({ movie, index }))
    .filter(({ movie }) => {
      const matchesSearch = movie[0].toLowerCase().includes(search) ||
        movie[1].toLowerCase().includes(search) ||
        movie[2].toLowerCase().includes(search);
      const matchesLanguage = !language || movie[2].toLowerCase() === language;
      const matchesGenre = !genre || movie[1].toLowerCase().includes(genre);
      const matchesRating = Number(movie[4]) >= minimumRating;
      return matchesSearch && matchesLanguage && matchesGenre && matchesRating;
    });

  movieGrid.innerHTML = filtered.map(({ movie, index }) => movieCard(movie, index)).join("");
}

function renderRecommendations() {
  const preferredGenre = currentUser?.genre?.toLowerCase() || "action, sci-fi";
  const preferredWords = preferredGenre.split(",").map(item => item.trim()).filter(Boolean);

  const recommended = movies
    .map((movie, index) => ({
      movie,
      index,
      score: preferredWords.filter(word => movie[1].toLowerCase().includes(word)).length
    }))
    .sort((a, b) => b.score - a.score || b.movie[4] - a.movie[4])
    .slice(0, 4);

  recommendGrid.innerHTML = recommended.map(({ movie, index }) => movieCard(movie, index)).join("");
}

function renderWatchlist() {
  const saved = movies
    .map((movie, index) => ({ movie, index }))
    .filter(({ movie }) => watchlist.includes(movie[0]));

  watchlistGrid.innerHTML = saved.map(({ movie, index }) => movieCard(movie, index, "watchlist")).join("");
  emptyWatchlist.style.display = saved.length ? "none" : "block";
  watchCount.textContent = saved.length;
}

function renderAdmin() {
  adminRows.innerHTML = movies.map((movie, index) => `
    <tr>
      <td>${movie[0]}</td>
      <td>${movie[1]}</td>
      <td>${movie[2]}</td>
      <td>${movie[4]}</td>
      <td><button class="btn btn-sm btn-outline-light edit-btn" data-index="${index}" type="button">Edit</button></td>
    </tr>
  `).join("");
}

function renderAccount() {
  if (currentUser) {
    document.body.classList.add("logged-in");
    document.body.classList.toggle("admin-logged-in", currentUser.role === "admin");
    accountStatus.textContent = `Logged in as ${currentUser.name} (${currentUser.role || "user"}) | Favorite genre: ${currentUser.genre || "Not set"}`;
    logoutBtn.disabled = false;
  } else {
    document.body.classList.remove("logged-in");
    document.body.classList.remove("admin-logged-in");
    accountStatus.textContent = "Not logged in. User: user@example.com / 123456 | Admin: admin@movieai.com / admin123";
    logoutBtn.disabled = true;
  }
}

function renderAll() {
  write(storage.movies, movies);
  write(storage.users, users);
  write(storage.watchlist, watchlist);
  renderMovies();
  renderRecommendations();
  renderWatchlist();
  renderAdmin();
  renderAccount();
}

function addOrRemoveWatchlist(index, mode) {
  if (!currentUser) {
    showToast("Please login before adding movies to watchlist.");
    document.querySelector("#login").scrollIntoView({ behavior: "smooth" });
    return;
  }

  const title = movies[index][0];
  if (watchlist.includes(title)) {
    watchlist = watchlist.filter(item => item !== title);
    showToast(`${title} removed from watchlist.`);
  } else if (mode !== "watchlist") {
    watchlist.push(title);
    showToast(`${title} added to watchlist.`);
  }

  renderAll();
}

document.addEventListener("click", event => {
  const watchButton = event.target.closest(".watch-btn");
  if (watchButton) {
    addOrRemoveWatchlist(Number(watchButton.dataset.index), watchButton.dataset.mode);
    return;
  }

  const editButton = event.target.closest(".edit-btn");
  if (editButton) {
    if (!currentUser || currentUser.role !== "admin") {
      showToast("Only admin can edit movies.");
      return;
    }
    const index = Number(editButton.dataset.index);
    const movie = movies[index];
    document.querySelector("#editIndex").value = index;
    document.querySelector("#editTitle").value = movie[0];
    document.querySelector("#editGenre").value = movie[1];
    document.querySelector("#editLanguage").value = movie[2];
    document.querySelector("#editYear").value = movie[3];
    document.querySelector("#editRating").value = movie[4];
    editMovieModal.show();
    return;
  }

  const reviewsButton = event.target.closest(".reviews-btn");
  if (reviewsButton) {
    showReviews(Number(reviewsButton.dataset.index));
  }
});

function showReviews(index) {
  const movie = movies[index];
  const reviews = generateMovieReviews(movie);
  reviewsTitle.textContent = `${movie[0]} Reviews`;
  reviewsSubtitle.textContent = `${movie[2]} | ${movie[1]} | Rating ${movie[4]}/10`;
  reviewsList.innerHTML = reviews.map((review, itemIndex) => `
    <div class="review-item">
      <div class="d-flex justify-content-between gap-3">
        <strong>${itemIndex + 1}. ${review.author}</strong>
        <span class="rating">${review.score}/10</span>
      </div>
      <p class="mb-0 mt-2">${review.text}</p>
    </div>
  `).join("");
  reviewsModal.show();
}

loginForm.addEventListener("submit", event => {
  event.preventDefault();
  const email = document.querySelector("#loginEmail").value.trim().toLowerCase();
  const password = document.querySelector("#loginPassword").value;
  const user = users.find(item => item.email === email && item.password === password);

  if (!user) {
    setMessage(loginMessage, "Invalid email or password.", false);
    return;
  }

  currentUser = user;
  setMessage(loginMessage, "Login successful.");
  showToast(`Welcome, ${user.name}.`);
  renderAll();
  document.querySelector("#movies").scrollIntoView({ behavior: "smooth" });
});

registerForm.addEventListener("submit", event => {
  event.preventDefault();
  const name = document.querySelector("#registerName").value.trim();
  const email = document.querySelector("#registerEmail").value.trim().toLowerCase();
  const password = document.querySelector("#registerPassword").value;
  const genre = document.querySelector("#registerGenre").value.trim();

  if (users.some(user => user.email === email)) {
    setMessage(registerMessage, "This email is already registered.", false);
    return;
  }

  const user = { name, email, password, genre, role: "user" };
  users.push(user);
  currentUser = user;
  registerForm.reset();
  setMessage(registerMessage, "Account created and logged in.");
  showToast(`Account created for ${name}.`);
  renderAll();
  document.querySelector("#movies").scrollIntoView({ behavior: "smooth" });
});

logoutBtn.addEventListener("click", () => {
  currentUser = null;
  setMessage(loginMessage, "Logged out.");
  showToast("Logged out successfully.");
  renderAll();
});

clearWatchlist.addEventListener("click", () => {
  watchlist = [];
  showToast("Watchlist cleared.");
  renderAll();
});

editMovieForm.addEventListener("submit", event => {
  event.preventDefault();
  if (!currentUser || currentUser.role !== "admin") {
    showToast("Only admin can save movie edits.");
    editMovieModal.hide();
    return;
  }
  const index = Number(document.querySelector("#editIndex").value);
  const oldTitle = movies[index][0];
  const updatedMovie = [
    document.querySelector("#editTitle").value.trim(),
    document.querySelector("#editGenre").value.trim(),
    document.querySelector("#editLanguage").value.trim(),
    Number(document.querySelector("#editYear").value),
    Number(document.querySelector("#editRating").value),
    movies[index][5]
  ];

  movies[index] = updatedMovie;
  watchlist = watchlist.map(title => title === oldTitle ? updatedMovie[0] : title);
  editMovieModal.hide();
  showToast(`${updatedMovie[0]} updated.`);
  renderAll();
});

searchInput.addEventListener("input", renderMovies);
languageSelect.addEventListener("change", renderMovies);
genreSelect.addEventListener("change", renderMovies);
ratingSelect.addEventListener("change", renderMovies);
renderAll();
loadOriginalPosters();
