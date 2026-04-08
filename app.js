// Quiz State
let currentQuestionIndex = 0;
let score = 0;
let correctAnswers = 0;
let incorrectAnswers = 0;
let selectedAnswers = [];
let questions = [];

// Shuffle array function
function shuffleArray(array) {
    const shuffled = [...array];
    for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
}

// Initialize quiz
function initQuiz() {
    questions = shuffleArray(questionsData);
    currentQuestionIndex = 0;
    score = 0;
    correctAnswers = 0;
    incorrectAnswers = 0;
    selectedAnswers = [];
}

// Start quiz
function startQuiz() {
    initQuiz();
    document.getElementById('welcomeScreen').style.display = 'none';
    document.getElementById('quizContainer').style.display = 'block';
    loadQuestion();
    updateStats();
}

// Load current question
function loadQuestion() {
    const question = questions[currentQuestionIndex];
    const isMultiple = question.multipleAnswers || false;
    
    // Update question header
    document.getElementById('questionNumber').textContent = 
        `Questão ${currentQuestionIndex + 1} de ${questions.length}`;
    document.getElementById('questionType').textContent = 
        isMultiple ? 'Múltipla escolha' : 'Escolha única';
    
    // Update question text
    document.getElementById('questionText').textContent = question.question;
    
    // Update progress bar
    const progress = ((currentQuestionIndex) / questions.length) * 100;
    document.getElementById('progressFill').style.width = `${progress}%`;
    
    // Load options
    const optionsContainer = document.getElementById('optionsContainer');
    optionsContainer.innerHTML = '';
    
    question.options.forEach((option, index) => {
        const optionDiv = document.createElement('div');
        optionDiv.className = 'option';
        optionDiv.onclick = () => selectOption(index, isMultiple);
        
        const letter = String.fromCharCode(65 + index); // A, B, C, D...
        
        optionDiv.innerHTML = `
            <div class="option-letter">${letter}</div>
            <div class="option-text">${option}</div>
        `;
        
        optionsContainer.appendChild(optionDiv);
    });
    
    // Reset buttons and feedback
    document.getElementById('checkBtn').style.display = 'inline-flex';
    document.getElementById('nextBtn').style.display = 'none';
    document.getElementById('feedbackSection').style.display = 'none';
    
    selectedAnswers = [];
}

// Select option
function selectOption(index, isMultiple) {
    const options = document.querySelectorAll('.option');
    
    if (isMultiple) {
        // Multiple choice: toggle selection
        if (selectedAnswers.includes(index)) {
            selectedAnswers = selectedAnswers.filter(i => i !== index);
            options[index].classList.remove('selected');
        } else {
            selectedAnswers.push(index);
            options[index].classList.add('selected');
        }
    } else {
        // Single choice: replace selection
        options.forEach(opt => opt.classList.remove('selected'));
        options[index].classList.add('selected');
        selectedAnswers = [index];
    }
}

// Check answer
function checkAnswer() {
    if (selectedAnswers.length === 0) {
        alert('Por favor, selecione uma resposta!');
        return;
    }
    
    const question = questions[currentQuestionIndex];
    const correctIndices = Array.isArray(question.correct) ? question.correct : [question.correct];
    
    // Sort both arrays for comparison
    const sortedSelected = [...selectedAnswers].sort((a, b) => a - b);
    const sortedCorrect = [...correctIndices].sort((a, b) => a - b);
    
    // Check if answer is correct
    const isCorrect = JSON.stringify(sortedSelected) === JSON.stringify(sortedCorrect);
    
    // Update options styling
    const options = document.querySelectorAll('.option');
    options.forEach((opt, index) => {
        opt.classList.add('disabled');
        
        if (correctIndices.includes(index)) {
            opt.classList.add('correct');
        } else if (selectedAnswers.includes(index)) {
            opt.classList.add('incorrect');
        }
    });
    
    // Update score
    if (isCorrect) {
        correctAnswers++;
        score += 5; // 5 points per question
    } else {
        incorrectAnswers++;
    }
    
    // Show feedback
    showFeedback(isCorrect, question.explanation);
    
    // Update UI
    document.getElementById('checkBtn').style.display = 'none';
    document.getElementById('nextBtn').style.display = 'inline-flex';
    updateStats();
}

// Show feedback
function showFeedback(isCorrect, explanation) {
    const feedbackSection = document.getElementById('feedbackSection');
    const feedbackIcon = document.getElementById('feedbackIcon');
    const feedbackTitle = document.getElementById('feedbackTitle');
    const feedbackExplanation = document.getElementById('feedbackExplanation');
    
    feedbackSection.className = 'feedback';
    feedbackSection.classList.add(isCorrect ? 'correct' : 'incorrect');
    feedbackSection.style.display = 'block';
    
    feedbackIcon.innerHTML = isCorrect 
        ? '✓' 
        : '✗';
    
    feedbackTitle.textContent = isCorrect 
        ? 'Resposta Correta!' 
        : 'Resposta Incorreta';
    
    feedbackExplanation.textContent = explanation;
}

// Next question
function nextQuestion() {
    currentQuestionIndex++;
    
    if (currentQuestionIndex < questions.length) {
        loadQuestion();
    } else {
        showResults();
    }
}

// Update stats
function updateStats() {
    document.getElementById('progress').textContent = 
        `${currentQuestionIndex}/${questions.length}`;
    document.getElementById('correct').textContent = correctAnswers;
    document.getElementById('incorrect').textContent = incorrectAnswers;
}

// Show results
function showResults() {
    const percentage = Math.round((correctAnswers / questions.length) * 100);
    
    document.getElementById('quizContainer').style.display = 'none';
    document.getElementById('resultsScreen').style.display = 'flex';
    
    // Update results
    document.getElementById('finalScore').textContent = `${percentage}%`;
    document.getElementById('finalCorrect').textContent = correctAnswers;
    document.getElementById('finalIncorrect').textContent = incorrectAnswers;
    
    // Update percentages
    document.getElementById('correctPercent').textContent = `${percentage}%`;
    document.getElementById('incorrectPercent').textContent = `${100 - percentage}%`;
    
    // Update chart
    document.getElementById('correctBar').style.width = `${percentage}%`;
    
    // Update message
    let message = '';
    if (percentage >= 90) {
        message = 'Excelente! Você está pronto para o exame! 🎉';
    } else if (percentage >= 70) {
        message = 'Bom trabalho! Continue estudando para melhorar ainda mais. 👍';
    } else if (percentage >= 50) {
        message = 'Você está no caminho certo. Revise os tópicos e tente novamente. 📚';
    } else {
        message = 'Continue estudando. Revise o material e pratique mais. 💪';
    }
    
    document.getElementById('resultsMessage').textContent = message;
}

// Restart quiz
function restartQuiz() {
    document.getElementById('resultsScreen').style.display = 'none';
    document.getElementById('welcomeScreen').style.display = 'flex';
}

// Initialize on load
document.addEventListener('DOMContentLoaded', () => {
    console.log('CCNP ENCOR Quiz initialized');
    console.log(`Total questions loaded: ${questionsData.length}`);
});
