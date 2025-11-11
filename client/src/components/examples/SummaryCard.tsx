import { SummaryCard } from '../SummaryCard'
import { Lightbulb } from 'lucide-react'

export default function SummaryCardExample() {
  return (
    <div className="max-w-sm">
      <SummaryCard
        title="Concept Card"
        icon={Lightbulb}
        content="Sound is a form of energy that travels through vibrations in a medium. It cannot travel through vacuum."
      />
    </div>
  )
}
