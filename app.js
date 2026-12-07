const questions = {
  하: [
    {
      topic: "if 조건문",
      prompt: "코드를 실행했을 때 출력되는 값을 입력하세요.",
      code: 'age = 17\nif age >= 20:\n    print("성인")\nelse:\n    print("청소년")',
      answers: ["청소년"],
      solution: "age가 20보다 작으므로 else 블록이 실행돼요.",
    },
    {
      topic: "for 반복문",
      prompt: "코드를 실행했을 때 출력되는 숫자를 순서대로 입력하세요.",
      code: "for number in range(1, 4):\n    print(number, end=' ')",
      answers: ["1 2 3", "1, 2, 3", "1 2 3 "],
      solution: "range(1, 4)는 1부터 3까지의 숫자를 만들어요.",
    },
    {
      topic: "while 반복문",
      prompt: "코드가 실행된 뒤 total의 값을 입력하세요.",
      code: "total = 0\ncount = 1\nwhile count <= 3:\n    total += count\n    count += 1",
      answers: ["6"],
      solution: "1, 2, 3을 차례로 더해 total은 6이 돼요.",
    },
    {
      topic: "def 함수",
      prompt: "코드를 실행했을 때 출력되는 값을 입력하세요.",
      code: "def greet(name):\n    return '안녕, ' + name\n\nprint(greet('민수'))",
      answers: ["안녕, 민수", "'안녕, 민수'", '"안녕, 민수"'],
      solution: "greet('민수')가 '안녕, 민수'를 반환해요.",
    },
    {
      topic: "재귀 함수",
      prompt: "코드를 실행했을 때 출력되는 값을 입력하세요.",
      code: "def sum_to(n):\n    if n == 0:\n        return 0\n    return n + sum_to(n - 1)\n\nprint(sum_to(3))",
      answers: ["6"],
      solution: "sum_to(3)은 3 + sum_to(2)를 계산하고, 이어서 2 + 1을 더해 6을 반환해요.",
    },
  ],
  중: [
    {
      topic: "if 조건문",
      prompt: "코드가 실행된 뒤 result의 값을 입력하세요.",
      code: "score = 76\nif score >= 90:\n    result = 'A'\nelif score >= 70:\n    result = 'B'\nelse:\n    result = 'C'",
      answers: ["B", "'B'", '"B"'],
      solution: "76은 70 이상이지만 90 미만이라 두 번째 조건이 선택돼요.",
    },
    {
      topic: "for 반복문",
      prompt: "코드를 실행했을 때 출력되는 값을 입력하세요.",
      code: "numbers = [2, 5, 8]\nresult = 0\nfor number in numbers:\n    if number > 4:\n        result += number\nprint(result)",
      answers: ["13"],
      solution: "4보다 큰 5와 8을 더하면 13이에요.",
    },
    {
      topic: "while 반복문",
      prompt: "코드가 끝난 뒤 count의 값을 입력하세요.",
      code: "count = 0\nwhile count < 10:\n    count += 3",
      answers: ["12"],
      solution: "count는 0, 3, 6, 9를 거쳐 12가 되면 반복을 멈춰요.",
    },
    {
      topic: "def 함수",
      prompt: "코드를 실행했을 때 출력되는 값을 입력하세요.",
      code: "def double(number):\n    return number * 2\n\nprint(double(6) + double(2))",
      answers: ["16"],
      solution: "double(6)은 12, double(2)는 4이므로 합은 16이에요.",
    },
    {
      topic: "재귀 함수",
      prompt: "코드를 실행했을 때 출력되는 값을 입력하세요.",
      code: "def factorial(n):\n    if n == 1:\n        return 1\n    return n * factorial(n - 1)\n\nprint(factorial(4))",
      answers: ["24"],
      solution: "factorial(4)는 4 × factorial(3)이고, 이어서 3 × 2 × 1을 곱해 24를 반환해요.",
    },
  ],
  상: [
    {
      topic: "재귀 함수",
      prompt: "코드를 실행했을 때 출력되는 값을 입력하세요.",
      code: "def factorial(n):\n    if n == 1:\n        return 1\n    return n * factorial(n - 1)\n\nprint(factorial(5))",
      answers: ["120"],
      solution: "5 × 4 × 3 × 2 × 1을 계산하므로 120이에요.",
    },
    {
      topic: "재귀 함수",
      prompt: "코드를 실행했을 때 출력되는 값을 입력하세요.",
      code: "def sum_to(n):\n    if n == 0:\n        return 0\n    return n + sum_to(n - 1)\n\nprint(sum_to(5))",
      answers: ["15"],
      solution: "5 + 4 + 3 + 2 + 1을 재귀적으로 더해 15를 반환해요.",
    },
    {
      topic: "재귀 함수",
      prompt: "코드를 실행했을 때 출력되는 값을 입력하세요.",
      code: "def countdown(n):\n    if n == 0:\n        print('발사!')\n        return\n    print(n)\n    countdown(n - 1)\n\ncountdown(3)",
      answers: ["3 2 1 발사!", "3, 2, 1, 발사!"],
      solution: "countdown은 현재 숫자를 출력하고 n - 1로 자신을 다시 호출해요. 0이 되면 종료 조건에 따라 '발사!'를 출력해요.",
    },
    {
      topic: "def 함수",
      prompt: "코드를 실행했을 때 출력되는 값을 입력하세요.",
      code: "def calculate(number):\n    if number % 2 == 0:\n        return number // 2\n    return number * 3 + 1\n\nprint(calculate(5))",
      answers: ["16"],
      solution: "5는 홀수이므로 number * 3 + 1을 계산해 16을 반환해요.",
    },
    {
      topic: "while 반복문",
      prompt: "코드가 끝난 뒤 value의 값을 입력하세요.",
      code: "value = 81\nwhile value > 1:\n    value //= 3\nprint(value)",
      answers: ["1"],
      solution: "value는 81 → 27 → 9 → 3 → 1 순서로 바뀌고, 1이 되면 반복을 멈춰요.",
    },
  ],
};

const levelDescriptions = {
  하: "가볍게 시작해요",
  중: "차근차근 도전해요",
  상: "실력을 한 단계 높여요",
};

const levelButtons = document.querySelectorAll(".level-button");
const levelCaption = document.querySelector("#level-caption");
const questionNumber = document.querySelector("#question-number");
const topicTag = document.querySelector("#topic-tag");
const questionTitle = document.querySelector("#question-title");
const codeBlock = document.querySelector("#question-code");
const codeContent = codeBlock.querySelector("code");
const questionHint = document.querySelector("#question-hint");
const answerForm = document.querySelector("#answer-form");
const answerInput = document.querySelector("#answer-input");
const feedback = document.querySelector("#feedback");
const feedbackMessage = document.querySelector("#feedback-message");
const feedbackAnswer = document.querySelector("#feedback-answer");
const feedbackExplanation = document.querySelector("#feedback-explanation");
const nextButton = document.querySelector("#next-button");

let selectedLevel = "하";
let currentQuestion;
let questionCount = 0;

function chooseQuestion(level) {
  const levelQuestions = questions[level];
  const availableQuestions =
    levelQuestions.length > 1 && currentQuestion?.level === level
      ? levelQuestions.filter((question) => question !== currentQuestion.question)
      : levelQuestions;
  const question = availableQuestions[Math.floor(Math.random() * availableQuestions.length)];
  currentQuestion = { level, question };
  questionCount += 1;

  questionNumber.textContent = `QUESTION ${String(questionCount).padStart(2, "0")}`;
  topicTag.textContent = question.topic;
  questionTitle.textContent = question.prompt;
  codeContent.textContent = question.code;
  codeBlock.hidden = !question.code;
  questionHint.textContent = question.hint ?? "";
  questionHint.hidden = !question.hint;
  answerInput.value = "";
  answerInput.placeholder = question.placeholder ?? "답을 입력해 주세요";
  answerInput.disabled = false;
  feedback.hidden = true;
  feedback.className = "feedback";
  answerForm.querySelector(".submit-button").disabled = false;
  answerInput.focus();
}

function normalizeAnswer(answer) {
  return answer.trim().replace(/\s+/g, " ").toLocaleLowerCase();
}

levelButtons.forEach((button) => {
  button.addEventListener("click", () => {
    selectedLevel = button.dataset.level;
    levelButtons.forEach((levelButton) => {
      const isSelected = levelButton === button;
      levelButton.classList.toggle("active", isSelected);
      levelButton.setAttribute("aria-pressed", String(isSelected));
    });
    levelCaption.textContent = levelDescriptions[selectedLevel];
    chooseQuestion(selectedLevel);
  });
});

answerForm.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!answerForm.reportValidity()) return;

  const { question } = currentQuestion;
  const submittedAnswer = normalizeAnswer(answerInput.value);
  const isCorrect = question.answers.some(
    (answer) => normalizeAnswer(answer) === submittedAnswer,
  );

  feedback.hidden = false;
  feedback.classList.toggle("correct", isCorrect);
  feedback.classList.toggle("incorrect", !isCorrect);
  feedbackMessage.textContent = isCorrect ? "정답입니다!" : "오답입니다..";
  feedbackAnswer.textContent = `정답: ${question.answers[0]}`;
  feedbackExplanation.textContent = question.solution;
  answerInput.disabled = true;
  answerForm.querySelector(".submit-button").disabled = true;
});

nextButton.addEventListener("click", () => chooseQuestion(selectedLevel));

chooseQuestion(selectedLevel);
