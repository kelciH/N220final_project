import { movies } from "./data.js";
import { addMovie, removeMovie, popUp } from "./functions.js";

 if (!localStorage.getItem("savedMovies")) {
        localStorage.setItem("savedMovies", JSON.stringify([]));
    }
    
    const savedMovies = JSON.parse(localStorage.getItem("savedMovies"))

const moviesContent = document.querySelector(".movies")
const action = document.querySelector(".action")
const drama = document.querySelector(".drama")
const comedy = document.querySelector(".comedy")
const sci_fi = document.querySelector(".sci_fi")
const myList = document.querySelector(".myList")
const popDown = document.querySelector(".popDown");
const genreSelect = document.querySelector("#genres")
const input = document.getElementById("input");


movies.forEach(movie => {
        movie.starFilled = savedMovies.some(saved => saved.id === movie.id);
    });

renderMovies(movies);

//to search for movies
input.addEventListener("input", ()=>{
    console.log(input.value);

    const inputValue = input.value

    let termsSorted = movies.filter(item => item.title.toLowerCase().includes(inputValue.toLowerCase()) || item.genre.toLowerCase().includes(inputValue.toLowerCase()));


    if (genreSelect.value !== "none") {
        termsSorted = termsSorted.filter(item => item.genre === genreSelect.value);
    }

    renderMovies(termsSorted)

})

genreSelect.addEventListener("change", (e) =>{
    console.log(genreSelect.value)

    const moviesSorted = movies.filter(movies => movies.genre === genreSelect.value);
    renderMovies(moviesSorted);

    if (genreSelect.value === "none") {
        renderMovies(movies);
    }

})

export function renderMovies(movieList) {
    action.innerHTML = "";
    drama.innerHTML = "";
    comedy.innerHTML = "";
    sci_fi.innerHTML = "";
    myList.innerHTML = "";

    if (movieList.some(movie => movie.genre === "Action")) {
        action.innerHTML = "<h1>Action:</h1>";
    }
    if (movieList.some(movie => movie.genre === "Drama")) {
        drama.innerHTML = "<h1>Drama:</h1>";
    }
    if (movieList.some(movie => movie.genre === "Comedy")) {
        comedy.innerHTML = "<h1>Comedy:</h1>";
    }
    if (movieList.some(movie => movie.genre === "Sci-Fi")) {
        sci_fi.innerHTML = "<h1>Sci-Fi:</h1>";
    }
    if (movieList.some(movie => movie.starFilled === true)) {
        myList.innerHTML = "<h1>My List:</h1>";
    }

    moviesContent.innerHTML = "";

    if (movieList.length === 0) {
                const error = document.createElement("div");
                error.innerText = "No matches found.";
                moviesContent.appendChild(error)
            }
            
    movieList.forEach((movie) =>{

        if (movie.starFilled === true) {
            myList.appendChild(movieHolder(movie));
        }
    
        if (movie.genre === "Action") {
            action.appendChild(movieHolder(movie));
        } else if (movie.genre === "Drama") {
            drama.appendChild(movieHolder(movie));
        } else if (movie.genre === "Comedy") {
            comedy.appendChild(movieHolder(movie));
        } else if (movie.genre === "Sci-Fi") {
            sci_fi.appendChild(movieHolder(movie));
        }

        

    })
    moviesContent.appendChild(myList);
    moviesContent.appendChild(action);
    moviesContent.appendChild(drama);
    moviesContent.appendChild(comedy);
    moviesContent.appendChild(sci_fi);

}

function movieHolder(movie) {
    const movieBox = document.createElement("div")
        movieBox.classList.add("movieBox")

        const saveBtn = document.createElement("button")
        saveBtn.classList.add("saveBtn")
        saveBtn.innerText = "Save"

        const star = document.createElement("div")
        star.classList.add("starIcon")
        if (movie.starFilled) {
            star.classList.add("starFilled");
        }

        const movieImg = document.createElement("div")
        movieImg.classList.add("movieImg")
        movieImg.style.backgroundImage = "url('./" + movie.poster + "')"

        const movieTitle = document.createElement("div")
        movieTitle.classList.add("movieTitle")
        movieTitle.innerText = movie.title

        const movieDetails = document.createElement("div")
        movieDetails.classList.add("movieDetails")
        movieDetails.innerText = movie.genre + "  ||  " + movie.year

        const genreTitles = document.createElement("h1")
        genreTitles.innerHTML = movie.genre + ":"

        
        movieBox.appendChild(movieImg)
        movieBox.appendChild(movieTitle)
        movieBox.appendChild(saveBtn)
        saveBtn.appendChild(star)

        saveBtn.addEventListener("click", (e)=>{
            console.log(movie.starFilled)
            e.stopPropagation();

            if (!movie.starFilled) {
                movie.starFilled = true;
                star.classList.add("starFilled");
                addMovie(movie.id);

            } else {
                movie.starFilled = false;
                star.classList.remove("starFilled");
                removeMovie(movie.id);
            }


            renderMovies(movies);
        })

        movieBox.addEventListener("click", ()=>{
            popUp(movie, popDown);
            popDown.classList.remove("hidden")
        })

        movieBox.addEventListener("mouseenter", ()=>{
            movieBox.appendChild(movieDetails)
            movieBox.appendChild(saveBtn)
            saveBtn.appendChild(star)
            movieBox.classList.add("hover")

        })

        movieBox.addEventListener("mouseleave", ()=>{
            movieBox.removeChild(movieDetails)
            movieBox.classList.remove("hover")

        })

        return movieBox;

}