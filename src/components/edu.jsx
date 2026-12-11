import { useState } from "react"

const eduData = [
  { name: "School Name", type: "text" },
  { name: "Title of Study", type: "text" },
  { name: "Date", type: "date" },
  { name: "Grade", type: "text" },
]

function renderEducationFields(index, values) {
  return (
    <fieldset key={index} className="edu-field">
      <legend>Education {index + 1}</legend>
      {eduData.map((field) => (
        <label key={field.name} className="form-field">
          {field.name}
          <input
            type={field.type}
            name={`education-${index}-${field.name}`}
            defaultValue={values[field.name] ?? ""}
            
          />
        </label>
      ))}
    </fieldset>
  )
}

export function InputE() {
  const [displayForm, setDisplayForm] = useState(true)
  const [educationCount, setEducationCount] = useState(0)
  const [educationDetails, setEducationDetails] = useState([])

  function showForm() {
    setDisplayForm(true)
  }

  function addEducation() {
    setEducationCount((count) => count + 1)
  }

  function handleSubmit(event) {
    event.preventDefault()
    const submittedForm = new FormData(event.currentTarget)
    const values = Array.from({ length: educationCount }, (_, index) =>
      Object.fromEntries(
        eduData.map((field) => [
          field.name,
          submittedForm.get(`education-${index}-${field.name}`) ?? "",
        ]),
      ),
    )
    setEducationDetails(values)
    setDisplayForm(false)
  }

  const educationGroups = []
  for (let index = 0; index < educationCount; index += 1) {
    educationGroups.push(
      renderEducationFields(index, educationDetails[index] ?? {}),
    )
  }

  return displayForm ? (
    <form onSubmit={handleSubmit}>
      {educationGroups}
      <button type="button" id="edu-button" onClick={addEducation}>
        Click here to add education
      </button>
      <button type="submit">Submit</button>
    </form>
  ) : (
    <>
      {educationDetails.map((details, index) => (
        <fieldset key={index} className="edu-field">
          <legend>Education {index + 1}</legend>
          {eduData.map((field) => (
            <p key={field.name}>
              {field.name}: {details[field.name]}
            </p>
          ))}
          <button type="button" onClick={showForm}>Edit</button>
        </fieldset>
      ))}
    </>
  )
}
