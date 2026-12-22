const TITLES = [
  // ---- MOVIES ----
  { title: "Inception",              type: "Movie", genre: "Sci-Fi",           rating: 8.8, img: "images/inception.jpg",     link: "movie.html" },
  { title: "Dune",                   type: "Movie", genre: "Sci-Fi",           rating: 8.0, img: "images/dune2.jpg" },
  { title: "Avengers: Infinity War", type: "Movie", genre: "Action",           rating: 8.4, img: "images/infinitywar.jpg" },
  { title: "Coco",                   type: "Movie", genre: "Animation Family", rating: 8.4, img: "images/coco.jpg" },
  { title: "The Dark Knight",        type: "Movie", genre: "Action",           rating: 9.0, img: "images/thedarkknight.jpg" },
  { title: "Interstellar",           type: "Movie", genre: "Sci-Fi",           rating: 8.7, img: "images/interstellar.jpg" },
  { title: "The Godfather",          type: "Movie", genre: "Crime Drama",      rating: 9.2, img: "images/thegodfather.jpg" },
  { title: "Spirited Away",          type: "Movie", genre: "Animation Fantasy", rating: 8.6, img: "images/spiritedaway.jpg" },
  { title: "Jawan",                  type: "Movie", genre: "Action Thriller",  rating: 7.0, img: "images/jawan.jpg" },
  { title: "Pushpa 2: The Rule",     type: "Movie", genre: "Action Drama",     rating: 7.0, img: "images/pushpa2.jpg" },
  { title: "RRR",                    type: "Movie", genre: "Action Adventure", rating: 7.8, img: "images/rrr.jpg" },
  { title: "Dangal",                 type: "Movie", genre: "Drama Sports",     rating: 8.3, img: "images/dangal.jpg" },
  { title: "KGF Chapter 2",          type: "Movie", genre: "Action Crime",     rating: 8.2, img: "images/kgf2.jpg" },
  { title: "3 Idiots",               type: "Movie", genre: "Comedy Drama",     rating: 8.4, img: "images/3-idiots.jpg" },
  { title: "Tiger 3",                type: "Movie", genre: "Action Thriller",  rating: 6.0, img: "images/tiger3.jpg" },

  // ---- TV SERIES ----
  { title: "Stranger Things",  type: "TV Series", genre: "Sci-Fi Thriller", rating: 8.7, img: "images/strangerthings2.jpg", link: "tvseries.html" },
  { title: "Money Heist",      type: "TV Series", genre: "Crime Thriller",  rating: 8.2, img: "images/moneyheist2.jpg" },
  { title: "Wednesday",        type: "TV Series", genre: "Mystery Comedy",  rating: 8.0, img: "images/wednesday.jpg" },
  { title: "Breaking Bad",     type: "TV Series", genre: "Drama Crime",     rating: 9.5, img: "images/breakingbad.jpg" },
  { title: "Game of Thrones",  type: "TV Series", genre: "Fantasy Drama",   rating: 9.2, img: "images/gameofthrones.jpg" },
  { title: "Sherlock",         type: "TV Series", genre: "Mystery Crime",   rating: 9.1, img: "images/sherlock.jpg" },
  { title: "Dark",             type: "TV Series", genre: "Sci-Fi Thriller", rating: 8.7, img: "images/dark.jpg" },
  { title: "Peaky Blinders",   type: "TV Series", genre: "Crime Drama",     rating: 8.7, img: "images/peakyblinders.jpg" },
  { title: "The Last of Us",   type: "TV Series", genre: "Drama Horror",    rating: 8.7, img: "images/thelastofus.jpg" },
  { title: "Loki",             type: "TV Series", genre: "Fantasy Sci-Fi",  rating: 8.2, img: "images/loki.jpg" },
  { title: "The Witcher",      type: "TV Series", genre: "Fantasy Action",  rating: 7.9, img: "images/thewitcher.jpg" },
  { title: "The Boys",         type: "TV Series", genre: "Action Comedy",   rating: 8.6, img: "images/theboys.jpg" },

  // ---- ANIME ----
  { title: "Frieren: Beyond Journey's End", type: "Anime", genre: "Fantasy Adventure", rating: 9.3, img: "images/frieren.jpg", link: "anime.html" },
  { title: "Dandadan",                      type: "Anime", genre: "Supernatural Comedy", rating: 8.5, img: "images/dandadan.jpg" },
  { title: "Solo Leveling",                 type: "Anime", genre: "Action Fantasy",    rating: 8.2, img: "images/sololeveling.jpg" },
  { title: "Kaiju No. 8",                   type: "Anime", genre: "Sci-Fi Action",     rating: 8.3, img: "images/kaiju.jpg" },
  { title: "Jujutsu Kaisen",                type: "Anime", genre: "Action Supernatural", rating: 8.6, img: "images/jjk.jpg" },
  { title: "Fullmetal Alchemist: Brotherhood", type: "Anime", genre: "Adventure Fantasy", rating: 9.1, img: "images/fullmetal.jpg" },
  { title: "Naruto",                        type: "Anime", genre: "Adventure Action",  rating: 8.4, img: "images/naruto.jpg" },
  { title: "Attack on Titan",               type: "Anime", genre: "Action Drama",      rating: 9.0, img: "images/attack-on-titan.jpg" },
  { title: "Hunter x Hunter",               type: "Anime", genre: "Adventure Action",  rating: 9.0, img: "images/hunter.jpg" }
];