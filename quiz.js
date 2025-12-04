// quiz.js

// 1. Function Declaration
function checkAnswer() {
  // 2. Identify the Correct Answer
  const correctAnswer = "4";

  // 3. Retrieve the User's Answer
  const selectedRadio = document.querySelector('input[name="quiz"]:checked');

  // Check if a radio button is selected
  if (!selectedRadio) {
    // If no answer is selected, show an error message
    document.getElementById("feedback").textContent =
      "Please select an answer before submitting!";
    document.getElementById("feedback").style.color = "#dc3545"; // Red color for error
    return; // Exit the function early
  }

  const userAnswer = selectedRadio.value;

  // 4. Compare the User's Answer with the Correct Answer
  if (userAnswer === correctAnswer) {
    document.getElementById("feedback").textContent = "Correct! Well done.";
    document.getElementById("feedback").style.color = "#28a745"; // Green color for success
  } else {
    document.getElementById("feedback").textContent =
      "That's incorrect. Try again!";
    document.getElementById("feedback").style.color = "#dc3545"; // Red color for error
  }
}

// 5. Add an Event Listener to the Submit Button
document.getElementById("submit-answer").addEventListener("click", checkAnswer);
