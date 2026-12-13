import { useState } from 'react'
import './App.css'
import { InputP } from './components/general.jsx'
import { InputE } from './components/edu.tsx'
import { InputC } from './components/company.tsx'

function App() {
  const [educationCount, setEducationCount] = useState(1)
  const [experienceCount, setExperienceCount] = useState(1)

  const educationForms = []
  for (let index = 0; index < educationCount; index += 1) {
    educationForms.push(<InputE key={index} />)
  }

  const experienceForms = []
  for (let index = 0; index < experienceCount; index += 1) {
    experienceForms.push(<InputC key={index} />)
  }

  function addEducation() {
    setEducationCount((count) => count + 1)
  }

  function removeEducation() {
    setEducationCount((count) => Math.max(0, count - 1))
  }

  function addExperience() {
    setExperienceCount((count) => count + 1)
  }

  function removeExperience() {
    setExperienceCount((count) => Math.max(0, count - 1))
  }

  return (
    <div>
      <InputP />
      {educationForms}
      <button type="button" onClick={addEducation}>
        Add Education
      </button>
      <button type="button" onClick={removeEducation} disabled={educationCount === 0}>
        Delete Education
      </button>
      {experienceForms}
      <button type="button" onClick={addExperience}>
        Add Experience
      </button>
      <button type="button" onClick={removeExperience} disabled={experienceCount === 0}>
        Delete Experience
      </button>
    </div>
  )
}

export default App
