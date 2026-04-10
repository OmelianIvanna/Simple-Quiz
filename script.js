const questions = [
    {
        question: "What's the capital of Ukraine?",
        answers: ['Poltava', 'Lviv', 'Kyiv'],
        answer: 'C'
    },
    {
        question: "What's the capital of France?",
        answers: ['Marseille', 'Lyon', 'Paris'],
        answer: 'C'
    }, 
    {
        question: "What's the capital of Germany?",
        answers: ['Hamburg','Berlin', 'Munich'],
        answer: 'B'
    }
];

const question = document.getElementById('question');
const buttons = document.querySelectorAll('button');
function checkAnswer(answer) {
    const result = document.getElementById('result');
    const correctAnswer =questions[currentQuestion].answer;
    if (answer === correctAnswer) {
        score++;
        result.textContent = 'Correct!';
    } else {
        result.textContent = 'Wrong! Try again.';
    }
    currentQuestion++;
    if (currentQuestion < questions.length) {
        loadQuestion();
    } else {
        result.textContent += 'Quiz completed! Your score is ' + score + '/' + questions.length;
    }
}

let currentQuestion = 0;

let score = 0;
function loadQuestion() {
    const q = questions[currentQuestion];
    question.textContent = q.question;
    buttons[0].textContent = q.answers[0];
    buttons[1].textContent = q.answers[1];
    buttons[2].textContent = q.answers[2];
}
 loadQuestion(); 


