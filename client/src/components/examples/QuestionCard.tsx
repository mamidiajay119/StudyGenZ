import { QuestionCard } from '../QuestionCard'

export default function QuestionCardExample() {
  return (
    <div className="max-w-3xl">
      <QuestionCard
        questionNumber={1}
        type="short"
        question="Define sound and explain how it propagates."
        answer="Sound is a form of energy that travels as vibrations through a medium (solid, liquid, or gas). It propagates when particles in the medium vibrate and transfer energy to neighboring particles, creating compression and rarefaction regions."
      />
    </div>
  )
}
