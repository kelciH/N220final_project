import { movies } from "./data.js";
const moviesContent = document.querySelector(".movies")

    
//to add movies
    export function addMovie(id) {
        const movie = movies.find(movie => movie.id === id);

        if (movie) {
            const movieSave = JSON.parse(localStorage.getItem("savedMovies"));

            if (!movieSave.some(saved => saved.id === id)) {
            movieSave.push(movie);
            localStorage.setItem("savedMovies", JSON.stringify(movieSave));
        }
        }
    }

//to remove movies
    export function removeMovie(id) {
    let movieDel = JSON.parse(localStorage.getItem("savedMovies"));

    movieDel = movieDel.filter(movie => movie.id !== id);

    localStorage.setItem("savedMovies", JSON.stringify(movieDel));

    const movieOrig = movies.find(movie => movie.id === id);

    if (movieOrig) {
        movieOrig.starFilled = false;
    }

}

export function popUp(movie, popDown) {

  const existingPop = document.querySelector('.imgHolderPop');
  if (existingPop) {
    existingPop.remove();
  }
    const imgHolderPop = document.createElement("div");
    imgHolderPop.classList.add('imgHolderPop');

    const imgPop = document.createElement("div");
    imgPop.style.backgroundImage = 'url("' + movie.poster + '")';
    imgPop.classList.add('imgPop');

    const detailsHolder = document.createElement("div")
    detailsHolder.classList.add('detailsHolder');

    const caption = document.createElement("div");
    caption.classList.add('titlePop');
    caption.innerText = movie.title;

    const details = document.createElement("div");
    details.innerText = movie.genre + "  |  " + movie.year

    const description = document.createElement("div");
    description.innerText = movie.description

    const esc = document.createElement('button');
    esc.classList.add('esc');
    esc.innerText = "X"

    imgHolderPop.appendChild(esc)
    imgHolderPop.appendChild(imgPop)
    imgHolderPop.appendChild(detailsHolder)
    detailsHolder.appendChild(caption)
    detailsHolder.appendChild(details)
    detailsHolder.appendChild(description)


    moviesContent.appendChild(imgHolderPop)

    esc.addEventListener("click", ()=>{
        imgHolderPop.classList.add("closing");
        popDown.classList.add("closing");
        
        imgHolderPop.addEventListener("animationend", () => {
          imgHolderPop.remove();
          popDown.classList.add("hidden");
          popDown.classList.remove("closing");

    }, { once: true });
    })

    popDown.addEventListener("click", ()=>{
      imgHolderPop.classList.add("closing");
      popDown.classList.add("closing");
        
        imgHolderPop.addEventListener("animationend", () => {
          imgHolderPop.remove();
          popDown.classList.add("hidden");
          popDown.classList.remove("closing");
          
    }, { once: true });
    })

}