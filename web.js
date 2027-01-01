
// ================================
// ZOMATO WEBSITE JAVASCRIPT
// ================================

// Get HTML Elements
const locationInput = document.querySelector(
    '.search-box input:first-of-type'
);

const searchInput = document.querySelector(
    '.search-box input:last-of-type'
);

const searchIcon = document.querySelector('.search-icon');

const locationIcon = document.querySelector('.location-icon');


// ================================
// LOCATION FUNCTION
// ================================

locationIcon.addEventListener('click', function () {

    locationInput.value = "Khairpur";

    locationInput.focus();

});


// ================================
// SEARCH FUNCTION
// ================================

function searchRestaurant() {

    const location = locationInput.value.trim();

    const searchValue = searchInput.value.trim();

    if (location === "") {

        alert("Please enter your location!");

        locationInput.focus();

        return;

    }

    if (searchValue === "") {

        alert("Please enter restaurant, cuisine or dish!");

        searchInput.focus();

        return;

    }

    alert(
        "Searching for: " + searchValue +
        "\nLocation: " + location
    );

}


// Search Icon Click

searchIcon.addEventListener('click', searchRestaurant);


// Press Enter to Search

searchInput.addEventListener('keydown', function (event) {

    if (event.key === "Enter") {

        searchRestaurant();

    }

});

locationInput.addEventListener('keydown', function (event) {

    if (event.key === "Enter") {

        searchInput.focus();

    }

});


// ================================
// NAVIGATION LINKS
// ================================

const navLinks = document.querySelectorAll('nav ul li a');

navLinks.forEach(function (link) {

    link.addEventListener('click', function (event) {

        event.preventDefault();

        const pageName = link.textContent.trim();

        alert(pageName + " section clicked!");

    });

});


// ================================
// LOGO CLICK
// ================================

const logo = document.querySelector('.logo a');

logo.addEventListener('click', function (event) {

    event.preventDefault();

    locationInput.value = "";

    searchInput.value = "";

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});


// ================================
// WEBSITE LOADED
// ================================

window.addEventListener('load', function () {

    console.log("Welcome to Zomato Website!");

});
