// Quiz questions and answers
const quizQuestions = [
    { question: "Which planet is closest to the Sun?", answer: "mercury" },
    { question: "How many bits are there in 1 byte?", answer: "8" },
    { question: "Which company owns Android?", answer: "google" },
    { question: "What is the capital of Haryana?", answer: "chandigarh" },
    { question: "Which HTML tag is used for the biggest heading? (without < >)", answer: "h1" },
    { question: "What is the currency of Japan?", answer: "yen" }
];

// Main function to start the quiz
function runQuiz() {
    let score = 0;

    for (let i = 0; i < quizQuestions.length; i++) {
        let userAns = prompt("Q" + (i + 1) + ": " + quizQuestions[i].question);

        // If user clicks cancel
        if (userAns === null) {
            alert("Quiz cancelled!");
            return;
        }

        // Clean the input
        let cleanAns = userAns.toLowerCase().trim();

        // Check answer
        if (cleanAns === quizQuestions[i].answer) {
            alert("Correct answer!");
            score++;
        } else {
            alert("Wrong! The correct answer is: " + quizQuestions[i].answer);
        }
    }

    // Show final score
    alert("Quiz finished! Your score is " + score + " out of " + quizQuestions.length);

    if (score === quizQuestions.length) {
        alert("Awesome! You got all answers right.");
    } else if (score >= 4) {
        alert("Good job! Nice score.");
    } else {
        alert("Keep practicing, you can do better next time.");
    }
}

// Run the quiz
runQuiz();
