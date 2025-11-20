import { useState } from 'react';
import { Welcome } from './components/Welcome';
import { Config } from './components/Config';
import { Quiz } from './components/Quiz';
import { Results } from './components/Results';

export function App() {
  const [gameState, setGameState] = useState('welcome'); // welcome, playing, results, config
  const [score, setScore] = useState(0);
  const [totalQuestions, setTotalQuestions] = useState(0);
  const [questionsType, setQuestionsType] = useState('geral');

  const startGame = () => {
    setGameState('playing');
    setScore(0);
  };

  const endGame = (finalScore: number, total: number) => {
    setScore(finalScore);
    setTotalQuestions(total);
    setGameState('results');
  };

  const restartGame = () => {
    setGameState('welcome');
  };

  const enterConfig = () => {
    setGameState('config');
  };

  const setType = (type: string) => {
    setQuestionsType(type);
  }

  const returnToMenu = () => {
    setGameState('welcome');
  }

  return <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <div className="w-full max-w-3xl">
        {/* Define qual tela abre de acordo com o estado do jogo (gameState) */}
        {gameState === 'welcome' && <Welcome onStart={startGame} onConfig={enterConfig}/>}
        {gameState === 'playing' && <Quiz onComplete={endGame} questionsType={questionsType} returnHome={returnToMenu}/>}
        {gameState === 'results' && <Results score={score} totalQuestions={totalQuestions} onRestart={restartGame} />}
        {gameState === 'config'  && <Config setType={setType} onSelect={returnToMenu} />}
      </div>
    </div>;
}