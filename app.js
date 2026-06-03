// Quiz State Variables
let currentQuestionIndex = 0;
let answers = new Array(questions.length).fill(null); // stores user's chosen options (0-3)
let score = 0;
let quizFinished = false;

// DOM Elements
const sidebar = document.getElementById('sidebar');
const sidebarBackdrop = document.getElementById('sidebarBackdrop');
const mobileNavToggle = document.getElementById('mobileNavToggle');
const questionGrid = document.getElementById('questionGrid');

const mainHeader = document.getElementById('mainHeader');
const progressLabel = document.getElementById('progressLabel');
const progressFill = document.getElementById('progressFill');

const quizCard = document.getElementById('quizCard');
const questionMeta = document.getElementById('questionMeta');
const questionText = document.getElementById('questionText');
const optionsContainer = document.getElementById('optionsContainer');
const explanationPanel = document.getElementById('explanationPanel');
const explanationText = document.getElementById('explanationText');
const codePanel = document.getElementById('codePanel');
const codeDisplay = document.getElementById('codeDisplay');

const quizControls = document.getElementById('quizControls');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const finishBtn = document.getElementById('finishBtn');

const summaryContainer = document.getElementById('summaryContainer');
const summaryPercent = document.getElementById('summaryPercent');
const summaryFraction = document.getElementById('summaryFraction');
const summaryTitle = document.getElementById('summaryTitle');
const summarySubtitle = document.getElementById('summarySubtitle');
const summaryCorrect = document.getElementById('summaryCorrect');
const summaryIncorrect = document.getElementById('summaryIncorrect');
const summarySkipped = document.getElementById('summarySkipped');
const reviewBtn = document.getElementById('reviewBtn');
const restartBtn = document.getElementById('restartBtn');

const sidebarCorrect = document.getElementById('sidebarCorrect');
const sidebarIncorrect = document.getElementById('sidebarIncorrect');
const sidebarRemaining = document.getElementById('sidebarRemaining');

// Initialize App
function initQuiz() {
  currentQuestionIndex = 0;
  answers = new Array(questions.length).fill(null);
  score = 0;
  quizFinished = false;

  // Reset UI Panels
  quizCard.style.display = 'flex';
  quizControls.style.display = 'flex';
  mainHeader.style.display = 'flex';
  summaryContainer.style.display = 'none';

  // Generate Question Grid Buttons
  generateQuestionGrid();
  
  // Load First Question
  loadQuestion(0);
  
  // Update overall progress indicators
  updateProgress();
}

// Generate the sidebar navigation grid of 52 buttons
function generateQuestionGrid() {
  questionGrid.innerHTML = '';
  for (let i = 0; i < questions.length; i++) {
    const btn = document.createElement('button');
    btn.className = 'grid-btn';
    btn.id = `grid-btn-${i}`;
    btn.textContent = i + 1;
    
    // Add Click listener to jump to question
    btn.addEventListener('click', () => {
      loadQuestion(i);
      closeMobileSidebar();
    });
    
    questionGrid.appendChild(btn);
  }
}

// Utility to format Markdown-like structures (code blocks, inline code, line breaks)
function formatMarkdown(text) {
  if (!text) return "";
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/```json([\s\S]+?)```/g, '<pre class="inline-code-block"><code class="language-json">$1</code></pre>')
    .replace(/```xml([\s\S]+?)```/g, '<pre class="inline-code-block"><code class="language-xml">$1</code></pre>')
    .replace(/```text([\s\S]+?)```/g, '<pre class="inline-code-block"><code class="language-text">$1</code></pre>')
    .replace(/```([\s\S]+?)```/g, '<pre class="inline-code-block"><code>$1</code></pre>')
    .replace(/`([^`]+)`/g, '<code class="inline-code">$1</code>')
    .replace(/\n/g, '<br>');
}

// Load Question at specified index
function loadQuestion(index) {
  currentQuestionIndex = index;
  const q = questions[index];
  
  // Update grid active status
  document.querySelectorAll('.grid-btn').forEach((btn, idx) => {
    btn.classList.remove('current');
    if (idx === currentQuestionIndex) {
      btn.classList.add('current');
      // Scroll active question button into view smoothly inside the sidebar
      btn.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  });

  // Update Meta and Text
  questionMeta.textContent = `Question ${index + 1} of ${questions.length}`;
  questionText.innerHTML = formatMarkdown(q.question);

  // Clear options container
  optionsContainer.innerHTML = '';
  explanationPanel.style.display = 'none';

  // Handle optional reference code display (Split Screen)
  if (q.code) {
    codeDisplay.textContent = q.code;
    codePanel.style.display = 'flex';
    quizCard.classList.remove('no-code');
  } else {
    codePanel.style.display = 'none';
    quizCard.classList.add('no-code');
  }

  // Load options
  q.options.forEach((optText, optIdx) => {
    const btn = document.createElement('button');
    btn.className = 'option-btn';
    
    // Create choice letter badge (A, B, C, D)
    const badge = document.createElement('span');
    badge.className = 'option-badge';
    badge.textContent = String.fromCharCode(65 + optIdx); // A, B, C, D...
    
    const textSpan = document.createElement('span');
    textSpan.className = 'option-text-span';
    textSpan.innerHTML = formatMarkdown(optText);
    
    btn.appendChild(badge);
    btn.appendChild(textSpan);

    // If already answered, apply styling depending on answer
    const savedAnswer = answers[index];
    if (savedAnswer !== null) {
      btn.disabled = true;
      if (optIdx === q.answer) {
        // Highlight correct answer in green
        btn.classList.add('reveal-correct');
        if (optIdx === savedAnswer) {
          btn.classList.remove('reveal-correct');
          btn.classList.add('selected-correct');
        }
      } else if (optIdx === savedAnswer) {
        // User answered incorrectly, highlight selection in red
        btn.classList.add('selected-incorrect');
      }
    } else {
      // Add Event Listener for answering
      btn.addEventListener('click', () => selectOption(optIdx));
    }
    
    optionsContainer.appendChild(btn);
  });

  // If already answered, show explanation panel
  const savedAnswer = answers[index];
  if (savedAnswer !== null) {
    const correctIdx = q.answer;
    const isCorrect = savedAnswer === correctIdx;
    explanationText.innerHTML = isCorrect 
      ? `<span style="color:var(--success); font-weight:700;"><i class="fa-solid fa-circle-check"></i> Correct!</span> The correct answer is <strong>Option ${String.fromCharCode(65 + correctIdx)}</strong>: "${q.options[correctIdx]}".`
      : `<span style="color:var(--danger); font-weight:700;"><i class="fa-solid fa-circle-xmark"></i> Incorrect.</span> The correct answer is <strong>Option ${String.fromCharCode(65 + correctIdx)}</strong>: "${q.options[correctIdx]}".`;
    explanationPanel.style.display = 'block';
  }

  // Handle Controls State
  prevBtn.disabled = index === 0;
  
  // If we are on the last question
  if (index === questions.length - 1) {
    nextBtn.style.display = 'none';
    finishBtn.style.display = 'block';
  } else {
    nextBtn.style.display = 'flex';
    finishBtn.style.display = 'none';
  }
}

// Select/Answer an Option
function selectOption(selectedIdx) {
  const q = questions[currentQuestionIndex];
  answers[currentQuestionIndex] = selectedIdx;
  
  // Disable all options immediately to freeze input
  const btns = optionsContainer.querySelectorAll('.option-btn');
  btns.forEach(btn => btn.disabled = true);
  
  const correctIdx = q.answer;
  const isCorrect = selectedIdx === correctIdx;
  
  // Highlight buttons with animation
  btns.forEach((btn, idx) => {
    if (idx === correctIdx) {
      btn.classList.add(isCorrect ? 'selected-correct' : 'reveal-correct');
    } else if (idx === selectedIdx) {
      btn.classList.add('selected-incorrect');
    }
  });

  // Update Score
  if (isCorrect) {
    score++;
  }

  // Update Grid status color
  const gridBtn = document.getElementById(`grid-btn-${currentQuestionIndex}`);
  if (gridBtn) {
    gridBtn.classList.remove('current');
    gridBtn.classList.add(isCorrect ? 'correct' : 'incorrect');
  }

  // Show explanation (if available/required, let's display standard message with answers)
  explanationText.innerHTML = isCorrect 
    ? `<span style="color:var(--success); font-weight:700;"><i class="fa-solid fa-circle-check"></i> Correct!</span> The correct answer is <strong>Option ${String.fromCharCode(65 + correctIdx)}</strong>: "${q.options[correctIdx]}".`
    : `<span style="color:var(--danger); font-weight:700;"><i class="fa-solid fa-circle-xmark"></i> Incorrect.</span> The correct answer is <strong>Option ${String.fromCharCode(65 + correctIdx)}</strong>: "${q.options[correctIdx]}".`;
  explanationPanel.style.display = 'block';

  // Update counts
  updateProgress();
}

// Update statistics and progress bar
function updateProgress() {
  let answeredCount = 0;
  let correctCount = 0;
  let incorrectCount = 0;

  answers.forEach((ans, idx) => {
    if (ans !== null) {
      answeredCount++;
      if (ans === questions[idx].answer) {
        correctCount++;
      } else {
        incorrectCount++;
      }
    }
  });

  const remaining = questions.length - answeredCount;

  // Update sidebar live stats
  sidebarCorrect.textContent = correctCount;
  sidebarIncorrect.textContent = incorrectCount;
  sidebarRemaining.textContent = remaining;

  // Update progress bar
  const percent = Math.round((answeredCount / questions.length) * 100);
  progressLabel.textContent = `${answeredCount}/${questions.length} (${percent}%)`;
  progressFill.style.width = `${percent}%`;

  // Update classes for grid buttons in case they were clicked directly
  answers.forEach((ans, idx) => {
    const gridBtn = document.getElementById(`grid-btn-${idx}`);
    if (gridBtn) {
      gridBtn.classList.remove('correct', 'incorrect');
      if (ans !== null) {
        const isCorrect = ans === questions[idx].answer;
        gridBtn.classList.add(isCorrect ? 'correct' : 'incorrect');
      }
    }
  });
}

// Show Quiz Summary Dashboard
function finishQuiz() {
  quizFinished = true;
  
  // Hide standard elements
  quizCard.style.display = 'none';
  quizControls.style.display = 'none';
  mainHeader.style.display = 'none';

  // Calculate statistics
  let correctCount = 0;
  let incorrectCount = 0;
  let skippedCount = 0;

  answers.forEach((ans, idx) => {
    if (ans === null) {
      skippedCount++;
    } else if (ans === questions[idx].answer) {
      correctCount++;
    } else {
      incorrectCount++;
    }
  });

  const percentScore = Math.round((correctCount / questions.length) * 100);

  // Update Summary UI
  summaryPercent.textContent = `${percentScore}%`;
  summaryFraction.textContent = `${correctCount} / ${questions.length}`;
  summaryCorrect.textContent = correctCount;
  summaryIncorrect.textContent = incorrectCount;
  summarySkipped.textContent = skippedCount;

  // Congratulatory Message based on score
  if (percentScore === 100) {
    summaryTitle.textContent = "🏆 Perfect Score!";
    summarySubtitle.textContent = "Outstanding! You got every single question correct. You've mastered software architecture!";
  } else if (percentScore >= 85) {
    summaryTitle.textContent = "🌟 Excellent Work!";
    summarySubtitle.textContent = "Splendid job! You have a strong grasp of software architecture patterns, views, and styles.";
  } else if (percentScore >= 50) {
    summaryTitle.textContent = "👍 You Passed!";
    summarySubtitle.textContent = "Good effort! You answered more than half of the questions correctly. You can review your mistakes below.";
  } else {
    summaryTitle.textContent = "📚 Keep Studying!";
    summarySubtitle.textContent = "Don't give up! Look over your incorrect answers by reviewing the map on the left to learn from them.";
  }

  summaryContainer.style.display = 'flex';
}

// Review mode (Show quiz elements again but without resetting)
function reviewAnswers() {
  summaryContainer.style.display = 'none';
  
  quizCard.style.display = 'flex';
  quizControls.style.display = 'flex';
  mainHeader.style.display = 'flex';
  
  // Jump to first question for review
  loadQuestion(0);
}

// Navigation Handlers
prevBtn.addEventListener('click', () => {
  if (currentQuestionIndex > 0) {
    loadQuestion(currentQuestionIndex - 1);
  }
});

nextBtn.addEventListener('click', () => {
  if (currentQuestionIndex < questions.length - 1) {
    loadQuestion(currentQuestionIndex + 1);
  }
});

finishBtn.addEventListener('click', finishQuiz);
reviewBtn.addEventListener('click', reviewAnswers);
restartBtn.addEventListener('click', initQuiz);

// Mobile Sidebar toggle logic
function openMobileSidebar() {
  sidebar.classList.add('active');
  sidebarBackdrop.classList.add('active');
}

function closeMobileSidebar() {
  sidebar.classList.remove('active');
  sidebarBackdrop.classList.remove('active');
}

mobileNavToggle.addEventListener('click', () => {
  if (sidebar.classList.contains('active')) {
    closeMobileSidebar();
  } else {
    openMobileSidebar();
  }
});

sidebarBackdrop.addEventListener('click', closeMobileSidebar);

// Study Guide Modal Elements
const studyGuideBtn = document.getElementById('studyGuideBtn');
const studyGuideModal = document.getElementById('studyGuideModal');
const closeStudyGuideBtn = document.getElementById('closeStudyGuideBtn');

// Open Modal
studyGuideBtn.addEventListener('click', () => {
  studyGuideModal.style.display = 'flex';
});

// Close Modal
closeStudyGuideBtn.addEventListener('click', () => {
  studyGuideModal.style.display = 'none';
});

// Close when clicking outside modal body
studyGuideModal.addEventListener('click', (e) => {
  if (e.target === studyGuideModal) {
    studyGuideModal.style.display = 'none';
  }
});

// Run Initializer
initQuiz();
