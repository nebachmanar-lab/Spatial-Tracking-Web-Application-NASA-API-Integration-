Project Overview
This is a web application that explores NASA's open APIs to display astronomical data including the Astronomy Picture of the Day (APOD) gallery, near-Earth asteroids, and solar system bodies. The project consists of a Flask backend that proxies the Solar System API and a frontend with four interactive pages.

Repository Structure
text
├── app.py                 # Flask backend server
├── index.html             # Homepage with hero section
├── gallery.html           # APOD image gallery
├── asteroids.html         # Near-Earth asteroids page
├── page4.html             # Solar System bodies explorer
├── css/
│   └──Background.jpg
│   └──style.css          # Global styles and dark mode
└── js/
    └── main.js            # All frontend JavaScript logic
Backend Component
app.py is a Flask server that runs on port 5000. It exposes a single endpoint /bodies which fetches data from the Solar System API (https://api.le-systeme-solaire.net/rest/bodies/). The endpoint includes CORS support to allow the frontend JavaScript to make requests. An API key (d0fd0db5-cf89-4c8b-886c-4435875b7a77) is included in the Authorization header.

Frontend Pages
index.html is the landing page featuring a hero section with a background image, a title "Explore the Universe with NASA", and a call-to-action button linking to the gallery page. The navigation bar includes links to Home, Gallery, Asteroids, and Solar System pages.

gallery.html displays the Astronomy Picture of the Day (APOD) gallery. It loads 9 random NASA images using the APOD API endpoint https://api.nasa.gov/planetary/apod. Each image is displayed in a Bootstrap card with title and date. A search input allows filtering images by title or date. The NASA API key used is knccByKmcIFStzb6FPQrkRIXidBFQMzpIdu8aETC.

asteroids.html shows near-Earth objects for the current date. A "Load Today's Asteroids" button triggers a fetch to the NASA NeoWS (Near Earth Object Web Service) API at https://api.nasa.gov/neo/rest/v1/feed. The page displays each asteroid's name, estimated maximum diameter in meters, speed in kilometers per hour, and miss distance in kilometers. A bar chart using Chart.js visualises asteroid sizes.

page4.html displays solar system bodies including planets and moons. When the page loads, JavaScript fetches data from the local Flask backend. The frontend filters the response to show only objects where isPlanet is true or the English name contains "moon". Each body is displayed in a card showing gravity, mass (with value and exponent), density, and body type.

Shared Features
All pages share a consistent navigation bar with the brand name "NASA Explorer" and links to all four pages. A Dark/Light mode toggle button is present in every navbar. The theme preference is saved to localStorage and persists across page reloads. The default theme is light-mode, which toggles to dark-mode by adding a class to the body element.

Styling
css/style.css defines a space-themed design. The body uses a fixed background image (background.jpg) covering the full viewport. The navbar and footer have a semi-transparent black background with a blur effect (backdrop-filter: blur(5px)). Content boxes use semi-transparent dark backgrounds with rounded corners and shadows. Images scale slightly on hover. The primary button uses NASA blue (#0b3d91).

JavaScript Functions
main.js contains all client-side logic organised by page. The initializeTheme() function reads saved theme from localStorage. toggleDarkMode() switches between light and dark modes. loadAPOD() fetches 9 APOD images and renders them as cards. handleGallerySearch() filters gallery cards by title or date. loadAsteroids() fetches today's near-Earth objects, calls displayAsteroidList() to render cards, and drawAsteroidChart() to create a bar chart. loadSolarSystemBodies() fetches from the Flask backend and renders planet and moon cards.

APIs Used
The NASA APOD API provides astronomy images with metadata including title, date, and media type. The NASA NeoWS API provides near-Earth object data including estimated diameter, relative velocity, and miss distance. The Solar System API (le-systeme-solaire.net) provides celestial body data including gravity, mass, density, and body type. A local Flask proxy is used for the Solar System API to avoid CORS issues.

Installation and Usage
Install Flask and Flask-CORS with pip. Run the backend server using python app.py, which starts on port 5000. The frontend files can be served by any static web server or opened directly in a browser. For the Solar System page to work, the Flask backend must be running. The other pages (Home, Gallery, Asteroids) call NASA APIs directly and do not require the backend.

Dependencies
The frontend uses Bootstrap 5.3 for responsive layout and components, Chart.js for asteroid size visualisation, and vanilla JavaScript for all interactions. The backend requires Flask and Flask-CORS. No database is required.

