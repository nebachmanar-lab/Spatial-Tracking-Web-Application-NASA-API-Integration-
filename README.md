# NASA Space Explorer

A web application that displays astronomical data from NASA and the Solar System API: daily space images, near-Earth asteroids, planets and moons.

## Architecture

```text
Gallery and Asteroids pages  ->  NASA APIs
Solar System page            ->  Flask proxy (port 5000)  ->  Solar System API
```

## Pages

| Page | What it shows |
|---|---|
| `index.html` | Home page |
| `gallery.html` | 9 random Astronomy Pictures of the Day, searchable by title or date |
| `asteroids.html` | Today's near-Earth objects: size, speed, miss distance and a size chart |
| `page4.html` | Planets and moons: gravity, mass, density and body type |

A dark/light mode switch is available on every page and the choice is remembered.

## Tech stack

HTML, CSS, JavaScript, Bootstrap 5.3, Chart.js, Flask, Flask-CORS

## Installation

```bash
pip install flask flask-cors requests
```

Set your Solar System API key, then start the server (PowerShell):

```powershell
$env:SOL_API = "your_key"
python app.py
```

Open `index.html` in a browser. The gallery and asteroid pages use a NASA key set in `main.js` (`DEMO_KEY` works for light testing).

## Project structure

| File | Role |
|---|---|
| `app.py` | Flask proxy with the `/bodies` endpoint |
| `main.js` | Page logic and API calls |
| `style.css` | Styling and themes |
| `*.html` | The four pages |
