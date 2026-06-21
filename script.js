const startBtn = document.getElementById("startBtn");

const quizScreen = document.getElementById("quiz-screen");

const startScreen = document.getElementById("start-screen");

const question = document.getElementById("question");

const answerButtons = document.querySelectorAll(".answer-btn");

const nextBtn = document.getElementById("nextBtn");

const scoreDisplay = document.getElementById("score-display");

const questionNumber = document.getElementById("question-number");

const timer = document.getElementById("timer");

//State variables
let currentQuestion = 0;

let score = 0;

let timeLeft = 15;

let timerInterval;


//Start Timer Function
function startTimer() {

    clearInterval(timerInterval);

    timeLeft = 15;

    timer.textContent =
        "⏱️ " + timeLeft;

    timerInterval = setInterval(function() {

    timeLeft--;

    timer.textContent =
        "⏱️ " + timeLeft;

    if (timeLeft === 0) {

        clearInterval(timerInterval);

        answerButtons[
            questions[currentQuestion].correct
        ].classList.add("correct");

        answerButtons.forEach(function(button) {

            button.disabled = true;

        });

        nextBtn.style.display = "block";

    }

    }, 1000);

}

function showQuestion() {

    questionNumber.textContent =
        "Question " +
        (currentQuestion + 1) +
        " / " +
        questions.length;

    question.textContent =
        questions[currentQuestion].question;

    answerButtons.forEach(function(button, index) {

        button.textContent =
            questions[currentQuestion]
                .answers[index];
        
        button.classList.remove("correct");

        button.classList.remove("wrong");

        button.disabled = false;

    });

    nextBtn.style.display = "none";

    startTimer()

}





startBtn.addEventListener("click", function() {

    startScreen.style.display = "none";  /*start screen disappears*/

    startBtn.style.display = "none"; /*start quiz button disappears*/

    quizScreen.style.display = "block"; /*Only quiz screeen visible*/

    showQuestion();

});



answerButtons.forEach(function(button, index) {

    clearInterval(timerInterval);

    button.addEventListener("click", function() {

        if (index === questions[currentQuestion].correct) {

            button.classList.add("correct");

            score++;

            scoreDisplay.textContent =
                "Score: " + score;

        } else {

            button.classList.add("wrong");

            answerButtons[
                questions[currentQuestion].correct
            ].classList.add("correct");

        }

        

        answerButtons.forEach(function(button) {

            button.disabled = true;

        nextBtn.style.display = "block";

        });

    });

});

nextBtn.addEventListener("click", function() {

    currentQuestion++;

    if (currentQuestion < questions.length) {

        showQuestion();

    } 
    
    else {

        quizScreen.innerHTML =
            "<h2>Quiz Complete!</h2>" +
            "<p>Your Score: " +
            score +
            " / " +
            questions.length +
            "</p>" +
            '<button id="restartBtn">Play Again</button>';

    }

    const restartBtn = document.getElementById("restartBtn");

        restartBtn.addEventListener("click", function() {

            currentQuestion = 0;

            score = 0;

            location.reload();

        });

});

