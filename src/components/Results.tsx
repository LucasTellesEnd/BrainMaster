import { TrophyIcon, RotateCcwIcon} from 'lucide-react';
import { ResultsProps } from '../types/Results';


export function Results({
  score,
  totalQuestions,
  onRestart
}: ResultsProps) {

  // Calculate performance metrics
  const maxPossibleScore = totalQuestions * (100 + 15 * 10); // Max points per question
  const percentage = Math.round(score / maxPossibleScore * 100);
  let performanceMessage = '';
  let performanceColor = '';

  if (percentage >= 90) {
    performanceMessage = 'Incrível! Você é um mestre do conhecimento!';
    performanceColor = 'text-indigo-600';
  } else if (percentage >= 70) {
    performanceMessage = 'Muito bom! Você sabe bastante!';
    performanceColor = 'text-blue-600';
  } else if (percentage >= 50) {
    performanceMessage = 'Bom trabalho! Continue praticando!';
    performanceColor = 'text-green-600';
  } else {
    performanceMessage = 'Continue tentando! Você pode melhorar!';
    performanceColor = 'text-orange-600';
  }
  
  return <div className="bg-white rounded-xl shadow-xl p-8 text-center animate-fadeIn">
      <div className="mb-6">
        <div className="inline-flex items-center justify-center w-24 h-24 rounded-full bg-indigo-100 mb-4">
          <TrophyIcon size={48} className="text-indigo-600" />
        </div>
        <h1 className="text-3xl font-bold text-gray-800 mb-2">
          Quiz Completo!
        </h1>
        <p className={`text-xl font-medium ${performanceColor} mb-6`}>
          {performanceMessage}
        </p>
      </div>
      <div className="bg-indigo-50 rounded-lg p-6 mb-8">
        <div className="grid grid-cols-2 gap-4 mb-4">
          <div className="bg-white p-4 rounded-lg shadow-sm">
            <p className="text-gray-500 text-sm mb-1">Pontuação</p>
            <p className="text-2xl font-bold text-indigo-600">{score}</p>
          </div>
          <div className="bg-white p-4 rounded-lg shadow-sm">
            <p className="text-gray-500 text-sm mb-1">Desempenho</p>
            <p className="text-2xl font-bold text-indigo-600">{percentage}%</p>
          </div>
        </div>
        <div className="w-full bg-white h-4 rounded-full overflow-hidden shadow-sm">
          <div className="h-full bg-gradient-to-r from-indigo-500 to-purple-600" style={{
          width: `${percentage}%`
        }}></div>
        </div>
      </div>
      <div className="flex flex-col sm:flex-row gap-4 justify-center">
        <button onClick={onRestart} className="flex items-center justify-center px-6 py-3 bg-indigo-600 text-white rounded-lg font-semibold hover:bg-indigo-700 transition-colors shadow-md">
          <RotateCcwIcon size={20} className="mr-2" />
          Jogar Novamente
        </button>
      </div>
    </div>;
}