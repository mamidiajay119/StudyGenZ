import { MCQQuestion } from '../MCQQuestion'

export default function MCQQuestionExample() {
  return (
    <div className="max-w-3xl">
      <MCQQuestion
        questionNumber={1}
        question="What is the speed of sound in air at room temperature?"
        options={[
          "340 m/s",
          "3000 m/s",
          "150 m/s",
          "500 m/s"
        ]}
        correctAnswer={0}
        explanation="Sound travels at approximately 340 meters per second in air at room temperature (20°C). This speed varies with temperature and medium."
      />
    </div>
  )
}
