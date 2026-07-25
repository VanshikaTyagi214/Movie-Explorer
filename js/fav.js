const IMAGE_URL = "https://image.tmdb.org/t/p/w500";

const container = document.getElementById("movie-container");

let favorites = JSON.parse(localStorage.getItem("favorites")) || [];

showFavorites();

function showFavorites(){

    container.innerHTML = "";

    if(favorites.length===0){

        container.innerHTML=`

        <h2 style="text-align:center;width:100%;">

        ❤️ No Favorite Movies

        </h2>

        `;

        return;

    }

    favorites.forEach(movie=>{

        container.innerHTML += `

        <div class="card">

        <img src="${IMAGE_URL+movie.poster}">

        <h3>${movie.title}</h3>

        <p>⭐ ${movie.rating}</p>

        <button class="fav-btn"

        onclick="removeFavorite(${movie.id})">

        Remove

        </button>

        </div>

        `;

    });

}

function removeFavorite(id){

favorites=favorites.filter(movie=>movie.id!==id);

localStorage.setItem(

"favorites",

JSON.stringify(favorites)

);

showFavorites();

}