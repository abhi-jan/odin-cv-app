import { useState } from "react"
import "../styles/general.css"

export function InputP() {
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [phoneNumber, setPhoneNumber] = useState("")
  const [displayForm, setDisplayForm] = useState(true)

  return displayForm ? (
    <fieldset className="general-field">
      <legend>Personal Details</legend>
      <label className="form-field">
        Name
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
      </label>
      <label className="form-field">
        Email
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
      </label>
      <label className="form-field">
        Phone number
        <input
          type="tel"
          value={phoneNumber}
          onChange={(e) => setPhoneNumber(e.target.value)}
        />
      </label>
      <button type="button" onClick={() => setDisplayForm(false)}>
        Save
      </button>
    </fieldset>
  ) : (
    <fieldset className="general-field">
      <legend>Personal Details</legend>
      <p>Name: {name}</p>
      <p>Email: {email}</p>
      <p>Phone number: {phoneNumber}</p>
      <button type="button" onClick={() => setDisplayForm(true)}>
        Edit
      </button>
    </fieldset>
  )
}
