const API_URL = "";

let flowers = [];

async function loadFlowers() {
    try {
        let response = await fetch(API_URL + "/arrangements");

        if (!response.ok) {
            throw new Error("Unable to load flowers");
        }

        let data = await response.json();
        flowers = data.arrangements;

        if (document.getElementById("flowerSlides")) {
            displaySlides();
        }

        if (document.getElementById("arrangements")) {
            displayFlowers(flowers);
        }
    } catch (error) {
        console.log(error);

        if (document.getElementById("arrangements")) {
            document.getElementById("arrangements").textContent =
                "Unable to load arrangements.";
        }

        if (document.getElementById("flowerSlides")) {
            document.getElementById("flowerSlides").textContent =
                "Unable to load arrangements.";
        }
    }
}

function displaySlides() {
    let slides = document.getElementById("flowerSlides");
    slides.innerHTML = "";

    for (let i = 0; i < Math.min(flowers.length, 6); i++) {
        let slide = document.createElement("div");
        slide.className = "swiper-slide";

        let image = document.createElement("img");
        image.src = flowers[i].image;
        image.alt = flowers[i].name;

        let name = document.createElement("h3");
        name.textContent = flowers[i].name;

        slide.appendChild(image);
        slide.appendChild(name);
        slides.appendChild(slide);
    }

    new Swiper(".swiper", {
        slidesPerView: 1,
        spaceBetween: 20,
        pagination: {
            el: ".swiper-pagination",
            clickable: true
        },
        navigation: {
            nextEl: ".swiper-button-next",
            prevEl: ".swiper-button-prev"
        },
        breakpoints: {
            768: {
                slidesPerView: 3
            }
        }
    });
}

function createFlowerCard(flowerName, flowerImage, flowerPrice) {
    let card = document.createElement("div");
    card.className = "flower-card";

    let image = document.createElement("img");
    image.src = flowerImage;
    image.alt = flowerName;

    let name = document.createElement("h3");
    name.textContent = flowerName;

    let price = document.createElement("p");
    price.textContent = "$" + flowerPrice + " CAD";

    card.appendChild(image);
    card.appendChild(name);
    card.appendChild(price);

    return card;
} 

function displayFlowers(results) {
    let container = document.getElementById("arrangements");
    container.innerHTML = "";

    if (results.length == 0) {
        container.textContent = "No arrangements found.";
        return;
    }

    for (let i = 0; i < results.length; i++) {
        let flower = results[i];
        let card = createFlowerCard(flower.name, flower.image, flower.fromPrice.amount);

        let sizes = [];

        for (let j = 0; j < flower.sizes.length; j++) {
        sizes.push(flower.sizes[j].name);
        }

        let details = document.createElement("p");
        details.textContent = "Color: " + flower.colours +
            " | Occasion: " + flower.occasions +
            " | Size: " + sizes;

        let button = document.createElement("button");
        button.textContent = "Save Favorite";

        button.onclick = function() {
            saveFavorite(flower);
        };

        card.appendChild(details);
        card.appendChild(button);
        container.appendChild(card);
    }
}

function filterFlowers() {
    let search = document.getElementById("search").value.toLowerCase().trim();
    let color = document.getElementById("color").value;
    let occasion = document.getElementById("occasion").value;
    let size = document.getElementById("size").value;

    let results = [];

    for (let i = 0; i < flowers.length; i++) {
        let flower = flowers[i];

        if (
            flower.name.toLowerCase().includes(search) &&
            String(flower.color).toLowerCase().includes(color) &&
            String(flower.occasion).toLowerCase().includes(occasion) &&
            String(flower.size).toLowerCase().includes(size)
        ) {
            results.push(flower);
        }
    }

    displayFlowers(results);
}

async function saveFavorite(flower) {
    try {
        let response = await fetch(API_URL + "/favorites", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(flower)
        });

        if (response.ok) {
            Swal.fire("Saved!", "Added to your favorites.", "success");
            loadFavorites();
        } else {
            Swal.fire("Error", "Unable to save arrangement.", "error");
        }
    } catch (error) {
        console.log(error);
        Swal.fire("Error", "Unable to save arrangement.", "error");
    }
}

async function loadFavorites() {
    let container = document.getElementById("favorites");

    try {
        let response = await fetch(API_URL + "/favorites");

        if (!response.ok) {
            throw new Error("Unable to load favorites");
        }

        let favorites = await response.json();

        container.innerHTML = "";

        for (let i = 0; i < favorites.length; i++) {
            let flower = favorites[i];
            let card = createFlowerCard(flower);

            let button = document.createElement("button");
            button.textContent = "Remove";

            button.onclick = function() {
                removeFavorite(flower.id);
            };

            card.appendChild(button);
            container.appendChild(card);
        }
    } catch (error) {
        console.log(error);
        container.textContent = "Unable to load favorites.";
    }
}

async function removeFavorite(id) {
    try {
        let response = await fetch(API_URL + "/favorites/" + id, {
            method: "DELETE"
        });

        if (response.ok) {
            Swal.fire("Removed!", "Removed from favorites.", "success");
            loadFavorites();
        } else {
            Swal.fire("Error", "Unable to remove arrangement.", "error");
        }
    } catch (error) {
        console.log(error);
        Swal.fire("Error", "Unable to remove arrangement.", "error");
    }
}

loadFlowers();

if (document.getElementById("favorites")) {
    loadFavorites();
}
