import { useEffect, useState } from 'react';
import { Question } from './Question';
import { Options } from './Options';
import { ScoreBoard } from './ScoreBoard';
import { Timer } from './Timer';
import { geralQuestions } from '../mocks/geral';
import { biologiaQuestions } from '../mocks/biologia';
import { fisicaQuestions } from '../mocks/fisica';
import { quimicaQuestions } from '../mocks/quimica';
import { historiaQuestions } from '../mocks/historia';

interface QuizProps {
  onComplete: any;
  questionsType: string;
  returnHome: () => void
}

export function Quiz({onComplete, questionsType, returnHome}: QuizProps) {

  let type = geralQuestions;
  switch(questionsType) {
    case 'geral': type = geralQuestions; break;
    case 'biologia':type = biologiaQuestions; break;
    case 'fisica':type = fisicaQuestions; break;
    case 'quimica':type = quimicaQuestions; break;
    case 'historia':type = historiaQuestions; break;
  }
  const questionsData = type;

  const [score, setScore] = useState<number>(0);
  const [answered, setAnswered] = useState<boolean>(false);
  const [selectedAnswer, setSelectedAnswer] = useState<string|null>(null);
  const [timeRemaining, setTimeRemaining] = useState<number>(15);
  const [isCorrect, setIsCorrect] = useState<boolean>();
  
  const [questions, setQuestions] = useState(questionsData)
  const [currentQuestionNumber, setQuestionNumber] = useState(1);

  const getNextQuestion = () => {
    return Math.floor(Math.random() * questions.length);
  };

  const [currentQuestion, setCurrentQuestion] = useState(questions[getNextQuestion()]);


  useEffect(() => {
    // Reset timer when moving to a new question
    setTimeRemaining(15);
    setAnswered(false);
    setSelectedAnswer(null);
    setQuestions(questions.filter((value) => currentQuestion.id !== value.id));

    const timer = setInterval(() => {
      setTimeRemaining(prev => {
        if (prev <= 1) {
          clearInterval(timer);
          if (!answered) {
            handleAnswer(null);
          }
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    
    return () => clearInterval(timer);
  }, [currentQuestion]);
  
  const handleAnswer = (answer: string | null) => {
    if (answered) {
      return;
    } 

    setAnswered(true);
    setSelectedAnswer(answer);
    const correct = answer === currentQuestion.correctAnswer;
    setIsCorrect(correct);

    // Calculate score based on correctness and time remaining
    if (correct) {
      // Base points + time bonus
      const points = 100 + timeRemaining * 10;
      setScore(prevScore => prevScore + points);
    }

    // Move to next question after delay
    setTimeout(() => {
      if (questions.length != 0) {
        setQuestionNumber(currentQuestionNumber + 1);

        setQuestions(questions.filter((value) => currentQuestion.id !== value.id));
        
        const nextQuestionID = getNextQuestion();
        setCurrentQuestion(questions[nextQuestionID]);
      } else {
        // Quiz completed
        onComplete(score + (isCorrect ? 100 + timeRemaining * 10 : 0), questionsData.length);
      }
    }, 1500);
  };

  return <div className="bg-white rounded-xl shadow-xl overflow-hidden">
      <div className="bg-indigo-600 p-4">
        <ScoreBoard 
          score={score} 
          currentQuestion={currentQuestionNumber} 
          totalQuestions={questionsData.length} 
          returnHome={returnHome}
        />
      </div>
      <div className="p-6">
        <Timer timeRemaining={timeRemaining} totalTime={15} />
        <Question questionText={currentQuestion.question} questionNumber={currentQuestionNumber} />
        <Options 
          options={currentQuestion.options} 
          onSelectAnswer={handleAnswer} 
          disabled={answered} 
          selectedAnswer={selectedAnswer} 
          correctAnswer={answered ? currentQuestion.correctAnswer : null} 
        />
      </div>
    </div>;
}