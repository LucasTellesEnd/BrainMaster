export interface OptionProps {
  onSelectAnswer: (answer: string | null) => void,
  options: string[],
  disabled: boolean,
  selectedAnswer: string|null,
  correctAnswer: string|null,
}