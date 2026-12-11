import { useState } from "react"

const formData = [
  { name: "name", type: "text" },
  { name: "email", type: "email" },
  { name: "phone number", type: "tel" },
]

export function InputP(){
  const [displayForm, setDisplayForm] = useState(true)
  const [personalDetails, setPersonalDetails] = useState([])

  function showForm() {
    setDisplayForm(true)
  }

  function handleSubmit(event) {
    event.preventDefault()
    const values = Array.from(new FormData(event.currentTarget).entries(), ([name, value]) => ({
      name,
      value,
    }))
    setPersonalDetails(values)
    setDisplayForm(false)
  }

  const savedValues = Object.fromEntries(
    personalDetails.map(({ name, value }) => [name, value]),
  )

  return (
    displayForm ? (
      <form onSubmit={handleSubmit}>
        <fieldset className="general-field">
          <legend>Personal Details</legend>
          {formData.map((x) => (
            <label key={x.name} className="form-field">
              {x.name}
              <input
                type={x.type}
                name={x.name}
                defaultValue={savedValues[x.name] ?? ""}
              />
            </label>
          ))}
          <button type="submit">Submit</button>
        </fieldset>
      </form>
    ) : (
      <fieldset className="general-field">
        <legend>Personal Details</legend>
        {personalDetails.map(({ name, value }) => (
          <p key={name}>
            {name}: {value}
          </p>
        ))}
        <button type="button" onClick={showForm}>Edit</button>
      </fieldset>
    )
  )

}