// Questions data matching the image
    let questions = JSON.parse(localStorage.getItem('quizQuestions')) || [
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

    let editingQuestionId = null;

    function renderQuestionsList() {
      const questionsList = document.getElementById('questions-list');
      questionsList.innerHTML = '';

      if (questions.length === 0) {
        questionsList.innerHTML = `
          <div class="py-12 text-center">
            <div class="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg class="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4"></path>
              </svg>
            </div>
            <h3 class="text-lg font-medium text-gray-900 mb-2">No questions yet</h3>
            <p class="text-gray-600">Click "Add question" to create your first question!</p>
          </div>
        `;
        return;
      }

      questions.forEach((question, index) => {
        const questionItem = document.createElement('div');
        questionItem.className = 'question-item px-6 py-4 hover:bg-gray-50 transition duration-150';
        questionItem.innerHTML = `
          <div class="flex justify-between items-center">
            <div class="flex-1">
              <h4 class="text-lg font-medium text-gray-900">${question.question}</h4>
              <div class="flex items-center mt-1 space-x-4">
                <span class="text-sm text-gray-500">Correct answer: ${question.options[question.correctAnswer]}</span>
              </div>
            </div>
            <div class="flex space-x-2">
              <button class="edit-btn px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg transition duration-150" data-id="${question.id}">
                Edit
              </button>
              <button class="delete-btn px-4 py-2 bg-red-600 hover:bg-red-700 text-white font-medium rounded-lg transition duration-150" data-id="${question.id}">
                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path>
                </svg>
              </button>
            </div>
          </div>
        `;
        questionsList.appendChild(questionItem);
      });

      // Add event listeners
      document.querySelectorAll('.edit-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
          const questionId = parseInt(e.target.closest('button').dataset.id);
          editQuestion(questionId);
        });
      });

      document.querySelectorAll('.delete-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
          const questionId = parseInt(e.target.closest('button').dataset.id);
          deleteQuestion(questionId);
        });
      });
    }

    function initializeAnswerOptions() {
      const container = document.getElementById('answers-container');
      container.innerHTML = '';
      
      const answerLabels = ['A', 'B', 'C', 'D'];
      
      for (let i = 0; i < 4; i++) {
        const optionDiv = document.createElement('div');
        optionDiv.className = 'answer-option flex items-center space-x-3 p-3 border border-gray-300 rounded-lg bg-gray-50';
        optionDiv.innerHTML = `
          <input type="radio" name="correct-answer" value="${i}" id="correct-${i}" 
                 class="w-5 h-5 text-blue-600 focus:ring-blue-500" ${i === 3 ? 'checked' : ''}>
          <label for="correct-${i}" class="text-lg font-medium text-gray-700 w-8">${answerLabels[i]}</label>
          <input type="text" class="answer-input flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500" 
                 placeholder="Answer ${answerLabels[i]}" required>
        `;
        container.appendChild(optionDiv);
      }
    }

    function openModal(isEditing = false) {
      document.getElementById('modal-title').textContent = 
        isEditing ? 'Edit question' : 'Create new question';
      document.getElementById('question-modal').classList.remove('hidden');
    }

    function closeModal() {
      document.getElementById('question-modal').classList.add('hidden');
      document.getElementById('question-form').reset();
      editingQuestionId = null;
    }

    function editQuestion(id) {
      const question = questions.find(q => q.id === id);
      if (!question) return;

      editingQuestionId = id;
      document.getElementById('question-title').value = question.question;

      const answerInputs = document.querySelectorAll('.answer-input');
      const correctRadios = document.querySelectorAll('input[name="correct-answer"]');

      question.options.forEach((option, index) => {
        if (answerInputs[index]) {
          answerInputs[index].value = option;
        }
        if (correctRadios[index]) {
          correctRadios[index].checked = (index === question.correctAnswer);
        }
      });

      openModal(true);
    }

    function deleteQuestion(id) {
      if (confirm('Are you sure you want to delete this question?')) {
        questions = questions.filter(q => q.id !== id);
        saveQuestions();
        renderQuestionsList();
      }
    }

    function saveQuestions() {
      localStorage.setItem('quizQuestions', JSON.stringify(questions));
    }

    // Initialize
    document.addEventListener('DOMContentLoaded', function() {
      renderQuestionsList();
      initializeAnswerOptions();

      // Event Listeners
      document.getElementById('add-question-btn').addEventListener('click', () => {
        editingQuestionId = null;
        document.getElementById('question-form').reset();
        openModal(false);
      });

      document.getElementById('cancel-btn').addEventListener('click', closeModal);

      document.getElementById('question-form').addEventListener('submit', function(e) {
        e.preventDefault();

        const questionText = document.getElementById('question-title').value;
        const answerInputs = document.querySelectorAll('.answer-input');
        const correctRadios = document.querySelectorAll('input[name="correct-answer"]');

        const options = Array.from(answerInputs).map(input => input.value);
        const correctAnswer = Array.from(correctRadios).findIndex(radio => radio.checked);

        if (editingQuestionId) {
          // Update existing question
          const questionIndex = questions.findIndex(q => q.id === editingQuestionId);
          if (questionIndex !== -1) {
            questions[questionIndex] = {
              ...questions[questionIndex],
              question: questionText,
              options: options,
              correctAnswer: correctAnswer
            };
          }
        } else {
          // Add new question
          const newQuestion = {
            id: questions.length > 0 ? Math.max(...questions.map(q => q.id)) + 1 : 1,
            question: questionText,
            options: options,
            correctAnswer: correctAnswer
          };
          questions.push(newQuestion);
        }

        saveQuestions();
        renderQuestionsList();
        closeModal();
      });

      // Close modal when clicking outside
      document.getElementById('question-modal').addEventListener('click', function(e) {
        if (e.target === this) {
          closeModal();
        }
      });
    });