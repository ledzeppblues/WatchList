"use strict";
import { watchLaterArr } from "./storage.js";

const sectionContainer = document.getElementById("section");
const savedMovies = [];
let completedFetches = 0; // we do this to count fetches
let html = "";
// we loop over the array and run fetch request
watchLaterArr.forEach(function (id) {
  fetch(`https://www.omdbapi.com/?apikey=332c3589&i=${id}`)
    .then((res) => res.json())
    .then((data) => {
      // console.log(data);
      savedMovies.push(data);
      completedFetches++; // so we know all fetches are done and then we render

      // now we render
      if (completedFetches === watchLaterArr.length) {
        renderMovies();
      }
    });
});
console.log(savedMovies);

document.addEventListener("click", function (e) {
  const id = e.target.dataset.id;
  if (!id) return;

  // now we remove from watchLaterArr
  const index = watchLaterArr.indexOf(id);
  if (index > -1) {
    watchLaterArr.splice(index, 1);
    localStorage.setItem("movieID", JSON.stringify(watchLaterArr));
  }

  // Remove from savedMovies
  const movieIndex = savedMovies.findIndex((m) => m.imdbID === id);
  if (movieIndex > -1) savedMovies.splice(movieIndex, 1);

  renderMovies();
});

// Function to render movies (keeps your styling exactly)
function renderMovies() {
  html = "";
  savedMovies.forEach((movie) => {
    html += `
      <div class="section-container">
        <div class="movies-list-container">
          <img src="${movie.Poster}" alt="" class="movie-poster" />
          <div class="movie-info">
            <div class="movie-title-and-rating">
              <p class="movie-name">${movie.Title}</p>
              <img src="Icon-star.png" alt="" />
              <p class="rating">${movie.imdbRating}</p>
            </div>
            <div class="movie-time-genre-btn">
              <p class="time">${movie.Runtime}</p>
              <p>${movie.Genre}</p>
              <div class="watchlist">
                <button class="add-btn" data-id="${movie.imdbID}">-</button>
                <p>Remove</p>
              </div>
            </div>
            <p class="description">${movie.Plot}</p>
          </div>
        </div>
      </div>
    `;
  });
  sectionContainer.innerHTML = html;
}
