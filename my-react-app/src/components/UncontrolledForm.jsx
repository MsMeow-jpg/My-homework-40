import { useRef } from 'react'

function UncontrolledForm() {
  const inputRef = useRef(null)

  const handleSubmit = (event) => {
    event.preventDefault()

    const value = inputRef.current.value
    alert(`Entered text: ${value || 'Empty'}`)
    inputRef.current.value = ''
  }

  return (
    <div className="homework-card">
      <h2>Uncontrolled Form</h2>

      <form onSubmit={handleSubmit} className="form-layout">
        <div className="field-group">
          <label htmlFor="uncontrolled-input">Enter text:</label>
          <input
            id="uncontrolled-input"
            type="text"
            ref={inputRef}
            placeholder="Enter something"
          />
        </div>

        <button type="submit" className="submit-button">
          Submit Uncontrolled Form
        </button>
      </form>
    </div>
  )
}

export default UncontrolledForm