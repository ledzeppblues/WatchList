// at reload we get from local storage / parse is so its back to being array
export let watchLaterArr = JSON.parse(localStorage.getItem("movieID")) || [];
