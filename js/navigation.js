import {renderMovies} from "./app.js"
import { movies } from "./data.js"

const moviesCont = document.querySelector(".movies")
const fullBtn = document.getElementById("fullList")
const genreSelect = document.querySelector("#genres")


fullBtn.addEventListener("click", ()=>{
    console.log("all")
    moviesCont.innerHTML = ""
    renderMovies(movies);
    genreSelect.value = 'none'
    
})

