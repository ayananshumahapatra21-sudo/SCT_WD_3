# Interactive Quiz Game Application

A premium, responsive, and highly interactive web-based multiple-choice quiz application. Challenge yourself with fundamental and advanced concepts in modern web development including HTML5, CSS3, and JavaScript (ES6+).

---

## 🌟 Key Features

* **Multiple Question Formats:**
  1. **Single Choice:** Standard radio-option list. Evaluates instantly on choice.
  2. **Multi-Select:** Checkbox list allowing multiple answers. Submits with a custom validator button.
  3. **Fill-in-the-Blanks:** Text input field evaluating case-insensitive strings.
* **Animated Ring Timer:** Dynamic SVG countdown timer (20s) per question. Transforms to warning red at 5 seconds and auto-submits/marks wrong when time expires.
* **Navigation Controls:** Supports backward and forward navigation between questions to review choices, and a quick "Skip" function.
* **Dynamic Audio Synthesis:** Features live, synthesized audio feedback (correct ding, wrong buzz, clicks, victory fanfare) utilizing the browser's native **Web Audio API**—no static audio assets required.
* **Visual Confetti Celebration:** Renders interactive, high-performance confetti particles on a `<canvas>` element when scoring a passing grade (70%+).
* **Detailed Results Dashboard:** 
  * Circular score meter indicating percentage.
  * Performance stats (Accuracy, Questions Solved, Total Time, Custom Developer Badge Rank).
  * In-depth Review list matching your selected answers against correct options, accompanied by deep-dive technical explanations for every question.
* **Ultra-Modern Glassmorphic UI:** Features deep navy backgrounds, glowing neon borders, subtle floating ambient particles, smooth animations, and a fully responsive design adapting to mobile, tablet, and desktop views.

---

## 📂 Project Structure

```text
SCT_WD_3/
├── index.html       # Semantically structured HTML layout with multi-screen cards
├── style.css        # Responsive stylesheet featuring variables, glassmorphism, & keyframe animations
├── script.js        # Core Javascript app engine, timer loop, synth sound engine, and canvas confetti
└── README.md        # Comprehensive documentation file
```

---

## 🚀 How to Run

1. Clone or download this project directory.
2. Open `index.html` directly in any modern web browser (Chrome, Edge, Firefox, Safari).
3. No server or compilation steps are needed. It runs fully client-side out of the box!

---

## 🛠️ Technologies Used

* **HTML5:** Semantic architecture.
* **CSS3:** Custom properties (CSS variables), grid/flex layouts, transition effects, keyframe animations, glassmorphism.
* **JavaScript:** Modern ES6+ syntax, Web Audio API, HTML5 Canvas API.
