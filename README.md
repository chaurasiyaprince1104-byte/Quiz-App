# JS Quiz App

A beginner-friendly multiple-choice quiz app built with **HTML, CSS and JavaScript**. It shows one question at a time, tracks your score, and displays the final result at the end.

## Demo

![Quiz App Screenshot](screenshot.png)

> Live link: add your GitHub Pages link here after deploying.

## Features

- 15 JavaScript multiple-choice questions
- Question number badge on every question
- Score tracking
- Final result screen ("Score: X / 15")
- Clean card design with a gradient background
- Responsive layout (works on mobile and desktop)
- Easy to add new questions

## Tech Stack

| Technology | Used for |
|---|---|
| HTML | Page structure |
| CSS | Styling and layout |
| JavaScript | Quiz logic and DOM updates |

## Project Structure

```
js-quiz-app/
├── index.html
├── style.css
├── app.js
└── README.md
```

## How to Run

1. Clone the repository:
   ```bash
   git clone https://github.com/chaurasiyaprince1104-byte/Quiz-App.git
   ```
2. Open the folder:
   ```bash
   cd js-quiz-app
   ```
3. Open `index.html` in your browser (or use the Live Server extension in VS Code).

## How It Works

1. All questions are stored in a `questions` array of objects (`q`, `options`, `answer`).
2. `showQuestion()` displays the current question and creates a button for each option.
3. `checkAnswer()` compares the clicked option with the correct answer and updates the score.
4. After the last question, `finish()` shows the final score.

## Add Your Own Questions

Open `app.js` and add a new object to the `questions` array:

```javascript
{ q: "Your question here?", options: ["A", "B", "C"], answer: "B" }
```

The `answer` must match one of the options exactly.

## Concepts Practiced

- DOM manipulation (`getElementById`, `createElement`, `appendChild`)
- Events (`onclick`)
- Arrays and objects
- Functions and parameters
- `forEach` loop
- Conditions (`if / else`)

## Future Improvements

- [ ] Countdown timer for each question
- [ ] Show correct and wrong answer colors
- [ ] Restart button
- [ ] Shuffle questions
- [ ] Save high score using localStorage

## Author

**Prince Chaurasiya**
GitHub: [@TUMHARA-USERNAME](https://github.com/chaurasiyaprince1104-byte/Quiz-App.git)

## License

This project is free to use for learning purposes.
