import { useState } from "react";
import { ChevronLeft, CheckCircle, XCircle, AlertCircle } from "lucide-react";

interface SafetyQuizProps {
  onBack: () => void;
  onPassed: () => void;
}

const QUIZ_QUESTIONS = [
  {
    id: 1,
    question: "Qual é o equipamento de proteção obrigatório em todas as áreas operacionais?",
    options: [
      "Apenas sapatos fechados",
      "Capacete, botas e colete de segurança",
      "Apenas luvas",
      "Apenas óculos de proteção",
    ],
    correctAnswer: 1,
    explanation: "Capacete, botas de segurança e colete refletor são obrigatórios em áreas operacionais.",
  },
  {
    id: 2,
    question: "Qual tipo de roupa é PROIBIDO no estaleiro?",
    options: [
      "Calça comprida",
      "Camiseta de mangas compridas",
      "Regata ou camiseta sem mangas",
      "Jaqueta de proteção",
    ],
    correctAnswer: 2,
    explanation: "Regatas e camisetas sem mangas são expressamente proibidas por questões de segurança.",
  },
  {
    id: 3,
    question: "Qual é o tipo de calçado permitido no estaleiro?",
    options: [
      "Chinelos",
      "Sandálias",
      "Botas ou sapatos fechados com biqueira de aço",
      "Qualquer sapato confortável",
    ],
    correctAnswer: 2,
    explanation: "Apenas botas ou sapatos fechados com biqueira de aço são permitidos.",
  },
  {
    id: 4,
    question: "Qual é a responsabilidade do acompanhante (Host) da Wilson Sons?",
    options: [
      "Apenas registrar presença",
      "Orientar o visitante sobre as regras e monitorar cumprimento",
      "Não tem responsabilidade",
      "Apenas assinar documentos",
    ],
    correctAnswer: 1,
    explanation: "O Host é responsável por orientar e garantir que as regras de segurança sejam cumpridas.",
  },
  {
    id: 5,
    question: "O que fazer se você tiver dúvida sobre alguma regra de segurança?",
    options: [
      "Ignorar e continuar",
      "Perguntar a outro visitante",
      "Esclarecer com seu acompanhante (Host) antes de proceder",
      "Procurar um colega que conhece o estaleiro",
    ],
    correctAnswer: 2,
    explanation: "Sempre esclareça dúvidas de segurança com seu Host antes de proceder.",
  },
];

const PASSING_SCORE = 4; // 80% - precisa acertar pelo menos 4 de 5

export default function SafetyQuiz({ onBack, onPassed }: SafetyQuizProps) {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);
  const [showResult, setShowResult] = useState(false);
  const [quizComplete, setQuizComplete] = useState(false);
  const [score, setScore] = useState(0);

  const handleAnswer = (optionIndex: number) => {
    if (showResult) return;

    const newAnswers = [...answers, optionIndex];
    setAnswers(newAnswers);
    setShowResult(true);

    // Check if this is the last question
    if (currentQuestion === QUIZ_QUESTIONS.length - 1) {
      // Calculate score
      let correctCount = 0;
      QUIZ_QUESTIONS.forEach((question, index) => {
        if (newAnswers[index] === question.correctAnswer) {
          correctCount++;
        }
      });
      setScore(correctCount);
      setTimeout(() => {
        setQuizComplete(true);
      }, 2000);
    }
  };

  const handleNext = () => {
    if (currentQuestion < QUIZ_QUESTIONS.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
      setShowResult(false);
    }
  };

  const handleRestart = () => {
    setCurrentQuestion(0);
    setAnswers([]);
    setShowResult(false);
    setQuizComplete(false);
    setScore(0);
  };

  const question = QUIZ_QUESTIONS[currentQuestion];
  const selectedAnswer = answers[currentQuestion];
  const isCorrect = selectedAnswer === question.correctAnswer;

  if (quizComplete) {
    const passed = score >= PASSING_SCORE;

    return (
      <div className="min-h-screen flex items-center justify-center px-4 py-12">
        <div className="max-w-md w-full text-center bg-ws-dark-lighter rounded-xl p-8 border border-ws-dark">
          {passed ? (
            <>
              <CheckCircle className="h-16 w-16 text-green-500 mx-auto mb-4" />
              <h2 className="text-2xl font-bold text-white mb-2">Parabéns! 🎉</h2>
              <p className="text-gray-300 mb-4">
                Você passou no quiz de segurança com {score}/{QUIZ_QUESTIONS.length} acertos.
              </p>
              <p className="text-gray-400 text-sm mb-6">
                Agora você está autorizado a prosseguir com o agendamento da visita.
              </p>
              <button
                onClick={onPassed}
                className="w-full ws-btn-primary mb-3"
              >
                Prosseguir para Agendamento
              </button>
              <button
                onClick={handleRestart}
                className="w-full ws-btn-secondary"
              >
                Fazer Quiz Novamente
              </button>
            </>
          ) : (
            <>
              <XCircle className="h-16 w-16 text-red-500 mx-auto mb-4" />
              <h2 className="text-2xl font-bold text-white mb-2">Não Passou</h2>
              <p className="text-gray-300 mb-4">
                Você acertou {score}/{QUIZ_QUESTIONS.length} questões.
              </p>
              <p className="text-gray-400 text-sm mb-6">
                É necessário acertar pelo menos {PASSING_SCORE} questões (80%) para prosseguir. Revise as regras e tente novamente.
              </p>
              <button
                onClick={handleRestart}
                className="w-full ws-btn-primary mb-3"
              >
                Tentar Novamente
              </button>
              <button
                onClick={onBack}
                className="w-full ws-btn-secondary"
              >
                Voltar às Regras de Segurança
              </button>
            </>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <button
            onClick={onBack}
            className="flex items-center gap-2 text-ws-orange hover:text-ws-orange-light transition-colors mb-6"
          >
            <ChevronLeft className="h-5 w-5" />
            Voltar
          </button>
          <h1 className="ws-heading">Quiz de Segurança</h1>
          <p className="text-gray-400 mt-2">
            Responda corretamente para validar seu entendimento das regras de segurança.
          </p>
        </div>

        {/* Progress Bar */}
        <div className="bg-ws-dark-lighter rounded-lg p-4 mb-8">
          <div className="flex justify-between text-sm text-gray-400 mb-3">
            <span>Questão {currentQuestion + 1} de {QUIZ_QUESTIONS.length}</span>
            <span>{Math.round(((currentQuestion + 1) / QUIZ_QUESTIONS.length) * 100)}%</span>
          </div>
          <div className="w-full bg-ws-dark rounded-full h-2">
            <div
              className="bg-ws-orange h-2 rounded-full transition-all duration-300"
              style={{ width: `${((currentQuestion + 1) / QUIZ_QUESTIONS.length) * 100}%` }}
            />
          </div>
        </div>

        {/* Question */}
        <div className="bg-ws-dark-lighter border border-ws-dark rounded-xl p-8 mb-8">
          <h2 className="text-xl font-bold text-white mb-6">{question.question}</h2>

          {/* Options */}
          <div className="space-y-3 mb-6">
            {question.options.map((option, index) => {
              const isSelected = selectedAnswer === index;
              const isOptionCorrect = index === question.correctAnswer;
              let bgColor = "bg-ws-dark border-gray-600";
              let textColor = "text-white";

              if (showResult) {
                if (isOptionCorrect) {
                  bgColor = "bg-green-900/30 border-green-600";
                  textColor = "text-green-300";
                } else if (isSelected && !isCorrect) {
                  bgColor = "bg-red-900/30 border-red-600";
                  textColor = "text-red-300";
                }
              } else if (isSelected) {
                bgColor = "bg-ws-orange/20 border-ws-orange";
              }

              return (
                <button
                  key={index}
                  onClick={() => handleAnswer(index)}
                  disabled={showResult}
                  className={`w-full p-4 border rounded-lg text-left transition-all ${bgColor} ${textColor} hover:border-ws-orange disabled:cursor-default`}
                >
                  <div className="flex items-center gap-3">
                    <div
                      className={`w-5 h-5 rounded-full border-2 flex items-center justify-center flex-shrink-0 ${
                        isSelected
                          ? "border-ws-orange bg-ws-orange/20"
                          : "border-gray-600"
                      }`}
                    >
                      {isSelected && showResult && (
                        isCorrect ? (
                          <CheckCircle className="w-4 h-4 text-green-500" />
                        ) : (
                          <XCircle className="w-4 h-4 text-red-500" />
                        )
                      )}
                    </div>
                    <span>{option}</span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Explanation */}
          {showResult && (
            <div className={`p-4 rounded-lg ${isCorrect ? "bg-green-900/20 border border-green-600" : "bg-red-900/20 border border-red-600"}`}>
              <div className="flex gap-3">
                {isCorrect ? (
                  <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                ) : (
                  <XCircle className="h-5 w-5 text-red-500 flex-shrink-0 mt-0.5" />
                )}
                <div>
                  <p className={`font-semibold ${isCorrect ? "text-green-300" : "text-red-300"}`}>
                    {isCorrect ? "Correto!" : "Incorreto!"}
                  </p>
                  <p className="text-gray-300 text-sm mt-1">{question.explanation}</p>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Action Buttons */}
        {showResult && currentQuestion < QUIZ_QUESTIONS.length - 1 && (
          <button
            onClick={handleNext}
            className="w-full ws-btn-primary"
          >
            Próxima Questão
          </button>
        )}

        {showResult && currentQuestion === QUIZ_QUESTIONS.length - 1 && (
          <div className="text-center">
            <p className="text-gray-400">Calculando resultado...</p>
          </div>
        )}
      </div>
    </div>
  );
}
