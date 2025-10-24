
let score = 0;                                 
const quizTitle = "JavaScript Fundamentals Quiz"; 
let isPlaying = true;                           

console.log(`Welcome to the ${quizTitle}!`);
console.log("Answer the following questions to test your JavaScript knowledge.\n");

do {
  score = 0;
  const wrongAnswers = []; 

  
  const questions = [
    {
      prompt: "1. What keyword is used to declare a variable that can change in JavaScript?",
      answer: "let"
    },
    {
      prompt: "2. Which function is used to print messages to the console?",
      answer: "console.log"
    },
    {
      prompt: "3. True or False: JavaScript is a case-sensitive language.",
      answer: "true"
    },
    {
      prompt: "4. What symbol is used for single-line comments?",
      answer: "//"
    },
    {
      prompt: "5. What data type is '42' (with quotes)?",
      answer: "string"
    },
    {
      prompt: "6. Which operator compares both value and data type?",
      answer: "==="
    },
    {
      prompt: "7. What keyword declares a constant variable?",
      answer: "const"
    }
  ];

  for (let i = 0; i < questions.length; i++) {
    let userAnswer = prompt(questions[i].prompt);

    if (userAnswer.toLowerCase() === questions[i].answer.toLowerCase()) {
      console.log("Correct!");
      score++;
    } else {
      console.log(`Incorrect. The correct answer is "${questions[i].answer}".`);
      wrongAnswers.push(questions[i].prompt);
    }
    console.log("--------------------");
  }

  console.log(`Quiz Completed!`);
  console.log(`Your score: ${score}/${questions.length}`);

  switch (true) {
    case score === questions.length:
      console.log("Perfect! You're a JavaScript master!");
      break;
    case score >= 5:
      console.log("Great job! You really know your stuff!");
      break;
    case score >= 3:
      console.log("Not bad, but you can do better next time!");
      break;
    default:
      console.log("Keep practicing! You'll get there!");
  }

  if (wrongAnswers.length > 0) {
    console.log("\nYou missed these questions:");
    for (let q of wrongAnswers) {
      console.log("- " + q);
    }
  }

  let playAgain = prompt("Do you want to retake the quiz? (yes/no)").toLowerCase();
  if (playAgain !== "yes") {
    isPlaying = false;
    console.log("Thanks for playing the JavaScript Fundamentals Quiz!");
  }

} while (isPlaying);
