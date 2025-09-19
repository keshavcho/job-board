import { useState } from "react";

interface Question {
  id: string;
  question: string;
  options: string[];
  correct: string | string[]; 
  type: "single" | "multi";
}

const quizQuestions: Question[] = [
  {
    id: "q1",
    question: "Which of the following is NOT a JavaScript data type?",
    options: ["String", "Number", "Boolean", "Float"],
    correct: "Float",
    type: "single",
  },
  {
    id: "q2",
    question: "Which hook is used to manage state in React?",
    options: ["useEffect", "useContext", "useState", "useReducer"],
    correct: "useState",
    type: "single",
  },
  {
    id: "q3",
    question: "What is the default HTTP method in an HTML form?",
    options: ["GET", "POST", "PUT", "DELETE"],
    correct: "GET",
    type: "single",
  },
  {
    id: "q4",
    question: "Which property is used in CSS to change text color?",
    options: ["font-style", "color", "text-color", "background-color"],
    correct: "color",
    type: "single",
  },
  {
    id: "q5",
    question: "Which lifecycle method is replaced by useEffect in React?",
    options: [
      "componentWillMount",
      "componentDidMount",
      "componentWillReceiveProps",
      "All of the above",
    ],
    correct: "All of the above",
    type: "single",
  },
  {
    id: "q6",
    question: "Which HTTP method is used to update data in REST API?",
    options: ["GET", "POST", "PUT", "PATCH"],
    correct: "PUT",
    type: "single",
  },
  {
    id: "q7",
    question: "Which of the following is used to center a div horizontally in CSS?",
    options: [
      "margin: auto",
      "align-items: center",
      "text-align: center",
      "justify-content: center",
    ],
    correct: "margin: auto",
    type: "single",
  },
  {
    id: "q8",
    question: "In Express.js, which method is used to handle GET requests?",
    options: ["app.get()", "app.post()", "app.use()", "app.put()"],
    correct: "app.get()",
    type: "single",
  },
  {
    id: "q9",
    question: "Which hook allows performance optimization by memoizing values?",
    options: ["useEffect", "useMemo", "useRef", "useLayoutEffect"],
    correct: "useMemo",
    type: "single",
  },
  {
    id: "q10",
    question: "Which CSS unit is relative to the root element’s font size?",
    options: ["em", "rem", "%", "vh"],
    correct: "rem",
    type: "single",
  },
];

export default function AssessmentPage() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string | string[]>>({});
  const [submitted, setSubmitted] = useState(false);

  const currentQuestion = quizQuestions[currentIndex];

  const handleAnswer = (value: string) => {
    if (currentQuestion.type === "multi") {
      const prev = (answers[currentQuestion.id] as string[]) || [];
      setAnswers({
        ...answers,
        [currentQuestion.id]: prev.includes(value)
          ? prev.filter((v) => v !== value)
          : [...prev, value],
      });
    } else {
      setAnswers({ ...answers, [currentQuestion.id]: value });
    }
  };

  const handleNext = () => {
    if (!answers[currentQuestion.id]) {
      alert("Please select an answer before proceeding.");
      return;
    }
    setCurrentIndex((i) => i + 1);
  };

  const handleBack = () => {
    setCurrentIndex((i) => i - 1);
  };

  const handleSubmit = () => {
    setSubmitted(true);
  };

  const handleRetry = () => {
    setAnswers({});
    setSubmitted(false);
    setCurrentIndex(0);
  };

  const calculateScore = () => {
    return quizQuestions.reduce((score, q) => {
      const ans = answers[q.id];
      if (!ans) return score;

      if (q.type === "single" && ans === q.correct) return score + 1;
      if (q.type === "multi") {
        const correctArr = Array.isArray(q.correct) ? q.correct : [q.correct];
        if (
          Array.isArray(ans) &&
          ans.length === correctArr.length &&
          ans.every((a) => correctArr.includes(a))
        ) {
          return score + 1;
        }
      }
      return score;
    }, 0);
  };

  if (submitted) {
    const score = calculateScore();
    return (
        <div className="p-6 flex flex-col items-center justify-center min-h-[calc(100vh-64px)]">
          <div className="bg-white shadow-lg rounded-xl p-8 w-full max-w-lg text-center">
            <h1 className="text-2xl font-bold mb-4">Your Results</h1>
            <p className="text-lg mb-6">
              You scored <span className="font-bold">{score}</span> out of{" "}
              {quizQuestions.length}
            </p>
            <div className="text-left space-y-4 mb-6">
              {quizQuestions.map((q, i) => {
                const userAns = answers[q.id];
                const isCorrect =
                  q.type === "single"
                    ? userAns === q.correct
                    : JSON.stringify(userAns) === JSON.stringify(q.correct);

                return (
                  <div
                    key={q.id}
                    className={`p-3 rounded-md ${
                      isCorrect ? "bg-green-100" : "bg-red-100"
                    }`}
                  >
                    <p className="font-medium">
                      {i + 1}. {q.question}
                    </p>
                    <p>
                      Your answer:{" "}
                      <span className="font-semibold">
                        {Array.isArray(userAns) ? userAns.join(", ") : userAns}
                      </span>
                    </p>
                    <p>
                      Correct answer:{" "}
                      <span className="font-semibold">
                        {Array.isArray(q.correct)
                          ? q.correct.join(", ")
                          : q.correct}
                      </span>
                    </p>
                  </div>
                );
              })}
            </div>
            <button
              onClick={handleRetry}
              className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
            >
              Retake Exam
            </button>
          </div>
        </div>
    );
  }

  return (
      <div className="flex flex-col items-center justify-center h-[calc(100vh-64px)] p-6">
        <div className="max-w-lg w-full bg-white shadow rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">
            Question {currentIndex + 1} of {quizQuestions.length}
          </h2>
          <p className="mb-4">{currentQuestion.question}</p>

          {currentQuestion.options.map((opt) => (
            <label key={opt} className="block mb-2 cursor-pointer">
              <input
                type={currentQuestion.type === "multi" ? "checkbox" : "radio"}
                name={currentQuestion.id}
                value={opt}
                checked={
                  currentQuestion.type === "multi"
                    ? (answers[currentQuestion.id] as string[])?.includes(opt)
                    : answers[currentQuestion.id] === opt
                }
                onChange={() => handleAnswer(opt)}
                className="mr-2"
              />
              {opt}
            </label>
          ))}

          <div className="flex justify-between mt-6">
            {currentIndex > 0 && (
              <button
                onClick={handleBack}
                className="px-4 py-2 bg-gray-300 rounded"
              >
                Back
              </button>
            )}
            {currentIndex < quizQuestions.length - 1 ? (
              <button
                onClick={handleNext}
                className="px-4 py-2 bg-blue-600 text-white rounded"
              >
                Next
              </button>
            ) : (
              <button
                onClick={handleSubmit}
                className="px-4 py-2 bg-green-600 text-white rounded"
              >
                Submit
              </button>
            )}
          </div>
        </div>
      </div>
  );
}