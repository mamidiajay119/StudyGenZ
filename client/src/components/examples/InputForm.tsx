import { InputForm } from '../InputForm'

export default function InputFormExample() {
  return (
    <div className="max-w-2xl">
      <InputForm onSubmit={(values) => console.log('Form submitted:', values)} />
    </div>
  )
}
