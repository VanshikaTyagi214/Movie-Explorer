// =========================
// TMDB API
// =========================

const API_KEY = "3965816fedbde95ce68ea3b01d8e5031";

const IMAGE_URL = "https://image.tmdb.org/t/p/w500";

const POPULAR_URL =
`https://api.themoviedb.org/3/movie/popular?api_key=${API_KEY}`;

const TOP_RATED_URL =
`https://api.themoviedb.org/3/movie/top_rated?api_key=${API_KEY}`;

const UPCOMING_URL =
`https://api.themoviedb.org/3/movie/upcoming?api_key=${API_KEY}`;

const SEARCH_URL =
`https://api.themoviedb.org/3/search/movie?api_key=${API_KEY}&query=`;

// =========================
// DOM Elements
// =========================

const movieContainer =
document.getElementById("movie-container");

const topRatedContainer =
document.getElementById("top-rated-container");

const upcomingContainer =
document.getElementById("upcoming-container");

const search =
document.getElementById("search");

const button =
document.getElementById("btn");

const loader =
document.getElementById("loader");

// =========================
// Fetch Movies
// =========================

async function getMovies(url, container){

    loader.style.display = "block";

    const response = await fetch(url);

    const data = await response.json();

    loader.style.display = "none";

    displayMovies(data.results, container);

}

// =========================
// Search Movie
// =========================

async function searchMovie(movieName){

    loader.style.display = "block";

    const response =
    await fetch(SEARCH_URL + movieName);

    const data =
    await response.json();

    loader.style.display = "none";

    displayMovies(data.results, movieContainer);

}

// =========================
// Search Button
// =========================

button.addEventListener("click",()=>{

    const movieName =
    search.value.trim();

    if(movieName===""){

        alert("Please Enter Movie Name");

        return;

    }

    searchMovie(movieName);

});

// =========================
// Search By Enter
// =========================

search.addEventListener("keypress",(event)=>{

    if(event.key==="Enter"){

        const movieName =
        search.value.trim();

        if(movieName===""){

            alert("Please Enter Movie Name");

            return;

        }

        searchMovie(movieName);

    }

});

// =========================
// Display Movies
// =========================

function displayMovies(movies, container){

    container.innerHTML = "";

    if(!movies || movies.length === 0){

        container.innerHTML = `
            <h2 style="text-align:center;width:100%;">
                😢 No Movies Found
            </h2>
        `;

        return;
    }

    movies.slice(0,8).forEach(movie=>{

        const color = getColor(movie.vote_average);

        container.innerHTML += `

        <div class="card">

            <img src="${IMAGE_URL + movie.poster_path}"
                 alt="${movie.title}">

            <h3>${movie.title}</h3>

            <p class="${color}">
                ⭐ ${movie.vote_average.toFixed(1)}
            </p>

            <button class="fav-btn"
            onclick="addToFavorite(
                ${movie.id},
                '${movie.title.replace(/'/g,"\\'")}',
                '${movie.poster_path}',
                ${movie.vote_average}
            )">

            ❤️ Favorite

            </button>

        </div>

        `;

    });

}

// =========================
// Rating Color
// =========================

function getColor(vote){

    if(vote >= 8){

        return "green";

    }

    else if(vote >= 5){

        return "orange";

    }

    else{

        return "red";

    }

}

// =========================
// Favorites
// =========================

function addToFavorite(id,title,poster,rating){

    let favorites =
    JSON.parse(localStorage.getItem("favorites")) || [];

    const exist =
    favorites.find(movie=>movie.id===id);

    if(exist){

        alert("Movie Already Added ❤️");

        return;

    }

    favorites.push({

        id:id,

        title:title,

        poster:poster,

        rating:rating

    });

    localStorage.setItem(

        "favorites",

        JSON.stringify(favorites)

    );

    alert("Movie Added Successfully ❤️");

}

// =========================
// Load Movies
// =========================

getMovies(POPULAR_URL,movieContainer);

getMovies(TOP_RATED_URL,topRatedContainer);

getMovies(UPCOMING_URL,upcomingContainer);

// =========================
// Modal Elements
// =========================

const modal = document.getElementById("movieModal");

const modalImg = document.getElementById("modal-img");

const modalTitle = document.getElementById("modal-title");

const modalRating = document.getElementById("modal-rating");

const modalDate = document.getElementById("modal-date");

const modalLanguage = document.getElementById("modal-language");

const modalOverview = document.getElementById("modal-overview");

// =========================
// Open Movie Details
// =========================

function showDetails(movie){

    modal.style.display = "flex";

    modalImg.src = IMAGE_URL + movie.poster_path;

    modalTitle.innerText = movie.title;

    modalRating.innerHTML = "⭐ Rating : " + movie.vote_average;

    modalDate.innerHTML = "📅 Release Date : " + movie.release_date;

    modalLanguage.innerHTML =
    "🌍 Language : " +
    movie.original_language.toUpperCase();

    modalOverview.innerHTML = movie.overview;

}

// =========================
// Close Modal
// =========================

document.querySelector(".close").addEventListener("click",()=>{

    modal.style.display="none";

});

window.addEventListener("click",(e)=>{

    if(e.target===modal){

        modal.style.display="none";

    }

});

// =========================
// Card Click Event
// =========================

document.addEventListener("click",(e)=>{

    const card = e.target.closest(".card");

    if(!card) return;

    const title =
    card.querySelector("h3").innerText;

    fetch(

        SEARCH_URL + title

    )

    .then(res=>res.json())

    .then(data=>{

        if(data.results.length>0){

            showDetails(data.results[0]);

        }

    });

});

// =========================
// Smooth Scroll
// =========================

document.querySelectorAll("nav a").forEach(link=>{

    link.addEventListener("click",function(e){

        const target = this.getAttribute("href");

        if(target.startsWith("#")){

            e.preventDefault();

            document.querySelector(target)

            .scrollIntoView({

                behavior:"smooth"

            });

        }

    });

});

console.log("Movie Explorer Loaded Successfully 🚀");