import { SectionCard } from '../SectionCard'
import { BookOpen } from 'lucide-react'

export default function SectionCardExample() {
  return (
    <div className="max-w-3xl">
      <SectionCard title="Topic Overview" icon={BookOpen}>
        <p className="text-base leading-relaxed">
          This is an example section card with collapsible content. You can click the toggle button to expand or collapse the content.
        </p>
      </SectionCard>
    </div>
  )
}
