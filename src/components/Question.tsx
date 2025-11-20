import { QuestionProps } from "../types/Questions";

export function Question({questionText, questionNumber} : QuestionProps) {
  return <div className="mb-8">
      <h2 className="text-sm font-medium text-indigo-500 mb-2">
        Pergunta {questionNumber}
      </h2>
      <h3 className="text-2xl font-bold text-gray-800">{questionText}</h3>
    </div>;
}