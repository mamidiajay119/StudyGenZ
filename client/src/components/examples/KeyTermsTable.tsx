import { KeyTermsTable } from '../KeyTermsTable'

export default function KeyTermsTableExample() {
  const terms = [
    {
      term: "Amplitude",
      definition: "The maximum displacement of particles from their rest position in a wave.",
      example: "Higher amplitude means louder sound"
    },
    {
      term: "Frequency",
      definition: "The number of complete oscillations or waves passing a point per second.",
      example: "Measured in Hertz (Hz)"
    },
    {
      term: "Wavelength",
      definition: "The distance between two consecutive crests or troughs of a wave.",
      example: "Longer wavelength = lower pitch"
    }
  ]

  return (
    <div className="max-w-4xl">
      <KeyTermsTable terms={terms} />
    </div>
  )
}
