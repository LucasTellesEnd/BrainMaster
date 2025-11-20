import { AwardIcon,ArrowBigLeftDash } from 'lucide-react';
import { ScoreBoardProps } from '../types/ScoreBoard';


export function ScoreBoard({
  score,
  currentQuestion,
  totalQuestions,
  returnHome
}: ScoreBoardProps) {
  const progress = currentQuestion / totalQuestions * 100;
  return <div className="flex flex-col sm:flex-row justify-between items-center text-white">
      <div className="flex items-center mb-2 sm:mb-0">
        <button onClick={returnHome}>
          <ArrowBigLeftDash className="mr-4" />
        </button>
        <AwardIcon className="mr-2" size={24} />
        <span className="text-xl font-bold">{score} pontos</span>
      </div>
      <div className="w-full sm:w-1/2">
        <div className="flex justify-between text-xs mb-1">
          <span>
            Pergunta {currentQuestion} de {totalQuestions}
          </span>
          <span>{Math.round(progress)}%</span>
        </div>
        <div className="w-full bg-indigo-800 rounded-full h-2">
          <div className="bg-white h-2 rounded-full transition-all duration-500" style={{
          width: `${progress}%`
        }}></div>
        </div>
      </div>
    </div>;
}