import { useState } from "react"
import "../styles/company.css"

export interface Company {
  companyName: string
  positionTitle: string
  dateFrom: string
  dateUntil: string
  mainResponsibilities: string
}

export function InputC() {
  const [company, setCompany] = useState<Company>({
    companyName: "",
    positionTitle: "",
    dateFrom: "",
    dateUntil: "",
    mainResponsibilities: "",
  })
  const [displayForm, setDisplayForm] = useState(true)

  return displayForm ? (
    <fieldset className="company-field">
      <legend>Work Experience</legend>
      <label className="form-field">
        Company Name
        <input
          type="text"
          value={company.companyName}
          onChange={(e) =>
            setCompany((current) => ({ ...current, companyName: e.target.value }))
          }
        />
      </label>
      <label className="form-field">
        Position Title
        <input
          type="text"
          value={company.positionTitle}
          onChange={(e) =>
            setCompany((current) => ({ ...current, positionTitle: e.target.value }))
          }
        />
      </label>
      <label className="form-field">
        Date From
        <input
          type="date"
          value={company.dateFrom}
          onChange={(e) =>
            setCompany((current) => ({ ...current, dateFrom: e.target.value }))
          }
        />
      </label>
      <label className="form-field">
        Date Until
        <input
          type="date"
          value={company.dateUntil}
          onChange={(e) =>
            setCompany((current) => ({ ...current, dateUntil: e.target.value }))
          }
        />
      </label>
      <label className="form-field">
        Main Responsibilities
        <textarea
          value={company.mainResponsibilities}
          onChange={(e) =>
            setCompany((current) => ({
              ...current,
              mainResponsibilities: e.target.value,
            }))
          }
        />
      </label>
      <button type="button" onClick={() => setDisplayForm(false)}>
        Save
      </button>
    </fieldset>
  ) : (
    <fieldset className="company-field">
      <legend>Work Experience</legend>
      <p>Company Name: {company.companyName}</p>
      <p>Position Title: {company.positionTitle}</p>
      <p>Date From: {company.dateFrom}</p>
      <p>Date Until: {company.dateUntil}</p>
      <p>Main Responsibilities: {company.mainResponsibilities}</p>
      <button type="button" onClick={() => setDisplayForm(true)}>
        Edit
      </button>
    </fieldset>
  )
}
