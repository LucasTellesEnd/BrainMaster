import { TrophyIcon, BrainIcon, Bolt } from 'lucide-react';

interface WelcomeProps {
  onStart: () => void;
  onConfig: () => void;
}

export function Welcome({onStart, onConfig}: WelcomeProps) {
  
  return <div className="bg-white rounded-xl shadow-xl p-8 text-center animate-fadeIn">
      <div className="flex justify-center mb-6">
        <BrainIcon size={64} className="text-indigo-500" />
      </div>
      <h1 className="text-3xl font-bold text-gray-800 mb-2">Quiz Master</h1>
      <p className="text-xl text-gray-600 mb-6">
        Treine seu conhecimento e ganhe pontos!
      </p>
      <div className="bg-indigo-50 rounded-lg p-6 mb-8">
        <h2 className="text-lg font-semibold text-indigo-700 mb-3">
          Como Jogar:
        </h2>
        <ul className="text-left text-gray-700 space-y-2">
          <li className="flex items-start">
            <span className="inline-block bg-indigo-100 rounded-full p-1 mr-2">
              <span className="block h-1.5 w-1.5 bg-indigo-500 rounded-full"></span>
            </span>
            Responda às perguntas corretamente para ganhar pontos
          </li>
          <li className="flex items-start">
            <span className="inline-block bg-indigo-100 rounded-full p-1 mr-2">
              <span className="block h-1.5 w-1.5 bg-indigo-500 rounded-full"></span>
            </span>
            Quanto mais rápido você responder, mais pontos ganha
          </li>
          <li className="flex items-start">
            <span className="inline-block bg-indigo-100 rounded-full p-1 mr-2">
              <span className="block h-1.5 w-1.5 bg-indigo-500 rounded-full"></span>
            </span>
            Tente acertar todas as perguntas para obter a pontuação máxima
          </li>
        </ul>
      </div>
      <div className="flex justify-center gap-3">
        <button onClick={onStart} className="flex items-center px-8 py-4 bg-indigo-600 text-white rounded-lg text-xl font-semibold hover:bg-indigo-700 transition-colors shadow-lg hover:shadow-xl">
          <TrophyIcon size={24} className="mr-2" />
          Começar Jogo
        </button>

        <button onClick={onConfig} className="flex items-center px-8 py-4 bg-gray-100 border border-gray-300 text-gray-700 rounded-lg text-xl font-semibold hover:bg-gray-200 transition-colors shadow-lg">
          <Bolt size={24} />
        </button>
      </div>
    </div>;
}