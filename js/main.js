let navLinks = document.querySelectorAll(".nav-link");
let bgImage = document.querySelector(".bg-image");
let circleItems = document.querySelectorAll(".circle-item");
let rowBody = document.getElementById("rowBody");
let gameModal = document.getElementById("gameModal");
let modalTitle = document.getElementById("modalTitle");
let modalDesc = document.getElementById("modalDesc");
let modalGenre = document.getElementById("modalGenre");
let modalPlatform = document.getElementById("modalPlatform");
let modalImg = document.getElementById("modalImg");
let allGames = [];

let firstBg = navLinks[0].getAttribute("data-bg");

bgImage.style.backgroundImage = `
linear-gradient(rgba(0, 0, 0, 0.43), rgba(0, 0, 0, 0.61)),
url(${firstBg})
`;

navLinks.forEach((link) => {

    link.addEventListener("click", function(e){

        e.preventDefault();

        let newBg = this.getAttribute("data-bg");

        bgImage.style.backgroundImage = `
        linear-gradient(rgba(0,0,0,.3), rgba(0,0,0,.3)),
        url(${newBg})
        `;

        circleItems.forEach((item)=>{
            item.classList.remove("active-nav");
        });

        this.parentElement.classList.add("active-nav");
    });

});
// --- API ---

    

async function getGame(category = "shooter") {
    const url = `https://free-to-play-games-database.p.rapidapi.com/api/games?category=${category}`;
    const options = {
        method: 'GET',
        headers: {
            'x-rapidapi-key': '189f1b2463msh43b0a4214ae8351p19b182jsn9d7c96c6ee22',
            'x-rapidapi-host': 'free-to-play-games-database.p.rapidapi.com',
            'Content-Type': 'application/json'
            
        }
    };

 try {
	const response = await fetch(url, options);
	const result = await response.json();
    allGames = result;
	console.log(result);
    display(result);
 } catch (error) {
	console.error(error);
 }
}

getGame();


function display(arr){
    var box = "";
    for(var i = 0; i < arr.length; i++){
        box += `<div class="col-md-4 g-5 ">
                    <div class="game-card card h-100 w-75 bg-dark " onclick="showDetails(${i})"  >
                        <img src="${arr[i].thumbnail}" class="card-img-top" alt="...">
                        <div class="card-body text-start text-light bg-black">
                            <h5>${arr[i].title}</h5>
                            <p>${arr[i].short_description}</p>
                        </div>    
                    </div>
                </div>`;
    }
    rowBody.innerHTML = box;
}

function showDetails(index){
    let game = allGames[index];
    modalTitle.innerHTML = game.title;
    modalImg.src = game.thumbnail;
    modalDesc.innerHTML = game.short_description;
    modalGenre.innerHTML = game.genre;
    modalPlatform.innerHTML = game.platform;
    let modal = new bootstrap.Modal(document.getElementById("gameModal"));
    modal.show();



}

for(var i = 0 ; i < navLinks.length ; i++){
    navLinks[i].addEventListener('click', function(e) {
        var category = e.target.innerHTML.toLowerCase();
        getGame(category);
        console.log(category);
    })
}