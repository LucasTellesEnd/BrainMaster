import { CheckCircleIcon, XCircleIcon } from 'lucide-react';
import {OptionProps} from '../types/Options'

export function Options({
  onSelectAnswer,
  options,
  disabled,
  selectedAnswer,
  correctAnswer
}: OptionProps) {
  return <div className="space-y-3">
      {
      options.map((option, index) => {
        const isSelected = selectedAnswer === option;
        const isCorrect = correctAnswer === option;
        const showCorrect = disabled && isCorrect;
        const showIncorrect = disabled && isSelected && !isCorrect;
        
        let optionClasses = 'w-full p-4 rounded-lg border-2 text-left transition-all duration-200 flex justify-between items-center ';
        
        if (!disabled) {
          optionClasses += 'hover:bg-indigo-50 hover:border-indigo-300 cursor-pointer border-gray-200';
        } else if (showCorrect) {
          optionClasses += 'bg-green-50 border-green-500';
        } else if (showIncorrect) {
          optionClasses += 'bg-red-50 border-red-500';
        } else {
          optionClasses += 'opacity-70 border-gray-200';
        }
        
        return <button 
          key={index} 
          onClick={() => !disabled && onSelectAnswer(option)} 
          disabled={disabled} 
          className={optionClasses}
          >
            <span className="font-medium text-lg">
              {String.fromCharCode(65 + index)}. {option}
            </span>
            {showCorrect && <CheckCircleIcon className="text-green-500 h-6 w-6" />}
            {showIncorrect && <XCircleIcon className="text-red-500 h-6 w-6" />}
          </button>;
    })}
    </div>;
}