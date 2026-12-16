const questions = [
    { q: "Which keyword makes a constant?", options: ["var", "let", "const"], answer: "const" },
    { q: "Which adds an item to the end of an array?", options: ["push", "pop", "prepaid"], answer: "push" },
    { q: "Which symbol starts a single-line comment in JavaScript?", options: ["#", "//", "<!-- -->"], answer: "//" },
    { q: "Which method removes the last item of an array?", options: ["shift", "push", "pop"], answer: "pop" },
    { q: "What does typeof \"hello\" return?", options: ["string", "text", "word"], answer: "string" },
    { q: "Which keyword creates a function?", options: ["define", "function", "fun"], answer: "function" },
    { q: "Which line prints a message in the browser console?", options: ["print()", "echo()", "console.log()"], answer: "console.log()" },
    { q: 'What is the result of 5 + "5" in JavaScript?', options: ["10", "55", "Error"], answer: "55" },
    { q: "Which operator checks both value and type?", options: ["=", "==", "==="], answer: "===" },
    { q: "Which property gives the number of items in an array?", options: ["size", "length", "count"], answer: "length" },
    { q: "Which method finds an HTML element by its id?", options: ["getElementById", "getId", "selectId"], answer: "getElementById" },
    { q: "What is the index of the first item in an array?", options: ["1", "-1", "0"], answer: "0" },
    { q: "Which keyword creates a variable that can change later?", options: ["let", "const", "fixed"], answer: "let" },
    { q: "Which loop is used to repeat code?", options: ["if", "for", "switch"], answer: "for" },
    { q: "What does JSON.stringify() do?", options: ["Text to object", "Deletes an object", "Object to text"], answer: "Object to text" }
];

let current = 0;
let score = 0;

const questionEl = document.getElementById("question");
const optionsEl = document.getElementById("options");
const resultEl = document.getElementById("result");

function showQuestion() {
    questionEl.innerHTML = '<span class="num">' + (current + 1) + '</span>' + questions[current].q;
    optionsEl.innerHTML = "";
    questions[current].options.forEach(function (text) {
        const btn = document.createElement("button");
        btn.textContent = text;
        btn.onclick = function () {
            checkAnswer(text);
        };
        optionsEl.appendChild(btn);
    });
}

function checkAnswer(chosen) {
    if (chosen === questions[current].answer) {
        score = score + 1;
    }
    current = current + 1;
    if (current < questions.length) {
        showQuestion();
    } else {
        finish();
    }
}

function finish() {
    questionEl.textContent = "Quiz finished";
    optionsEl.innerHTML = "";
    resultEl.textContent = "Score: " + score + " / " + questions.length;
}

showQuestion();