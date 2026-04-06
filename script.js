function checkAnswer(answer){
const result = document.getElementById('result');

if (answer === "C") {
result.textContent = "Correct! ";
} else {
result.textContent = "Wrong :( ";
}
}