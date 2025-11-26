// База даних запитань для тестів
const quizzes = {
    algebra: [
        {
            question: "Який вигляд має лінійне рівняння?",
            options: ["$ax^2 + bx + c = 0$", "$ax + b = 0$", "$y = k/x$", "$a^2 + b^2 = c^2$"],
            answerIndex: 1 
        },
        {
            question: "Що є графіком квадратичної функції $y = ax^2 + bx + c$?",
            options: ["Пряма", "Гіпербола", "Парабола", "Коло"],
            answerIndex: 2
        },
        {
            question: "Чому дорівнює корінь рівняння $2x - 4 = 0$?",
            options: ["$x = -2$", "$x = 2$", "$x = 4$", "$x = 0$"],
            answerIndex: 1
        }
    ],
    geometry: [
        {
            question: "Яка формула теореми Піфагора для катетів $a, b$ та гіпотенузи $c$?",
            options: ["$a+b=c$", "$2a+2b=c$", "$a^2 + b^2 = c^2$", "$a^2 - b^2 = c^2$"],
            answerIndex: 2
        },
        {
            question: "Як знайти довжину кола з радіусом $r$?",
            options: ["$C = \pi r^2$", "$C = 2 \pi r$", "$C = r^2$", "$C = 4r$"],
            answerIndex: 1
        },
        {
            question: "Якщо прилеглий катет поділити на гіпотенузу, яку тригонометричну функцію ми отримаємо?",
            options: ["$\sin$", "$\cos$", "$\text{tg}$", "$\text{ctg}$"],
            answerIndex: 1
        }
    ]
};

let currentQuiz = null; // Зберігає назву активного тесту (algebra/geometry)
let currentQuestionIndex = 0;
let score = 0;

document.addEventListener('DOMContentLoaded', () => {
    // Автоматично рендерить формули при завантаженні
    if (window.renderMathInElement) {
        renderMathInElement(document.body, {delimiters: [{left: '$$', right: '$$', display: true}, {left: '$', right: '$', display: false}]});
    }
});

// Функція початку тесту
function startQuiz(quizName) {
    if (quizName === 'current' && currentQuiz) {
        // Повторне проходження поточного тесту
    } else if (quizzes[quizName]) {
        currentQuiz = quizName;
    } else {
        return; 
    }

    currentQuestionIndex = 0;
    score = 0;

    // Ховаємо вибір тестів, показуємо область тесту
    document.querySelectorAll('.test-card').forEach(card => card.style.display = 'none');
    document.getElementById('quiz-area').style.display = 'block';
    document.getElementById('results-container').style.display = 'none';

    loadQuestion();
}

// Функція завантаження наступного питання
function loadQuestion() {
    const quizData = quizzes[currentQuiz];
    const qContainer = document.getElementById('question-container');
    
    if (currentQuestionIndex >= quizData.length) {
        showResults();
        return;
    }

    const question = quizData[currentQuestionIndex];
    let html = `
        <h4 style="color: var(--primary-color);">Питання ${currentQuestionIndex + 1} з ${quizData.length}:</h4>
        <p class="question-text" style="font-size: 1.1rem; margin-bottom: 20px;">${question.question}</p>
        <div class="options-grid" style="display: flex; flex-direction: column; gap: 10px;">
    `;

    question.options.forEach((option, index) => {
        // Використовуємо KaTeX для рендерингу тексту в кнопках
        const renderedOption = katex.renderToString(option, { throwOnError: false });
        html += `<button class="button quiz-option" onclick="selectAnswer(this, ${index})">${renderedOption}</button>`;
    });

    html += `</div>`;
    
    qContainer.innerHTML = html;

    // Знову викликаємо рендеринг KaTeX після вставки нового HTML
    if (window.renderMathInElement) {
        renderMathInElement(qContainer, {delimiters: [{left: '$$', right: '$$', display: true}, {left: '$', right: '$', display: false}]});
    }
}

// Функція обробки вибору відповіді
function selectAnswer(button, selectedIndex) {
    const quizData = quizzes[currentQuiz];
    const question = quizData[currentQuestionIndex];
    const isCorrect = (selectedIndex === question.answerIndex);
    
    // Блокуємо всі кнопки після вибору
    document.querySelectorAll('.quiz-option').forEach(btn => btn.disabled = true);

    if (isCorrect) {
        score++;
        button.style.backgroundColor = '#4caf50'; // Зелений
    } else {
        button.style.backgroundColor = '#f44336'; // Червоний
        // Підсвічуємо правильну відповідь
        const correctButton = document.querySelectorAll('.quiz-option')[question.answerIndex];
        if (correctButton) correctButton.style.border = '2px solid #4caf50';
    }

    // Переходимо до наступного питання через 1 секунду
    setTimeout(() => {
        currentQuestionIndex++;
        loadQuestion();
    }, 1000);
}

// Функція відображення результатів
function showResults() {
    const totalQuestions = quizzes[currentQuiz].length;
    const scoreText = `Ви набрали **${score}** правильних відповідей із **${totalQuestions}**!`;
    
    document.getElementById('question-container').style.display = 'none';
    document.getElementById('results-container').style.display = 'block';
    document.getElementById('score-text').innerHTML = scoreText;

    // Знову показуємо вибір тестів, якщо хочемо повернутися на головну practice
    document.querySelectorAll('.test-card').forEach(card => card.style.display = 'block');
    document.getElementById('test-algebra').style.display = 'block';
    document.getElementById('test-geometry').style.display = 'block';
}

// Додамо функції back
window.startQuiz = startQuiz;
window.selectAnswer = selectAnswer;