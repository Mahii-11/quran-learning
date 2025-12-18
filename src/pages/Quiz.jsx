import { Button } from "../components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "../components/ui/card";
import { RadioGroup, RadioGroupItem } from "../components/ui/radio-group";
import { Label } from "../components/ui/label";
import { useState } from "react";
import { CheckCircle2, XCircle } from "lucide-react";
import { cn } from "../lib/utils";

const QUIZ_DATA = [
  {
    question: "Which Surah is known as the 'Heart of the Qur'an'?",
    options: [
      "Surah Al-Fatiha",
      "Surah Yaseen",
      "Surah Al-Ikhlas",
      "Surah Al-Mulk",
    ],
    correct: "Surah Yaseen",
  },
  {
    question: "How many Suwar (chapters) are there in the Holy Qur'an?",
    options: ["110", "112", "114", "116"],
    correct: "114",
  },
  {
    question: "Which Prophet is mentioned most frequently in the Qur'an?",
    options: [
      "Prophet Muhammad (PBUH)",
      "Prophet Ibrahim (AS)",
      "Prophet Musa (AS)",
      "Prophet Isa (AS)",
    ],
    correct: "Prophet Musa (AS)",
  },
];

export default function Quiz() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [showResult, setShowResult] = useState(false);
  const [score, setScore] = useState(0);
  const [quizComplete, setQuizComplete] = useState(false);

  const handleNext = () => {
    if (selectedAnswer === QUIZ_DATA[currentQuestion].correct) {
      setScore(score + 1);
    }

    if (currentQuestion < QUIZ_DATA.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
      setSelectedAnswer(null);
      setShowResult(false);
    } else {
      setQuizComplete(true);
    }
  };

  const restartQuiz = () => {
    setCurrentQuestion(0);
    setSelectedAnswer(null);
    setShowResult(false);
    setScore(0);
    setQuizComplete(false);
  };

  return (
    <>
      <div className="container mx-auto px-4 md:px-6 py-16 max-w-2xl">
        <div className="text-center mb-10">
          <h1 className="text-3xl font-heading font-bold text-primary mb-2">
            Islamic Knowledge Quiz
          </h1>
          <p className="text-muted-foreground">
            Test your knowledge and learn new facts.
          </p>
        </div>

        {quizComplete ? (
          <Card className="text-center py-10">
            <CardContent className="space-y-6">
              <div className="mx-auto w-24 h-24 rounded-full bg-secondary/10 flex items-center justify-center">
                <TrophyIcon className="h-12 w-12 text-secondary" />
              </div>
              <div className="space-y-2">
                <h2 className="text-2xl font-bold">Quiz Completed!</h2>
                <p className="text-muted-foreground">
                  You scored {score} out of {QUIZ_DATA.length}
                </p>
              </div>
              <Button
                onClick={restartQuiz}
                className="bg-primary hover:bg-primary/90"
              >
                Try Again
              </Button>
            </CardContent>
          </Card>
        ) : (
          <Card>
            <CardHeader>
              <div className="flex justify-between items-center mb-4">
                <span className="text-sm font-medium text-muted-foreground">
                  Question {currentQuestion + 1} of {QUIZ_DATA.length}
                </span>
                <span className="text-sm font-medium text-primary">
                  Score: {score}
                </span>
              </div>
              <CardTitle className="text-xl font-heading leading-relaxed">
                {QUIZ_DATA[currentQuestion].question}
              </CardTitle>
            </CardHeader>

            <CardContent>
              <RadioGroup
                value={selectedAnswer || ""}
                onValueChange={setSelectedAnswer}
                className="space-y-3"
              >
                {QUIZ_DATA[currentQuestion].options.map((option) => (
                  <div
                    key={option}
                    className={cn(
                      "flex items-center space-x-2 border rounded-lg p-4 cursor-pointer transition-colors hover:bg-muted/50",
                      selectedAnswer === option &&
                        "border-primary bg-primary/5",
                      showResult &&
                        option === QUIZ_DATA[currentQuestion].correct &&
                        "border-green-500 bg-green-50",
                      showResult &&
                        selectedAnswer === option &&
                        option !== QUIZ_DATA[currentQuestion].correct &&
                        "border-destructive bg-destructive/5"
                    )}
                  >
                    <RadioGroupItem
                      value={option}
                      id={option}
                      disabled={showResult}
                    />
                    <Label
                      htmlFor={option}
                      className="flex-1 cursor-pointer font-normal text-base"
                    >
                      {option}
                    </Label>
                    {showResult &&
                      option === QUIZ_DATA[currentQuestion].correct && (
                        <CheckCircle2 className="h-5 w-5 text-green-600" />
                      )}
                    {showResult &&
                      selectedAnswer === option &&
                      option !== QUIZ_DATA[currentQuestion].correct && (
                        <XCircle className="h-5 w-5 text-destructive" />
                      )}
                  </div>
                ))}
              </RadioGroup>
            </CardContent>

            <CardFooter className="flex justify-end pt-4">
              {!showResult ? (
                <Button
                  onClick={() => setShowResult(true)}
                  disabled={!selectedAnswer}
                  className="bg-primary hover:bg-primary/90"
                >
                  Check Answer
                </Button>
              ) : (
                <Button
                  onClick={handleNext}
                  className="bg-secondary hover:bg-secondary/90 text-white"
                >
                  {currentQuestion < QUIZ_DATA.length - 1
                    ? "Next Question"
                    : "Finish Quiz"}
                </Button>
              )}
            </CardFooter>
          </Card>
        )}
      </div>
    </>
  );
}

function TrophyIcon(props) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6" />
      <path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18" />
      <path d="M4 22h16" />
      <path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22" />
      <path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22" />
      <path d="M18 2H6v7a6 6 0 0 0 12 0V2Z" />
    </svg>
  );
}
