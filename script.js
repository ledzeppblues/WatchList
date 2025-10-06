"use strict";

const searchBox = document.getElementById("search-box");
const searchBtn = document.getElementById("btn");
const sectionContainer = document.getElementById("section");

searchBtn.addEventListener("click", function () {
  const searchQuery = searchBox.value;
  let imdb = [];
  let moviesArr = [];
  let finalMovieList = [];
  let html = "";

  fetch("http://www.omdbapi.com/?apikey=332c3589&s=blade+runner")
    .then((res) => res.json())
    .then((data) => {
      // we loop over data to get imdbID nad push to imdb array
      data.Search.forEach(function (movie) {
        imdb.push(movie.imdbID);
      });
      // console.log(imdb);

      // now we loop over imdb Arr and get all movie objects
      imdb.forEach(function (id) {
        fetch(`http://www.omdbapi.com/?apikey=332c3589&i=${id}`)
          .then((res) => res.json())
          .then((data) => {
            console.log(data);
            finalMovieList.push(data);
          });
        // console.log(finalMovieList);
      });

      finalMovieList.forEach(function (movie) {
        html += `
        <div class="section-container">
        <div class="movies-list-container">
          <img src="./poster.png" alt="" class="movie-poster" />

          <div class="movie-info">
            <div class="movie-title-and-rating">
              <p class="movie-name">Blade Runner</p>
              <img src="Icon-star.png" alt="" />
              <p class="rating">8.1</p>
            </div>

            <div class="movie-time-genre-btn">
              <p class="time">116 min</p>
              <p>Drama, Mystery, Sci-fi</p>
              <div class="watchlist">
                <button class="add-btn">+</button>
                <p>Watchlist</p>
              </div>
            </div>

            <p class="description">
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Incidunt
              sequi debitis sapiente blanditiis, quibusdam nobis eum! Omnis
              dolore nisi incidunt, architecto consequatur, voluptates unde
              veritatis quae error impedit earum eius.
            </p>
          </div>
        </div>
      </div>
        `;
      });
    });
});
