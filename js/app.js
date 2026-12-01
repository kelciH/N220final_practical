import { foodTrucks } from "./data.js";

const content = document.querySelector(".content");
const truckContent = document.querySelector(".theTrucks");
const faves = document.querySelector(".favCounter");
const trucksCounter = document.querySelector(".trucksCounter");

let favCounter = 0;
let trucksSorted = []

renderTrucks(foodTrucks);

//to search for movies
const input = document.getElementById("input");

input.addEventListener("input", ()=>{
    console.log(input.value);

    const inputValue = input.value

    const trucksSorted = foodTrucks.filter(item => item.name.toLowerCase().includes(inputValue.toLowerCase()) || item.cuisine.toLowerCase().includes(inputValue.toLowerCase()));

    renderTrucks(trucksSorted)

})

//filtering
filterTrucks.addEventListener("click", ()=>{

    trucksSorted = foodTrucks.sort((a,b)=> b.rating - a.rating);

    renderTrucks(trucksSorted)
})


function renderTrucks(trucks) {

    truckContent.innerHTML = '';

    trucks.forEach(truck => {
        const truckBox = document.createElement("div")
        truckBox.classList.add("truckBox")

        const saveBtn = document.createElement("button")
        saveBtn.classList.add("saveBtn")

        const star = document.createElement("div")
        star.classList.add("starIcon")
        if (truck.starFilled) {
            star.classList.add("starFilled");
        }

        const truckEmj = document.createElement("div")
        truckEmj.classList.add("truckEmj")
        truckEmj.innerHTML = truck.emoji 

        const truckTitle = document.createElement("div")
        truckTitle.classList.add("truckTitle")
        truckTitle.innerText = truck.name

        const truckDetails = document.createElement("div")
        truckDetails.classList.add("truckDetails")
        if (truck.price === 1) {
            truckDetails.innerText = truck.cuisine + "  ·  $"
        } if (truck.price === 2) {
            truckDetails.innerText = truck.cuisine + "  ·  $$"
        } if (truck.price === 3) {
            truckDetails.innerText = truck.cuisine + "  ·  $$$"
        } 

        const truckRating = document.createElement("div")
        truckRating.classList.add("truckRating")
        truckRating.innerText = "Rating: " + truck.rating
        
        truckBox.appendChild(truckEmj)
        truckBox.appendChild(truckTitle)
        truckBox.appendChild(truckDetails)
        truckBox.appendChild(truckRating)
        truckBox.appendChild(saveBtn)
        saveBtn.appendChild(star)
        truckContent.appendChild(truckBox)

        saveBtn.addEventListener("click", ()=>{
            console.log(truck.starFilled)

            if (!truck.starFilled) {
                truck.starFilled = true;
                star.classList.add("starFilled");
                favCounter++;
                faves.innerText = "Favorites: " + favCounter


            } else {
                truck.starFilled = false;
                star.classList.remove("starFilled");
                favCounter = favCounter - 1;
                faves.innerText = "Favorites: " + favCounter;
            }

        })
            trucksCounter.innerText = "Showing " + trucks.length + " out of " + foodTrucks.length

    })
}