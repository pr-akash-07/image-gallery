# Beginner-Friendly Responsive Image Gallery

Welcome to the **Beginner-Friendly Image Gallery** project! This is a simple, responsive, and beautiful image gallery built from scratch using only pure **HTML5**, **CSS3**, and **Vanilla JavaScript**. 

This project is specifically designed for front-end learners to explore core web development concepts, including semantic HTML structure, CSS Grid, media queries, DOM manipulation, and event handling.

---

## 🚀 Features

1. **Responsive Grid Layout**: Displays images inside a clean, modern card system that adjusts automatically from desktop screens to tablets and mobile devices.
2. **Category Filter**: Buttons to filter images by categories (All, Nature, Animals, Cities).
3. **Live Search**: A text search box that filters images by their titles or categories in real-time.
4. **Interactive Lightbox Modal**: Click any image to view it in an enlarged popup view with a dark backdrop overlay.
5. **Keyboard & Arrow Navigation**:
   - Use the **Next** (`>`) and **Previous** (`<`) buttons in the lightbox.
   - Use the **Left Arrow** ($\leftarrow$) and **Right Arrow** ($\rightarrow$) keys on your keyboard to navigate images.
   - Press the **Escape** (`Esc`) key to close the lightbox modal.
6. **Smooth Transitions**: Subtle hover transitions on buttons and image cards (zoom-in, shadow lifts) for a high-quality feel.

---

## 📁 Folder Structure

Here is how the project files are organized:

```text
image-gallery/
├── index.html          # Core structure of the page (Header, Grid, Lightbox Modal)
├── css/
│   └── style.css       # Layout styles, CSS variables, Grid system, Media queries, Transitions
├── js/
│   └── script.js       # Image database array, search/filter logic, lightbox handlers
├── images/             # Folder containing the gallery image assets
│   ├── nature_1.png
│   ├── nature_2.png
│   ├── nature_3.png
│   ├── nature_4.png
│   ├── animal_1.png
│   ├── animal_2.png
│   ├── animal_3.png
│   ├── animal_4.png
│   ├── city_1.png
│   ├── city_2.png
│   ├── city_3.png
│   └── city_4.png
└── README.md           # Setup, instructions, and learning guide
```

---

## 💻 How to Run the Project

Since this project uses only standard front-end technologies (no frameworks or compilation steps), you can run it instantly using any of the following methods:

### Method 1: Open Directly in Browser (Easiest)
1. Navigate to the `image-gallery/` folder on your computer.
2. Double-click `index.html` (or right-click and choose **Open With** followed by your favorite web browser like Chrome, Edge, Safari, or Firefox).

### Method 2: Live Server Extension (Recommended for Development)
If you are using **Visual Studio Code**:
1. Install the **Live Server** extension by Ritwick Dey.
2. Open the `image-gallery` folder in VS Code.
3. Click the **Go Live** button at the bottom-right corner of the window. This will host the website on a local server (`http://127.0.0.1:5500`) and automatically reload the page when you save code changes.

### Method 3: Simple Python Server
If you have Python installed, open your terminal/command prompt in the `image-gallery/` directory and run:
```bash
python -m http.server 8000
```
Then open your web browser and navigate to `http://localhost:8000`.

---

## 🎓 Learning Outcomes for Students

By studying and modifying this project, you will learn:

### 1. HTML5 Structure
- Organizing web contents with semantic elements (`<header>`, `<main>`, `<section>`, `<footer>`).
- Using accessibility attributes such as `aria-hidden` and roles for modals.
- Linking styles (`<link>`) and script files (`<script>`).

### 2. CSS Grid & Responsiveness
- Creating flexible grids using `grid-template-columns: repeat(auto-fill, minmax(280px, 1fr))`. This instructs the browser to compute columns dynamically without requiring rigid media queries.
- Defining a CSS design system using CSS Variables (`:root`).
- Creating hover scale and shadow transitions with `transition` and `transform`.
- Implementing CSS Media Queries (`@media`) to tweak element layouts on smaller mobile screens.

### 3. JavaScript DOM Manipulation & Event Handlers
- Storing layout data in an array of objects (`images`).
- Dynamically building HTML templates inside JavaScript loops using template literals (backticks).
- Querying DOM nodes using `document.getElementById` and `document.querySelectorAll`.
- Using `.addEventListener()` to listen for inputs, clicks, and keyboard button presses.
- Modifying styles programmatically using `element.classList.add()` and `element.classList.remove()`.
