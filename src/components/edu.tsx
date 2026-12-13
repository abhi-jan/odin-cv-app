import { useState } from "react"
import "../styles/edu.css"

export interface Education {
  schoolName: string
  titleOfStudy: string
  date: string
  grade: string
}

export function InputE() {
  const [education, setEducation] = useState<Education>({
    schoolName: "",
    titleOfStudy: "",
    date: "",
    grade: "",
  })
  const [displayForm, setDisplayForm] = useState(true)

  return displayForm ? (
    <fieldset className="edu-field">
      <legend>Education</legend>
      <label className="form-field">
        School Name
        <input
          type="text"
          value={education.schoolName}
          onChange={(e) =>
            setEducation((current) => ({ ...current, schoolName: e.target.value }))
          }
        />
      </label>
      <label className="form-field">
        Title of Study
        <input
          type="text"
          value={education.titleOfStudy}
          onChange={(e) =>
            setEducation((current) => ({ ...current, titleOfStudy: e.target.value }))
          }
        />
      </label>
      <label className="form-field">
        Date
        <input
          type="date"
          value={education.date}
          onChange={(e) =>
            setEducation((current) => ({ ...current, date: e.target.value }))
          }
        />
      </label>
      <label className="form-field">
        Grade
        <input
          type="text"
          value={education.grade}
          onChange={(e) =>
            setEducation((current) => ({ ...current, grade: e.target.value }))
          }
        />
      </label>
      <button type="button" onClick={() => setDisplayForm(false)}>
        Save
      </button>
    </fieldset>
  ) : (
    <fieldset className="edu-field">
      <legend>Education</legend>
      <p>School Name: {education.schoolName}</p>
      <p>Title of Study: {education.titleOfStudy}</p>
      <p>Date: {education.date}</p>
      <p>Grade: {education.grade}</p>
      <button type="button" onClick={() => setDisplayForm(true)}>
        Edit
      </button>
    </fieldset>
  )
}
