const quizQuestions = [
  {
    id: 1,
    question: "What does HTML stand for?",
    options: [
      "Hi Thierry More Laugh!",
      "How To move Left",
      "Ho Theary Missed the Laundry !",
      "Hypertext Markup Language"
    ],
    correctAnswer: 3
  },
  {
    id: 2,
    question: "What does CSS stand for?",
    options: [
      "Ciao and Super Start",
      "O So Sa",
      "Cascading Style Sheets",
      "(don't know)"
    ],
    correctAnswer: 2
  },
  {
    id: 3,
    question: "What does JS stand for?",
    options: [
      "Java Source",
      "JavaScript",
      "Just Script",
      "Java Style"
    ],
    correctAnswer: 1
  }
];

let currentQuestion = 0;
let userAnswers = Array(quizQuestions.length).fill(null);
let score = 0;

function updateQuestion() {
  const question = quizQuestions[currentQuestion];
  document.getElementById('question-text').textContent = question.question;
  document.getElementById('current-question').textContent = currentQuestion + 1;
  document.getElementById('total-questions').textContent = quizQuestions.length;

  const optionsContainer = document.getElementById('options-container');
  optionsContainer.innerHTML = '';

  question.options.forEach((option, index) => {
    const optionDiv = document.createElement('div');
    optionDiv.className = `quiz-option p-4 border-2 border-gray-200 rounded-lg cursor-pointer transition-all duration-200 ${userAnswers[currentQuestion] === index ? 'selected' : ''
      }`;

    optionDiv.innerHTML = `
          <div class="flex items-center">
            <div class="w-6 h-6 rounded-full border-2 border-gray-400 flex items-center justify-center mr-3">
              ${userAnswers[currentQuestion] === index ?
        '<div class="w-3 h-3 rounded-full bg-blue-600"></div>' : ''}
            </div>
            <span class="text-lg">${option}</span>
          </div>
        `;

    optionDiv.addEventListener('click', () => selectOption(index));
    optionsContainer.appendChild(optionDiv);
  });

  document.getElementById('prev-btn').classList.toggle('hidden', currentQuestion === 0);
  document.getElementById('next-btn').classList.toggle('hidden', currentQuestion === quizQuestions.length - 1);
  document.getElementById('submit-btn').classList.toggle('hidden', currentQuestion !== quizQuestions.length - 1);
}

function selectOption(index) {
  userAnswers[currentQuestion] = index;
  updateQuestion();
}

function updateStats() {
  score = userAnswers.reduce((total, answer, index) => {
    return answer === quizQuestions[index].correctAnswer ? total + 1 : total;
  }, 0);
  document.getElementById('score').textContent = score;
}

function submitQuiz() {
  updateStats();
  const totalQuestions = quizQuestions.length;
  const percentage = (score / totalQuestions) * 100;
  document.getElementById('final-score').textContent = `${score}/${totalQuestions}`;

  let message = '';
  if (percentage >= 80) message = 'Excellent work! 🎉';
  else if (percentage >= 60) message = 'Good job! 👍';
  else if (percentage >= 30) message = 'Not bad! Keep learning. 💪';
  else message = 'Keep practicing! You\'ll improve. 📚';

  document.getElementById('result-message').textContent = message;
  document.getElementById('results-modal').classList.remove('hidden');
}

document.addEventListener('DOMContentLoaded', function () {
  updateQuestion();
  updateStats();

  document.getElementById('prev-btn').addEventListener('click', () => {
    if (currentQuestion > 0) {
      currentQuestion--;
      updateQuestion();
    }
  });

  document.getElementById('next-btn').addEventListener('click', () => {
    if (currentQuestion < quizQuestions.length - 1) {
      currentQuestion++;
      updateQuestion();
    }
  });

  document.getElementById('submit-btn').addEventListener('click', submitQuiz);

  document.getElementById('retry-btn').addEventListener('click', () => {
    currentQuestion = 0;
    userAnswers = Array(quizQuestions.length).fill(null);
    score = 0;
    updateQuestion();
    updateStats();
    document.getElementById('results-modal').classList.add('hidden');
  });

  document.getElementById('home-btn').addEventListener('click', () => {
    window.location.href = 'index.html';
  });
});