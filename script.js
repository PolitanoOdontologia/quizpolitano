const questions = [
    {
        question: "Qual o maior causador da cárie?",
        answers: [
            { text: "A) o açúcar que só está nos doces", correct: false },
            { text: "B) o açúcar que está nos doces e também em alguns salgados", correct: true }
        ]
    },
    {
        question: "Como posso comer os doces?",
        answers: [
            { text: "A) muito e todos os dias", correct: false },
            { text: "B) pouco e de preferência somente aos finais de semana", correct: true }
        ]
    },
    {
        question: "Como eu posso competir com as bactérias?",
        answers: [
            { text: "A) fazendo bochecho mas sem precisar escovar os dentes", correct: false },
            { text: "B) escovando os dentes uma vez por dia", correct: false },
            { text: "C) escovando os dentes por 2 minutos, pelo menos duas vezes por dia", correct: true }
        ]
    }
];

const questionElement = document.getElementById("question");
const answerButtons = document.getElementById("answer-buttons");
const nextButton = document.getElementById("next-btn");
const scoreElement = document.getElementById("score");

const backgroundMusic = document.getElementById('backgroundMusic');
const playMusicBtn = document.getElementById('playMusicBtn');
let musicStarted = false;

let currentQuestionIndex = 0;
let score = 0;

function startQuiz() {
    currentQuestionIndex = 0;
    score = 0;
    nextButton.innerHTML = "Próxima";
    nextButton.style.display = "none";
    showQuestion();
    scoreElement.textContent = `Pontuação: ${score}`;

    musicStarted = false;
    if (playMusicBtn) {
        playMusicBtn.style.display = 'block';
    }
}

function showQuestion() {
    resetState();
    let currentQuestion = questions[currentQuestionIndex];
    questionElement.innerHTML = (currentQuestionIndex + 1) + ". " + currentQuestion.question;

    currentQuestion.answers.forEach(answer => {
        const button = document.createElement("button");
        button.innerHTML = answer.text;
        button.classList.add("btn");
        if (answer.correct) {
            button.dataset.correct = answer.correct;
        }
        button.addEventListener("click", selectAnswer);
        answerButtons.appendChild(button);
    });
}

function resetState() {
    nextButton.style.display = "none";
    while (answerButtons.firstChild) {
        answerButtons.removeChild(answerButtons.firstChild);
    }
}

function selectAnswer(e) {
    if (playMusicBtn) {
        playMusicBtn.style.display = 'none';
    }

    const selectedBtn = e.target;
    const isCorrect = selectedBtn.dataset.correct === "true";

    if (isCorrect) {
        selectedBtn.classList.add("correct");
        score++;
    } else {
        selectedBtn.classList.add("incorrect");
    }

    Array.from(answerButtons.children).forEach(button => {
        if (button.dataset.correct === "true") {
            button.classList.add("correct");
        }
        button.disabled = true;
    });

    nextButton.style.display = "block";
    scoreElement.textContent = `Pontuação: ${score}`;
}

function handleNextButton() {
    currentQuestionIndex++;
    if (currentQuestionIndex < questions.length) {
        showQuestion();
    } else {
        let finalMessage = "";
        if (score === questions.length) {
            finalMessage = "PARABÉNS. Agora sim a Politano Odontologia terá o prazer de entregar seu brinde tendo a certeza de que você entendeu como se previne a Cárie.";
        } else {
            finalMessage = "Vamos retomar? Você ainda não está preparado(a) para receber seu brinde.";
        }
        questionElement.innerHTML = finalMessage;

        scoreElement.textContent = "";
        resetState();
        nextButton.innerHTML = "Jogar Novamente";
        nextButton.style.display = "block";
        
        // --- LINHAS REMOVIDAS: Essas linhas causavam o problema de reinício ---
        // nextButton.removeEventListener("click", handleNextButton); 
        // nextButton.addEventListener("click", startQuiz);         
        // --- FIM DAS LINHAS REMOVIDAS ---
    }
}

if (playMusicBtn) {
    playMusicBtn.addEventListener('click', () => {
        if (!musicStarted) {
            backgroundMusic.volume = 0.2;
            backgroundMusic.play().catch(error => {
                console.warn("Música não pôde ser reproduzida. Verifique permissões ou formato de áudio.", error);
            });
            musicStarted = true;
            playMusicBtn.style.display = 'none';
        }
    });
}

// Este único event listener no nextButton já lida com TODA a lógica.
// Ele avança as perguntas OU reinicia o quiz, dependendo do currentQuestionIndex.
nextButton.addEventListener("click", () => {
    if (currentQuestionIndex < questions.length) { // Se ainda há perguntas (quiz em andamento)
        handleNextButton(); // Avança para a próxima pergunta
    } else { // Se todas as perguntas foram respondidas (quiz finalizado, botão é "Jogar Novamente")
        startQuiz(); // Reinicia o quiz
    }
});

startQuiz();