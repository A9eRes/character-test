// Данные теста
const testData = {
    title: "Насколько ты пошлый?",
    questions: [
        {
            question: "Что ты делаешь, когда видишь красивого человека?",
            answers: [
                { text: "Смотрю и восхищаюсь", score: 1 },
                { text: "Сразу представляю, как мы целуемся", score: 2 },
                { text: "В голове уже рисуются откровенные сцены", score: 3 }
            ]
        },
        {
            question: "Твой друг рассказывает пошлый анекдот. Твоя реакция?",
            answers: [
                { text: "Рассказываю анекдот похабнее", score: 3 },
                { text: "Смущаюсь и краснею", score: 1 },
                { text: "Смеюсь, но стараюсь не показывать", score: 2 }
            ]
        },
        {
            question: "Как ты относишься к интимным шуткам?",
            answers: [
                { text: "Иногда могу посмеяться", score: 2 },
                { text: "Это мой любимый юмор!", score: 3 },
                { text: "Они меня смущают", score: 1 }
            ]
        },
        {
            question: "Что ты думаешь о романтических сценах в фильмах?",
            answers: [
                { text: "Скучно, могли бы показать больше", score: 3 },
                { text: "Это красиво и трогательно", score: 1 },
                { text: "Интересно, что будет дальше", score: 2 }
            ]
        },
        {
            question: "Твой уровень пошлости в чатах?",
            answers: [
                { text: "Иногда могу отправить мем с намеком", score: 2 },
                { text: "Мои друзья краснеют от моих сообщений", score: 3 },
                { text: "Только приличные сообщения", score: 1 }
            ]
        },
        {
            question: "Как ты реагируешь на двусмысленные комплименты?",
            answers: [
                { text: "Отвечаю еще более двусмысленно", score: 3 },
                { text: "Не понимаю намеков", score: 1 },
                { text: "Улыбаюсь, но делаю вид что не понял", score: 2 }
            ]
        },
        {
            question: "Твои мысли во время просмотра танцев?",
            answers: [
                { text: "Как красиво двигается", score: 1 },
                { text: "Представляю эти движения в постели", score: 3 },
                { text: "Интересно, о чем думает танцор", score: 2 }
            ]
        },
        {
            question: "Что для тебя значит 'интимная обстановка'?",
            answers: [
                { text: "Объятия и поцелуи", score: 2 },
                { text: "Все что угодно, если есть желание", score: 3 },
                { text: "Романтический ужин при свечах", score: 1 }
            ]
        },
        {
            question: "Как ты выбираешь нижнее белье?",
            answers: [
                { text: "С расчетом на то, кто его увидит", score: 3 },
                { text: "Главное - комфорт", score: 1 },
                { text: "Чтобы было красиво и сексуально", score: 2 }
            ]
        },
        {
            question: "Твоя реакция на откровенные фото в соцсетях?",
            answers: [
                { text: "Смотрю, но не лайкаю", score: 2 },
                { text: "Пролистываю мимо", score: 1 },
                { text: "Сохраняю для вдохновения", score: 3 }
            ]
        },
        {
            question: "Что ты думаешь о флирте на работе?",
            answers: [
                { text: "Иногда можно, если осторожно", score: 2 },
                { text: "Это непрофессионально", score: 1 },
                { text: "Работа становится веселее", score: 3 }
            ]
        },
        {
            question: "Твои фантазии перед сном?",
            answers: [
                { text: "Очень откровенные и подробные", score: 3 },
                { text: "О романтических встречах", score: 2 },
                { text: "О путешествиях и мечтах", score: 1 }
            ]
        },
        {
            question: "Как ты относишься к обсуждению интимной жизни?",
            answers: [
                { text: "Только с близкими друзьями", score: 2 },
                { text: "Отличная тема для любой компании", score: 3 },
                { text: "Это слишком личное", score: 1 }
            ]
        },
        {
            question: "Твое поведение в бассейне или на пляже?",
            answers: [
                { text: "Расслаблен и уверен в себе", score: 2 },
                { text: "Люблю привлекать внимание", score: 3 },
                { text: "Стесняюсь и прячусь", score: 1 }
            ]
        },
        {
            question: "Что для тебя значит 'страсть'?",
            answers: [
                { text: "В первую очередь физическое влечение", score: 3 },
                { text: "Сильное увлечение чем-либо", score: 1 },
                { text: "Романтические чувства", score: 2 }
            ]
        },
        {
            question: "Твои шутки в смешанной компании?",
            answers: [
                { text: "Аккуратные и приличные", score: 1 },
                { text: "Чем пошлее, тем смешнее", score: 3 },
                { text: "С легким намеком", score: 2 }
            ]
        },
        {
            question: "Как ты реагируешь на откровенные сны?",
            answers: [
                { text: "Запоминаю интересные моменты", score: 2 },
                { text: "Стараюсь забыть", score: 1 },
                { text: "Рассказываю друзьям в деталях", score: 3 }
            ]
        },
        {
            question: "Твое отношение к эротическому искусству?",
            answers: [
                { text: "Может быть красиво в меру", score: 2 },
                { text: "Это не для меня", score: 1 },
                { text: "Искусство должно быть смелым", score: 3 }
            ]
        },
        {
            question: "Как ты выбираешь фильмы для свидания?",
            answers: [
                { text: "Там где есть страстные сцены", score: 3 },
                { text: "Романтическую комедию", score: 1 },
                { text: "Что-то с любовной линией", score: 2 }
            ]
        },
        {
            question: "Твои мысли при виде пары влюбленных?",
            answers: [
                { text: "Надеюсь, у них все серьезно", score: 2 },
                { text: "Как мило", score: 1 },
                { text: "Интересно, как они в постели", score: 3 }
            ]
        },
        {
            question: "Как ты ведешь себя на вечеринке?",
            answers: [
                { text: "Чем больше внимания, тем лучше", score: 3 },
                { text: "Скромно и сдержанно", score: 1 },
                { text: "Раскованно, но в рамках приличия", score: 2 }
            ]
        },
        {
            question: "Твое отношение к откровенным нарядам?",
            answers: [
                { text: "Каждый волен носить что хочет", score: 3 },
                { text: "Это неприлично", score: 1 },
                { text: "Иногда можно для особого случая", score: 2 }
            ]
        },
        {
            question: "Что ты считаешь 'переходом границ' в общении?",
            answers: [
                { text: "Прямые предложения", score: 2 },
                { text: "Для меня границ почти нет", score: 3 },
                { text: "Любые намеки на интим", score: 1 }
            ]
        },
        {
            question: "Твои флирт-навыки?",
            answers: [
                { text: "Профессионал с богатым опытом", score: 3 },
                { text: "Практически отсутствуют", score: 1 },
                { text: "Умеренные, знаю когда остановиться", score: 2 }
            ]
        },
        {
            question: "Как ты относишься к обсуждению размеров?",
            answers: [
                { text: "Только в медицинском контексте", score: 2 },
                { text: "Отличная тема для шуток", score: 3 },
                { text: "Это грубо и неприлично", score: 1 }
            ]
        },
        {
            question: "Твоя реакция на случайные прикосновения?",
            answers: [
                { text: "Отвечаю взаимностью", score: 3 },
                { text: "Немедленно отодвигаюсь", score: 1 },
                { text: "Зависит от человека и ситуации", score: 2 }
            ]
        },
        {
            question: "Что для тебя 'сексуальность'?",
            answers: [
                { text: "Физическая привлекательность", score: 3 },
                { text: "Внутренняя гармония", score: 1 },
                { text: "Умение подать себя", score: 2 }
            ]
        },
        {
            question: "Твое поведение в раздевалке?",
            answers: [
                { text: "Рассматриваю с интересом", score: 3 },
                { text: "Стараюсь переодеться максимально быстро", score: 1 },
                { text: "Не смотрю по сторонам", score: 2 }
            ]
        },
        {
            question: "Как ты относишься к нудистским пляжам?",
            answers: [
                { text: "Хочу попробовать как-нибудь", score: 3 },
                { text: "Это дикость и разврат", score: 1 },
                { text: "Наверное, для кого-то это норма", score: 2 }
            ]
        },
        {
            question: "Твои мысли о первом свидании?",
            answers: [
                { text: "Готовлюсь ко всему, включая интим", score: 3 },
                { text: "Надеюсь понравиться человеку", score: 1 },
                { text: "Интересно, будет ли поцелуй", score: 2 }
            ]
        }
    ],
    results: [
        {
            minScore: 30,
            maxScore: 45,
            title: "Невинный ангелочек 👼",
            description: "Ты чиста как слеза младенца! Пошлости обходят тебя стороной."
        },
        {
            minScore: 46,
            maxScore: 60,
            title: "Умеренный романтик 💕",
            description: "Ты знаешь меру - немного пошлости, но в основном романтика."
        },
        {
            minScore: 61,
            maxScore: 75,
            title: "Мастер намёков 😏",
            description: "Твои шутки всегда с двойным дном, но ты знаешь когда остановиться."
        },
        {
            minScore: 76,
            maxScore: 90,
            title: "Ходячий пердеж 🎉",
            description: "Твои мысли на 90% состоят из пошлости! Друзья, берегитесь!"
        }
    ]
};

// Переменные игры
let currentQuestion = 0;
let score = 0;

// Элементы DOM
const startScreen = document.getElementById('start-screen');
const quizScreen = document.getElementById('quiz-screen');
const resultScreen = document.getElementById('result-screen');
const startBtn = document.getElementById('start-btn');
const restartBtn = document.getElementById('restart-btn');
const questionElement = document.getElementById('question');
const answersElement = document.getElementById('answers');
const progressElement = document.getElementById('progress');
const resultTextElement = document.getElementById('result-text');
const resultDescriptionElement = document.getElementById('result-description');

// Запуск теста
startBtn.addEventListener('click', startTest);
restartBtn.addEventListener('click', restartTest);

function startTest() {
    startScreen.classList.add('hidden');
    quizScreen.classList.remove('hidden');
    showQuestion();
}

function showQuestion() {
    const question = testData.questions[currentQuestion];
    questionElement.textContent = question.question;
    answersElement.innerHTML = '';
    
    // Обновляем прогресс-бар
    const progress = ((currentQuestion + 1) / testData.questions.length) * 100;
    progressElement.style.width = progress + '%';
    
    // Создаем кнопки ответов
    question.answers.forEach((answer, index) => {
        const button = document.createElement('button');
        button.className = 'answer-btn';
        button.textContent = answer.text;
        button.addEventListener('click', () => selectAnswer(answer.score));
        answersElement.appendChild(button);
    });
}

function selectAnswer(answerScore) {
    score += answerScore;
    currentQuestion++;
    
    if (currentQuestion < testData.questions.length) {
        showQuestion();
    } else {
        showResult();
    }
}

function showResult() {
    quizScreen.classList.add('hidden');
    resultScreen.classList.remove('hidden');
    
    // Находим подходящий результат
    const result = testData.results.find(r => 
        score >= r.minScore && score <= r.maxScore
    );
    
    resultTextElement.textContent = result.title;
    resultDescriptionElement.textContent = result.description;
}

function restartTest() {
    currentQuestion = 0;
    score = 0;
    resultScreen.classList.add('hidden');
    startScreen.classList.remove('hidden');
}