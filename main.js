// ===========================================
// GLOBAL CONFIG
// ===========================================

const API_KEY = "knccByKmcIFStzb6FPQrkRIXidBFQMzpIdu8aETC";

// Query Selectors
const darkBtn = document.getElementById("darkModeBtn");
const galleryContainer = document.getElementById("galleryContainer");
const searchInput = document.getElementById("searchInput");
const loadBtn = document.getElementById("loadDataBtn");
const roverSelect = document.getElementById("roverSelect");

// Chart Variables
let cameraChart, distributionChart;

// ===========================================
// 1. DARK MODE PERSISTENCE
// ===========================================

function initializeTheme() {
    const savedTheme = localStorage.getItem("theme");
    if (savedTheme === "dark-mode") {
        document.body.classList.add("dark-mode");
    }
}

function toggleDarkMode() {
    document.body.classList.toggle("dark-mode");
    const mode = document.body.classList.contains("dark-mode") ? "dark-mode" : "light-mode";
    localStorage.setItem("theme", mode);
}

if (darkBtn) {
    initializeTheme();
    darkBtn.addEventListener("click", toggleDarkMode);
}

// ===========================================
// 2. APOD GALLERY (Page 2: Gallery)
// ===========================================

function createAPODCard(item) {
    if (item.media_type !== "image") return "";
    return `
        <div class="col apod-card" data-title="${item.title}" data-date="${item.date}">
            <div class="card h-100 bg-dark border-secondary">
                <img src="${item.url}" class="card-img-top img-fluid" alt="${item.title}">
                <div class="card-body">
                    <h5 class="card-title">${item.title}</h5>
                    <p class="card-text small text-muted">${item.date}</p>
                </div>
            </div>
        </div>
    `;
}

async function loadAPOD() {
    if (!galleryContainer) return;

    galleryContainer.innerHTML = `
        <div class="text-center w-100">
            <div class="spinner-border text-primary"></div>
            <p>Loading NASA images...</p>
        </div>
    `;

    try {
        const res = await fetch(
            `https://api.nasa.gov/planetary/apod?api_key=${API_KEY}&count=9`
        );
        const data = await res.json();

        galleryContainer.innerHTML = data.map(createAPODCard).join("");

        if (searchInput) searchInput.addEventListener("keyup", handleGallerySearch);
    } catch (error) {
        galleryContainer.innerHTML = `
            <div class="alert alert-danger">Failed to load images.</div>
        `;
    }
}

if (galleryContainer) loadAPOD();

function handleGallerySearch() {
    const value = searchInput.value.toLowerCase();
    document.querySelectorAll(".apod-card").forEach(card => {
        const title = card.dataset.title.toLowerCase();
        const date = card.dataset.date.toLowerCase();
        card.style.display =
            title.includes(value) || date.includes(value) ? "block" : "none";
    });
}

// ======================= ASTEROIDS PAGE ========================= //

const loadAsteroidsBtn = document.getElementById("loadAsteroids");

if (loadAsteroidsBtn) {
    loadAsteroidsBtn.addEventListener("click", loadAsteroids);
}

async function loadAsteroids() {
    const today = new Date().toISOString().split("T")[0];

    const url = `https://api.nasa.gov/neo/rest/v1/feed?start_date=${today}&end_date=${today}&api_key=${API_KEY}`;

    try {
        const res = await fetch(url);
        const data = await res.json();

        const asteroids = data.near_earth_objects[today];

        displayAsteroidList(asteroids);
        drawAsteroidChart(asteroids);

    } catch (error) {
        console.log("Error loading asteroids:", error);
    }
}

function displayAsteroidList(asteroids) {
    const container = document.getElementById("asteroidList");
    container.innerHTML = "";

    asteroids.forEach(a => {
        const name = a.name;
        const size = a.estimated_diameter.meters.estimated_diameter_max.toFixed(2);
        const speed = parseFloat(a.close_approach_data[0].relative_velocity.kilometers_per_hour).toFixed(0);
        const distance = parseFloat(a.close_approach_data[0].miss_distance.kilometers).toFixed(0);

        container.innerHTML += `
            <div class="col-md-4 mb-4">
                <div class="card h-100 bg-dark text-light p-3">
                    <h5>${name}</h5>
                    <p>Size: ${size} m</p>
                    <p>Speed: ${speed} km/h</p>
                    <p>Miss Distance: ${distance} km</p>
                </div>
            </div>
        `;
    });
}

function drawAsteroidChart(asteroids) {
    const ctx = document.getElementById("asteroidChart");

    const labels = asteroids.map(a => a.name);
    const sizes = asteroids.map(a => a.estimated_diameter.meters.estimated_diameter_max);

    new Chart(ctx, {
        type: 'bar',
        data: {
            labels: labels,
            datasets: [{
                label: 'Asteroid Size (meters)',
                data: sizes
            }]
        }
    });
}
// ===========================================
// 5. PAGE 4 – SOLAR SYSTEM (via Flask)
// ===========================================
async function loadSolarSystemBodies() {
    const container = document.getElementById("bodies-container");
    if (!container) return;

    container.innerHTML = `
        <div class="text-center w-100">
            <div class="spinner-border text-primary" role="status"></div>
            <p>Loading solar system data...</p>
        </div>
    `;

    try {
        // Fetch from local Flask backend
        const res = await fetch("http://127.0.0.1:5000/bodies");
        const data = await res.json();

        // Filter planets + moons
        const bodies = data.bodies.filter(b =>
            b.isPlanet === true || b.englishName.toLowerCase().includes("moon")
        );

        container.innerHTML = ""; // clear spinner

        bodies.forEach(b => {
            const card = document.createElement("div");
            card.className = "col-md-4 mb-4";

            card.innerHTML = `
                <div class="card h-100 shadow-sm p-3">
                    <h4 class="card-title">${b.englishName}</h4>
                    <p class="mb-1"><strong>Gravity:</strong> ${b.gravity || "N/A"} m/s²</p>
                    <p class="mb-1"><strong>Mass:</strong> ${b.mass?.massValue || "?"} ×10^${b.mass?.massExponent || "?"} kg</p>
                    <p class="mb-1"><strong>Density:</strong> ${b.density || "N/A"}</p>
                    <p class="mb-1"><strong>Type:</strong> ${b.bodyType}</p>
                </div>
            `;

            container.appendChild(card);
        });
    } catch (err) {
        console.error("Error loading solar system data:", err);
        container.innerHTML = `<div class="alert alert-danger w-100">Failed to load solar system data.</div>`;
    }
}

// Initialize when page loads
document.addEventListener("DOMContentLoaded", () => {
    if (window.location.pathname.includes("page4")) {
        loadSolarSystemBodies();
    }
});
