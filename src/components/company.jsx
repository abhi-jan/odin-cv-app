import { useState } from "react"

const companyData = [
  { name: "Company Name", type: "text" },
  { name: "Position Title", type: "text" },
  { name: "Date From", type: "date" },
  { name: "Date Until", type: "date" },
  { name: "Main Responsibilities", type: "textarea" },
]

function renderCompanyFields(index, values) {
  return (
    <fieldset key={index} className="company-field">
      <legend>Work Experience {index + 1}</legend>
      {companyData.map((field) => (
        <label key={field.name} className="form-field">
          {field.name}
          {field.type === "textarea" ? (
            <textarea
              name={`company-${index}-${field.name}`}
              defaultValue={values[field.name] ?? ""}
              required
            />
          ) : (
            <input
              type={field.type}
              name={`company-${index}-${field.name}`}
              defaultValue={values[field.name] ?? ""}
              required
            />
          )}
        </label>
      ))}
    </fieldset>
  )
}

export function InputC() {
  const [displayForm, setDisplayForm] = useState(true)
  const [companyCount, setCompanyCount] = useState(0)
  const [companyDetails, setCompanyDetails] = useState([])

  function showForm() {
    setDisplayForm(true)
  }

  function addCompany() {
    setCompanyCount((count) => count + 1)
  }

  function handleSubmit(event) {
    event.preventDefault()
    const submittedForm = new FormData(event.currentTarget)
    const values = Array.from({ length: companyCount }, (_, index) =>
      Object.fromEntries(
        companyData.map((field) => [
          field.name,
          submittedForm.get(`company-${index}-${field.name}`) ?? "",
        ]),
      ),
    )
    setCompanyDetails(values)
    setDisplayForm(false)
  }

  const companyGroups = []
  for (let index = 0; index < companyCount; index += 1) {
    companyGroups.push(
      renderCompanyFields(index, companyDetails[index] ?? {}),
    )
  }

  return displayForm ? (
    <form onSubmit={handleSubmit}>
      {companyGroups}
      <button type="button" id="company-button" onClick={addCompany}>
        Click here to add work experience
      </button>
      <button type="submit">Submit</button>
    </form>
  ) : (
    <>
      {companyDetails.map((details, index) => (
        <fieldset key={index} className="company-field">
          <legend>Work Experience {index + 1}</legend>
          {companyData.map((field) => (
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
