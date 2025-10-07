"use strict";
import { watchLaterArr } from "./storage.js";

const searchBox = document.getElementById("search-box");
const searchBtn = document.getElementById("btn");
const sectionContainer = document.getElementById("section");

searchBtn.addEventListener("click", function () {
  const searchQuery = searchBox.value;
  let imdb = [];
  let finalMovieList = [];
  let html = "";

  if (!searchQuery) {
    alert("Please write a movie name");
    return;
  } else {
    fetch(
      `https://www.omdbapi.com/?apikey=332c3589&s=${encodeURIComponent(
        searchQuery
      )}`
    )
      .then((res) => res.json())
      .then((data) => {
        // we loop over data to get imdbID nad push to imdb array
        data.Search.forEach(function (movie) {
          imdb.push(movie.imdbID);
        });
        // console.log(imdb);

        // now we loop over imdb Arr and get all movie objects
        imdb.forEach(function (id) {
          fetch(`https://www.omdbapi.com/?apikey=332c3589&i=${id}`)
            .then((res) => res.json())
            .then((data) => {
              // console.log(data);
              finalMovieList.push(data);

              //  now if aboth movie arr have same lenght data then we build string
              if (finalMovieList.length === imdb.length) {
                finalMovieList.forEach(function (movie) {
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
                <button class="add-btn" data-id="${movie.imdbID}">+</button>
                <p>Watchlist</p>
              </div>
            </div>

            <p class="description">
              ${movie.Plot}
            </p>
          </div>
        </div>
      </div>
        `;
                });
                sectionContainer.innerHTML = html;
              }
            });
          // console.log(finalMovieList);
        });
      });
  }
});

document.addEventListener("click", function (e) {
  if (e.target.dataset.id) {
    if (!watchLaterArr.includes(e.target.dataset.id)) {
      watchLaterArr.push(e.target.dataset.id);
      // we save to local storage
      localStorage.setItem("movieID", JSON.stringify(watchLaterArr));
    } else {
      return;
    }
  }
});

console.log(localStorage);
