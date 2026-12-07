import { movies } from "./data.js";
import { popUp } from "./functions.js";

const hero = document.querySelector(".hero") 
const heroImg = document.querySelector(".heroImg") 
const heroTitle = document.querySelector(".heroTitle") 
const popDown = document.querySelector(".popDown");

const randomMovie = Math.floor(Math.random() * movies.length);

heroImg.style.backgroundImage = "url('./" + movies[randomMovie].poster + "')"

heroTitle.innerHTML = movies[randomMovie].title

const moreInfo = document.querySelector(".moreInfo")

moreInfo.addEventListener("click", ()=>{
            popUp(movies[randomMovie], popDown);
            popDown.classList.remove("hidden")
        })

