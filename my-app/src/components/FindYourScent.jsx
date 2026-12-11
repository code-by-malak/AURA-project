import { useState } from "react";
import Header from "./Header.jsx";
import Footer from "./Footer.jsx";
import useCounter from "../hooks/useCounter.js";
import { Link } from "react-router-dom";
const MOCK_URL =
  "https://6b130c62fcefbeb981f3b9f5.mockapi.io/api/v1/perfumes";

// QUESTIONS
const questions = [
  {
    title: "Which fragrance family do you love?",
    description: "Choose the scent that attracts you the most.",
    options: [
      "Amber",
      "Floral & Romantic",
      "Fruity & Fresh",
      "Woody & Warm",
    ],
  },
  {
    title: "How do you want your perfume to make you feel?",
    description: "Choose the feeling that represents you.",
    options: [
      "Soft & Elegant",
      "Confident & Bold",
      "Fresh & Energetic",
      "Mysterious & Luxurious",
    ],
  },
  {
    title: "When do you usually wear perfume?",
    description: "Think about your everyday lifestyle.",
    options: [
      "Everyday",
      "Special occasions",
      "Evening & Night",
      "All the time",
    ],
  },
  {
    title: "What perfume intensity do you prefer?",
    description: "Choose how noticeable you want your scent to be.",
    options: [
      "Light & Gentle",
      "Moderate",
      "Strong & Lasting",
      "Very Rich",
    ],
  },
];



// MAIN COMPONENT
function ScentQuiz() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);

  // SELECT AN ANSWER
  function selectAnswer(index) {
    const newAnswers = [...answers];
    newAnswers[currentQuestion] = index;
    setAnswers(newAnswers);
  }

  // FIND THE BEST PERFUME
 
async function showResult() {
  setLoading(true);
  setError(false);

  try {
    const response = await fetch(MOCK_URL);

    if (!response.ok) {
      throw new Error("Failed to load perfumes");
    }

    const perfumes = await response.json();

    let selectedName = "";

    if (answers[0] === 2) {
      selectedName = "Invictus";
    }
    else if (answers[0] === 0) {
      selectedName = "Khamrah";
    }
    else if (answers[0] === 3) {
      selectedName = "Bleu de Chanel";
    }
    else if (answers[0] === 1) {

      if (answers[2] === 2) {
        selectedName = "Libre Intense";
      }
      else if (answers[2] === 1) {
        selectedName = "Coco Mademoiselle";
      }
      else {
        selectedName = "Yara";
      }

    }

    const bestMatch = perfumes.find(function(perfume) {
      return perfume.name === selectedName;
    });

    if (!bestMatch) {
      throw new Error("Perfume not found");
    }

    setResult(bestMatch);

  } catch (error) {
    console.log(error);
    setError(true);

  } finally {
    setLoading(false);
  }
}


  // NEXT QUESTION
  function nextQuestion() {
    if (answers[currentQuestion] === undefined) {
      return;
    }

    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      showResult();
    }
  }

  // RESTART QUIZ
  function restartQuiz() {
    setCurrentQuestion(0);
    setAnswers([]);
    setResult(null);
    setError(false);
  }

  const question = questions[currentQuestion];
  const progress = ((currentQuestion + 1) / questions.length) * 100;

  return (
    <>
      <Header />

      <main className="min-h-[75vh] px-4 py-12 sm:py-16 font-['Cormorant_Garamond'] text-[#3B0D12]">

        <div className="mx-auto max-w-3xl">

          {/* INTRO */}

          <div className="mb-10 text-center">

            <p className="text-sm tracking-[0.3em] uppercase text-[#9B7955]">
              Discover Your Signature Scent
            </p>

            <h1 className="mt-3 text-5xl sm:text-6xl">
              Find Your Perfect Match
            </h1>

            <p className="mt-3 text-lg text-[#704C43]">
              Answer four simple questions and let AURA
              find the fragrance that feels like you.
            </p>

          </div>

          {/* QUIZ */}

          {!result && (

            <div className="border border-[#E5D5C8] bg-[#FBE9DF] p-5 sm:p-10">

              <div className="mb-3 flex items-center justify-between">

                <p className="text-sm tracking-widest uppercase">
                  Question {currentQuestion + 1} of {questions.length}
                </p>

                <p className="text-sm text-[#9B7955]">
                  {Math.round(progress)}%
                </p>

              </div>

              {/* PROGRESS BAR */}

              <div className="mb-10 h-1 bg-[#E5D5C8]">

                <div
                  className="h-1 bg-[#4a0f16] transition-all duration-300"
                  style={{ width: `${progress}%` }}
                ></div>

              </div>

              {/* QUESTION */}

              <div className="text-center">

                <h2 className="text-3xl sm:text-4xl">
                  {question.title}
                </h2>

                <p className="mt-2 text-[#704C43]">
                  {question.description}
                </p>

              </div>

              {/* OPTIONS */}

              <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">

                {question.options.map(function (option, index) {

                  return (
                    <button
                      key={index}
                      onClick={() => selectAnswer(index)}
                      className={`border p-5 text-lg transition-colors
                        ${
                          answers[currentQuestion] === index
                            ? "border-[#4a0f16] bg-[#EBD2C3] font-bold"
                            : "border-[#D8C2B5] bg-[#fcf6ee] hover:border-[#4a0f16]"
                        }`}
                    >
                      {option}
                    </button>
                  );

                })}

              </div>

              {/* NEXT BUTTON */}

              <div className="mt-10 flex justify-end">

                <button
                  onClick={nextQuestion}
                  disabled={answers[currentQuestion] === undefined || loading}
                  className="bg-[#4a0f16] px-8 py-2.5 text-sm text-[#fcf6ee] hover:bg-[#340a10] disabled:opacity-40"
                >
                  {currentQuestion === questions.length - 1
                    ? "See My Result →"
                    : "Next →"}
                </button>

              </div>

            </div>

          )}

          {/* LOADING */}

          {loading && (
            <div className="bg-[#FBE9DF] p-10 text-center">
              <p className="text-xl">Finding your perfect scent...</p>
            </div>
          )}

          {/* ERROR */}

          {error && (
            <div className="bg-[#FBE9DF] p-10 text-center">
              <p className="text-xl">Unable to find your scent.</p>

              <p className="mt-2 text-[#704C43]">
                Please check your connection and try again.
              </p>

              <button
                onClick={showResult}
                className="mt-5 border border-[#4a0f16] px-6 py-2"
              >
                Try Again
              </button>
            </div>
          )}

          {/* RESULT */}

          {result && (

            <>
              <div className="border border-[#E5D5C8] bg-[#FBE9DF] p-6 text-center sm:p-10">

                <p className="text-sm tracking-[0.3em] uppercase text-[#9B7955]">
                  Your AURA Match
                </p>

                <h2 className="mt-3 text-4xl sm:text-5xl">
                  Your Perfect Scent
                </h2>

                <Link
                  to={`/perfume/${result.id}`}
                  className="mx-auto mt-8 block max-w-sm bg-[#F1D3C4] p-5 transition hover:shadow-lg"
                >
                  <div className="flex h-64 items-center justify-center">
                    {result.image ? (
                      <img
                        src={result.image}
                        alt={result.name}
                        className="h-full w-full object-contain"
                      />
                    ) : (
                      <p className="text-[#704C43]">
                        No image available
                      </p>
                    )}
                  </div>

                  <h3 className="mt-4 text-3xl">
                    {result.name}
                  </h3>

                  <p className="mt-5 text-sm tracking-widest underline">
                    View Details →
                  </p>
                </Link>

                <p className="mt-2 text-[#704C43]">
                  {result.description}
                </p>

              </div>

              <button
                onClick={restartQuiz}
                className="mt-8 border border-[#4a0f16] px-7 py-3 hover:bg-[#F1D3C4]"
              >
                Take The Quiz Again
              </button>
            </>

          )}

        </div>

      </main>

      <Footer />
    </>
  );
}

export default ScentQuiz;
