// ============================
// Restaurant Website JavaScript
// ============================

// Cart Count
let cartCount = 0;

// Add to Cart Function
function addCart(foodName) {

    cartCount++;

    document.getElementById("cart").textContent = cartCount;

    alert(foodName + " added to cart successfully!");
}

// ============================
// Search Function
// ============================

function searchFood() {

    const input = document
        .getElementById("search")
        .value
        .toLowerCase();

    const cards = document.querySelectorAll(".food-card");

    cards.forEach(card => {

        const title = card.querySelector("h3")
            .textContent
            .toLowerCase();

        if (title.includes(input)) {

            card.style.display = "block";

        } else {

            card.style.display = "none";

        }

    });

}

// ============================
// Category Filter
// ============================

function filterFood(category) {

    const cards = document.querySelectorAll(".food-card");

    cards.forEach(card => {

        const foodCategory = card.getAttribute("data-category");

        if (category === "all" || foodCategory === category) {

            card.style.display = "block";

        } else {

            card.style.display = "none";

        }

    });

}

// ============================
// Smooth Button Hover Effect
// ============================

const buttons = document.querySelectorAll("button");

buttons.forEach(button => {

    button.addEventListener("mouseenter", () => {

        button.style.transform = "scale(1.05)";

    });

    button.addEventListener("mouseleave", () => {

        button.style.transform = "scale(1)";

    });

});

// ============================
// Navbar Active Link
// ============================

const navLinks = document.querySelectorAll("nav a");

navLinks.forEach(link => {

    link.addEventListener("click", function () {

        navLinks.forEach(item => item.classList.remove("active"));

        this.classList.add("active");

    });

});

// ============================
// Welcome Message
// ============================

window.addEventListener("load", () => {

    console.log("🍽️ Welcome to Food Restaurant!");

});

// ============================
// Scroll Animation
// ============================

const cards = document.querySelectorAll(".food-card");

const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.style.opacity = "1";
            entry.target.style.transform = "translateY(0)";

        }

    });

}, {
    threshold: 0.2
});

cards.forEach(card => {

    card.style.opacity = "0";
    card.style.transform = "translateY(50px)";
    card.style.transition = "0.6s";

    observer.observe(card);

});

// ============================
// Scroll To Top Button
// ============================

// Create Button
const topButton = document.createElement("button");

topButton.innerHTML = "↑";

topButton.id = "topBtn";

document.body.appendChild(topButton);

// Style
topButton.style.position = "fixed";
topButton.style.right = "20px";
topButton.style.bottom = "20px";
topButton.style.width = "50px";
topButton.style.height = "50px";
topButton.style.border = "none";
topButton.style.borderRadius = "50%";
topButton.style.background = "#ff5722";
topButton.style.color = "#fff";
topButton.style.fontSize = "20px";
topButton.style.cursor = "pointer";
topButton.style.display = "none";
topButton.style.boxShadow = "0 5px 15px rgba(0,0,0,.3)";
topButton.style.zIndex = "999";

// Show Button

window.addEventListener("scroll", () => {

    if (window.scrollY > 300) {

        topButton.style.display = "block";

    } else {

        topButton.style.display = "none";

    }

});

// Scroll Top

topButton.addEventListener("click", () => {

    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

});